"""
ByteBuddy Multi-User Development & LAN Chat Server
Serves static web app files AND provides real-time multi-device Clan & Chat sync endpoints:
  - GET  /api/ping      -> Server capability check
  - GET  /api/hub       -> Fetch merged shared clans, channels, DMs, feed & games
  - POST /api/hub       -> Merge and persist concurrent updates atomically
  - GET  /api/profiles  -> List registered real player profiles & online presence
  - POST /api/profiles  -> Register/update player profile + lastSeen heartbeat
"""

from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
import json
import os
import socket
import threading
import time
from urllib.parse import urlparse

BASE_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DATA_DIR = os.path.join(BASE_DIR, "data")
HUB_FILE = os.path.join(DATA_DIR, "clan_hub.json")
PROFILES_FILE = os.path.join(DATA_DIR, "profiles.json")
DATA_LOCK = threading.Lock()


def ensure_data_dir():
    os.makedirs(DATA_DIR, exist_ok=True)


def read_json(path, default):
    try:
        if os.path.exists(path):
            with open(path, "r", encoding="utf-8") as f:
                return json.load(f)
    except Exception:
        pass
    return default


def write_json(path, payload):
    ensure_data_dir()
    tmp = path + ".tmp"
    with open(tmp, "w", encoding="utf-8") as f:
        json.dump(payload, f, ensure_ascii=False, indent=2)
    os.replace(tmp, path)


def merge_hubs(base, incoming):
    if not isinstance(base, dict) or not base.get("clans"):
        return incoming if isinstance(incoming, dict) else {"clans": [], "posts": [], "channels": {}, "games": []}
    if not isinstance(incoming, dict):
        return base

    # Merge clans by id
    clans_map = {c.get("id"): dict(c) for c in base.get("clans", []) if c.get("id")}
    for c in incoming.get("clans", []):
        cid = c.get("id")
        if not cid:
            continue
        if cid not in clans_map:
            clans_map[cid] = dict(c)
        else:
            existing = clans_map[cid]
            merged_members = list(dict.fromkeys((existing.get("members") or []) + (c.get("members") or [])))
            existing.update(c)
            existing["members"] = merged_members
            existing["clanXp"] = max(int(existing.get("clanXp") or 0), int(c.get("clanXp") or 0))
    clans = list(clans_map.values())

    # Merge channels & deduplicate messages by id
    channels = {}
    all_keys = set((base.get("channels") or {}).keys()) | set((incoming.get("channels") or {}).keys())
    for k in all_keys:
        seen = {}
        ordered = []
        for msg in (base.get("channels", {}).get(k) or []) + (incoming.get("channels", {}).get(k) or []):
            mid = msg.get("id") or f"{msg.get('sender','')}:{msg.get('time','')}:{msg.get('text','')}"
            if mid not in seen:
                seen[mid] = msg
                ordered.append(msg)
        ordered.sort(key=lambda m: int(m.get("ts") or 0))
        channels[k] = ordered[-250:]

    # Merge posts by id
    posts_map = {}
    for p in (incoming.get("posts") or []) + (base.get("posts") or []):
        pid = p.get("id")
        if pid is None:
            continue
        if pid not in posts_map:
            posts_map[pid] = dict(p)
        else:
            cur = posts_map[pid]
            liked = list(dict.fromkeys((cur.get("likedBy") or []) + (p.get("likedBy") or [])))
            comments_seen = set()
            comments = []
            for cm in (cur.get("comments") or []) + (p.get("comments") or []):
                sig = f"{cm.get('author','')}:{cm.get('text','')}"
                if sig not in comments_seen:
                    comments_seen.add(sig)
                    comments.append(cm)
            cur["likedBy"] = liked
            cur["likes"] = max(int(cur.get("likes") or 0), int(p.get("likes") or 0), len(liked))
            cur["comments"] = comments
    posts = sorted(posts_map.values(), key=lambda p: int(p.get("id") or 0), reverse=True)[:150]

    # Merge games by id
    games_map = {g.get("id"): dict(g) for g in base.get("games", []) if g.get("id")}
    for g in incoming.get("games", []):
        gid = g.get("id")
        if not gid:
            continue
        if gid not in games_map:
            games_map[gid] = dict(g)
        else:
            ex = games_map[gid]
            lb = {row.get("player"): row for row in (ex.get("leaderboard") or []) if row.get("player")}
            for row in (g.get("leaderboard") or []):
                pl = row.get("player")
                if pl and (pl not in lb or int(row.get("score") or 0) > int(lb[pl].get("score") or 0)):
                    lb[pl] = row
            ex.update(g)
            ex["leaderboard"] = sorted(lb.values(), key=lambda r: (-int(r.get("score") or 0), int(r.get("elapsedSec") or 999)))

    return {
        "clans": clans,
        "posts": posts,
        "channels": channels,
        "games": list(games_map.values())
    }


class ByteBuddyHandler(SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=BASE_DIR, **kwargs)

    def end_headers(self):
        self.send_header("Cache-Control", "no-store")
        self.send_header("Access-Control-Allow-Origin", "*")
        self.send_header("Access-Control-Allow-Headers", "Content-Type")
        self.send_header("Access-Control-Allow-Methods", "GET, POST, OPTIONS")
        super().end_headers()

    def do_OPTIONS(self):
        self.send_response(204)
        self.end_headers()

    def _send_json(self, code, data):
        body = json.dumps(data, ensure_ascii=False).encode("utf-8")
        self.send_response(code)
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Content-Length", str(len(body)))
        self.end_headers()
        self.wfile.write(body)

    def _read_body_json(self):
        length = int(self.headers.get("Content-Length") or 0)
        if length <= 0 or length > 5_000_000:
            return None
        raw = self.rfile.read(length).decode("utf-8")
        return json.loads(raw)

    def do_GET(self):
        path = urlparse(self.path).path
        if path == "/api/ping":
            self._send_json(200, {"ok": True, "mode": "server", "ts": int(time.time() * 1000)})
            return
        if path == "/api/hub":
            with DATA_LOCK:
                hub = read_json(HUB_FILE, None)
            self._send_json(200, {"ok": True, "hub": hub})
            return
        if path == "/api/profiles":
            with DATA_LOCK:
                profiles = read_json(PROFILES_FILE, {})
            self._send_json(200, {"ok": True, "profiles": list(profiles.values())})
            return
        super().do_GET()

    def do_POST(self):
        path = urlparse(self.path).path
        try:
            payload = self._read_body_json()
        except Exception as exc:
            self._send_json(400, {"ok": False, "error": str(exc)})
            return

        if path == "/api/hub":
            if not isinstance(payload, dict):
                self._send_json(400, {"ok": False, "error": "Invalid hub JSON"})
                return
            with DATA_LOCK:
                current = read_json(HUB_FILE, None)
                merged = merge_hubs(current, payload)
                write_json(HUB_FILE, merged)
            self._send_json(200, {"ok": True, "hub": merged})
            return

        if path == "/api/profiles":
            if not isinstance(payload, dict) or not payload.get("username"):
                self._send_json(400, {"ok": False, "error": "username required"})
                return
            uname = str(payload["username"]).strip()
            with DATA_LOCK:
                profiles = read_json(PROFILES_FILE, {})
                profiles[uname.lower()] = {
                    "username": uname,
                    "petName": payload.get("petName", "Buddy"),
                    "petType": payload.get("petType", "dragon"),
                    "petStage": int(payload.get("petStage") or 1),
                    "level": int(payload.get("level") or 1),
                    "accuracy": int(payload.get("accuracy") or 100),
                    "points": int(payload.get("points") or 0),
                    "lastSeen": int(time.time() * 1000)
                }
                write_json(PROFILES_FILE, profiles)
            self._send_json(200, {"ok": True, "profiles": list(profiles.values())})
            return

        self._send_json(404, {"ok": False, "error": "Unknown API endpoint"})

    def log_message(self, format, *args):
        pass


def get_lan_ip():
    try:
        s = socket.socket(socket.AF_INET, socket.SOCK_DGRAM)
        s.connect(("8.8.8.8", 80))
        ip = s.getsockname()[0]
        s.close()
        return ip
    except Exception:
        return "127.0.0.1"


def main():
    port = int(os.environ.get("PORT", "8000"))
    server = ThreadingHTTPServer(("0.0.0.0", port), ByteBuddyHandler)
    lan_ip = get_lan_ip()
    print("==========================================================")
    print("   ByteBuddy Multi-User Chat & Learning Server Active!")
    print(f"   Local PC URL : http://localhost:{port}")
    print(f"   Phone/LAN URL: http://{lan_ip}:{port}")
    print("==========================================================")
    try:
        server.serve_forever()
    except KeyboardInterrupt:
        server.shutdown()


if __name__ == "__main__":
    main()

/* ==========================================================================
   ByteBuddy - Global Cloud & Multi-Device Live Chat Adapter
   Supports 3 seamless transports:
     1. 'cloud'  -> Supabase REST API (global multi-user chat & profiles)
     2. 'server' -> Built-in LAN/Self-Hosted Server (/api/hub, /api/profiles)
     3. 'local'  -> Cross-tab BroadcastChannel + localStorage fallback
   ========================================================================== */

const CLOUD_CONFIG_KEY = 'bytebuddy_cloud_config';

export const CloudAdapter = {
    _serverDetected: null, // null | 'server' | 'desktop' | false
    _serverCheckPromise: null,

    getConfig() {
        try {
            if (typeof window !== 'undefined' && window.BYTEBUDDY_CLOUD_CONFIG && window.BYTEBUDDY_CLOUD_CONFIG.url) {
                return window.BYTEBUDDY_CLOUD_CONFIG;
            }
            const raw = localStorage.getItem(CLOUD_CONFIG_KEY);
            if (raw) {
                const parsed = JSON.parse(raw);
                if (parsed && parsed.url && parsed.anonKey) return parsed;
            }
        } catch (_) {}
        return null;
    },

    setConfig({ url, anonKey }) {
        const cleanUrl = String(url || '').trim().replace(/\/+$/, '');
        const cleanKey = String(anonKey || '').trim();
        if (!cleanUrl || !cleanKey) {
            localStorage.removeItem(CLOUD_CONFIG_KEY);
            return false;
        }
        localStorage.setItem(CLOUD_CONFIG_KEY, JSON.stringify({ url: cleanUrl, anonKey: cleanKey }));
        return true;
    },

    clearConfig() {
        localStorage.removeItem(CLOUD_CONFIG_KEY);
    },

    isEnabled() {
        const cfg = this.getConfig();
        return Boolean(cfg && cfg.url && cfg.anonKey && typeof fetch === 'function');
    },

    getTransportMode() {
        if (this.isEnabled()) return 'cloud';
        if (this._serverDetected === 'server' || this._serverDetected === 'desktop') return 'server';
        return 'local';
    },

    async detectServerTransport(force = false) {
        if (this.isEnabled()) return 'cloud';
        if (!force && this._serverDetected !== null) {
            return this._serverDetected ? 'server' : 'local';
        }
        if (typeof window === 'undefined' || typeof fetch !== 'function') {
            this._serverDetected = false;
            return 'local';
        }
        const proto = window.location?.protocol || '';
        if (proto !== 'http:' && proto !== 'https:') {
            this._serverDetected = false;
            return 'local';
        }
        if (this._serverCheckPromise && !force) return this._serverCheckPromise;
        this._serverCheckPromise = (async () => {
            try {
                const res = await fetch('/api/ping', { cache: 'no-store' });
                if (res.ok) {
                    const data = await res.json();
                    if (data && data.ok) {
                        this._serverDetected = data.mode || 'server';
                        return 'server';
                    }
                }
            } catch (_) {}
            this._serverDetected = false;
            return 'local';
        })();
        const out = await this._serverCheckPromise;
        this._serverCheckPromise = null;
        return out;
    },

    async _request(path, options = {}) {
        const cfg = this.getConfig();
        if (!cfg || typeof fetch !== 'function') return null;
        const headers = Object.assign({
            apikey: cfg.anonKey,
            Authorization: `Bearer ${cfg.anonKey}`,
            'Content-Type': 'application/json'
        }, options.headers || {});
        const res = await fetch(`${cfg.url}/rest/v1/${path}`, {
            method: options.method || 'GET',
            headers,
            body: options.body
        });
        if (!res.ok) throw new Error(`Cloud sync HTTP ${res.status}`);
        const txt = await res.text();
        return txt ? JSON.parse(txt) : null;
    },

    async pullProfile(username) {
        if (!this.isEnabled() || !username) return null;
        try {
            const rows = await this._request(`bytebuddy_profiles?username=eq.${encodeURIComponent(username)}&select=username,state,updated_at`);
            return Array.isArray(rows) && rows[0] ? rows[0] : null;
        } catch (_) {
            return null;
        }
    },

    async pushProfile(username, state) {
        if (!username || username === 'LocalUser') return false;
        let ok = false;
        if (this.isEnabled()) {
            try {
                await this._request('bytebuddy_profiles?on_conflict=username', {
                    method: 'POST',
                    headers: { Prefer: 'resolution=merge-duplicates' },
                    body: JSON.stringify({
                        username,
                        state,
                        updated_at: new Date().toISOString()
                    })
                });
                ok = true;
            } catch (_) {}
        }
        const mode = await this.detectServerTransport();
        if (mode === 'server') {
            try {
                const user = state?.user || {};
                const pet = state?.pet || {};
                await fetch('/api/profiles', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({
                        username,
                        petName: pet.name || 'Buddy',
                        petType: pet.type || 'dragon',
                        petStage: pet.stage || 1,
                        level: user.level || 1,
                        accuracy: user.accuracy ?? 100,
                        points: user.points || 0
                    })
                });
                ok = true;
            } catch (_) {}
        }
        return ok;
    },

    async listRemoteProfiles() {
        if (this.isEnabled()) {
            try {
                const rows = await this._request('bytebuddy_profiles?select=username,state,updated_at&order=updated_at.desc&limit=50');
                if (Array.isArray(rows)) {
                    return rows.map(r => {
                        const u = r.state?.user || {};
                        const p = r.state?.pet || {};
                        return {
                            username: r.username,
                            petName: p.name || 'Buddy',
                            petType: p.type || 'dragon',
                            petStage: p.stage || 1,
                            level: u.level || 1,
                            accuracy: u.accuracy ?? 95,
                            points: u.points || 0,
                            lastSeen: r.updated_at ? Date.parse(r.updated_at) : 0
                        };
                    });
                }
            } catch (_) {}
        }
        const mode = await this.detectServerTransport();
        if (mode === 'server') {
            try {
                const res = await fetch('/api/profiles', { cache: 'no-store' });
                if (res.ok) {
                    const data = await res.json();
                    if (Array.isArray(data.profiles)) return data.profiles;
                }
            } catch (_) {}
        }
        return [];
    },

    async pullClanHub() {
        if (this.isEnabled()) {
            try {
                const rows = await this._request('bytebuddy_clan_hub?id=eq.global&select=payload,updated_at');
                return Array.isArray(rows) && rows[0] ? rows[0].payload : null;
            } catch (_) {}
        }
        const mode = await this.detectServerTransport();
        if (mode === 'server') {
            try {
                const res = await fetch('/api/hub', { cache: 'no-store' });
                if (res.ok) {
                    const data = await res.json();
                    return data.hub || null;
                }
            } catch (_) {}
        }
        return null;
    },

    async pushClanHub(hubPayload, mergeFn = null) {
        if (!hubPayload) return null;
        if (this.isEnabled()) {
            try {
                let toWrite = hubPayload;
                if (typeof mergeFn === 'function') {
                    const latest = await this.pullClanHub();
                    if (latest) toWrite = mergeFn(latest, hubPayload);
                }
                await this._request('bytebuddy_clan_hub?on_conflict=id', {
                    method: 'POST',
                    headers: { Prefer: 'resolution=merge-duplicates' },
                    body: JSON.stringify({
                        id: 'global',
                        payload: toWrite,
                        updated_at: new Date().toISOString()
                    })
                });
                return toWrite;
            } catch (_) {}
        }
        const mode = await this.detectServerTransport();
        if (mode === 'server') {
            try {
                const res = await fetch('/api/hub', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify(hubPayload)
                });
                if (res.ok) {
                    const data = await res.json();
                    return data.hub || hubPayload;
                }
            } catch (_) {}
        }
        return null;
    }
};

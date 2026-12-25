/* ==========================================================================
   ByteBuddy - Global Cloud Sync Adapter (Supabase REST + Local-First Cache)
   Enables scaling across phones & PCs globally while preserving offline-first play.
   Configure via window.BYTEBUDDY_CLOUD_CONFIG = { url, anonKey } or Updates Hub.
   ========================================================================== */

const CLOUD_CONFIG_KEY = 'bytebuddy_cloud_config';

export const CloudAdapter = {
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
        if (!this.isEnabled() || !username || username === 'LocalUser') return false;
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
            return true;
        } catch (_) {
            return false;
        }
    },

    async pullClanHub() {
        if (!this.isEnabled()) return null;
        try {
            const rows = await this._request('bytebuddy_clan_hub?id=eq.global&select=payload,updated_at');
            return Array.isArray(rows) && rows[0] ? rows[0].payload : null;
        } catch (_) {
            return null;
        }
    },

    async pushClanHub(hubPayload) {
        if (!this.isEnabled() || !hubPayload) return false;
        try {
            await this._request('bytebuddy_clan_hub?on_conflict=id', {
                method: 'POST',
                headers: { Prefer: 'resolution=merge-duplicates' },
                body: JSON.stringify({
                    id: 'global',
                    payload: hubPayload,
                    updated_at: new Date().toISOString()
                })
            });
            return true;
        } catch (_) {
            return false;
        }
    }
};

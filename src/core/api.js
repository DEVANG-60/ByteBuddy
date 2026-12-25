/* ==========================================================================
   ByteBuddy - Cloud & Local Account Persistence API Service
   ========================================================================== */

import { CloudAdapter } from './CloudAdapter.js';

// Simulated Network Latency Helper
const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms));

// Secure hashing helper with synchronous fallback for restricted contexts
async function hashPassword(password) {
    // Consistent dual-hash (djb2 + sdbm combined) for all environments (secure and insecure contexts)
    let hash1 = 5381;
    let hash2 = 0;
    for (let i = 0; i < password.length; i++) {
        const char = password.charCodeAt(i);
        hash1 = ((hash1 << 5) + hash1) + char;
        hash2 = char + (hash2 << 6) + (hash2 << 16) - hash2;
    }
    return `hash-${(hash1 >>> 0).toString(16)}-${(hash2 >>> 0).toString(16)}`;
}

export const ApiService = {
    // Database reference (Simulating Cloud Server Data)
    getDb() {
        let db = localStorage.getItem('bytebuddy_cloud_db');
        if (!db) {
            // Seed the admin account with initial plaintext password
            const defaultAdmin = {
                username: 'admin',
                password: 'ByteBuddyAdmin!',
                state: {
                    user: {
                        username: 'admin',
                        goal: 'career',
                        tier: 'Advanced',
                        level: 99,
                        xp: 0,
                        xpNeeded: 1000,
                        streak: 1,
                        accuracy: 100,
                        points: 9999,
                        completedChallenges: ['variables', 'loops', 'dsa'],
                        purchasedItems: [],
                        activeRoomBackground: 'neon-grid',
                        missions: [
                            { id: 1, text: 'Feed your coding companion', reward: 20, done: false },
                            { id: 2, text: 'Resolve a Syntax Bug', reward: 30, done: false },
                            { id: 3, text: 'Complete a DSA node challenge', reward: 50, done: false }
                        ]
                    },
                    pet: {
                        adopted: true,
                        type: 'cyber',
                        name: 'AdminOwl',
                        level: 99,
                        health: 100,
                        energy: 100,
                        mood: 100,
                        xp: 0,
                        xpNeeded: 1000,
                        stage: 3
                    },
                    ui: {
                        currentScreen: 'dashboard'
                    }
                },
                createdAt: new Date().toISOString()
            };
            const seed = [defaultAdmin];
            localStorage.setItem('bytebuddy_cloud_db', JSON.stringify(seed));
            return seed;
        }
        return JSON.parse(db);
    },

    saveDb(db) {
        localStorage.setItem('bytebuddy_cloud_db', JSON.stringify(db));
    },

    // 1. Authenticate user credentials
    async login(username, password) {
        await delay(600); // 600ms simulated request latency
        
        const db = this.getDb();
        const user = db.find(u => u.username.toLowerCase() === username.toLowerCase());
        
        if (!user) {
            throw new Error("Account username does not exist.");
        }
        
        const hashed = await hashPassword(password);
        
        // Backward compatibility check for SHA-256 and old fb- hashes
        let isLegacyMatch = false;
        try {
            // Check old fb- prefix dual-hash
            let oldHash1 = 5381;
            let oldHash2 = 0;
            for (let i = 0; i < password.length; i++) {
                const char = password.charCodeAt(i);
                oldHash1 = ((oldHash1 << 5) + oldHash1) + char;
                oldHash2 = char + (oldHash2 << 6) + (oldHash2 << 16) - oldHash2;
            }
            const oldFallbackHash = `fb-${(oldHash1 >>> 0).toString(16)}-${(oldHash2 >>> 0).toString(16)}`;
            if (user.password === oldFallbackHash) {
                isLegacyMatch = true;
                user.password = hashed; // Auto-migrate to new consistent hash format
                this.saveDb(db);
            }

            // Check Web Crypto SHA-256 if available
            if (window.crypto && window.crypto.subtle) {
                const msgBuffer = new TextEncoder().encode(password);
                const hashBuffer = await window.crypto.subtle.digest('SHA-256', msgBuffer);
                const hashArray = Array.from(new Uint8Array(hashBuffer));
                const sha256Hash = hashArray.map(b => b.toString(16).padStart(2, '0')).join('');
                if (user.password === sha256Hash) {
                    isLegacyMatch = true;
                    user.password = hashed; // Auto-migrate to new consistent hash format
                    this.saveDb(db);
                }
            }
        } catch (e) {
            console.warn("Legacy password compatibility check failed: ", e);
        }

        // If this is the initial admin login, hash and update the password
        if (user.username.toLowerCase() === 'admin' && user.password === 'ByteBuddyAdmin!' && password === 'ByteBuddyAdmin!') {
            user.password = hashed;
            this.saveDb(db);
        } else if (user.password !== hashed && !isLegacyMatch) {
            throw new Error("Invalid password credentials.");
        }

        if (CloudAdapter.isEnabled()) {
            const remote = await CloudAdapter.pullProfile(username);
            if (remote && remote.state) {
                user.state = remote.state;
                this.saveDb(db);
            }
        }

        return {
            username: user.username,
            state: user.state,
            token: "mock-jwt-token-xyz-" + Date.now()
        };
    },

    // 2. Register new account
    async signup(username, password, defaultState) {
        await delay(800);
        
        const db = this.getDb();
        const duplicate = db.find(u => u.username.toLowerCase() === username.toLowerCase());
        
        if (duplicate) {
            throw new Error("Username already taken. Please choose another.");
        }

        const hashed = await hashPassword(password);
        const stateCopy = JSON.parse(JSON.stringify(defaultState));
        stateCopy.user.username = username;

        db.push({
            username: username,
            password: hashed,
            state: stateCopy,
            createdAt: new Date().toISOString()
        });

        this.saveDb(db);
        if (CloudAdapter.isEnabled()) {
            CloudAdapter.pushProfile(username, stateCopy);
        }

        return {
            username: username,
            state: stateCopy,
            token: "mock-jwt-token-xyz-" + Date.now()
        };
    },

    // 3. Sync profile progress to cloud
    async syncProfile(username, state) {
        await delay(400); // quick background sync
        
        const db = this.getDb();
        const idx = db.findIndex(u => u.username.toLowerCase() === username.toLowerCase());
        
        if (idx !== -1) {
            db[idx].state = state;
            this.saveDb(db);
            if (CloudAdapter.isEnabled()) {
                CloudAdapter.pushProfile(username, state);
            }
            return { success: true };
        }
        
        throw new Error("Unable to sync. User profile not found on server.");
    }
};

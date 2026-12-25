/* ==========================================================================
   ByteBuddy - Multi-User Clan Network, Custom Clans & Real Live Chat Engine
   Persists clans, posts, channels, real-user DMs, and hosted game leaderboards
   with cross-tab BroadcastChannel, LAN/Server REST relay & Supabase Cloud sync.
   ========================================================================== */

import { ApiService } from '../../core/api.js';
import { CloudAdapter } from '../../core/CloudAdapter.js';

const CLAN_HUB_STORAGE_KEY = 'bytebuddy_clan_hub_v1';
const REMOTE_PLAYERS_KEY = 'bytebuddy_remote_players_v1';

const SEEDED_NPCS = [
    { name: 'Alice_Coder', petName: 'Pyra', type: 'dragon', level: 4, accuracy: 94, points: 280, stage: 2, status: 'Practice Bot', color: '#f97316', isReal: false, isBot: true },
    { name: 'Kira_JS', petName: 'Kitsu', type: 'kitsune', level: 3, accuracy: 88, points: 190, stage: 1, status: 'Practice Bot', color: '#a855f7', isReal: false, isBot: true },
    { name: 'NeuralDev', petName: 'Lumina', type: 'kirin', level: 6, accuracy: 92, points: 410, stage: 2, status: 'Practice Bot', color: '#10b981', isReal: false, isBot: true },
    { name: 'StormCoder', petName: 'Zephyr', type: 'griffin', level: 7, accuracy: 96, points: 580, stage: 3, status: 'Practice Bot', color: '#0ea5e9', isReal: false, isBot: true }
];

export const CLAN_GAME_QUESTIONS = {
    python: [
        { q: 'Which Python keyword defines a reusable function?', opts: ['func', 'def', 'fn', 'define'], ans: 1 },
        { q: 'What is len(["a", "b", "c"])?', opts: ['2', '3', '4', '0'], ans: 1 },
        { q: 'Which list method adds one item to the end?', opts: ['.push()', '.add()', '.append()', '.insertEnd()'], ans: 2 },
        { q: 'What does range(1, 4) yield?', opts: ['1, 2, 3, 4', '0, 1, 2, 3', '1, 2, 3', '2, 3, 4'], ans: 2 },
        { q: 'How do you start a single-line comment in Python?', opts: ['// comment', '/* comment */', '# comment', '-- comment'], ans: 2 }
    ],
    javascript: [
        { q: 'Which array method returns ONLY elements matching a condition?', opts: ['.forEach()', '.filter()', '.push()', '.join()'], ans: 1 },
        { q: 'What does typeof [] return in JavaScript?', opts: ['"array"', '"list"', '"object"', '"tuple"'], ans: 2 },
        { q: 'Which keyword declares a block-scoped variable that cannot be reassigned?', opts: ['var', 'let', 'const', 'static'], ans: 2 },
        { q: 'What is JSON.stringify({ a: 1 })?', opts: ['"{a:1}"', '\'{"a":1}\'', 'Object(1)', '[1]'], ans: 1 },
        { q: 'Which operator checks both value AND strict type?', opts: ['==', '=', '===', '!='], ans: 2 }
    ],
    bugs: [
        { q: 'Bug Fix: Python says "IndentationError" inside `def hi(): print("yo")` on next line at col 0. Fix?', opts: ['Add ; semicolon', 'Indent 4 spaces', 'Use { } braces', 'Add return 0'], ans: 1 },
        { q: 'Bug Fix: `for (let i = 0; i < 3; i++)` pushes how many items?', opts: ['2 items', '3 items', '4 items', 'Infinite'], ans: 1 },
        { q: 'Bug Fix: Function prints result but caller gets `undefined` / `None`. Missing?', opts: ['break', 'continue', 'return statement', 'import'], ans: 2 },
        { q: 'Bug Fix: Dividing `sum / scores.length` fails when `scores = []`. Guard?', opts: ['Check length === 0 first', 'Multiply by 2', 'Use let instead of const', 'Sort first'], ans: 0 }
    ]
};

export const CODE_SPRINT_PROMPTS = [
    'def greet(name): return "Hello " + name',
    'const squad = scores.filter(s => s >= 80);',
    'for i in range(1, 6): print(i * 10)',
    'if (hp <= 0) { return "Revive Needed"; }'
];

let liveBroadcast = null;
try {
    if (typeof BroadcastChannel === 'function') {
        liveBroadcast = new BroadcastChannel('bytebuddy_clan_live');
    }
} catch (_) {}

function nowTimeLabel() {
    const d = new Date();
    let h = d.getHours();
    const m = String(d.getMinutes()).padStart(2, '0');
    const ampm = h >= 12 ? 'PM' : 'AM';
    h = h % 12 || 12;
    return `${h}:${m} ${ampm}`;
}

function createInviteCode() {
    const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
    let code = 'BB-';
    for (let i = 0; i < 4; i++) {
        code += chars[Math.floor(Math.random() * chars.length)];
    }
    return code;
}

function buildInitialHub(activeUser, activePet) {
    const uName = activeUser?.username && activeUser.username !== 'LocalUser' ? activeUser.username : 'You';
    return {
        clans: [
            {
                id: 'clan_bits_bytes',
                name: 'Bits & Bytes Clan',
                emblem: '🛡️',
                motto: 'Global ByteBuddy Developer Alliance — Collaborate, Chat & Compete!',
                focusTopic: 'All Languages',
                privacy: 'public',
                founder: 'StormCoder',
                inviteCode: 'BB-MAIN',
                members: ['Alice_Coder', 'Kira_JS', 'NeuralDev', 'StormCoder', uName],
                clanXp: 14820,
                questProgress: 600,
                questTitle: 'Optimize Loops',
                createdAt: new Date().toISOString()
            }
        ],
        posts: [
            {
                id: 1,
                clanId: 'clan_bits_bytes',
                author: 'Alice_Coder',
                tag: 'Achievement',
                content: `✨ Amazing achievement! **Alice_Coder**'s Pyra evolved to Stage 2: Ignis Flame Drake! Level 4 reached! 🐉✨`,
                likes: 12,
                likedBy: [],
                comments: [{ author: 'Kira_JS', text: 'Congrats! Those flaming wings look awesome!' }],
                time: '2 hours ago'
            },
            {
                id: 2,
                clanId: 'clan_bits_bytes',
                author: 'NeuralDev',
                tag: 'Tips',
                content: `💡 Pro Tip: Practice 10 minutes in Academy daily & challenge your clanmates in Hosted Clan Games!`,
                likes: 18,
                likedBy: [],
                comments: [],
                time: '5 hours ago'
            },
            {
                id: 3,
                clanId: 'clan_bits_bytes',
                author: uName,
                tag: 'Milestone',
                content: `Joined **Bits & Bytes Clan** with **${activePet?.name || 'Buddy'}** (${activeUser?.tier || 'Beginner'} tier). Let's build & battle together! 🐾`,
                likes: 3,
                likedBy: [],
                comments: [],
                time: 'Just now'
            }
        ],
        channels: {
            'clan_bits_bytes:general': [
                { id: 'g1', ts: 1001, sender: 'Alice_Coder', text: 'Hey clan! Just cleared the Loops quest in Python! 🔥', time: '10:12 AM' },
                { id: 'g2', ts: 1002, sender: 'Kira_JS', text: `Nice!! Anyone hosting a Speed Quiz in Clan Games?`, time: '10:15 AM' },
                { id: 'g3', ts: 1003, sender: 'StormCoder', text: `Welcome! Send a real message below—all connected players see it live! 👋`, time: '10:18 AM' }
            ],
            'clan_bits_bytes:study': [
                { id: 's1', ts: 1004, sender: 'NeuralDev', text: 'Need help with Python dictionaries, JS arrow functions, or DSA? Ask right here!', time: '09:40 AM' },
                { id: 's2', ts: 1005, sender: 'Alice_Coder', text: 'Remember in Python: equality is `==`, while JS strict equality is `===` 😊', time: '09:45 AM' }
            ]
        },
        games: [
            {
                id: 'game_seed_quiz',
                clanId: 'clan_bits_bytes',
                title: 'Weekly Python & Bug Blitz',
                host: 'StormCoder',
                gameType: 'quiz',
                topic: 'python',
                durationSec: 45,
                status: 'live',
                customQuestions: [],
                leaderboard: [
                    { player: 'StormCoder', petName: 'Zephyr', petType: 'griffin', petStage: 3, score: 420, accuracy: 100, elapsedSec: 18, isReal: false },
                    { player: 'Alice_Coder', petName: 'Pyra', petType: 'dragon', petStage: 2, score: 340, accuracy: 80, elapsedSec: 23, isReal: false }
                ],
                createdAt: 'Earlier'
            }
        ]
    };
}

export const ClanNetwork = {
    getBroadcastChannel() {
        return liveBroadcast;
    },

    mergeHubs(base, incoming) {
        if (!base || !Array.isArray(base.clans) || base.clans.length === 0) return incoming;
        if (!incoming || !Array.isArray(incoming.clans) || incoming.clans.length === 0) return base;

        const clansMap = new Map();
        base.clans.forEach(c => { if (c && c.id) clansMap.set(c.id, { ...c, members: [...(c.members || [])] }); });
        incoming.clans.forEach(c => {
            if (!c || !c.id) return;
            if (!clansMap.has(c.id)) {
                clansMap.set(c.id, { ...c, members: [...(c.members || [])] });
            } else {
                const ex = clansMap.get(c.id);
                const members = Array.from(new Set([...(ex.members || []), ...(c.members || [])]));
                clansMap.set(c.id, {
                    ...ex,
                    ...c,
                    members,
                    clanXp: Math.max(ex.clanXp || 0, c.clanXp || 0),
                    questProgress: Math.max(ex.questProgress || 0, c.questProgress || 0)
                });
            }
        });

        const channels = {};
        const chKeys = new Set([...Object.keys(base.channels || {}), ...Object.keys(incoming.channels || {})]);
        chKeys.forEach(k => {
            const seen = new Map();
            [...(base.channels?.[k] || []), ...(incoming.channels?.[k] || [])].forEach(msg => {
                if (!msg) return;
                const mid = msg.id || `${msg.sender}:${msg.time}:${msg.text}`;
                if (!seen.has(mid)) seen.set(mid, msg);
            });
            channels[k] = Array.from(seen.values())
                .sort((a, b) => (a.ts || 0) - (b.ts || 0))
                .slice(-250);
        });

        const postsMap = new Map();
        [...(incoming.posts || []), ...(base.posts || [])].forEach(p => {
            if (!p || p.id == null) return;
            if (!postsMap.has(p.id)) {
                postsMap.set(p.id, { ...p, likedBy: [...(p.likedBy || [])], comments: [...(p.comments || [])] });
            } else {
                const cur = postsMap.get(p.id);
                const likedBy = Array.from(new Set([...(cur.likedBy || []), ...(p.likedBy || [])]));
                const cmSeen = new Set();
                const comments = [];
                [...(cur.comments || []), ...(p.comments || [])].forEach(cm => {
                    const sig = `${cm.author}:${cm.text}`;
                    if (!cmSeen.has(sig)) { cmSeen.add(sig); comments.push(cm); }
                });
                cur.likedBy = likedBy;
                cur.likes = Math.max(cur.likes || 0, p.likes || 0, likedBy.length);
                cur.comments = comments;
            }
        });
        const posts = Array.from(postsMap.values()).sort((a, b) => Number(b.id) - Number(a.id)).slice(0, 150);

        const gamesMap = new Map();
        (base.games || []).forEach(g => { if (g && g.id) gamesMap.set(g.id, { ...g, leaderboard: [...(g.leaderboard || [])] }); });
        (incoming.games || []).forEach(g => {
            if (!g || !g.id) return;
            if (!gamesMap.has(g.id)) {
                gamesMap.set(g.id, { ...g, leaderboard: [...(g.leaderboard || [])] });
            } else {
                const ex = gamesMap.get(g.id);
                const lbMap = new Map();
                [...(ex.leaderboard || []), ...(g.leaderboard || [])].forEach(row => {
                    if (!row || !row.player) return;
                    const prev = lbMap.get(row.player);
                    if (!prev || row.score > prev.score) lbMap.set(row.player, row);
                });
                gamesMap.set(g.id, {
                    ...ex,
                    ...g,
                    leaderboard: Array.from(lbMap.values()).sort((a, b) => b.score - a.score || a.elapsedSec - b.elapsedSec)
                });
            }
        });

        return {
            clans: Array.from(clansMap.values()),
            posts,
            channels,
            games: Array.from(gamesMap.values())
        };
    },

    getHub(activeUser, activePet) {
        try {
            const raw = localStorage.getItem(CLAN_HUB_STORAGE_KEY);
            if (raw) {
                const parsed = JSON.parse(raw);
                if (parsed && Array.isArray(parsed.clans) && parsed.clans.length > 0) {
                    if (!Array.isArray(parsed.games)) parsed.games = [];
                    if (!Array.isArray(parsed.posts)) parsed.posts = [];
                    if (!parsed.channels || typeof parsed.channels !== 'object') parsed.channels = {};
                    return parsed;
                }
            }
        } catch (_) {}
        const seed = buildInitialHub(activeUser, activePet);
        this.saveHub(seed, { skipRemote: true });
        return seed;
    },

    saveHub(hub, opts = {}) {
        try {
            localStorage.setItem(CLAN_HUB_STORAGE_KEY, JSON.stringify(hub));
            if (liveBroadcast && !opts.skipBroadcast) {
                liveBroadcast.postMessage({ type: 'hub_updated', ts: Date.now() });
            }
            if (!opts.skipRemote && (CloudAdapter.isEnabled() || CloudAdapter.getTransportMode() === 'server')) {
                CloudAdapter.pushClanHub(hub, (a, b) => this.mergeHubs(a, b)).then(merged => {
                    if (merged && Array.isArray(merged.clans)) {
                        try {
                            localStorage.setItem(CLAN_HUB_STORAGE_KEY, JSON.stringify(merged));
                        } catch (_) {}
                    }
                }).catch(() => {});
            }
        } catch (_) {}
    },

    async syncFromCloud(activeUser, activePet) {
        const mode = await CloudAdapter.detectServerTransport();
        const myName = this.getDisplayName(activeUser);
        if (mode !== 'local' && myName && myName !== 'You') {
            CloudAdapter.pushProfile(myName, { user: activeUser, pet: activePet }).catch(() => {});
        }
        if (mode !== 'local') {
            try {
                const remoteProfiles = await CloudAdapter.listRemoteProfiles();
                if (Array.isArray(remoteProfiles) && remoteProfiles.length > 0) {
                    localStorage.setItem(REMOTE_PLAYERS_KEY, JSON.stringify(remoteProfiles));
                }
            } catch (_) {}
            try {
                const remoteHub = await CloudAdapter.pullClanHub();
                const localHub = this.getHub(activeUser, activePet);
                if (remoteHub && Array.isArray(remoteHub.clans) && remoteHub.clans.length > 0) {
                    const merged = this.mergeHubs(localHub, remoteHub);
                    localStorage.setItem(CLAN_HUB_STORAGE_KEY, JSON.stringify(merged));
                    return { hub: merged, mode };
                } else if (localHub) {
                    await CloudAdapter.pushClanHub(localHub, (a, b) => this.mergeHubs(a, b));
                }
            } catch (_) {}
        }
        return { hub: this.getHub(activeUser, activePet), mode };
    },

    getDisplayName(user) {
        return user?.username && user.username !== 'LocalUser' ? user.username : (user?.name || 'You');
    },

    getAllMembers(currentUser, currentPet, opts = {}) {
        const myName = this.getDisplayName(currentUser);
        const realMap = new Map();
        const now = Date.now();

        realMap.set(myName.toLowerCase(), {
            name: myName,
            petName: currentPet?.name || 'Buddy',
            type: currentPet?.type || 'dragon',
            level: currentUser?.level || 1,
            accuracy: currentUser?.accuracy || 100,
            points: currentUser?.points || 0,
            stage: currentPet?.stage || 1,
            status: 'Online Now',
            color: '#10b981',
            isReal: true,
            isOnlineNow: true,
            isSelf: true
        });

        const addRealRecord = (uname, info) => {
            if (!uname || uname.toLowerCase() === 'admin' || realMap.has(uname.toLowerCase())) return;
            const lastSeen = Number(info.lastSeen || 0);
            const onlineNow = lastSeen > 0 && (now - lastSeen) < 120000;
            realMap.set(uname.toLowerCase(), {
                name: uname,
                petName: info.petName || 'Buddy',
                type: info.petType || 'kitsune',
                level: info.level || 1,
                accuracy: info.accuracy ?? 95,
                points: info.points || 0,
                stage: info.petStage || 1,
                status: onlineNow ? 'Online Now' : 'Real Player',
                color: onlineNow ? '#16a34a' : '#2563eb',
                isReal: true,
                isOnlineNow: onlineNow,
                isSelf: false
            });
        };

        try {
            const remoteRaw = localStorage.getItem(REMOTE_PLAYERS_KEY);
            if (remoteRaw) {
                const remotes = JSON.parse(remoteRaw);
                if (Array.isArray(remotes)) remotes.forEach(r => addRealRecord(r.username, r));
            }
        } catch (_) {}

        try {
            const db = ApiService.getDb();
            if (Array.isArray(db)) {
                db.forEach((acct) => {
                    const uState = acct?.state?.user || {};
                    const pState = acct?.state?.pet || {};
                    addRealRecord(acct?.username, {
                        petName: pState.name,
                        petType: pState.type,
                        petStage: pState.stage,
                        level: uState.level,
                        accuracy: uState.accuracy,
                        points: uState.points,
                        lastSeen: 0
                    });
                });
            }
        } catch (_) {}

        // Also include any custom DM friends stored on user profile
        if (Array.isArray(currentUser?.customDmFriends)) {
            currentUser.customDmFriends.forEach(fname => addRealRecord(fname, { petName: 'Companion', level: 1 }));
        }

        const combined = [...realMap.values()];
        if (opts.includeBots !== false) {
            SEEDED_NPCS.forEach((npc) => {
                if (!realMap.has(npc.name.toLowerCase())) combined.push(npc);
            });
        }
        return combined;
    },

    getDmKey(userA, userB) {
        const pair = [String(userA || 'You').trim(), String(userB || 'Buddy').trim()].sort((a, b) => a.localeCompare(b));
        return `dm:${pair[0]}::${pair[1]}`;
    },

    ensureClanMembership(hub, clanId, username) {
        const clan = hub.clans.find(c => c.id === clanId) || hub.clans[0];
        if (clan && !clan.members.includes(username)) {
            clan.members.push(username);
            this.saveHub(hub);
        }
        return clan;
    },

    createClan(hub, { name, emblem, motto, focusTopic, privacy, questTitle, creatorName }) {
        const cleanName = (name || '').trim().slice(0, 32);
        if (!cleanName) throw new Error('Please enter a Clan name.');
        const id = 'clan_' + cleanName.toLowerCase().replace(/[^a-z0-9]+/g, '_') + '_' + Date.now().toString(36).slice(-4);
        const inviteCode = createInviteCode();
        const newClan = {
            id,
            name: cleanName,
            emblem: emblem || '🔥',
            motto: (motto || 'Building & battling together!').trim(),
            focusTopic: focusTopic || 'All Languages',
            privacy: privacy === 'invite' ? 'invite' : 'public',
            founder: creatorName,
            inviteCode,
            members: [creatorName],
            clanXp: 100,
            questProgress: 0,
            questTitle: (questTitle || 'First 1000 Loops Sprint').trim(),
            createdAt: new Date().toISOString()
        };
        hub.clans.unshift(newClan);
        hub.channels[`${id}:general`] = [
            {
                id: `welcome_${Date.now()}`,
                ts: Date.now(),
                sender: creatorName,
                text: `🎉 Founded **${cleanName}** (${newClan.focusTopic} • Invite Code: \`${inviteCode}\`)! Share this code so real players can join & chat live!`,
                time: nowTimeLabel()
            }
        ];
        hub.channels[`${id}:study`] = [
            {
                id: `study_${Date.now() + 1}`,
                ts: Date.now() + 1,
                sender: creatorName,
                text: `Study channel for **${cleanName}** — share code snippets using \`backticks\`!`,
                time: nowTimeLabel()
            }
        ];
        hub.posts.unshift({
            id: Date.now(),
            clanId: id,
            author: creatorName,
            tag: 'Milestone',
            content: `🏰 Created a brand-new clan: **${cleanName}** ${emblem || '🔥'} (${newClan.focusTopic})! Join us with code \`${inviteCode}\`!`,
            likes: 1,
            likedBy: [creatorName],
            comments: [],
            time: 'Just now'
        });
        this.saveHub(hub);
        return newClan;
    },

    updateClanSettings(hub, clanId, actorName, { motto, questTitle, privacy, focusTopic }) {
        const clan = hub.clans.find(c => c.id === clanId);
        if (!clan) throw new Error('Clan not found.');
        if (clan.founder !== actorName) throw new Error('Only the Clan Leader can edit clan settings.');
        if (motto && motto.trim()) clan.motto = motto.trim();
        if (questTitle && questTitle.trim()) clan.questTitle = questTitle.trim();
        if (privacy) clan.privacy = privacy === 'invite' ? 'invite' : 'public';
        if (focusTopic) clan.focusTopic = focusTopic;
        this.saveHub(hub);
        return clan;
    },

    regenerateInviteCode(hub, clanId, actorName) {
        const clan = hub.clans.find(c => c.id === clanId);
        if (!clan || clan.founder !== actorName) return null;
        clan.inviteCode = createInviteCode();
        this.saveHub(hub);
        return clan.inviteCode;
    },

    joinClanByCode(hub, code, username) {
        const cleanCode = (code || '').trim().toUpperCase();
        const clan = hub.clans.find(c => c.inviteCode.toUpperCase() === cleanCode);
        if (!clan) throw new Error(`No clan found with invite code "${cleanCode}".`);
        if (!clan.members.includes(username)) {
            clan.members.push(username);
            if (!Array.isArray(hub.channels[`${clan.id}:general`])) hub.channels[`${clan.id}:general`] = [];
            hub.channels[`${clan.id}:general`].push({
                id: `join_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
                ts: Date.now(),
                sender: username,
                text: `👋 Just joined **${clan.name}** via invite code! Ready to chat & collaborate!`,
                time: nowTimeLabel()
            });
            this.saveHub(hub);
        }
        return clan;
    },

    contributeToClan(hub, clanId, username) {
        const clan = hub.clans.find(c => c.id === clanId);
        if (!clan) return null;
        clan.questProgress = Math.min(1000, (clan.questProgress || 0) + 50);
        clan.clanXp = (clan.clanXp || 0) + 50;
        if (clan.questProgress >= 1000) {
            clan.questProgress = 0;
            clan.clanXp += 250;
        }
        this.saveHub(hub);
        return clan;
    },

    addFeedPost(hub, { clanId, author, tag, content }) {
        const post = {
            id: Date.now() + Math.floor(Math.random() * 100),
            clanId,
            author,
            tag: tag || 'Update',
            content,
            likes: 0,
            likedBy: [],
            comments: [],
            time: 'Just now'
        };
        hub.posts.unshift(post);
        this.saveHub(hub);
        return post;
    },

    toggleLikePost(hub, postId, username) {
        const post = hub.posts.find(p => p.id === postId);
        if (!post) return false;
        if (!Array.isArray(post.likedBy)) post.likedBy = [];
        const idx = post.likedBy.indexOf(username);
        if (idx >= 0) {
            post.likedBy.splice(idx, 1);
            post.likes = Math.max(0, (post.likes || 1) - 1);
        } else {
            post.likedBy.push(username);
            post.likes = (post.likes || 0) + 1;
        }
        this.saveHub(hub);
        return idx < 0;
    },

    addPostComment(hub, postId, author, text) {
        const post = hub.posts.find(p => p.id === postId);
        if (!post || !text.trim()) return false;
        if (!Array.isArray(post.comments)) post.comments = [];
        post.comments.push({ author, text: text.trim() });
        this.saveHub(hub);
        return true;
    },

    sendMessage(hub, channelKey, sender, text, extra = {}) {
        if (!Array.isArray(hub.channels[channelKey])) hub.channels[channelKey] = [];
        const msg = {
            id: `msg_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
            ts: Date.now(),
            sender,
            petName: extra.petName || '',
            isBot: Boolean(extra.isBot),
            text: text.trim(),
            time: nowTimeLabel()
        };
        hub.channels[channelKey].push(msg);
        if (hub.channels[channelKey].length > 250) {
            hub.channels[channelKey] = hub.channels[channelKey].slice(-250);
        }
        this.saveHub(hub);
        return msg;
    },

    hostClanGame(hub, { clanId, hostName, title, gameType, topic, durationSec, customQuestions }) {
        const cleanTitle = (title || 'Clan Coding Showdown').trim();
        const game = {
            id: `game_${Date.now().toString(36)}`,
            clanId,
            title: cleanTitle,
            host: hostName,
            gameType: gameType || 'quiz',
            topic: topic || 'python',
            durationSec: Number(durationSec) || 45,
            status: 'live',
            customQuestions: Array.isArray(customQuestions) ? customQuestions : [],
            leaderboard: [],
            createdAt: nowTimeLabel()
        };
        hub.games.unshift(game);

        const modeLabel = game.gameType === 'sprint' ? 'Code Sprint WPM' : (game.gameType === 'bugs' ? 'Bug Hunter Blitz' : 'Speed Coding Quiz');
        this.sendMessage(hub, `${clanId}:general`, hostName, `🎮 Hosted a live Clan Game: **${cleanTitle}** (${modeLabel})! Jump into the **Clan Games** tab to play!`);
        this.addFeedPost(hub, {
            clanId,
            author: hostName,
            tag: 'Achievement',
            content: `🎮 **${hostName}** is hosting **${cleanTitle}** (*${modeLabel}*)! Play now to top the Clan Leaderboard!`
        });
        this.saveHub(hub);
        return game;
    },

    submitGameScore(hub, gameId, entry) {
        const game = hub.games.find(g => g.id === gameId);
        if (!game) return null;
        if (!Array.isArray(game.leaderboard)) game.leaderboard = [];
        const existing = game.leaderboard.find(e => e.player === entry.player);
        if (existing) {
            if (entry.score > existing.score || (entry.score === existing.score && entry.elapsedSec < existing.elapsedSec)) {
                Object.assign(existing, entry);
            }
        } else {
            game.leaderboard.push(entry);
        }
        game.leaderboard.sort((a, b) => b.score - a.score || a.elapsedSec - b.elapsedSec);
        const clan = hub.clans.find(c => c.id === game.clanId);
        if (clan) clan.clanXp = (clan.clanXp || 0) + 25;
        this.saveHub(hub);
        return game;
    },

    endHostedGame(hub, gameId, actorName) {
        const game = hub.games.find(g => g.id === gameId);
        if (!game) return null;
        game.status = 'ended';
        const top = game.leaderboard[0];
        if (top) {
            this.sendMessage(hub, `${game.clanId}:general`, actorName, `🏆 **${game.title}** finished! Winner: **${top.player}** (${top.score} pts, ${top.accuracy}% accuracy)!`);
        }
        this.saveHub(hub);
        return game;
    }
};

/* ==========================================================================
   ByteBuddy - Shared Multi-User Clan Network, Custom Clans & Hosted Clan Games
   Persists clans, posts, channels, real-user DMs, and hosted game leaderboards
   in localStorage (`bytebuddy_clan_hub_v1`) with cross-tab live storage sync.
   ========================================================================== */

import { ApiService } from '../../core/api.js';
import { CloudAdapter } from '../../core/CloudAdapter.js';

const CLAN_HUB_STORAGE_KEY = 'bytebuddy_clan_hub_v1';

const SEEDED_NPCS = [
    { name: 'Alice_Coder', petName: 'Pyra', type: 'dragon', level: 4, accuracy: 94, points: 280, stage: 2, status: 'Online', color: '#f97316', isReal: false },
    { name: 'Kira_JS', petName: 'Kitsu', type: 'kitsune', level: 3, accuracy: 88, points: 190, stage: 1, status: 'Online', color: '#a855f7', isReal: false },
    { name: 'NeuralDev', petName: 'Lumina', type: 'kirin', level: 6, accuracy: 92, points: 410, stage: 2, status: 'In Academy', color: '#10b981', isReal: false },
    { name: 'StormCoder', petName: 'Zephyr', type: 'griffin', level: 7, accuracy: 96, points: 580, stage: 3, status: 'In Arena', color: '#0ea5e9', isReal: false }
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
                content: `Protip for Python beginners: use \`sum(arr)\` or list comprehensions like \`[x * 2 for x in nums]\` for clean, fast code!`,
                likes: 8,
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
                { id: 'g1', sender: 'Alice_Coder', text: 'Hey clan! Just cleared the Loops quest in Python! 🔥', time: '10:12 AM' },
                { id: 'g2', sender: 'Kira_JS', text: `Nice!! Anyone hosting a Speed Quiz in Clan Games?`, time: '10:15 AM' },
                { id: 'g3', sender: 'StormCoder', text: `Welcome! You can chat with real players or host your own Clan Game anytime 👋`, time: '10:18 AM' }
            ],
            'clan_bits_bytes:study': [
                { id: 's1', sender: 'NeuralDev', text: 'Need help with Python dictionaries, JS arrow functions, or DSA? Ask right here!', time: '09:40 AM' },
                { id: 's2', sender: 'Alice_Coder', text: 'Remember in Python: equality is `==`, while JS strict equality is `===` 😊', time: '09:45 AM' }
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
        this.saveHub(seed);
        return seed;
    },

    saveHub(hub) {
        try {
            localStorage.setItem(CLAN_HUB_STORAGE_KEY, JSON.stringify(hub));
            if (CloudAdapter.isEnabled()) {
                CloudAdapter.pushClanHub(hub);
            }
        } catch (_) {}
    },

    async syncFromCloud(activeUser, activePet) {
        if (!CloudAdapter.isEnabled()) return null;
        const remote = await CloudAdapter.pullClanHub();
        if (remote && Array.isArray(remote.clans) && remote.clans.length > 0) {
            try {
                localStorage.setItem(CLAN_HUB_STORAGE_KEY, JSON.stringify(remote));
            } catch (_) {}
            return remote;
        }
        return this.getHub(activeUser, activePet);
    },

    getDisplayName(user) {
        return user?.username && user.username !== 'LocalUser' ? user.username : 'You';
    },

    /**
     * Collects all REAL users registered in local cloud DB + current active player,
     * paired with seeded NPC clanmates so solo testing & multi-account play both feel alive.
     */
    getAllMembers(currentUser, currentPet) {
        const myName = this.getDisplayName(currentUser);
        const realMap = new Map();

        // Add current player first
        realMap.set(myName.toLowerCase(), {
            name: myName,
            petName: currentPet?.name || 'Buddy',
            type: currentPet?.type || 'dragon',
            level: currentUser?.level || 1,
            accuracy: currentUser?.accuracy || 100,
            points: currentUser?.points || 0,
            stage: currentPet?.stage || 1,
            status: 'You (Online)',
            color: '#10b981',
            isReal: true,
            isSelf: true
        });

        try {
            const db = ApiService.getDb();
            if (Array.isArray(db)) {
                db.forEach((acct) => {
                    const uname = acct?.username;
                    if (!uname || uname.toLowerCase() === 'admin' || realMap.has(uname.toLowerCase())) return;
                    const uState = acct.state?.user || {};
                    const pState = acct.state?.pet || {};
                    realMap.set(uname.toLowerCase(), {
                        name: uname,
                        petName: pState.name || 'Buddy',
                        type: pState.type || 'kitsune',
                        level: uState.level || 1,
                        accuracy: uState.accuracy ?? 95,
                        points: uState.points || 0,
                        stage: pState.stage || 1,
                        status: 'Real Player',
                        color: '#2563eb',
                        isReal: true,
                        isSelf: false
                    });
                });
            }
        } catch (_) {}

        const combined = [...realMap.values()];
        SEEDED_NPCS.forEach((npc) => {
            if (!realMap.has(npc.name.toLowerCase())) {
                combined.push(npc);
            }
        });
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

    createClan(hub, { name, emblem, motto, creatorName }) {
        const cleanName = (name || '').trim().slice(0, 28);
        if (!cleanName) throw new Error('Please enter a Clan name.');
        const id = 'clan_' + cleanName.toLowerCase().replace(/[^a-z0-9]+/g, '_') + '_' + Date.now().toString(36).slice(-4);
        const inviteCode = createInviteCode();
        const newClan = {
            id,
            name: cleanName,
            emblem: emblem || '🔥',
            motto: (motto || 'Building & battling together!').trim(),
            founder: creatorName,
            inviteCode,
            members: [creatorName],
            clanXp: 100,
            questProgress: 0,
            questTitle: 'First 1000 Loops Sprint',
            createdAt: new Date().toISOString()
        };
        hub.clans.unshift(newClan);
        hub.channels[`${id}:general`] = [
            {
                id: `welcome_${Date.now()}`,
                sender: creatorName,
                text: `🎉 Founded **${cleanName}** (Invite Code: \`${inviteCode}\`)! Invite clanmates & let's host our first Clan Game!`,
                time: nowTimeLabel()
            }
        ];
        hub.channels[`${id}:study`] = [
            {
                id: `study_${Date.now()}`,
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
            content: `🏰 Created a brand-new clan: **${cleanName}** ${emblem || '🔥'}! Join us with code \`${inviteCode}\`!`,
            likes: 1,
            likedBy: [creatorName],
            comments: [],
            time: 'Just now'
        });
        this.saveHub(hub);
        return newClan;
    },

    joinClanByCode(hub, code, username) {
        const cleanCode = (code || '').trim().toUpperCase();
        const clan = hub.clans.find(c => c.inviteCode.toUpperCase() === cleanCode);
        if (!clan) throw new Error(`No clan found with invite code "${cleanCode}".`);
        if (!clan.members.includes(username)) {
            clan.members.push(username);
            if (!Array.isArray(hub.channels[`${clan.id}:general`])) hub.channels[`${clan.id}:general`] = [];
            hub.channels[`${clan.id}:general`].push({
                id: `join_${Date.now()}`,
                sender: username,
                text: `👋 Just joined **${clan.name}** via invite code! Ready to collaborate!`,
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

    sendMessage(hub, channelKey, sender, text) {
        if (!Array.isArray(hub.channels[channelKey])) {
            hub.channels[channelKey] = [];
        }
        hub.channels[channelKey].push({
            id: `msg_${Date.now()}_${Math.floor(Math.random() * 1000)}`,
            sender,
            text,
            time: nowTimeLabel()
        });
        this.saveHub(hub);
    },

    hostClanGame(hub, { clanId, hostName, title, gameType, topic, durationSec, customQuestions }) {
        const cleanTitle = (title || 'Clan Coding Showdown').trim().slice(0, 40);
        const game = {
            id: `game_${Date.now().toString(36)}`,
            clanId,
            title: cleanTitle,
            host: hostName,
            gameType: gameType || 'quiz', // 'quiz' | 'bugs' | 'sprint'
            topic: topic || 'python',
            durationSec: Number(durationSec) || 45,
            status: 'live',
            customQuestions: Array.isArray(customQuestions) ? customQuestions : [],
            leaderboard: [],
            createdAt: nowTimeLabel()
        };
        hub.games.unshift(game);

        // Announce hosted game cleanly in the clan's general chat & feed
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

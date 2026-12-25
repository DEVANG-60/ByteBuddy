/* ==========================================================================
   ByteBuddy - Light, Friendly & Gamified Command Dashboard Component
   ========================================================================== */

import { getPetSVG, getPetStageName, getPetMetadata } from '../companion/PetSVG.js';
import { getPetAbility } from '../companion/PetAbilities.js';
import { EmotionEngine, EMOTION_STATES } from '../companion/EmotionEngine.js';
import { ACHIEVEMENT_CATALOG, AchievementEngine } from '../../core/Achievements.js';
import { showMythicCodex } from '../companion/MythicCodex.js';

function esc(str) {
    if (typeof escapeHtml === 'function') return escapeHtml(String(str ?? ''));
    return String(str ?? '')
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#039;');
}

// Celebratory Evolution Portal Modal
function showEvolutionPortal(pet, stateManager) {
    const overlay = document.createElement('div');
    overlay.className = 'evolution-portal-overlay';
    overlay.style.cssText = `
        position: fixed;
        top: 0; left: 0; width: 100vw; height: 100vh;
        background: rgba(15, 23, 42, 0.65);
        backdrop-filter: blur(8px);
        display: flex; justify-content: center; align-items: center;
        z-index: 10000;
        animation: fadeIn 0.3s ease-out;
    `;

    const newStage = getPetStageName(pet.type, pet.stage);

    overlay.innerHTML = `
        <div class="evolution-portal-card" style="
            text-align: center;
            padding: 2.8rem 2.2rem;
            max-width: 480px;
            width: 92%;
            border-radius: var(--radius-xl);
            background: #ffffff;
            border: 2px solid var(--accent-amber);
            box-shadow: 0 20px 40px rgba(245, 158, 11, 0.25), var(--shadow-lg);
            animation: scaleUp 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275);
        ">
            <div style="display:inline-block; background: var(--accent-amber-light); color: var(--accent-amber-dark); font-weight: 800; font-size: 0.85rem; padding: 4px 14px; border-radius: var(--radius-full); margin-bottom: 0.8rem; text-transform: uppercase;">
                ✨ Mythological Metamorphosis ✨
            </div>
            <h1 style="font-family: var(--font-header); color: var(--text-main); font-size: 2rem; margin-bottom: 0.4rem;">
                ${esc(pet.name)} has Evolved!
            </h1>
            <p style="color: var(--text-muted); font-size: 0.92rem; margin-bottom: 1.8rem;">
                Your dedication to coding has awakened greater mythological power!
            </p>

            <div style="display: flex; justify-content: center; align-items: center; gap: 18px; margin-bottom: 1.8rem; background: var(--bg-surface-soft); padding: 1.2rem; border-radius: var(--radius-lg); border: 1px solid var(--border-color);">
                <div style="opacity: 0.55; width: 90px; height: 90px;">
                    ${getPetSVG(pet.type, Math.max(pet.stage - 1, 1), 'bored')}
                </div>
                <div style="font-size: 1.6rem; color: var(--accent-amber);"><i class="fa-solid fa-angles-right"></i></div>
                <div style="width: 130px; height: 130px; filter: drop-shadow(0 6px 12px rgba(245, 158, 11, 0.3));">
                    ${getPetSVG(pet.type, pet.stage, 'happy')}
                </div>
            </div>

            <h3 style="font-family: var(--font-header); color: var(--text-main); font-size: 1.35rem; margin-bottom: 0.3rem;">
                ${esc(newStage)}
            </h3>
            <p style="color: var(--accent-green-dark); font-weight: 800; font-size: 0.95rem; margin-bottom: 1.8rem;">
                <i class="fa-solid fa-sparkles"></i> Unlocked new celestial aura &amp; battle potency!
            </p>

            <button class="btn-primary" id="close-portal-btn" style="width: 100%; padding: 12px; font-size: 1.05rem;">
                Celebrate &amp; Continue Adventure! 🌟
            </button>
        </div>
    `;

    overlay.querySelector('#close-portal-btn').addEventListener('click', () => {
        overlay.remove();
        stateManager.navigate('dashboard');
    });

    document.body.appendChild(overlay);
}

// Mythic Bakery Cooking Minigame
function showCookingMatrix(pet, stateManager, onComplete) {
    const overlay = document.createElement('div');
    overlay.className = 'cooking-matrix-overlay';
    overlay.style.cssText = `
        position: fixed;
        top: 0; left: 0; width: 100vw; height: 100vh;
        background: rgba(15, 23, 42, 0.6);
        backdrop-filter: blur(6px);
        display: flex; justify-content: center; align-items: center;
        z-index: 10000;
    `;

    const challenges = [
        { lang: 'Python', snip: "treats = ['star_berry', 'mana_biscuit']", desc: 'Prepare a delicious Python list of mythical snacks.' },
        { lang: 'JavaScript', snip: "const snack = { power: 100, mood: 'happy' };", desc: 'Bake a JavaScript object treat for your companion.' },
        { lang: 'Python', snip: "def bake_treat(): return 'Warm Cookie'", desc: 'Define a function to bake fresh treats.' },
        { lang: 'JavaScript', snip: "pet.feed('crystal_nectar');", desc: 'Call the feeding method to restore energy.' }
    ];
    const chal = challenges[Math.floor(Math.random() * challenges.length)];

    overlay.innerHTML = `
        <div class="cooking-matrix-card" style="
            padding: 2.2rem 2rem;
            max-width: 480px;
            width: 92%;
            border-radius: var(--radius-xl);
            background: #ffffff;
            border: 2px solid var(--accent-amber);
            box-shadow: var(--shadow-lg);
        ">
            <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom: 0.8rem;">
                <h2 style="font-family: var(--font-header); color: var(--text-main); font-size: 1.4rem; display:flex; align-items:center; gap: 8px;">
                    <i class="fa-solid fa-cookie-bite" style="color: var(--accent-amber);"></i> Mythic Code Bakery
                </h2>
                <span style="background: var(--accent-amber-light); color: var(--accent-amber-dark); font-weight: 800; font-size: 0.78rem; padding: 3px 10px; border-radius: var(--radius-full);">${chal.lang}</span>
            </div>

            <p style="color: var(--text-muted); font-size: 0.88rem; margin-bottom: 1.2rem;">
                Bake snacks for <strong>${esc(pet.name)}</strong> by typing the code snippet exactly.
            </p>

            <div style="background: var(--bg-surface-soft); border: 1px solid var(--border-color); border-radius: var(--radius-md); padding: 1rem; margin-bottom: 1.2rem;">
                <div style="font-size: 0.85rem; color: var(--text-body); font-weight: 600; margin-bottom: 8px;">
                    ${esc(chal.desc)}
                </div>
                <div style="font-family: var(--font-code); background: #ffffff; padding: 10px 14px; border-radius: 6px; color: var(--accent-green-dark); font-size: 0.95rem; font-weight: 600; border: 1px solid var(--border-color); user-select: all;">
                    ${esc(chal.snip)}
                </div>
            </div>

            <div style="margin-bottom: 1.5rem;">
                <label style="display: block; font-size: 0.82rem; color: var(--text-muted); margin-bottom: 6px; font-weight: 700;">TYPE SNIPPET EXACTLY:</label>
                <input type="text" id="matrix-input" placeholder="Type here..." style="
                    width: 100%;
                    background: #ffffff;
                    border: 2px solid var(--border-color);
                    border-radius: var(--radius-md);
                    padding: 10px 14px;
                    color: var(--text-main);
                    font-family: var(--font-code);
                    font-size: 0.95rem;
                    outline: none;
                    box-sizing: border-box;
                " autocomplete="off" autofocus>
                <div id="matrix-error" style="color: var(--color-danger); font-size: 0.8rem; margin-top: 6px; display: none; font-weight: 600;">
                    Syntax mismatch! Double-check spacing, quotes, and punctuation.
                </div>
            </div>

            <div style="display: flex; gap: 12px;">
                <button class="btn-secondary" id="matrix-abort-btn" style="flex: 1; padding: 10px;">Cancel</button>
                <button class="btn-primary" id="matrix-bake-btn" style="flex: 1; padding: 10px; background: var(--accent-amber); border-color: var(--accent-amber-dark); border-bottom-color: var(--accent-amber-dark);">Bake &amp; Feed 🍪</button>
            </div>
        </div>
    `;

    const input = overlay.querySelector('#matrix-input');
    const errorMsg = overlay.querySelector('#matrix-error');
    const bakeBtn = overlay.querySelector('#matrix-bake-btn');
    const abortBtn = overlay.querySelector('#matrix-abort-btn');

    const handleBake = () => {
        const userVal = input.value.trim();
        if (userVal === chal.snip) {
            overlay.remove();
            onComplete();
        } else {
            errorMsg.style.display = 'block';
            input.style.borderColor = 'var(--color-danger)';
        }
    };

    bakeBtn.addEventListener('click', handleBake);
    input.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') handleBake();
    });
    abortBtn.addEventListener('click', () => {
        overlay.remove();
        stateManager.showToast('Snack baking canceled.', 'info');
    });

    document.body.appendChild(overlay);
    setTimeout(() => { if (typeof input.focus === 'function') input.focus(); }, 100);
}

export function renderDashboard(container, stateManager) {
    const { user, pet } = stateManager.state;

    // Ensure expected defaults cleanly for older localStorage snapshots
    if (!Array.isArray(user.completedLessons)) user.completedLessons = [];
    if (!Array.isArray(user.completedChallenges)) user.completedChallenges = [];
    if (!Array.isArray(user.missions)) user.missions = [];
    if (!Array.isArray(user.weeklyActivity) || user.weeklyActivity.length !== 7) {
        user.weeklyActivity = [1, 2, 1, 3, 2, 0, 1];
    }

    const todayKey = new Date().toISOString().slice(0, 10);
    const DAILY_CHEST_REWARDS = [
        { day: 1, label: 'Day 1', rewardText: '+25 XP', xp: 25, pts: 15, bond: 5, icon: '🌟' },
        { day: 2, label: 'Day 2', rewardText: '+30 XP', xp: 30, pts: 20, bond: 10, icon: '🍪' },
        { day: 3, label: 'Day 3', rewardText: '+40 XP', xp: 40, pts: 25, bond: 10, icon: '⚡' },
        { day: 4, label: 'Day 4', rewardText: '+45 XP', xp: 45, pts: 30, bond: 12, icon: '🔮' },
        { day: 5, label: 'Day 5', rewardText: '+55 XP', xp: 55, pts: 35, bond: 15, icon: '💎' },
        { day: 6, label: 'Day 6', rewardText: '+70 XP', xp: 70, pts: 45, bond: 15, icon: '🔥' },
        { day: 7, label: 'Day 7', rewardText: 'Jackpot!', xp: 100, pts: 75, bond: 25, icon: '👑' }
    ];

    const DAILY_BRAIN_BYTES = [
        {
            id: 'bb_1',
            lang: 'Python',
            prompt: 'What does `len({1, 2, 2, 3, 3})` output?',
            opts: ['5', '3', '2', 'Error'],
            ans: 1,
            explain: 'Curly-brace `{1, 2, 2, 3, 3}` is a Python set, which keeps only unique items `{1, 2, 3}` (length 3)!'
        },
        {
            id: 'bb_2',
            lang: 'JavaScript',
            prompt: 'What does `[10, 20, 30].filter(n => n > 15).length` return?',
            opts: ['1', '2', '3', '20'],
            ans: 1,
            explain: '`.filter(n => n > 15)` keeps `[20, 30]`, so its `.length` is `2`!'
        },
        {
            id: 'bb_3',
            lang: 'SQL',
            prompt: 'Which SQL clause filters groups AFTER `GROUP BY`?',
            opts: ['WHERE', 'HAVING', 'ORDER BY', 'DISTINCT'],
            ans: 1,
            explain: '`WHERE` filters rows before grouping; `HAVING` filters grouped aggregates afterward!'
        }
    ];

    const SPIN_PRIZES = [
        { label: '+40 Bonus XP', icon: '⚡', xp: 40, pts: 10, bond: 0, heal: 0 },
        { label: '+45 Care Coins', icon: '🪙', xp: 10, pts: 45, bond: 0, heal: 0 },
        { label: '+20 Pet Bond', icon: '💖', xp: 15, pts: 15, bond: 20, heal: 0 },
        { label: 'Golden Feast (+25 HP/Mood)', icon: '🍪', xp: 15, pts: 15, bond: 10, heal: 25 },
        { label: 'Jackpot +75 Mega XP', icon: '👑', xp: 75, pts: 35, bond: 10, heal: 0 }
    ];

    let showSpinModal = false;
    let lastSpinPrize = null;
    let selectedFocusVibe = user.dailyFocusVibe || 'learn';

    // Check for pending evolution milestone
    if (pet.pendingEvolution) {
        pet.pendingEvolution = false;
        stateManager.saveState();
        showEvolutionPortal(pet, stateManager);
    }

    const displayName = (user.username && user.username !== 'Guest' && user.username !== 'LocalUser')
        ? user.username
        : (user.name || 'Coder');

    const stageLabelName = getPetStageName(pet.type, pet.stage);
    const meta = getPetMetadata(pet.type);

    // Dynamic Emotion & Bond Calculation
    let petMood = EmotionEngine.computeEmotion(pet);
    const bondInfo = EmotionEngine.getBondInfo(pet.bond || 0);

    let activeAction = pet.action || 'idle';
    if (pet.health < 40 && activeAction === 'idle') {
        activeAction = 'hurt';
    }

    let dynamicQuote = EmotionEngine.getVoiceQuote(pet.type, petMood, {
        name: displayName,
        stage: pet.stage,
        bondLevel: bondInfo.level
    });

    let trophyFilter = 'all'; // 'all', 'unlocked', 'locked'

    function getTimeGreeting() {
        const hr = new Date().getHours();
        if (hr < 12) return 'Good morning';
        if (hr < 17) return 'Good afternoon';
        return 'Good evening';
    }

    function refreshDailyQuests() {
        const questPool = [
            { id: 1, text: 'Feed your coding companion', reward: 20, done: false },
            { id: 2, text: 'Resolve a Syntax Bug in Workspace', reward: 30, done: false },
            { id: 3, text: 'Complete an Academy coding module', reward: 40, done: false },
            { id: 4, text: 'Visit a Play Area scene in Sanctuary', reward: 25, done: false },
            { id: 5, text: 'Challenge a Bug Boss in Battle Zone', reward: 50, done: false }
        ];
        // Pick 3 rotating quests cleanly
        const shifted = [...questPool.sort(() => Math.random() - 0.5)].slice(0, 3);
        user.missions = shifted;
        stateManager.saveState();
        stateManager.showToast('Fresh Daily Quests generated! 🎯', 'info');
        render();
    }

    function render() {
        container.innerHTML = '';

        // Compute Live Progression Metrics
        const lessonsDone = user.completedLessons.length;
        const challengesDone = user.completedChallenges.length;
        const totalMilestonesCleared = lessonsDone + challengesDone;
        const xpPct = Math.min(100, Math.round(((user.xp || 0) / Math.max(1, user.xpNeeded || 100)) * 100));

        // 0. TOP HERO COMMAND STRIP
        const heroBar = document.createElement('div');
        heroBar.className = 'dashboard-hero-bar glass-panel';
        heroBar.innerHTML = `
            <div class="hero-welcome-col">
                <div class="hero-eyebrow-row">
                    <span class="hero-tier-badge"><i class="fa-solid fa-shield-halved"></i> ${esc(user.tier || 'Beginner')} Path</span>
                    <span class="hero-streak-pill"><i class="fa-solid fa-fire"></i> ${user.streak || 1}-Day Streak</span>
                </div>
                <h2 class="hero-greeting-title">${getTimeGreeting()}, ${esc(displayName)}! 👋</h2>
                <div class="hero-xp-track-row">
                    <span class="hero-lvl-label">Lv. ${user.level || 1} Coder</span>
                    <div class="hero-xp-bar-bg">
                        <div class="hero-xp-bar-fill" style="width:${xpPct}%;"></div>
                    </div>
                    <span class="hero-xp-nums">${user.xp || 0} / ${user.xpNeeded || 100} XP</span>
                </div>
            </div>
            <div class="hero-quick-nav">
                <button type="button" class="hero-jump-chip" data-route="academy">
                    <i class="fa-solid fa-graduation-cap" style="color:var(--accent-purple);"></i> Academy (120)
                </button>
                <button type="button" class="hero-jump-chip" data-route="workspace">
                    <i class="fa-solid fa-terminal" style="color:var(--accent-cyan);"></i> Workspace
                </button>
                <button type="button" class="hero-jump-chip" data-route="arena">
                    <i class="fa-solid fa-bolt" style="color:var(--accent-coral);"></i> Battle Zone
                </button>
                <button type="button" class="hero-jump-chip" data-route="room">
                    <i class="fa-solid fa-paw" style="color:var(--accent-green);"></i> Pet Sanctuary
                </button>
                <button type="button" class="hero-jump-chip" data-route="projects">
                    <i class="fa-solid fa-laptop-code" style="color:var(--accent-amber-dark);"></i> Project Studio
                </button>
            </div>
        `;
        heroBar.querySelectorAll('.hero-jump-chip').forEach(btn => {
            btn.addEventListener('click', () => {
                const route = btn.getAttribute('data-route');
                if (route) stateManager.navigate(route);
            });
        });
        container.appendChild(heroBar);

        const grid = document.createElement('div');
        grid.className = 'dashboard-grid';

        // 1. LEFT COLUMN: Mythological Pet Profile & Care
        const petCard = document.createElement('div');
        petCard.className = 'dashboard-pet-card glass-panel';

        petCard.innerHTML = `
            <div style="display:flex; justify-content:space-between; align-items:center; width:100%; margin-bottom: 0.6rem; gap:6px; flex-wrap:wrap;">
                <div style="background: ${meta.bgGlow}; color: ${meta.themeColor}; font-weight: 800; font-size: 0.75rem; padding: 4px 12px; border-radius: var(--radius-full); text-transform: uppercase;">
                    ${meta.badge} &bull; ${meta.mythology}
                </div>
                <div class="bond-meter-widget" title="Friendship Tier: ${bondInfo.title} (${bondInfo.perk})">
                    <span class="bond-icon"><i class="fa-solid ${bondInfo.icon}"></i></span>
                    <span class="bond-title">${bondInfo.title} (Lv.${bondInfo.level})</span>
                    <div class="bond-bar-bg">
                        <div class="bond-bar-fill" style="width: ${bondInfo.progressPct}%;"></div>
                    </div>
                </div>
            </div>

            <h2 style="font-family: var(--font-header); font-size: 1.6rem; color: var(--text-main); margin-bottom: 0.1rem;">
                ${esc(pet.name)}
            </h2>
            <div style="display:flex; align-items:center; gap: 8px; flex-wrap:wrap; justify-content:center; margin-bottom: 0.35rem;">
                <span style="color: var(--text-muted); font-size: 0.84rem; font-weight: 700; text-transform: uppercase; letter-spacing: 0.4px;">
                    Lv. ${pet.level} &bull; Stage ${pet.stage}: ${esc(stageLabelName)}
                </span>
                <span class="emotion-badge-pill" style="font-size: 0.74rem; padding: 2px 9px;">
                    <span>Mood:</span>
                    <strong style="color: ${meta.themeColor};">${petMood.toUpperCase()}</strong>
                </span>
            </div>
            <div style="font-size: 0.74rem; font-weight: 700; color: var(--text-muted); margin-bottom: 0.3rem;">
                <i class="fa-solid fa-sparkles" style="color:${meta.themeColor};"></i> Element: ${esc(meta.element)} &bull; ${esc(bondInfo.perk)}
            </div>
        `;

        // Mythological Companion Display with Interactive Speech Balloon
        const display = document.createElement('div');
        display.className = 'pet-display';
        display.style.cssText = 'position: relative; width: 250px; height: 250px; margin: 0.7rem auto; display: flex; align-items: center; justify-content: center;';

        const balloon = document.createElement('div');
        balloon.className = 'pet-speech-balloon';
        balloon.id = 'pet-voice-balloon';
        balloon.title = 'Click to hear another thought!';
        balloon.innerHTML = `
            <i class="fa-solid fa-comment-dots" style="color: ${meta.themeColor}; margin-right: 5px;"></i>
            ${esc(dynamicQuote)}
        `;
        balloon.addEventListener('click', (e) => {
            e.stopPropagation();
            dynamicQuote = EmotionEngine.getVoiceQuote(pet.type, petMood, {
                name: displayName,
                stage: pet.stage,
                bondLevel: bondInfo.level
            });
            balloon.innerHTML = `
                <i class="fa-solid fa-comment-dots" style="color: ${meta.themeColor}; margin-right: 5px;"></i>
                ${esc(dynamicQuote)}
            `;
            const svgEl = display.querySelector('.pet-main-svg');
            if (svgEl) {
                svgEl.classList.remove('anim-pet-purr');
                svgEl.classList.add('anim-pet-purr');
            }
        });
        display.appendChild(balloon);

        const svgWrapper = document.createElement('div');
        svgWrapper.id = 'pet-svg-wrapper';
        svgWrapper.className = 'pet-main-svg';
        svgWrapper.style.cssText = 'cursor: pointer; width: 100%; height: 100%; display: flex; align-items: center; justify-content: center;';
        svgWrapper.title = `Click to cuddle & pet ${esc(pet.name)}!`;
        svgWrapper.innerHTML = getPetSVG(pet.type, pet.stage, petMood, activeAction);

        svgWrapper.addEventListener('click', () => {
            const res = EmotionEngine.addBond(stateManager, 10);
            pet.mood = Math.min(pet.mood + 10, 100);
            stateManager.saveState();
            dynamicQuote = EmotionEngine.getVoiceQuote(pet.type, EMOTION_STATES.AFFECTIONATE, {
                name: displayName,
                stage: pet.stage,
                bondLevel: res.info.level
            });
            balloon.innerHTML = `
                <i class="fa-solid fa-comment-dots" style="color: ${meta.themeColor}; margin-right: 5px;"></i>
                ${esc(dynamicQuote)}
            `;
            stateManager.showToast(`🐾 ${pet.name} purrs with warm affection! (+10 Bond)`, 'success');
            svgWrapper.classList.remove('anim-pet-purr');
            svgWrapper.classList.add('anim-pet-purr');
        });

        display.appendChild(svgWrapper);
        petCard.appendChild(display);

        // Pet Care Actions Panel
        const actions = document.createElement('div');
        actions.className = 'pet-actions';

        if (activeAction === 'sleeping') {
            const wakeBtn = document.createElement('button');
            wakeBtn.className = 'btn-primary';
            wakeBtn.style.width = '100%';
            wakeBtn.innerHTML = `<i class="fa-solid fa-sun"></i> Wake Up ${esc(pet.name)}`;
            wakeBtn.addEventListener('click', () => {
                pet.action = 'idle';
                stateManager.saveState();
                render();
            });
            actions.appendChild(wakeBtn);
        } else {
            const buttons = [
                { id: 'cuddle', icon: 'fa-heart', text: 'Cuddle', desc: 'Pet companion (+10 Bond & Happiness)' },
                { id: 'feed', icon: 'fa-cookie-bite', text: 'Feed', desc: 'Bake treats (Health +15, Energy -5, +10 Bond)' },
                { id: 'play', icon: 'fa-gamepad', text: 'Play', desc: 'Play with pet (Mood +15, Energy -10, +5 Bond)' },
                { id: 'train', icon: 'fa-dumbbell', text: 'Train', desc: 'Train algorithm (XP +15, Energy -15)' },
                { id: 'rest', icon: 'fa-bed', text: 'Nap', desc: 'Restore full energy & health' }
            ];

            buttons.forEach(b => {
                const btn = document.createElement('button');
                btn.className = 'action-btn';
                btn.innerHTML = `
                    <i class="fa-solid ${b.icon}"></i>
                    <span>${b.text}</span>
                `;
                btn.title = b.desc;
                btn.addEventListener('click', () => handlePetAction(b.id));
                actions.appendChild(btn);
            });
        }
        petCard.appendChild(actions);

        // Stats Bars
        const bars = document.createElement('div');
        bars.className = 'pet-stats-bars';

        const statsList = [
            { label: 'Health', value: pet.health, class: 'bar-health' },
            { label: 'Energy', value: pet.energy, class: 'bar-energy' },
            { label: 'Mood', value: pet.mood, class: 'bar-mood' },
            { label: 'Evolution Progress', value: pet.xp, needed: pet.xpNeeded, class: 'bar-xp' }
        ];

        statsList.forEach(s => {
            const row = document.createElement('div');
            row.className = 'stat-row';

            const pct = s.needed ? Math.floor((s.value / s.needed) * 100) : s.value;
            const displayVal = s.needed ? `${s.value} / ${s.needed} XP` : `${s.value}%`;

            row.innerHTML = `
                <div class="stat-row-label">
                    <span>${s.label}</span>
                    <span style="color: var(--text-main); font-weight: 800;">${displayVal}</span>
                </div>
                <div class="bar-outer">
                    <div class="bar-inner ${s.class}" style="width: ${Math.min(pct, 100)}%"></div>
                </div>
            `;
            bars.appendChild(row);
        });
        petCard.appendChild(bars);

        const petAbility = getPetAbility(pet.type);
        const abilityBanner = document.createElement('div');
        abilityBanner.className = 'dashboard-ability-card';
        abilityBanner.style.cssText = `background:${petAbility.bgGlow}; border:1.5px solid ${petAbility.borderColor};`;
        abilityBanner.innerHTML = `
            <div class="dashboard-ability-head">
                <span style="color:${petAbility.color}; font-weight:800; font-size:0.8rem;">
                    <i class="fa-solid ${petAbility.icon}"></i> ${esc(petAbility.name)}
                </span>
                <span class="dashboard-ability-tag">${esc(petAbility.badge)}</span>
            </div>
            <p>${esc(petAbility.workspaceDesc)}</p>
        `;
        petCard.appendChild(abilityBanner);

        const petFooterCtrls = document.createElement('div');
        petFooterCtrls.style.cssText = 'display: grid; grid-template-columns: 1fr 1fr; gap: 8px; width: 100%; margin-top: 0.9rem;';

        const codexBtn = document.createElement('button');
        codexBtn.className = 'btn-secondary';
        codexBtn.id = 'open-codex-btn';
        codexBtn.style.cssText = 'padding: 9px 10px; font-size: 0.8rem; display: flex; align-items: center; justify-content: center; gap: 6px; border-color: #ddd6fe; color: var(--accent-purple-dark); background: #faf5ff;';
        codexBtn.innerHTML = `<i class="fa-solid fa-book-sparkles"></i> Mythic Codex`;
        codexBtn.addEventListener('click', () => showMythicCodex(stateManager));

        const sanctuaryBtn = document.createElement('button');
        sanctuaryBtn.className = 'btn-primary';
        sanctuaryBtn.id = 'enter-sanctuary-btn';
        sanctuaryBtn.style.cssText = 'padding: 9px 10px; font-size: 0.8rem; display: flex; align-items: center; justify-content: center; gap: 6px;';
        sanctuaryBtn.innerHTML = `<i class="fa-solid fa-paw"></i> Visit Pet Room`;
        sanctuaryBtn.addEventListener('click', () => stateManager.navigate('room'));

        petFooterCtrls.appendChild(codexBtn);
        petFooterCtrls.appendChild(sanctuaryBtn);
        petCard.appendChild(petFooterCtrls);

        grid.appendChild(petCard);

        // 2. RIGHT COLUMN: Gamified Learning Hub
        const mainContent = document.createElement('div');
        mainContent.className = 'dashboard-main-content';

        // Adaptive AI Intelligence Alert Banner
        const adAlert = document.createElement('div');
        adAlert.className = 'adaptive-intelligence-alert';

        let alertIcon = 'fa-wand-magic-sparkles';
        let alertTitle = 'Adaptive Companion Calibrated';
        let alertText = `${esc(pet.name)} is energized and ready to tackle Academy modules or Workspace challenges with you!`;

        if (pet.energy < 25) {
            alertIcon = 'fa-battery-quarter';
            alertTitle = 'Companion Needs Rest';
            alertText = `${esc(pet.name)} is feeling tired. Tap 'Nap' or visit the Cozy Gazebo in the Sanctuary to recharge!`;
        } else if (totalMilestonesCleared === 0) {
            alertIcon = 'fa-compass';
            alertTitle = 'Ready to Launch Your Journey!';
            alertText = `Start Module 1.1 in Coding Academy or solve your first Sandbox Quest in the Workspace!`;
        } else if (user.streak >= 3) {
            alertIcon = 'fa-fire';
            alertTitle = `${user.streak}-Day Coding Streak! 🔥`;
            alertText = `Momentum looks strong (${lessonsDone} modules & ${challengesDone} quests cleared). Keep feeding ${esc(pet.name)}'s core!`;
        }

        adAlert.innerHTML = `
            <i class="fa-solid ${alertIcon}"></i>
            <div class="adaptive-alert-info">
                <h4>${alertTitle}</h4>
                <p>${alertText}</p>
            </div>
        `;
        mainContent.appendChild(adAlert);

        // Dynamic Learning Path Node Section (Computed from live Academy + Quest progress!)
        const milestoneDefinitions = [
            { id: 1, label: 'Foundations', icon: 'fa-leaf', threshold: 0, route: 'academy' },
            { id: 2, label: 'Loop Logic', icon: 'fa-rotate', threshold: 2, route: 'workspace' },
            { id: 3, label: 'Data & Arrays', icon: 'fa-layer-group', threshold: 5, route: 'academy' },
            { id: 4, label: 'Problem Solver', icon: 'fa-code', threshold: 9, route: 'workspace' },
            { id: 5, label: 'Arena Sovereign', icon: 'fa-crown', threshold: 14, route: 'arena' }
        ];

        let activeAssigned = false;
        const nodes = milestoneDefinitions.map(m => {
            if (totalMilestonesCleared > m.threshold) {
                return { ...m, status: 'completed' };
            }
            if (!activeAssigned) {
                activeAssigned = true;
                return { ...m, status: 'active' };
            }
            return { ...m, status: 'locked' };
        });

        const completedNodeCount = nodes.filter(n => n.status === 'completed').length;
        const lineProgressX = 50 + Math.min(4, completedNodeCount) * 150;

        const nodeSection = document.createElement('div');
        nodeSection.className = 'learning-path-section glass-panel';
        nodeSection.innerHTML = `
            <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:10px; margin-bottom: 0.9rem;">
                <div>
                    <h3 class="section-header-title" style="margin-bottom:2px;">
                        <i class="fa-solid fa-map-location-dot" style="color: var(--accent-green);"></i> Active Quest Track: <span style="color: var(--accent-green-dark);">${user.goal === 'career' ? 'Software Engineering Path' : user.goal === 'hobby' ? 'Creative Web Path' : 'Core CS & Logic Path'}</span>
                    </h3>
                    <div style="font-size:0.78rem; font-weight:700; color:var(--text-muted);">
                        ${lessonsDone}/120 Academy Modules &bull; ${challengesDone} Quests Cleared &bull; ${user.arenaWins || 0} Arena Wins
                    </div>
                </div>
                <button class="btn-primary" id="open-workspace-btn" style="padding: 7px 14px; font-size: 0.82rem;">
                    Launch Code Workspace <i class="fa-solid fa-code"></i>
                </button>
            </div>
        `;

        const mapContainer = document.createElement('div');
        mapContainer.className = 'learning-map-container';
        mapContainer.innerHTML = `
            <svg class="map-node-line-svg">
                <line x1="50" y1="5" x2="650" y2="5" stroke="#cbd5e1" stroke-width="4" stroke-dasharray="6,6" />
                <line x1="50" y1="5" x2="${lineProgressX}" y2="5" stroke="var(--accent-green)" stroke-width="4" />
            </svg>
        `;

        nodes.forEach((n, idx) => {
            const nodeEl = document.createElement('div');
            nodeEl.className = `learning-node ${n.status}`;
            nodeEl.title = `${n.label} (${n.status})`;
            nodeEl.innerHTML = `
                <i class="fa-solid ${n.icon}"></i>
                <div class="node-label">${n.label}</div>
            `;
            nodeEl.addEventListener('click', () => {
                if (n.status === 'locked') {
                    stateManager.showToast(`Reach ${n.threshold} cleared modules/quests to unlock ${n.label}!`, 'warning');
                } else if (n.status === 'active') {
                    stateManager.navigate(n.route);
                } else {
                    stateManager.showToast(`Milestone "${n.label}" mastered! Opening review track.`, 'success');
                    stateManager.navigate(n.route);
                }
            });
            mapContainer.appendChild(nodeEl);
        });

        nodeSection.appendChild(mapContainer);
        nodeSection.querySelector('#open-workspace-btn').addEventListener('click', () => {
            stateManager.navigate('workspace');
        });
        mainContent.appendChild(nodeSection);

        // Weekly Activity + Daily Retention Strip (7-Day Chest + Lucky Spin + 60s Brain Byte)
        const checkInDay = Math.min(7, Math.max(1, Number(user.dailyCheckInDay || 1)));
        const alreadyClaimedToday = user.lastDailyClaimDate === todayKey;
        const alreadySpunToday = user.lastSpinDate === todayKey;
        const brainSolvedToday = user.lastBrainByteDate === todayKey;
        const dayIndex = new Date().getDate() % DAILY_BRAIN_BYTES.length;
        const dailyByte = DAILY_BRAIN_BYTES[dayIndex];

        const retentionRow = document.createElement('div');
        retentionRow.className = 'dashboard-retention-grid';

        const checkInCard = document.createElement('div');
        checkInCard.className = 'dashboard-panel glass-panel retention-card';
        checkInCard.id = 'daily-checkin-card';
        checkInCard.innerHTML = `
            <div class="ret-card-head">
                <div>
                    <h3 class="section-header-title" style="margin-bottom:2px;"><i class="fa-solid fa-gift" style="color:#f59e0b;"></i> 7-Day Streak Vault</h3>
                    <span class="ret-sub">Come back daily to unlock Day 7 Mythic Jackpot!</span>
                </div>
                <div class="ret-head-btns">
                    <button type="button" class="btn-secondary" id="open-spin-wheel-btn" style="padding:5px 10px; font-size:0.76rem;">
                        🎡 ${alreadySpunToday ? 'Spun Today ✓' : 'Daily Spin'}
                    </button>
                    <button type="button" class="btn-primary" id="claim-daily-checkin-btn" ${alreadyClaimedToday ? 'disabled' : ''} style="padding:5px 12px; font-size:0.76rem;">
                        ${alreadyClaimedToday ? '✓ Claimed Today' : `Claim Day ${checkInDay}`}
                    </button>
                </div>
            </div>
            <div class="streak-vault-track">
                ${DAILY_CHEST_REWARDS.map(item => {
                    const isDone = item.day < checkInDay || (item.day === checkInDay && alreadyClaimedToday);
                    const isCurrent = item.day === checkInDay && !alreadyClaimedToday;
                    return `
                        <div class="vault-day-tile ${isDone ? 'claimed' : (isCurrent ? 'current' : '')}">
                            <span class="v-icon">${item.icon}</span>
                            <strong class="v-day">${item.label}</strong>
                            <small class="v-rew">${item.rewardText}</small>
                        </div>
                    `;
                }).join('')}
            </div>
        `;
        retentionRow.appendChild(checkInCard);

        const brainCard = document.createElement('div');
        brainCard.className = 'dashboard-panel glass-panel retention-card';
        brainCard.id = 'daily-brain-card';
        brainCard.innerHTML = `
            <div class="ret-card-head">
                <div>
                    <h3 class="section-header-title" style="margin-bottom:2px;"><i class="fa-solid fa-brain" style="color:#8b5cf6;"></i> Daily 60s Brain Byte</h3>
                    <span class="ret-sub">${dailyByte.lang} Warmup • +25 XP &amp; +15 Pts</span>
                </div>
                <span class="brain-status-pill ${brainSolvedToday ? 'done' : ''}">${brainSolvedToday ? '✓ Solved' : 'Quick Puzzle'}</span>
            </div>
            <p class="brain-prompt">${esc(dailyByte.prompt)}</p>
            ${brainSolvedToday ? `
                <div class="brain-solved-note"><i class="fa-solid fa-circle-check"></i> ${esc(dailyByte.explain)}</div>
            ` : `
                <div class="brain-opts-grid">
                    ${dailyByte.opts.map((opt, idx) => `
                        <button type="button" class="brain-opt-btn" data-brain-opt="${idx}">${esc(opt)}</button>
                    `).join('')}
                </div>
            `}
            <div class="weekly-momentum-strip">
                <span class="wm-label">Weekly Pulse:</span>
                <div class="wm-bars">
                    ${['M', 'T', 'W', 'T', 'F', 'S', 'S'].map((dLbl, i) => {
                        const val = Number(user.weeklyActivity[i] || 0);
                        const lvlCls = val >= 3 ? 'high' : (val >= 1 ? 'mid' : 'low');
                        return `<span class="wm-day ${lvlCls}" title="${dLbl}: ${val} activities">${dLbl}</span>`;
                    }).join('')}
                </div>
            </div>
        `;
        retentionRow.appendChild(brainCard);

        checkInCard.querySelector('#claim-daily-checkin-btn').addEventListener('click', () => {
            if (user.lastDailyClaimDate === todayKey) return;
            const reward = DAILY_CHEST_REWARDS[checkInDay - 1] || DAILY_CHEST_REWARDS[0];
            user.lastDailyClaimDate = todayKey;
            user.dailyCheckInDay = checkInDay >= 7 ? 1 : checkInDay + 1;
            user.streak = (user.streak || 0) + 1;
            const todayIdx = (new Date().getDay() + 6) % 7;
            user.weeklyActivity[todayIdx] = Number(user.weeklyActivity[todayIdx] || 0) + 1;
            stateManager.addXP(reward.xp);
            user.points = (user.points || 0) + reward.pts;
            EmotionEngine.addBond(stateManager, reward.bond);
            if (checkInDay === 7) {
                pet.health = 100;
                pet.energy = 100;
                pet.mood = 100;
            }
            stateManager.saveState();
            stateManager.showToast(`${reward.icon} Day ${checkInDay} Chest Claimed! +${reward.xp} XP, +${reward.pts} Pts & +${reward.bond} Bond!`, 'success');
            render();
        });

        checkInCard.querySelector('#open-spin-wheel-btn').addEventListener('click', () => {
            showSpinModal = true;
            render();
        });

        brainCard.querySelectorAll('[data-brain-opt]').forEach(btn => {
            btn.addEventListener('click', () => {
                const pick = parseInt(btn.getAttribute('data-brain-opt'), 10);
                if (pick === dailyByte.ans) {
                    user.lastBrainByteDate = todayKey;
                    const todayIdx = (new Date().getDay() + 6) % 7;
                    user.weeklyActivity[todayIdx] = Number(user.weeklyActivity[todayIdx] || 0) + 1;
                    stateManager.addXP(25);
                    user.points = (user.points || 0) + 15;
                    EmotionEngine.addBond(stateManager, 5);
                    stateManager.saveState();
                    stateManager.showToast('🧠 Daily Brain Byte solved! +25 XP & +15 Care Pts!', 'success');
                    render();
                } else {
                    stateManager.showToast('Not quite — peek closely at the syntax & try another option!', 'warning');
                }
            });
        });

        mainContent.appendChild(retentionRow);

        // Focus Mode Vibe Switcher Bar (Personalizes What To Do Next)
        const vibeMap = {
            learn: { title: 'Learn Step-by-Step in Academy', route: 'academy', cta: 'Open 120-Module Academy', note: 'Master 5 learning techniques & earn XP!' },
            build: { title: 'Build Realistic Apps in Project Studio', route: 'projects', cta: 'Open Project Studio', note: 'Inspect code structure or start from scratch!' },
            battle: { title: 'Test Speed in Mythic Battle Zone', route: 'arena', cta: 'Enter Battle Arena', note: 'Face 5 Bug Bosses across 4 Battle Modes!' },
            social: { title: 'Play & Host with Your Clan', route: 'social', cta: 'Open Clan Hub', note: 'Create clans, DM friends & host Clan Games!' }
        };
        const activeVibe = vibeMap[selectedFocusVibe] || vibeMap.learn;
        const focusStrip = document.createElement('div');
        focusStrip.className = 'dashboard-vibe-strip glass-panel';
        focusStrip.innerHTML = `
            <div class="vibe-left">
                <span class="vibe-label">Today's Goal Vibe:</span>
                <div class="vibe-pills">
                    <button type="button" class="vibe-pill ${selectedFocusVibe === 'learn' ? 'active' : ''}" data-vibe="learn">🧠 Learn</button>
                    <button type="button" class="vibe-pill ${selectedFocusVibe === 'build' ? 'active' : ''}" data-vibe="build">🛠️ Build</button>
                    <button type="button" class="vibe-pill ${selectedFocusVibe === 'battle' ? 'active' : ''}" data-vibe="battle">⚔️ Battle</button>
                    <button type="button" class="vibe-pill ${selectedFocusVibe === 'social' ? 'active' : ''}" data-vibe="social">🎮 Clan Play</button>
                </div>
            </div>
            <div class="vibe-cta-row">
                <small>${activeVibe.note}</small>
                <button type="button" class="btn-primary" id="vibe-launch-btn" style="padding:6px 14px; font-size:0.78rem;">${activeVibe.cta} →</button>
            </div>
        `;
        focusStrip.querySelectorAll('[data-vibe]').forEach(b => {
            b.addEventListener('click', () => {
                selectedFocusVibe = b.getAttribute('data-vibe');
                user.dailyFocusVibe = selectedFocusVibe;
                stateManager.saveState();
                render();
            });
        });
        focusStrip.querySelector('#vibe-launch-btn').addEventListener('click', () => stateManager.navigate(activeVibe.route));
        mainContent.appendChild(focusStrip);

        // Quick Activity Launch Matrix (Connects all enhanced sections)
        const quickMatrix = document.createElement('div');
        quickMatrix.className = 'dashboard-quick-grid';
        const activityTiles = [
            {
                route: 'academy',
                icon: 'fa-graduation-cap',
                color: '#8b5cf6',
                bg: '#faf5ff',
                title: 'Coding Academy',
                sub: `${lessonsDone} / 120 Modules`
            },
            {
                route: 'room',
                icon: 'fa-tree',
                color: '#10b981',
                bg: '#ecfdf5',
                title: 'Sanctuary & Play Areas',
                sub: `4 Scenes • ${user.miniGamesWon || 0} Games`
            },
            {
                route: 'arena',
                icon: 'fa-khanda',
                color: '#f43f5e',
                bg: '#fff1f2',
                title: 'Battle Zone Arena',
                sub: `${user.arenaWins || 0} Bug Boss Wins`
            },
            {
                route: 'projects',
                icon: 'fa-laptop-code',
                color: '#0ea5e9',
                bg: '#f0f9ff',
                title: 'Project Studio',
                sub: `${(user.savedProjects || []).length} Saved Builds`
            }
        ];

        activityTiles.forEach(tile => {
            const card = document.createElement('button');
            card.type = 'button';
            card.className = 'quick-activity-tile glass-panel';
            card.dataset.route = tile.route;
            card.innerHTML = `
                <div class="quick-tile-icon" style="background:${tile.bg}; color:${tile.color};">
                    <i class="fa-solid ${tile.icon}"></i>
                </div>
                <div class="quick-tile-text">
                    <strong>${tile.title}</strong>
                    <span>${tile.sub}</span>
                </div>
                <i class="fa-solid fa-chevron-right quick-tile-arrow"></i>
            `;
            card.addEventListener('click', () => stateManager.navigate(tile.route));
            quickMatrix.appendChild(card);
        });
        mainContent.appendChild(quickMatrix);

        // Daily Missions & Coder Stats Row
        const questsStats = document.createElement('div');
        questsStats.className = 'quests-and-stats';

        // Missions Card
        const questsDoneCount = user.missions.filter(m => m.done).length;
        const questsBox = document.createElement('div');
        questsBox.className = 'dashboard-panel glass-panel';
        questsBox.innerHTML = `
            <div style="display:flex; justify-content:space-between; align-items:center; gap:8px; margin-bottom:1rem;">
                <h3 class="section-header-title" style="margin-bottom:0;">
                    <i class="fa-solid fa-list-check" style="color: var(--accent-purple);"></i> Daily Quests
                </h3>
                <div style="display:flex; align-items:center; gap:6px;">
                    <span class="daily-quest-badge">${questsDoneCount}/${user.missions.length}</span>
                    <button type="button" class="editor-btn-small" id="refresh-quests-btn" title="Roll fresh daily quests" style="padding:4px 9px; font-size:0.74rem;">
                        <i class="fa-solid fa-arrows-rotate"></i> Refresh
                    </button>
                </div>
            </div>
        `;

        questsBox.querySelector('#refresh-quests-btn').addEventListener('click', refreshDailyQuests);

        const mList = document.createElement('div');
        mList.className = 'missions-list';

        user.missions.forEach(m => {
            const mItem = document.createElement('div');
            mItem.className = `mission-item ${m.done ? 'completed' : ''}`;
            mItem.innerHTML = `
                <div class="mission-checkbox">
                    <i class="fa-solid fa-check"></i>
                </div>
                <div class="mission-details">
                    <h4>${esc(m.text)}</h4>
                    <p>Earn XP &amp; Care Points</p>
                </div>
                <div class="mission-reward">+${m.reward} XP</div>
            `;

            if (!m.done) {
                mItem.style.cursor = 'pointer';
                mItem.addEventListener('click', () => {
                    m.done = true;
                    stateManager.addXP(m.reward);
                    stateManager.state.user.points = (stateManager.state.user.points || 0) + m.reward;
                    stateManager.saveState();
                    stateManager.showToast(`Quest Completed: "${m.text}"! (+${m.reward} XP & Pts)`, 'success');
                    render();
                });
            }
            mList.appendChild(mItem);
        });
        questsBox.appendChild(mList);
        questsStats.appendChild(questsBox);

        // Stats Card (Expanded 6-metric Coder Overview)
        const statsBox = document.createElement('div');
        statsBox.className = 'dashboard-panel glass-panel';
        statsBox.innerHTML = `<h3 class="section-header-title"><i class="fa-solid fa-chart-column" style="color: var(--accent-cyan);"></i> Coder Stats</h3>`;

        const statsGrid = document.createElement('div');
        statsGrid.className = 'stats-cards-grid';

        const statsData = [
            { label: 'Active Streak', val: `${user.streak || 1} Days`, icon: 'fa-fire', class: 'streak' },
            { label: 'Care Points', val: `${user.points || 0} pts`, icon: 'fa-coins', class: 'xp' },
            { label: 'Accuracy', val: `${user.accuracy || 90}%`, icon: 'fa-bullseye', class: 'accuracy' },
            { label: 'Modules Done', val: `${lessonsDone}/120`, icon: 'fa-book-open', class: 'completed' },
            { label: 'Quests Won', val: `${challengesDone} Total`, icon: 'fa-terminal', class: 'accuracy' },
            { label: 'Pet Bond Tier', val: `Lv. ${bondInfo.level}`, icon: 'fa-heart', class: 'streak' }
        ];

        statsData.forEach(sd => {
            const card = document.createElement('div');
            card.className = `stat-mini-card ${sd.class}`;
            card.innerHTML = `
                <i class="fa-solid ${sd.icon}"></i>
                <div class="stat-mini-info">
                    <h5>${sd.label}</h5>
                    <p>${sd.val}</p>
                </div>
            `;
            statsGrid.appendChild(card);
        });

        statsBox.appendChild(statsGrid);
        questsStats.appendChild(statsBox);
        mainContent.appendChild(questsStats);

        // 3. Trophy Case & Achievement Badges Showcase (with filter tabs)
        AchievementEngine.evaluate(stateManager);
        const trophySummary = AchievementEngine.getSummary(user);

        const filteredBadges = ACHIEVEMENT_CATALOG.filter(b => {
            const isUn = trophySummary.unlockedIds.includes(b.id);
            if (trophyFilter === 'unlocked') return isUn;
            if (trophyFilter === 'locked') return !isUn;
            return true;
        });

        const trophySection = document.createElement('div');
        trophySection.className = 'dashboard-panel glass-panel trophy-showcase-panel';
        trophySection.innerHTML = `
            <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px; margin-bottom: 1rem;">
                <h3 class="section-header-title" style="margin-bottom:0;">
                    <i class="fa-solid fa-trophy" style="color: var(--accent-amber);"></i> Trophy Case &amp; Milestones
                </h3>
                <div style="display:flex; align-items:center; gap:6px; flex-wrap:wrap;">
                    <button type="button" class="trophy-filter-btn ${trophyFilter === 'all' ? 'active' : ''}" data-tfilter="all">All (${trophySummary.totalCount})</button>
                    <button type="button" class="trophy-filter-btn ${trophyFilter === 'unlocked' ? 'active' : ''}" data-tfilter="unlocked">Unlocked (${trophySummary.unlockedCount})</button>
                    <button type="button" class="trophy-filter-btn ${trophyFilter === 'locked' ? 'active' : ''}" data-tfilter="locked">Upcoming (${trophySummary.totalCount - trophySummary.unlockedCount})</button>
                </div>
            </div>
            <div class="trophy-grid">
                ${filteredBadges.length > 0 ? filteredBadges.map(badge => {
                    const isUnlocked = trophySummary.unlockedIds.includes(badge.id);
                    return `
                        <div class="trophy-badge-card ${isUnlocked ? 'unlocked' : 'locked'}" title="${esc(badge.desc)}">
                            <div class="trophy-icon-circle" style="${isUnlocked ? `background:${badge.bg}; color:${badge.color};` : ''}">
                                <i class="fa-solid ${badge.icon}"></i>
                            </div>
                            <div class="trophy-meta">
                                <h5>${esc(badge.title)}</h5>
                                <p>${esc(badge.desc)}</p>
                            </div>
                            <span class="trophy-status-tag">
                                ${isUnlocked ? `<i class="fa-solid fa-check"></i>` : `+${badge.reward} pts`}
                            </span>
                        </div>
                    `;
                }).join('') : `<div style="grid-column:1/-1; text-align:center; padding:1rem; color:var(--text-muted); font-weight:700;">All badges unlocked in this category! 🎉</div>`}
            </div>
        `;

        trophySection.querySelectorAll('.trophy-filter-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                trophyFilter = btn.getAttribute('data-tfilter') || 'all';
                render();
            });
        });

        mainContent.appendChild(trophySection);

        grid.appendChild(mainContent);
        container.appendChild(grid);

        if (showSpinModal) {
            const spinOverlay = document.createElement('div');
            spinOverlay.className = 'custom-wizard-overlay';
            spinOverlay.id = 'spin-wheel-modal';
            const spunAlready = user.lastSpinDate === todayKey;
            spinOverlay.innerHTML = `
                <div class="custom-wizard-card glass-panel" style="max-width:440px; text-align:center;">
                    <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:10px;">
                        <h3 style="margin:0;">🎡 Daily Companion Prize Wheel</h3>
                        <button type="button" class="btn-secondary" id="close-spin-btn" style="padding:4px 10px;">✕</button>
                    </div>
                    <p style="font-size:0.84rem; color:var(--text-secondary); margin:0 0 12px;">
                        Spin once per day to win bonus XP, Care Coins, Pet Bond, or Golden Cookies!
                    </p>
                    <div class="spin-slices-grid">
                        ${SPIN_PRIZES.map(p => `
                            <div class="spin-slice-chip ${lastSpinPrize && lastSpinPrize.label === p.label ? 'won' : ''}">
                                <span>${p.icon}</span>
                                <small>${esc(p.label)}</small>
                            </div>
                        `).join('')}
                    </div>
                    ${lastSpinPrize ? `<div class="spin-win-banner">🎉 You won: <strong>${lastSpinPrize.icon} ${esc(lastSpinPrize.label)}</strong>!</div>` : ''}
                    <button type="button" class="btn-primary" id="spin-now-btn" ${spunAlready ? 'disabled' : ''} style="width:100%; margin-top:12px;">
                        ${spunAlready ? 'Come Back Tomorrow for Next Free Spin!' : '🎰 Spin Wheel Now!'}
                    </button>
                </div>
            `;
            spinOverlay.querySelector('#close-spin-btn').addEventListener('click', () => { showSpinModal = false; render(); });
            spinOverlay.querySelector('#spin-now-btn').addEventListener('click', () => {
                if (user.lastSpinDate === todayKey) return;
                const won = SPIN_PRIZES[Math.floor(Math.random() * SPIN_PRIZES.length)];
                lastSpinPrize = won;
                user.lastSpinDate = todayKey;
                stateManager.addXP(won.xp);
                user.points = (user.points || 0) + won.pts;
                if (won.bond) EmotionEngine.addBond(stateManager, won.bond);
                if (won.heal) {
                    pet.health = Math.min(100, (pet.health || 80) + won.heal);
                    pet.mood = Math.min(100, (pet.mood || 80) + won.heal);
                }
                stateManager.saveState();
                stateManager.showToast(`🎡 Wheel landed on ${won.icon} ${won.label}!`, 'success');
                render();
            });
            container.appendChild(spinOverlay);
        }
    }

    function handlePetAction(actionId) {
        if (pet.energy <= 0 && actionId !== 'rest') {
            stateManager.showToast(`${pet.name} is too exhausted! Please take a quick nap first.`, 'warning');
            return;
        }

        switch (actionId) {
            case 'cuddle':
                EmotionEngine.addBond(stateManager, 10);
                pet.mood = 100;
                petMood = EMOTION_STATES.AFFECTIONATE;
                dynamicQuote = EmotionEngine.getVoiceQuote(pet.type, EMOTION_STATES.AFFECTIONATE, {
                    name: displayName,
                    stage: pet.stage,
                    bondLevel: bondInfo.level
                });
                stateManager.showToast(`🐾 You gave ${pet.name} warm cuddles! +10 Friendship Bond! 💖`, 'success');
                break;
            case 'feed':
                showCookingMatrix(pet, stateManager, () => {
                    pet.action = 'feeding';
                    pet.health = Math.min(pet.health + 15, 100);
                    pet.energy = Math.max(pet.energy - 5, 0);
                    EmotionEngine.addBond(stateManager, 10);
                    const mFeed = user.missions.find(m => m.id === 1);
                    if (mFeed && !mFeed.done) {
                        mFeed.done = true;
                        stateManager.addXP(mFeed.reward);
                        stateManager.state.user.points += mFeed.reward;
                    }
                    stateManager.showToast(`Yum! You fed ${pet.name} warm mythic code cookies! +10 Bond! 🍪`, 'success');
                    stateManager.saveState();
                    render();

                    setTimeout(() => {
                        if (pet.action === 'feeding') {
                            pet.action = 'idle';
                            stateManager.saveState();
                            render();
                        }
                    }, 3000);
                });
                return;
            case 'play':
                pet.mood = Math.min(pet.mood + 15, 100);
                pet.energy = Math.max(pet.energy - 10, 0);
                EmotionEngine.addBond(stateManager, 5);
                stateManager.showToast(`You played mini-games with ${pet.name}! +5 Bond gained. 🎮`, 'success');
                break;
            case 'train':
                pet.action = 'training';
                pet.energy = Math.max(pet.energy - 15, 0);
                pet.mood = Math.min(pet.mood + 5, 100);
                stateManager.addXP(15);
                stateManager.showToast(`Training session complete! ${pet.name} gained +15 XP! 🏋️‍♂️`, 'success');
                stateManager.saveState();
                render();

                setTimeout(() => {
                    if (pet.action === 'training') {
                        pet.action = 'idle';
                        stateManager.saveState();
                        render();
                    }
                }, 3000);
                return;
            case 'rest':
                pet.action = 'sleeping';
                pet.energy = Math.min(pet.energy + 30, 100);
                pet.health = Math.min(pet.health + 15, 100);
                stateManager.showToast(`${pet.name} is taking a restorative nap... 💤`, 'info');
                break;
        }

        stateManager.saveState();
        render();
    }

    render();
}

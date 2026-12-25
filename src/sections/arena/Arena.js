/* ==========================================================================
   ByteBuddy - Enhanced Mythic Battle Zone Arena Component
   Featuring 5 Bosses, 4 Battle Types (Duel, Lightning Blitz, Endless Survival,
   Chaos Scramble), Randomized Decks & Shuffled Choices, Output/Bug Nodes,
   Ultimate Charge Meter, Tactical Item Belt & Companion Combat Abilities.
   ========================================================================== */

import { getPetSVG, normalizePetType, getPetStageName, getPetMetadata } from '../companion/PetSVG.js';
import { EmotionEngine, EMOTION_STATES } from '../companion/EmotionEngine.js';
import { BATTLE_MODES, CHAOS_MODIFIERS, buildRandomizedBattleDeck } from './ArenaBank.js';
import { escapeHtml } from '../../main.js';

let activeDuelTimer = null;
let activeSearchTimer = null;

function clearArenaTimers() {
    if (activeDuelTimer) {
        clearInterval(activeDuelTimer);
        activeDuelTimer = null;
    }
    if (activeSearchTimer) {
        clearInterval(activeSearchTimer);
        activeSearchTimer = null;
    }
}

function getMonsterSVG(monsterId, isHit = false) {
    const shakeCls = isHit ? 'monster-hit-anim' : 'monster-idle-anim';
    if (monsterId === 'spider') {
        return `
        <svg viewBox="0 0 120 120" class="battle-monster-svg ${shakeCls}">
            <defs>
                <radialGradient id="sp-body" cx="50%" cy="40%" r="55%">
                    <stop offset="0%" stop-color="#fb7185"/>
                    <stop offset="100%" stop-color="#be123c"/>
                </radialGradient>
            </defs>
            <g stroke="#881337" stroke-width="4" stroke-linecap="round" fill="none">
                <path d="M36 58 L14 42 L10 56"/>
                <path d="M34 68 L10 68 L8 82"/>
                <path d="M38 78 L18 92 L20 104"/>
                <path d="M84 58 L106 42 L110 56"/>
                <path d="M86 68 L110 68 L112 82"/>
                <path d="M82 78 L102 92 L100 104"/>
            </g>
            <ellipse cx="60" cy="46" rx="22" ry="18" fill="#9f1239"/>
            <ellipse cx="60" cy="70" rx="26" ry="22" fill="url(#sp-body)"/>
            <circle cx="49" cy="64" r="6" fill="#fff"/>
            <circle cx="71" cy="64" r="6" fill="#fff"/>
            <circle cx="49" cy="64" r="3" fill="#0f172a"/>
            <circle cx="71" cy="64" r="3" fill="#0f172a"/>
            <circle cx="60" cy="54" r="3.5" fill="#fef08a"/>
            <path d="M51 78 Q60 85 69 78" stroke="#fff" stroke-width="2.5" fill="none" stroke-linecap="round"/>
            <path d="M53 79 L51 86 M67 79 L69 86" stroke="#fff" stroke-width="2.5" stroke-linecap="round"/>
        </svg>`;
    }
    if (monsterId === 'slime') {
        return `
        <svg viewBox="0 0 120 120" class="battle-monster-svg ${shakeCls}">
            <defs>
                <linearGradient id="sl-body" x1="0%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" stop-color="#4ade80"/>
                    <stop offset="100%" stop-color="#15803d"/>
                </linearGradient>
            </defs>
            <ellipse cx="60" cy="100" rx="38" ry="8" fill="rgba(21,128,61,0.2)"/>
            <path d="M22 86 C20 44, 40 24, 60 24 C80 24, 100 44, 98 86 C96 98, 24 98, 22 86 Z" fill="url(#sl-body)"/>
            <ellipse cx="42" cy="44" rx="8" ry="4" transform="rotate(-25 42 44)" fill="rgba(255,255,255,0.45)"/>
            <circle cx="46" cy="60" r="7" fill="#0f172a"/>
            <circle cx="74" cy="60" r="7" fill="#0f172a"/>
            <circle cx="48" cy="58" r="2.5" fill="#fef08a"/>
            <circle cx="76" cy="58" r="2.5" fill="#fef08a"/>
            <text x="60" y="84" text-anchor="middle" font-size="16" font-weight="900" fill="#dcfce7">∞</text>
        </svg>`;
    }
    if (monsterId === 'hydra') {
        return `
        <svg viewBox="0 0 120 120" class="battle-monster-svg ${shakeCls}">
            <defs>
                <linearGradient id="hy-body" x1="0%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" stop-color="#2dd4bf"/>
                    <stop offset="100%" stop-color="#0f766e"/>
                </linearGradient>
            </defs>
            <path d="M40 94 C34 72, 26 54, 24 38 C28 32, 38 34, 42 46 L52 72" fill="url(#hy-body)"/>
            <path d="M80 94 C86 72, 94 54, 96 38 C92 32, 82 34, 78 46 L68 72" fill="url(#hy-body)"/>
            <path d="M46 96 C46 66, 50 40, 60 22 C70 40, 74 66, 74 96 Z" fill="#14b8a6"/>
            <circle cx="31" cy="40" r="3" fill="#fef08a"/>
            <circle cx="89" cy="40" r="3" fill="#fef08a"/>
            <circle cx="55" cy="44" r="3.5" fill="#fef08a"/>
            <circle cx="65" cy="44" r="3.5" fill="#fef08a"/>
            <ellipse cx="60" cy="96" rx="28" ry="12" fill="#0d9488"/>
        </svg>`;
    }
    if (monsterId === 'dragon') {
        return `
        <svg viewBox="0 0 120 120" class="battle-monster-svg ${shakeCls}">
            <defs>
                <linearGradient id="wy-body" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stop-color="#f97316"/>
                    <stop offset="100%" stop-color="#991b1b"/>
                </linearGradient>
            </defs>
            <path d="M18 46 L38 62 L24 76 Z" fill="#dc2626"/>
            <path d="M102 46 L82 62 L96 76 Z" fill="#dc2626"/>
            <path d="M44 26 L34 12 L52 22 Z" fill="#facc15"/>
            <path d="M76 26 L86 12 L68 22 Z" fill="#facc15"/>
            <ellipse cx="60" cy="64" rx="28" ry="32" fill="url(#wy-body)"/>
            <circle cx="48" cy="52" r="5" fill="#fef08a"/>
            <circle cx="72" cy="52" r="5" fill="#fef08a"/>
            <path d="M46 76 L54 70 L60 76 L66 70 L74 76" stroke="#fde047" stroke-width="3" fill="none"/>
            <text x="60" y="90" text-anchor="middle" font-size="11" font-weight="900" fill="#fef2f2">NULL!</text>
        </svg>`;
    }
    return `
    <svg viewBox="0 0 120 120" class="battle-monster-svg ${shakeCls}">
        <defs>
            <linearGradient id="gb-body" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stop-color="#a855f7"/>
                <stop offset="100%" stop-color="#581c87"/>
            </linearGradient>
        </defs>
        <path d="M32 34 L18 14 L46 28 Z" fill="#f59e0b"/>
        <path d="M88 34 L102 14 L74 28 Z" fill="#f59e0b"/>
        <rect x="26" y="28" width="68" height="66" rx="24" fill="url(#gb-body)"/>
        <path d="M38 52 L54 58 L38 62 Z" fill="#fef08a"/>
        <path d="M82 52 L66 58 L82 62 Z" fill="#fef08a"/>
        <path d="M42 78 L50 72 L58 78 L66 72 L74 78" stroke="#f43f5e" stroke-width="3.5" fill="none" stroke-linecap="round"/>
        <text x="60" y="42" text-anchor="middle" font-size="12" font-weight="900" fill="#fde047">ERR!</text>
    </svg>`;
}

export function renderArena(container, stateManager) {
    clearArenaTimers();

    const { user, pet } = stateManager.state;
    const petType = normalizePetType(pet.type);
    const petMeta = getPetMetadata(petType);
    const stageName = getPetStageName(petType, pet.stage);

    // Arena Local State
    let battleState = 'lobby'; // lobby, searching, fighting, gameover
    let selectedMonsterId = 'spider';
    let selectedLang = 'python';
    let selectedBattleModeId = 'duel';

    const monsters = {
        spider: {
            id: 'spider',
            name: 'Syntax Spider',
            title: 'Missing Semicolon Stalker',
            hp: 65,
            attack: 12,
            xpReward: 55,
            ptsReward: 25,
            difficulty: 'Easy',
            badgeColor: '#e11d48',
            badgeBg: '#fff1f2',
            color: '#f43f5e',
            passiveDesc: 'Fast basic strikes',
            zoneTag: 'Web Webbing Sector'
        },
        slime: {
            id: 'slime',
            name: 'Infinite Loop Slime',
            title: 'Recursive Cycle Trap',
            hp: 90,
            attack: 16,
            xpReward: 85,
            ptsReward: 40,
            difficulty: 'Medium',
            badgeColor: '#15803d',
            badgeBg: '#dcfce7',
            color: '#10b981',
            passiveDesc: 'High defense gel',
            zoneTag: 'Overflow Marsh'
        },
        goblin: {
            id: 'goblin',
            name: 'Stack Overflow Titan',
            title: 'High-Voltage Kernel Boss',
            hp: 120,
            attack: 20,
            xpReward: 125,
            ptsReward: 65,
            difficulty: 'Hard',
            badgeColor: '#6d28d9',
            badgeBg: '#ede9fe',
            color: '#8b5cf6',
            passiveDesc: 'Heavy kernel counters',
            zoneTag: 'Core Meltdown Spire'
        },
        hydra: {
            id: 'hydra',
            name: 'Memory Leak Hydra',
            title: 'Regenerating Heap Serpents',
            hp: 140,
            attack: 20,
            xpReward: 155,
            ptsReward: 80,
            difficulty: 'Very Hard',
            badgeColor: '#0f766e',
            badgeBg: '#ccfbf1',
            color: '#14b8a6',
            passiveDesc: 'Leaks +8 HP back if you miss!',
            zoneTag: 'Heap Overflow Cavern'
        },
        dragon: {
            id: 'dragon',
            name: 'NullPointer Wyrm',
            title: 'Apex Exception Raid Boss',
            hp: 165,
            attack: 24,
            xpReward: 200,
            ptsReward: 110,
            difficulty: 'Raid Boss',
            badgeColor: '#b91c1c',
            badgeBg: '#fee2e2',
            color: '#ef4444',
            passiveDesc: 'Enrages (+6 ATK) below 45% HP!',
            zoneTag: 'Exception Caldera'
        }
    };

    const PET_ABILITIES = {
        dragon: {
            name: 'Solar Flame Strike',
            desc: 'Blasts the enemy boss for 35 instant flame DMG!',
            icon: 'fa-fire-flame-curved',
            color: '#f97316'
        },
        kitsune: {
            name: 'Foxfire Overdrive',
            desc: 'Next correct strike deals 2x Critical Damage!',
            icon: 'fa-bolt',
            color: '#a855f7'
        },
        griffin: {
            name: 'Tempest Gust',
            desc: 'Slices the current node for 25 DMG & advances cleanly!',
            icon: 'fa-wind',
            color: '#0ea5e9'
        },
        kirin: {
            name: 'Astral Barrier',
            desc: 'Raises a celestial shield blocking the next attack!',
            icon: 'fa-shield-halved',
            color: '#10b981'
        },
        phoenix: {
            name: 'Immortal Rebirth',
            desc: 'Restores +40 Battle HP in golden healing flames!',
            icon: 'fa-heart-pulse',
            color: '#f43f5e'
        }
    };

    // Battle Variables
    let monsterHP = 100;
    let monsterMaxHP = 100;
    let userHP = 100;
    let timerValue = 65;
    let initialTimeLimit = 65;
    let currentQIdx = 0;
    let comboStreak = 0;
    let maxComboStreak = 0;
    let ultCharge = 0;
    let battleOutcome = '';
    let battleQuestions = [];
    let combatLog = [];

    let survivalWave = 1;
    let survivalKills = 0;
    let activeModifier = null;
    let potionUsed = false;
    let freezeUsed = false;
    let questionShownAtMs = Date.now();

    let abilityUsed = false;
    let shieldActive = false;
    let doubleDamageActive = false;
    let activeHintText = '';
    let isArenaShaking = false;
    let lastHitSide = null;

    const leaderboard = [
        { rank: 1, name: 'AlgoKing', xp: 2850, wins: 19 },
        { rank: 2, name: 'ByteQueen', xp: 2420, wins: 15 },
        { rank: 3, name: 'CodeNinja', xp: 2190, wins: 12 },
        { rank: 4, name: 'HackerCat', xp: 1840, wins: 9 },
        { rank: 5, name: 'You', xp: (user.level || 1) * 150 + (user.xp || 0), wins: user.arenaWins || 0 }
    ].sort((a, b) => b.xp - a.xp);
    leaderboard.forEach((item, idx) => { item.rank = idx + 1; });

    function pushLog(text, type = 'info') {
        combatLog.unshift({ text, type });
        if (combatLog.length > 5) combatLog.pop();
    }

    function pickWaveModifier() {
        if (selectedBattleModeId !== 'chaos') {
            activeModifier = null;
            return;
        }
        activeModifier = CHAOS_MODIFIERS[Math.floor(Math.random() * CHAOS_MODIFIERS.length)];
    }

    function getCurrentBossTelegraph(m) {
        let atk = m.attack;
        if (m.id === 'dragon' && monsterHP <= monsterMaxHP * 0.45) {
            atk += 6;
            return `🔥 Enraged Exception Breath (${atk} DMG on miss!)`;
        }
        if (activeModifier && activeModifier.bonusRisk > 0) {
            atk += activeModifier.bonusRisk;
            return `⚠️ Overcharged Counter (${atk} DMG on miss!)`;
        }
        if (m.id === 'hydra') {
            return `🐍 Leak Fang (${atk} DMG + +8 Boss Heal on miss!)`;
        }
        return `⚔️ Bug Counter (${atk} DMG on miss)`;
    }

    function render() {
        container.innerHTML = '';
        if (battleState === 'lobby') renderLobby();
        else if (battleState === 'searching') renderSearching();
        else if (battleState === 'fighting') renderCodeDuelFighting();
        else if (battleState === 'gameover') renderGameOver();
    }

    // 1. BATTLE ZONE ENTRY LOBBY
    function renderLobby() {
        const ability = PET_ABILITIES[petType] || PET_ABILITIES.dragon;
        const activeModeObj = BATTLE_MODES.find(bm => bm.id === selectedBattleModeId) || BATTLE_MODES[0];

        const layout = document.createElement('div');
        layout.className = 'arena-view-container';

        const battleHub = document.createElement('div');
        battleHub.className = 'arena-zone-hub glass-panel';
        battleHub.innerHTML = `
            <div class="battle-zone-banner">
                <div class="battle-banner-left">
                    <span class="zone-alert-pill"><i class="fa-solid fa-swords"></i> COMBAT ARENA ACTIVE</span>
                    <h2>Mythic Code Battle Zone</h2>
                    <p>Choose a Battle Mode, pick your Combat Language, and battle 5 unique Bug Bosses with randomized decks &amp; Ultimate skills!</p>
                </div>
                <div class="battle-fighter-preview">
                    <div class="fighter-badge-svg">${getPetSVG(petType, pet.stage, EMOTION_STATES.DETERMINED, 'idle')}</div>
                    <div class="fighter-badge-info">
                        <strong>${escapeHtml(pet.name)}</strong>
                        <span>${escapeHtml(stageName)} • Lv. ${pet.level}</span>
                        <span class="ability-chip"><i class="fa-solid ${ability.icon}" style="color:${ability.color};"></i> ${ability.name}</span>
                    </div>
                </div>
            </div>

            <div class="battle-modes-section">
                <div class="arena-sub-label"><i class="fa-solid fa-chess-knight" style="color:var(--accent-blue);"></i> Step 1: Select Battle Type</div>
                <div class="battle-mode-grid">
                    ${BATTLE_MODES.map(bm => `
                        <button type="button" class="battle-mode-card ${bm.id === selectedBattleModeId ? 'active' : ''}" data-battle-mode="${bm.id}" style="${bm.id === selectedBattleModeId ? `border-color:${bm.color}; background:#eff6ff;` : ''}">
                            <div class="bm-top">
                                <span class="bm-icon">${bm.icon}</span>
                                <span class="bm-tag" style="color:${bm.color}; background:#ffffff;">${bm.tag}</span>
                            </div>
                            <strong>${bm.title}</strong>
                            <small>${bm.desc}</small>
                        </button>
                    `).join('')}
                </div>
            </div>

            <div class="arena-weapon-bar">
                <div class="weapon-bar-label">
                    <i class="fa-solid fa-code" style="color:var(--accent-purple);"></i>
                    <span>Step 2: Combat Deck:</span>
                </div>
                <select id="arena-lang-select" class="arena-lang-dropdown">
                    <option value="python">Python (10+ Randomized)</option>
                    <option value="javascript">JavaScript (10+ Randomized)</option>
                    <option value="mixed">All-Star Mixed CS (80+ Pool)</option>
                    <option value="java">Java</option>
                    <option value="html">HTML5</option>
                    <option value="css">CSS3</option>
                    <option value="cpp">C++</option>
                    <option value="sql">SQL</option>
                    <option value="go">Go</option>
                </select>
                <div class="arena-wins-chip">
                    <i class="fa-solid fa-medal" style="color:var(--accent-amber);"></i>
                    <span>Wins: <strong>${user.arenaWins || 0}</strong>${user.arenaBestWave ? ` • Best Wave: <strong>${user.arenaBestWave}</strong>` : ''}</span>
                </div>
            </div>

            <div class="boss-selector-grid">
                ${Object.values(monsters).map(m => `
                    <div class="boss-card">
                        <div class="boss-card-top">
                            <span class="boss-diff-pill" style="color:${m.badgeColor}; background:${m.badgeBg};">${m.difficulty}</span>
                            <span class="boss-hp-chip"><i class="fa-solid fa-heart"></i> ${m.hp} HP</span>
                        </div>
                        <div class="boss-avatar-wrap">${getMonsterSVG(m.id)}</div>
                        <h4>${m.name}</h4>
                        <div class="boss-sub">${m.title}</div>
                        <div class="boss-passive-line">${m.passiveDesc}</div>
                        <div class="boss-rewards-line">+${m.xpReward} XP • +${m.ptsReward} Care Pts</div>
                        <button class="btn-primary boss-enter-btn" data-boss="${m.id}" style="background:${m.color}; border-color:${m.color}; border-bottom-color: rgba(15,23,42,0.25);">
                            <i class="fa-solid fa-crosshairs"></i> Fight (${activeModeObj.icon} ${activeModeObj.title})
                        </button>
                    </div>
                `).join('')}
            </div>
        `;
        layout.appendChild(battleHub);

        const leadPanel = document.createElement('div');
        leadPanel.className = 'leaderboard-panel glass-panel';
        leadPanel.innerHTML = `
            <h3 class="section-header-title">
                <i class="fa-solid fa-trophy" style="color: var(--accent-amber);"></i> Arena Leaderboard
            </h3>
            <div class="leaderboard-list">
                ${leaderboard.map(item => {
                    const isMe = item.name === 'You';
                    const rankClass = item.rank === 1 ? 'gold' : (item.rank === 2 ? 'silver' : (item.rank === 3 ? 'bronze' : ''));
                    return `
                        <div class="leaderboard-row ${isMe ? 'me' : ''}">
                            <div class="leaderboard-left">
                                <span class="rank-number ${rankClass}">${item.rank}</span>
                                <div class="leaderboard-avatar">${item.name.charAt(0).toUpperCase()}</div>
                                <div>
                                    <div style="font-weight:800; color:var(--text-main); font-size:0.88rem;">${isMe ? `You (${escapeHtml(pet.name)})` : item.name}</div>
                                    <div style="font-size:0.72rem; color:var(--text-muted);">${item.wins} Duel Wins</div>
                                </div>
                            </div>
                            <div style="font-family: var(--font-header); font-weight: 800; color: var(--accent-purple-dark);">${item.xp} XP</div>
                        </div>
                    `;
                }).join('')}
            </div>
        `;
        layout.appendChild(leadPanel);
        container.appendChild(layout);

        battleHub.querySelectorAll('[data-battle-mode]').forEach(btn => {
            btn.addEventListener('click', () => {
                selectedBattleModeId = btn.getAttribute('data-battle-mode');
                render();
            });
        });

        const selectEl = battleHub.querySelector('#arena-lang-select');
        selectEl.value = selectedLang;
        selectEl.addEventListener('change', (e) => { selectedLang = e.target.value; });

        battleHub.querySelectorAll('[data-boss]').forEach(btn => {
            btn.addEventListener('click', () => triggerMatchmaker(btn.getAttribute('data-boss')));
        });
    }

    function triggerMatchmaker(monsterId) {
        selectedMonsterId = monsterId;
        battleState = 'searching';
        render();
        startMatchmaking();
    }

    // 2. DRAMATIC BATTLE ZONE LOCK-ON INTRO
    function renderSearching() {
        const m = monsters[selectedMonsterId];
        const modeObj = BATTLE_MODES.find(bm => bm.id === selectedBattleModeId) || BATTLE_MODES[0];
        const gate = document.createElement('div');
        gate.className = 'battle-gate-card glass-panel';
        gate.innerHTML = `
            <div class="gate-zone-tag"><i class="fa-solid fa-radar animate-spin"></i> ${modeObj.icon} ${modeObj.title.toUpperCase()} • ${m.zoneTag.toUpperCase()}</div>
            <div class="gate-vs-row">
                <div class="gate-fighter left">
                    <div class="gate-svg">${getPetSVG(petType, pet.stage, EMOTION_STATES.DETERMINED, 'idle')}</div>
                    <strong>${escapeHtml(pet.name)}</strong>
                    <span>Lv. ${pet.level} Companion</span>
                </div>
                <div class="gate-vs-emblem">VS</div>
                <div class="gate-fighter right">
                    <div class="gate-svg">${getMonsterSVG(m.id)}</div>
                    <strong style="color:${m.color};">${m.name}</strong>
                    <span>${m.difficulty} • ${m.hp} HP</span>
                </div>
            </div>
            <h3 id="matchmaker-status-text" class="gate-status-line">Shuffling randomized combat deck...</h3>
            <div class="gate-skip-wrap">
                <button class="btn-secondary" id="enter-now-btn" style="padding:7px 16px; font-size:0.82rem;">Skip Intro &amp; Fight Now</button>
            </div>
        `;
        container.appendChild(gate);
        gate.querySelector('#enter-now-btn').addEventListener('click', beginCombatNow);
    }

    function beginCombatNow() {
        clearArenaTimers();
        const m = monsters[selectedMonsterId];
        const modeObj = BATTLE_MODES.find(bm => bm.id === selectedBattleModeId) || BATTLE_MODES[0];

        monsterHP = m.hp;
        monsterMaxHP = m.hp;
        userHP = 100;
        initialTimeLimit = modeObj.timeLimit;
        timerValue = modeObj.timeLimit;
        currentQIdx = 0;
        comboStreak = 0;
        maxComboStreak = 0;
        ultCharge = 0;
        survivalWave = 1;
        survivalKills = 0;
        potionUsed = false;
        freezeUsed = false;
        abilityUsed = false;
        shieldActive = false;
        doubleDamageActive = false;
        activeHintText = '';
        isArenaShaking = false;
        lastHitSide = null;
        combatLog = [{ text: `${modeObj.icon} ${modeObj.title} started vs ${m.name}!`, type: 'info' }];

        battleQuestions = buildRandomizedBattleDeck(selectedLang, selectedBattleModeId, 9);
        pickWaveModifier();
        questionShownAtMs = Date.now();

        battleState = 'fighting';
        stateManager.showToast(`⚔️ ${modeObj.title} Started vs ${m.name}!`, 'info');
        render();
        startDuelTimer();
    }

    function startMatchmaking() {
        const statuses = [
            'Shuffling randomized combat nodes...',
            'Calibrating boss counter telemetry...',
            'Threat locked! Entering Battle Zone!'
        ];
        let step = 0;
        activeSearchTimer = setInterval(() => {
            const statusText = document.getElementById('matchmaker-status-text');
            if (statusText && step < statuses.length) {
                statusText.textContent = statuses[step];
                step++;
            } else {
                beginCombatNow();
            }
        }, 620);
    }

    // 3. REAL BATTLE ZONE COMBAT STAGE
    function renderCodeDuelFighting() {
        const m = monsters[selectedMonsterId];
        const modeObj = BATTLE_MODES.find(bm => bm.id === selectedBattleModeId) || BATTLE_MODES[0];
        const qObj = battleQuestions[currentQIdx] || { q: 'Final Strike! Launch compiler blast!', opts: ['Execute Final Blast!'], ans: 0, hint: 'Click to finish the boss!', concept: 'Final Strike', qType: 'mcq' };
        const ability = PET_ABILITIES[petType] || PET_ABILITIES.dragon;

        const userHpPct = Math.max(0, Math.round((userHP / 100) * 100));
        const monHpPct = Math.max(0, Math.round((monsterHP / monsterMaxHP) * 100));
        const userBarColor = userHpPct > 50 ? '#10b981' : (userHpPct > 25 ? '#f59e0b' : '#ef4444');
        const qTypeLabel = qObj.qType === 'output' ? '🖥️ OUTPUT TRACE' : (qObj.qType === 'bugfix' ? '🐛 BUG SPOTTER' : '⚡ CORE STRIKE');

        const layout = document.createElement('div');
        layout.className = 'arena-combat-layout';

        const combatStage = document.createElement('div');
        combatStage.className = `battle-zone-stage ${isArenaShaking ? 'arena-shake' : ''}`;
        combatStage.innerHTML = `
            <div class="battle-stage-topbar">
                <span class="zone-sector-tag">
                    ${modeObj.icon} ${modeObj.title} • ${qObj.langBadge || selectedLang.toUpperCase()}
                    ${selectedBattleModeId === 'survival' ? ` • Survival Wave ${survivalWave}` : ''}
                </span>
                <div style="display:flex; align-items:center; gap:8px;">
                    ${comboStreak >= 2 ? `<span class="combo-streak-pill"><i class="fa-solid fa-fire"></i> ${comboStreak}x COMBO</span>` : ''}
                    <button class="retreat-btn" id="arena-retreat-btn"><i class="fa-solid fa-flag"></i> Retreat</button>
                </div>
            </div>

            ${activeModifier ? `
                <div class="chaos-modifier-banner" id="chaos-modifier-banner" style="border-color:${activeModifier.color};">
                    <strong>${activeModifier.label}:</strong> <span>${activeModifier.desc}</span>
                </div>
            ` : ''}

            <div class="battle-combatants-grid">
                <div id="spell-beam-overlay" class="spell-beam-overlay"></div>

                <div class="combat-fighter-pedestal user-side ${lastHitSide === 'opp' ? 'fighter-hit' : ''}" id="user-fighter">
                    <div class="fighter-hud">
                        <div class="fighter-name-row">
                            <strong>${escapeHtml(pet.name)}</strong>
                            <span>${userHP}/100 HP</span>
                        </div>
                        <div class="hp-track">
                            <div class="hp-fill" style="width:${userHpPct}%; background:${userBarColor};"></div>
                        </div>
                        <div class="ult-charge-wrap">
                            <div class="ult-label-row"><span>ULTIMATE</span><strong>${ultCharge}%</strong></div>
                            <div class="ult-track"><div class="ult-fill" style="width:${ultCharge}%;"></div></div>
                        </div>
                        <div class="fighter-status-flags">
                            ${shieldActive ? '<span class="status-flag shield"><i class="fa-solid fa-shield"></i> SHIELD</span>' : ''}
                            ${doubleDamageActive ? '<span class="status-flag boost"><i class="fa-solid fa-bolt"></i> 2X DMG</span>' : ''}
                        </div>
                    </div>
                    <div class="fighter-sprite-wrap">
                        ${getPetSVG(petType, pet.stage, userHP < 35 ? EMOTION_STATES.GLITCHED : (comboStreak >= 2 ? EMOTION_STATES.ECSTATIC : EMOTION_STATES.DETERMINED), 'idle')}
                    </div>
                    <div class="pedestal-ring user"></div>
                </div>

                <div class="battle-center-hud">
                    <div class="timer-ring-box ${timerValue <= 15 ? 'urgent' : ''}">
                        <span class="timer-caption">TIME</span>
                        <div class="timer-digits" id="arena-battle-timer">${timerValue}s</div>
                    </div>
                    <div class="vs-clash-badge">VS</div>
                    <div class="round-counter">Node ${currentQIdx + 1}/${battleQuestions.length}</div>
                </div>

                <div class="combat-fighter-pedestal opp-side ${lastHitSide === 'user' ? 'fighter-hit' : ''}" id="opp-fighter">
                    <div class="fighter-hud">
                        <div class="fighter-name-row">
                            <strong>${m.name}</strong>
                            <span>${monsterHP}/${monsterMaxHP} HP</span>
                        </div>
                        <div class="hp-track">
                            <div class="hp-fill" style="width:${monHpPct}%; background:${m.color};"></div>
                        </div>
                        <div class="boss-telegraph-line">${getCurrentBossTelegraph(m)}</div>
                    </div>
                    <div class="fighter-sprite-wrap">
                        ${getMonsterSVG(m.id, lastHitSide === 'user')}
                    </div>
                    <div class="pedestal-ring opp" style="border-color:${m.color};"></div>
                </div>
            </div>

            <div class="combat-log-strip">
                ${combatLog.slice(0, 2).map(l => `
                    <div class="combat-log-line log-${l.type}">
                        <i class="fa-solid ${l.type === 'hit' ? 'fa-burst' : (l.type === 'danger' ? 'fa-triangle-exclamation' : 'fa-bolt')}"></i>
                        <span>${escapeHtml(l.text)}</span>
                    </div>
                `).join('')}
            </div>
        `;
        layout.appendChild(combatStage);

        combatStage.querySelector('#arena-retreat-btn').addEventListener('click', () => {
            clearArenaTimers();
            battleState = 'lobby';
            stateManager.showToast('Retreated safely to the Battle Hub.', 'info');
            render();
        });

        const questCard = document.createElement('div');
        questCard.className = 'battle-quest-card glass-panel';
        questCard.innerHTML = `
            <div class="battle-q-meta">
                <span class="arena-qtype-badge">${qTypeLabel} • ${escapeHtml(qObj.concept || 'Core Strike')}</span>
                <span>Base Strike: <strong>${20 + Math.min(comboStreak * 5, 15) + (activeModifier?.bonusDmg || 0)} DMG${doubleDamageActive ? ' (x2!)' : ''}</strong></span>
            </div>
            <h3 class="battle-q-title">${escapeHtml(qObj.q)}</h3>
            ${qObj.code ? `<pre class="arena-q-code" id="arena-q-code"><code>${escapeHtml(qObj.code)}</code></pre>` : ''}
        `;

        const choices = document.createElement('div');
        choices.className = 'battle-quiz-choices';
        qObj.opts.forEach((opt, idx) => {
            const btn = document.createElement('button');
            btn.className = 'quiz-choice-btn';
            btn.innerHTML = `<span class="choice-key">${String.fromCharCode(65 + idx)}</span> <span>${escapeHtml(opt)}</span>`;
            btn.addEventListener('click', () => handleDuelChoice(idx, btn, choices));
            choices.appendChild(btn);
        });
        questCard.appendChild(choices);
        layout.appendChild(questCard);

        if (activeHintText) {
            const hintBubble = document.createElement('div');
            hintBubble.className = 'bytegpt-hint-whisper glass-panel';
            hintBubble.innerHTML = `
                <i class="fa-solid fa-robot" style="font-size:1.3rem; color:var(--accent-purple);"></i>
                <div><strong>ByteGPT Tactical Whisper:</strong> ${escapeHtml(activeHintText)}</div>
            `;
            layout.appendChild(hintBubble);
        }

        // Combat Action & Tactical Belt Toolbar
        const toolbar = document.createElement('div');
        toolbar.className = 'battle-action-toolbar';
        toolbar.innerHTML = `
            <button class="battle-skill-btn ${abilityUsed ? 'used' : ''}" id="pet-ability-btn" style="background: linear-gradient(135deg, ${ability.color}, var(--accent-purple));">
                <div class="skill-title"><i class="fa-solid ${ability.icon}"></i> ${ability.name} ${abilityUsed ? '(Used)' : ''}</div>
                <div class="skill-sub">${ability.desc}</div>
            </button>
            <button class="battle-skill-btn ${ultCharge >= 100 ? 'ult-ready' : 'used'}" id="arena-ult-btn" ${ultCharge < 100 ? 'disabled' : ''}>
                <div class="skill-title"><i class="fa-solid fa-meteor"></i> ${ultCharge >= 100 ? 'UNLEASH ULTIMATE!' : `Ultimate (${ultCharge}%)`}</div>
                <div class="skill-sub">45 Burst DMG + +15 HP Heal</div>
            </button>
            <button class="battle-skill-btn ${potionUsed ? 'used' : 'item-potion-btn'}" id="arena-potion-btn" ${potionUsed ? 'disabled' : ''}>
                <div class="skill-title">🧪 Nano Potion ${potionUsed ? '(Empty)' : '(+25 HP)'}</div>
                <div class="skill-sub">Emergency heal belt</div>
            </button>
            <button class="battle-skill-btn ${freezeUsed ? 'used' : 'item-freeze-btn'}" id="arena-freeze-btn" ${freezeUsed ? 'disabled' : ''}>
                <div class="skill-title">⏳ Time Freeze ${freezeUsed ? '(Used)' : '(+12s)'}</div>
                <div class="skill-sub">Extend combat clock</div>
            </button>
            <button class="battle-skill-btn ai-whisper-btn" id="ask-bytegpt-btn">
                <div class="skill-title"><i class="fa-solid fa-wand-magic-sparkles"></i> ByteGPT Hint</div>
                <div class="skill-sub">Tactical clue</div>
            </button>
        `;
        layout.appendChild(toolbar);

        toolbar.querySelector('#pet-ability-btn').addEventListener('click', () => handlePetAbility(m));
        toolbar.querySelector('#arena-ult-btn').addEventListener('click', () => handleUltimateBlast(m));
        toolbar.querySelector('#arena-potion-btn').addEventListener('click', () => {
            if (potionUsed) return;
            potionUsed = true;
            userHP = Math.min(100, userHP + 25);
            pushLog(`Used 🧪 Nano Potion (+25 HP)!`, 'info');
            stateManager.showToast('🧪 Restored +25 Battle HP!', 'success');
            render();
        });
        toolbar.querySelector('#arena-freeze-btn').addEventListener('click', () => {
            if (freezeUsed) return;
            freezeUsed = true;
            timerValue += 12;
            pushLog(`Triggered ⏳ Time Freeze (+12s)!`, 'info');
            stateManager.showToast('⏳ Added +12 seconds to the battle timer!', 'info');
            render();
        });
        toolbar.querySelector('#ask-bytegpt-btn').addEventListener('click', () => {
            activeHintText = qObj.hint || 'Read every line of the node carefully before striking!';
            render();
        });

        container.appendChild(layout);
    }

    function startDuelTimer() {
        clearArenaTimers();
        activeDuelTimer = setInterval(() => {
            timerValue--;
            if (timerValue <= 0) {
                clearArenaTimers();
                endBattle(selectedBattleModeId === 'survival' && survivalKills > 0 ? 'win' : 'lose');
            } else {
                const timerEl = document.getElementById('arena-battle-timer');
                if (timerEl) {
                    timerEl.textContent = `${timerValue}s`;
                    if (timerValue <= 15 && timerEl.parentElement) {
                        timerEl.parentElement.classList.add('urgent');
                    }
                }
            }
        }, 1000);
    }

    function handleUltimateBlast(m) {
        if (ultCharge < 100) return;
        ultCharge = 0;
        const ultDmg = 45;
        monsterHP = Math.max(monsterHP - ultDmg, 0);
        userHP = Math.min(100, userHP + 15);
        lastHitSide = 'user';
        isArenaShaking = true;
        pushLog(`☄️ ${pet.name} unleashed MYTHIC ULTIMATE for ${ultDmg} DMG + 15 HP!`, 'hit');
        triggerCombatSpellAnimation('user', ultDmg);
        stateManager.showToast(`☄️ ULTIMATE BLAST! -${ultDmg} HP & +15 Heal!`, 'success');
        setTimeout(() => advanceOrResolveCombat(), 950);
    }

    function handleDuelChoice(idx, btn, choicesContainer) {
        const qObj = battleQuestions[currentQIdx] || { ans: 0, concept: 'Strike' };
        choicesContainer.querySelectorAll('.quiz-choice-btn').forEach(b => { b.style.pointerEvents = 'none'; });

        const m = monsters[selectedMonsterId];
        const answerElapsedSec = (Date.now() - questionShownAtMs) / 1000;

        if (idx === qObj.ans) {
            btn.classList.add('correct');
            comboStreak += 1;
            maxComboStreak = Math.max(maxComboStreak, comboStreak);
            ultCharge = Math.min(100, ultCharge + (comboStreak >= 2 ? 45 : 35));

            let damage = 20 + Math.min((comboStreak - 1) * 5, 15);
            if (activeModifier && activeModifier.bonusDmg) damage += activeModifier.bonusDmg;
            if (activeModifier && activeModifier.healOnHit) userHP = Math.min(100, userHP + activeModifier.healOnHit);
            if (activeModifier && activeModifier.bonusTime) timerValue += activeModifier.bonusTime;

            if (selectedBattleModeId === 'blitz' && answerElapsedSec < 5.5) {
                damage = Math.round(damage * 1.5);
                timerValue += 3;
            }
            if (doubleDamageActive) {
                damage *= 2;
                doubleDamageActive = false;
            }

            monsterHP = Math.max(monsterHP - damage, 0);
            lastHitSide = 'user';
            isArenaShaking = true;
            pushLog(`${pet.name} landed ${damage} DMG! (${comboStreak}x combo)`, 'hit');
            triggerCombatSpellAnimation('user', damage);
            stateManager.showToast(`💥 Direct Hit! -${damage} HP to ${m.name}!`, 'success');
        } else {
            btn.classList.add('wrong');
            comboStreak = 0;
            const allBtns = choicesContainer.querySelectorAll('.quiz-choice-btn');
            if (allBtns[qObj.ans]) allBtns[qObj.ans].classList.add('correct');

            if (shieldActive) {
                shieldActive = false;
                pushLog(`Astral Barrier blocked ${m.name}'s counter-attack!`, 'info');
                stateManager.showToast('🛡️ Astral Shield absorbed the attack!', 'info');
            } else {
                let oppDmg = m.attack + (activeModifier?.bonusRisk || 0);
                if (m.id === 'dragon' && monsterHP <= monsterMaxHP * 0.45) oppDmg += 6;
                userHP = Math.max(userHP - oppDmg, 0);

                if (m.id === 'hydra') {
                    monsterHP = Math.min(monsterMaxHP, monsterHP + 8);
                }

                lastHitSide = 'opp';
                isArenaShaking = true;
                pushLog(`${m.name} countered for ${oppDmg} DMG!`, 'danger');
                triggerCombatSpellAnimation('opp', oppDmg);
                stateManager.showToast(`💥 ${m.name} countered for -${oppDmg} HP!`, 'danger');
            }
        }

        setTimeout(() => advanceOrResolveCombat(), 950);
    }

    function advanceOrResolveCombat() {
        isArenaShaking = false;
        lastHitSide = null;
        if (monsterHP <= 0) {
            if (selectedBattleModeId === 'survival') {
                // Spawn next Endless Survival wave cleanly
                survivalKills++;
                survivalWave++;
                user.arenaBestWave = Math.max(user.arenaBestWave || 0, survivalWave);
                const waveOrder = ['spider', 'slime', 'goblin', 'hydra', 'dragon'];
                const nextId = waveOrder[(survivalWave - 1) % waveOrder.length];
                selectedMonsterId = nextId;
                const nextBoss = monsters[nextId];
                monsterMaxHP = nextBoss.hp + (survivalWave - 1) * 10;
                monsterHP = monsterMaxHP;
                userHP = Math.min(100, userHP + 15);
                timerValue += 20;
                battleQuestions = buildRandomizedBattleDeck(selectedLang, 'survival', 9);
                currentQIdx = 0;
                stateManager.addXP(35);
                pushLog(`🔥 Wave ${survivalWave - 1} cleared! Spawning ${nextBoss.name} (+15 HP, +20s)!`, 'info');
                questionShownAtMs = Date.now();
                render();
                return;
            }
            endBattle('win');
        } else if (userHP <= 0) {
            endBattle(selectedBattleModeId === 'survival' && survivalKills > 0 ? 'win' : 'lose');
        } else if (currentQIdx < battleQuestions.length - 1) {
            currentQIdx++;
            activeHintText = '';
            pickWaveModifier();
            questionShownAtMs = Date.now();
            render();
        } else {
            // If player ran out of wave questions but Monster is still alive in Survival/Long boss fight, deal fresh shuffled deck or resolve by HP
            if (selectedBattleModeId === 'survival' || monsterHP < userHP) {
                endBattle('win');
            } else {
                battleQuestions = buildRandomizedBattleDeck(selectedLang, selectedBattleModeId, 6);
                currentQIdx = 0;
                pickWaveModifier();
                questionShownAtMs = Date.now();
                render();
            }
        }
    }

    function handlePetAbility(m) {
        if (abilityUsed) return;
        abilityUsed = true;

        if (petType === 'dragon') {
            monsterHP = Math.max(monsterHP - 35, 0);
            lastHitSide = 'user';
            pushLog(`${pet.name} unleashed Solar Flame Strike for 35 DMG!`, 'hit');
            triggerCombatSpellAnimation('user', 35);
            stateManager.showToast('🔥 Solar Flame Strike blasted for 35 DMG!', 'success');
            setTimeout(() => advanceOrResolveCombat(), 850);
        } else if (petType === 'kitsune') {
            doubleDamageActive = true;
            pushLog(`${pet.name} ignited Foxfire Overdrive (2x next strike)!`, 'info');
            stateManager.showToast('⚡ Foxfire Overdrive ready! Next hit deals 2x Damage!', 'success');
            render();
        } else if (petType === 'griffin') {
            monsterHP = Math.max(monsterHP - 25, 0);
            lastHitSide = 'user';
            pushLog(`${pet.name} cast Tempest Gust for 25 DMG & cleared the node!`, 'hit');
            triggerCombatSpellAnimation('user', 25);
            stateManager.showToast('🌪️ Tempest Gust dealt 25 DMG!', 'success');
            setTimeout(() => advanceOrResolveCombat(), 850);
        } else if (petType === 'kirin') {
            shieldActive = true;
            pushLog(`${pet.name} raised Astral Barrier!`, 'info');
            stateManager.showToast('🛡️ Astral Barrier raised! Next attack blocked.', 'info');
            render();
        } else {
            userHP = Math.min(userHP + 40, 100);
            pushLog(`${pet.name} activated Immortal Rebirth (+40 HP)!`, 'info');
            stateManager.showToast('💖 Immortal Rebirth restored +40 HP!', 'success');
            render();
        }
    }

    function triggerCombatSpellAnimation(side, damageVal) {
        const overlay = document.getElementById('spell-beam-overlay');
        const userFighter = document.getElementById('user-fighter');
        const oppFighter = document.getElementById('opp-fighter');
        if (!overlay) return;

        const beam = document.createElement('div');
        beam.className = `battle-energy-beam ${side === 'user' ? 'from-user' : 'from-opp'}`;
        overlay.appendChild(beam);

        const dmgTag = document.createElement('div');
        dmgTag.className = `floating-dmg-callout ${side === 'user' ? 'on-opp' : 'on-user'}`;
        dmgTag.textContent = `-${damageVal} HP`;

        if (side === 'user' && oppFighter) oppFighter.appendChild(dmgTag);
        else if (side === 'opp' && userFighter) userFighter.appendChild(dmgTag);

        setTimeout(() => {
            beam.remove();
            dmgTag.remove();
        }, 900);
    }

    function endBattle(outcome) {
        clearArenaTimers();
        battleOutcome = outcome;
        battleState = 'gameover';
        const m = monsters[selectedMonsterId];

        if (outcome === 'win') {
            const modeBonusXp = selectedBattleModeId === 'chaos' ? 35 : (selectedBattleModeId === 'blitz' ? 25 : 0);
            const totalXp = m.xpReward + modeBonusXp + survivalKills * 25;
            stateManager.addXP(totalXp);
            user.points = (user.points || 0) + m.ptsReward;
            user.arenaWins = (user.arenaWins || 0) + 1;
            EmotionEngine.addBond(stateManager, 10);

            const dsaMission = user.missions.find(ms => ms.id === 3);
            if (dsaMission && !dsaMission.done) {
                dsaMission.done = true;
                stateManager.addXP(dsaMission.reward);
                user.points += dsaMission.reward;
            }
            stateManager.showToast(`🏆 VICTORY! +${totalXp} XP & +${m.ptsReward} Care Pts!`, 'success');
        } else {
            stateManager.addXP(15);
            stateManager.showToast(`Battle ended! ${pet.name} gained +15 XP from training.`, 'warning');
        }
        stateManager.saveState();
        render();
    }

    function renderGameOver() {
        const m = monsters[selectedMonsterId];
        const modeObj = BATTLE_MODES.find(bm => bm.id === selectedBattleModeId) || BATTLE_MODES[0];
        const card = document.createElement('div');
        card.className = 'battle-gameover-card glass-panel';

        if (battleOutcome === 'win') {
            card.innerHTML = `
                <div class="gameover-pet-hero">
                    ${getPetSVG(petType, pet.stage, EMOTION_STATES.ECSTATIC, 'idle', { motion: 'anim-pet-ecstatic' })}
                </div>
                <span class="gameover-pill win">${modeObj.icon} ${modeObj.title.toUpperCase()} VICTORY</span>
                <h2>${escapeHtml(pet.name)} Conquered ${selectedBattleModeId === 'survival' ? `Wave ${survivalWave}` : m.name}! 🎉</h2>
                <p>Cleared in <strong>${Math.max(1, initialTimeLimit - timerValue)}s</strong> with a peak streak of <strong>${maxComboStreak}x</strong>!</p>
                <div class="gameover-topics-box">
                    <strong>Concepts Mastered:</strong>
                    <div>${battleQuestions.slice(0, currentQIdx + 1).map(q => `<span class="topic-chip">${escapeHtml(q.concept)}</span>`).join('')}</div>
                </div>
                <div class="gameover-reward-row">
                    <span>+${m.xpReward} XP</span>
                    <span>+${m.ptsReward} Care Pts</span>
                    <span>+10 Bond</span>
                </div>
            `;
        } else {
            card.innerHTML = `
                <div class="gameover-pet-hero">
                    ${getPetSVG(petType, pet.stage, EMOTION_STATES.DETERMINED, 'idle')}
                </div>
                <span class="gameover-pill lose">REGROUP &amp; RETRY</span>
                <h2>${m.name} Escaped!</h2>
                <p>Review these randomized nodes and challenge ${m.name} again—${escapeHtml(pet.name)} believes in you!</p>
                <div class="gameover-topics-box">
                    <strong>Nodes to Review:</strong>
                    <div>${battleQuestions.slice(0, 5).map(q => `<span class="topic-chip">${escapeHtml(q.concept)}</span>`).join('')}</div>
                </div>
                <div class="gameover-reward-row">
                    <span>+15 Training XP</span>
                </div>
            `;
        }

        const btnRow = document.createElement('div');
        btnRow.style.cssText = 'display:flex; gap:10px; justify-content:center; flex-wrap:wrap; margin-top:1.2rem;';

        const rematchBtn = document.createElement('button');
        rematchBtn.className = 'btn-primary';
        rematchBtn.innerHTML = `<i class="fa-solid fa-rotate"></i> Rematch (${modeObj.title})`;
        rematchBtn.addEventListener('click', beginCombatNow);

        const lobbyBtn = document.createElement('button');
        lobbyBtn.className = 'btn-secondary';
        lobbyBtn.innerHTML = `<i class="fa-solid fa-arrow-left"></i> Return to Battle Hub`;
        lobbyBtn.addEventListener('click', () => {
            battleState = 'lobby';
            render();
        });

        btnRow.appendChild(rematchBtn);
        btnRow.appendChild(lobbyBtn);
        card.appendChild(btnRow);
        container.appendChild(card);
    }

    render();
}

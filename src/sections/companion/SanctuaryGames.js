/* ==========================================================================
   ByteBuddy - Sanctuary Mini-Games Hub (4 Interactive Mini-Games)
   1. Rune Memory Match  2. Bug Catcher Arcade
   3. Simon Sparkle Sequence  4. Treat Rain Catcher
   ========================================================================== */

import { getPetSVG } from './PetSVG.js';
import { EmotionEngine, EMOTION_STATES } from './EmotionEngine.js';
import { escapeHtml } from '../../main.js';

const RUNE_PAIRS = [
    { id: 'braces', symbol: '{ }', label: 'Block', color: '#8b5cf6' },
    { id: 'arrow', symbol: '=>', label: 'Arrow Fn', color: '#0ea5e9' },
    { id: 'array', symbol: '[ ]', label: 'Array', color: '#10b981' },
    { id: 'loop', symbol: 'for()', label: 'Loop', color: '#f59e0b' },
    { id: 'func', symbol: 'def', label: 'Define', color: '#f43f5e' },
    { id: 'star', symbol: '★', label: 'Mythic', color: '#ec4899' }
];

const SIMON_RUNES = [
    { id: 0, label: 'Solar', icon: 'fa-fire', color: '#f97316', bg: '#fff7ed', glow: 'rgba(249,115,22,0.45)' },
    { id: 1, label: 'Aqua', icon: 'fa-droplet', color: '#0ea5e9', bg: '#f0f9ff', glow: 'rgba(14,165,233,0.45)' },
    { id: 2, label: 'Aero', icon: 'fa-leaf', color: '#10b981', bg: '#ecfdf5', glow: 'rgba(16,185,129,0.45)' },
    { id: 3, label: 'Astral', icon: 'fa-star', color: '#8b5cf6', bg: '#faf5ff', glow: 'rgba(139,92,246,0.45)' }
];

export function showSanctuaryGamesModal(stateManager, onRewardCallback = null) {
    const { user, pet } = stateManager.state;

    let activeGame = 'menu'; // 'menu', 'memory', 'catcher', 'simon', 'rain', 'result'
    let gameResult = null;

    // Memory Match state
    let cards = [];
    let flippedIndices = [];
    let matchedCount = 0;
    let moves = 0;
    let isLocked = false;

    // Bug Catcher state
    let catcherTimer = 15;
    let catcherScore = 0;
    let catcherHits = 0;

    // Simon Sparkle Sequence state
    let simonSequence = [];
    let simonPlayerStep = 0;
    let simonRound = 1;
    let simonShowing = false;
    let simonActivePad = -1;
    let simonStatus = 'Watch the glowing runes!';

    // Treat Rain Catcher state
    let rainTimer = 16;
    let rainScore = 0;
    let rainPetX = 50; // percentage
    let rainItems = []; // { id, x, y, speed, kind: 'berry'|'gold'|'bug' }

    // Timers & Listeners
    let activeTimers = [];
    let activeIntervals = [];
    let rainKeyHandler = null;

    const overlay = document.createElement('div');
    overlay.className = 'codex-modal-overlay';

    function registerTimeout(fn, ms) {
        const id = setTimeout(fn, ms);
        activeTimers.push(id);
        return id;
    }

    function registerInterval(fn, ms) {
        const id = setInterval(fn, ms);
        activeIntervals.push(id);
        return id;
    }

    function cleanupRuntime() {
        activeTimers.forEach(clearTimeout);
        activeIntervals.forEach(clearInterval);
        activeTimers = [];
        activeIntervals = [];
        if (rainKeyHandler && typeof window !== 'undefined' && typeof window.removeEventListener === 'function') {
            window.removeEventListener('keydown', rainKeyHandler);
            rainKeyHandler = null;
        }
    }

    function closeModal() {
        cleanupRuntime();
        overlay.remove();
    }

    function finishGameWithReward(title, summaryText, points, xp, bond, moodGain) {
        cleanupRuntime();
        user.points = (user.points || 0) + points;
        user.miniGamesWon = (user.miniGamesWon || 0) + 1;
        pet.mood = Math.min((pet.mood || 80) + moodGain, 100);
        EmotionEngine.addBond(stateManager, bond);
        stateManager.addXP(xp);
        stateManager.saveState();

        stateManager.showToast(`🎮 ${title}! +${points} Care Pts, +${xp} XP & +${bond} Bond!`, 'success');
        if (typeof onRewardCallback === 'function') onRewardCallback();

        gameResult = { title, summaryText, points, xp, bond, moodGain };
        activeGame = 'result';
        render();
    }

    // --- GAME 1: RUNE MEMORY MATCH ---
    function startMemoryGame() {
        cleanupRuntime();
        cards = [...RUNE_PAIRS, ...RUNE_PAIRS]
            .map((item, idx) => ({ ...item, uid: idx, flipped: false, matched: false }))
            .sort(() => Math.random() - 0.5);
        flippedIndices = [];
        matchedCount = 0;
        moves = 0;
        isLocked = false;
        activeGame = 'memory';
        render();
    }

    // --- GAME 2: BUG CATCHER ARCADE ---
    function startCatcherGame() {
        cleanupRuntime();
        catcherTimer = 15;
        catcherScore = 0;
        catcherHits = 0;
        activeGame = 'catcher';
        render();
    }

    // --- GAME 3: SIMON SPARKLE SEQUENCE ---
    function startSimonGame() {
        cleanupRuntime();
        simonSequence = [Math.floor(Math.random() * 4), Math.floor(Math.random() * 4)];
        simonRound = 1;
        simonPlayerStep = 0;
        activeGame = 'simon';
        playSimonRound();
    }

    function playSimonRound() {
        simonShowing = true;
        simonActivePad = -1;
        simonPlayerStep = 0;
        simonStatus = `Round ${simonRound}/4: Watch closely...`;
        render();

        simonSequence.forEach((padId, stepIdx) => {
            registerTimeout(() => {
                simonActivePad = padId;
                render();
                registerTimeout(() => {
                    simonActivePad = -1;
                    render();
                }, 420);
            }, 600 + stepIdx * 650);
        });

        registerTimeout(() => {
            simonShowing = false;
            simonActivePad = -1;
            simonStatus = `Your turn! Repeat ${simonSequence.length} runes in order.`;
            render();
        }, 650 + simonSequence.length * 650);
    }

    // --- GAME 4: TREAT RAIN CATCHER ---
    function startRainGame() {
        cleanupRuntime();
        rainTimer = 16;
        rainScore = 0;
        rainPetX = 50;
        rainItems = [];
        activeGame = 'rain';
        render();
    }

    function render() {
        overlay.innerHTML = '';

        const modal = document.createElement('div');
        modal.className = 'codex-modal-card sanctuary-game-card';

        const header = document.createElement('div');
        header.className = 'codex-modal-header';
        header.innerHTML = `
            <div>
                <span class="codex-eyebrow"><i class="fa-solid fa-gamepad"></i> Sanctuary Playroom • 4 Mini-Games</span>
                <h2>Play Mini-Games with ${escapeHtml(pet.name)}</h2>
            </div>
            <button class="codex-close-btn" id="game-close-btn" title="Close"><i class="fa-solid fa-xmark"></i></button>
        `;
        modal.appendChild(header);
        header.querySelector('#game-close-btn').addEventListener('click', closeModal);

        if (activeGame === 'menu') {
            const menuBody = document.createElement('div');
            menuBody.innerHTML = `
                <div class="game-companion-banner">
                    <div style="width: 68px; height: 68px; flex-shrink: 0;">
                        ${getPetSVG(pet.type, pet.stage, EMOTION_STATES.PLAYFUL, 'idle')}
                    </div>
                    <div>
                        <h4 style="margin:0 0 3px 0; color: var(--text-main);">Pick a game to play together!</h4>
                        <p style="margin:0; font-size:0.84rem; color: var(--text-muted);">
                            Every round boosts <strong>${escapeHtml(pet.name)}'s Mood</strong> and awards Care Points, XP &amp; Friendship Bond.
                        </p>
                    </div>
                </div>

                <div class="game-choice-grid">
                    <div class="game-choice-card" id="pick-memory-btn">
                        <div class="game-choice-icon" style="background: #f5f3ff; color: #7c3aed;"><i class="fa-solid fa-clone"></i></div>
                        <h3>Rune Memory Match</h3>
                        <p>Pair 6 coding syntax runes in as few flips as possible.</p>
                        <div class="game-reward-tag">+25 Pts • +15 XP • +12 Bond</div>
                        <button class="btn-primary" style="width:100%; margin-top:8px;">Play Memory</button>
                    </div>

                    <div class="game-choice-card" id="pick-catcher-btn">
                        <div class="game-choice-icon" style="background: #fff1f2; color: #e11d48;"><i class="fa-solid fa-bug"></i></div>
                        <h3>Bug Catcher Arcade</h3>
                        <p>Tap fast bugs and golden stars before they disappear in 15s!</p>
                        <div class="game-reward-tag">Up to +40 Pts • +20 XP • +15 Bond</div>
                        <button class="btn-primary" style="width:100%; margin-top:8px; background:var(--accent-purple); border-color:var(--accent-purple-dark); border-bottom-color:var(--accent-purple-dark);">Play Bug Catcher</button>
                    </div>

                    <div class="game-choice-card" id="pick-simon-btn">
                        <div class="game-choice-icon" style="background: #fffbeb; color: #d97706;"><i class="fa-solid fa-wand-sparkles"></i></div>
                        <h3>Rune Sequence Echo</h3>
                        <p>Memorize and repeat the glowing 4-element magic sequence!</p>
                        <div class="game-reward-tag">+30 Pts • +20 XP • +15 Bond</div>
                        <button class="btn-primary" style="width:100%; margin-top:8px; background:#f59e0b; border-color:#d97706; border-bottom-color:#d97706;">Play Sequence</button>
                    </div>

                    <div class="game-choice-card" id="pick-rain-btn">
                        <div class="game-choice-icon" style="background: #ecfdf5; color: #059669;"><i class="fa-solid fa-apple-whole"></i></div>
                        <h3>Treat Rain Catcher</h3>
                        <p>Move ${escapeHtml(pet.name)} left &amp; right to catch falling berries and dodge bugs!</p>
                        <div class="game-reward-tag">Up to +35 Pts • +20 XP • +15 Bond</div>
                        <button class="btn-primary" style="width:100%; margin-top:8px; background:#0ea5e9; border-color:#0284c7; border-bottom-color:#0284c7;">Play Treat Rain</button>
                    </div>
                </div>
            `;
            modal.appendChild(menuBody);

            menuBody.querySelector('#pick-memory-btn').addEventListener('click', startMemoryGame);
            menuBody.querySelector('#pick-catcher-btn').addEventListener('click', startCatcherGame);
            menuBody.querySelector('#pick-simon-btn').addEventListener('click', startSimonGame);
            menuBody.querySelector('#pick-rain-btn').addEventListener('click', startRainGame);
        } else if (activeGame === 'memory') {
            const topBar = document.createElement('div');
            topBar.className = 'game-hud-bar';
            topBar.innerHTML = `
                <span><i class="fa-solid fa-wand-sparkles" style="color:var(--accent-purple);"></i> Pairs: <strong>${matchedCount} / ${RUNE_PAIRS.length}</strong></span>
                <span><i class="fa-solid fa-shoe-prints" style="color:var(--accent-green);"></i> Moves: <strong>${moves}</strong></span>
                <button class="editor-btn-small" id="back-to-game-menu"><i class="fa-solid fa-arrow-left"></i> Back</button>
            `;
            modal.appendChild(topBar);
            topBar.querySelector('#back-to-game-menu').addEventListener('click', () => { cleanupRuntime(); activeGame = 'menu'; render(); });

            const board = document.createElement('div');
            board.className = 'rune-memory-grid';
            cards.forEach((card, index) => {
                const cardBtn = document.createElement('button');
                cardBtn.className = `rune-card ${card.flipped || card.matched ? 'revealed' : ''} ${card.matched ? 'matched' : ''}`;
                cardBtn.innerHTML = (card.flipped || card.matched)
                    ? `<span class="rune-symbol" style="color:${card.color};">${card.symbol}</span><span class="rune-label">${card.label}</span>`
                    : `<i class="fa-solid fa-sparkles"></i>`;

                cardBtn.addEventListener('click', () => {
                    if (isLocked || card.flipped || card.matched) return;
                    card.flipped = true;
                    flippedIndices.push(index);
                    render();

                    if (flippedIndices.length === 2) {
                        moves += 1;
                        isLocked = true;
                        const [i1, i2] = flippedIndices;
                        if (cards[i1].id === cards[i2].id) {
                            cards[i1].matched = true;
                            cards[i2].matched = true;
                            matchedCount += 1;
                            flippedIndices = [];
                            isLocked = false;
                            if (matchedCount === RUNE_PAIRS.length) {
                                registerTimeout(() => {
                                    const bonus = moves <= 9 ? 10 : 0;
                                    finishGameWithReward(
                                        'Rune Memory Cleared',
                                        `Matched all ${RUNE_PAIRS.length} coding runes in ${moves} moves!`,
                                        25 + bonus, 15, 12, 15
                                    );
                                }, 400);
                            } else render();
                        } else {
                            registerTimeout(() => {
                                cards[i1].flipped = false;
                                cards[i2].flipped = false;
                                flippedIndices = [];
                                isLocked = false;
                                render();
                            }, 600);
                        }
                    }
                });
                board.appendChild(cardBtn);
            });
            modal.appendChild(board);
        } else if (activeGame === 'catcher') {
            const hud = document.createElement('div');
            hud.className = 'game-hud-bar';
            hud.innerHTML = `
                <span><i class="fa-solid fa-star" style="color:var(--accent-amber);"></i> Score: <strong id="catcher-score-val">${catcherScore}</strong></span>
                <span><i class="fa-solid fa-clock" style="color:var(--accent-coral);"></i> Time: <strong id="catcher-time-val">${catcherTimer}s</strong></span>
                <button class="editor-btn-small" id="catcher-quit-btn"><i class="fa-solid fa-arrow-left"></i> Quit</button>
            `;
            modal.appendChild(hud);
            hud.querySelector('#catcher-quit-btn').addEventListener('click', () => { cleanupRuntime(); activeGame = 'menu'; render(); });

            const arena = document.createElement('div');
            arena.className = 'bug-catcher-stage';
            arena.innerHTML = `<div class="bug-catcher-pet-helper">${getPetSVG(pet.type, pet.stage, EMOTION_STATES.PLAYFUL, 'idle')}</div>`;
            modal.appendChild(arena);

            const spawnTarget = () => {
                const isStar = Math.random() < 0.25;
                const target = document.createElement('button');
                target.className = `catcher-target ${isStar ? 'star' : 'bug'}`;
                target.style.left = `${Math.floor(Math.random() * 76) + 12}%`;
                target.style.top = `${Math.floor(Math.random() * 68) + 14}%`;
                target.innerHTML = isStar ? `<i class="fa-solid fa-star"></i><span>+20</span>` : `<i class="fa-solid fa-bug"></i><span>+10</span>`;
                target.addEventListener('click', (e) => {
                    e.stopPropagation();
                    catcherScore += isStar ? 20 : 10;
                    catcherHits += 1;
                    const sEl = modal.querySelector('#catcher-score-val');
                    if (sEl) sEl.textContent = String(catcherScore);
                    target.remove();
                });
                arena.appendChild(target);
                registerTimeout(() => { if (target.parentNode) target.remove(); }, 1350);
            };

            spawnTarget();
            registerInterval(spawnTarget, 650);
            registerInterval(() => {
                catcherTimer -= 1;
                const tEl = modal.querySelector('#catcher-time-val');
                if (tEl) tEl.textContent = `${catcherTimer}s`;
                if (catcherTimer <= 0) {
                    const earnedPts = Math.min(Math.max(15, Math.round(catcherScore / 4)), 40);
                    const earnedXP = Math.min(Math.max(10, Math.round(catcherScore / 6)), 25);
                    finishGameWithReward(
                        'Bug Catcher Complete',
                        `Caught ${catcherHits} targets for a score of ${catcherScore}!`,
                        earnedPts, earnedXP, 15, 15
                    );
                }
            }, 1000);
        } else if (activeGame === 'simon') {
            const hud = document.createElement('div');
            hud.className = 'game-hud-bar';
            hud.innerHTML = `
                <span><i class="fa-solid fa-wand-sparkles" style="color:var(--accent-amber);"></i> Round: <strong>${simonRound} / 4</strong></span>
                <span style="font-weight:700; color:var(--accent-purple-dark);">${simonStatus}</span>
                <button class="editor-btn-small" id="simon-quit-btn"><i class="fa-solid fa-arrow-left"></i> Back</button>
            `;
            modal.appendChild(hud);
            hud.querySelector('#simon-quit-btn').addEventListener('click', () => { cleanupRuntime(); activeGame = 'menu'; render(); });

            const grid = document.createElement('div');
            grid.className = 'simon-runes-grid';
            SIMON_RUNES.forEach(pad => {
                const isLit = simonActivePad === pad.id;
                const btn = document.createElement('button');
                btn.className = `simon-pad-btn ${isLit ? 'lit' : ''}`;
                btn.style.cssText = `background:${pad.bg}; color:${pad.color}; border-color:${isLit ? pad.color : 'var(--border-color)'}; ${isLit ? `box-shadow: 0 0 22px ${pad.glow}; transform: scale(1.04);` : ''}`;
                btn.innerHTML = `<i class="fa-solid ${pad.icon}"></i><span>${pad.label}</span>`;
                btn.addEventListener('click', () => {
                    if (simonShowing) return;
                    simonActivePad = pad.id;
                    render();
                    registerTimeout(() => { simonActivePad = -1; render(); }, 220);

                    if (pad.id === simonSequence[simonPlayerStep]) {
                        simonPlayerStep += 1;
                        if (simonPlayerStep >= simonSequence.length) {
                            if (simonRound >= 4) {
                                registerTimeout(() => {
                                    finishGameWithReward(
                                        'Rune Sequence Mastered',
                                        `Echoed all 4 mythic sequences with ${pet.name}!`,
                                        30, 20, 15, 15
                                    );
                                }, 320);
                            } else {
                                simonRound += 1;
                                simonSequence.push(Math.floor(Math.random() * 4));
                                registerTimeout(playSimonRound, 550);
                            }
                        }
                    } else {
                        stateManager.showToast('Oops! Let us replay that sequence together!', 'warning');
                        registerTimeout(playSimonRound, 600);
                    }
                });
                grid.appendChild(btn);
            });
            modal.appendChild(grid);
        } else if (activeGame === 'rain') {
            const hud = document.createElement('div');
            hud.className = 'game-hud-bar';
            hud.innerHTML = `
                <span><i class="fa-solid fa-apple-whole" style="color:var(--accent-green);"></i> Score: <strong id="rain-score-val">${rainScore}</strong></span>
                <span><i class="fa-solid fa-clock" style="color:var(--accent-coral);"></i> Time: <strong id="rain-time-val">${rainTimer}s</strong></span>
                <button class="editor-btn-small" id="rain-quit-btn"><i class="fa-solid fa-arrow-left"></i> Quit</button>
            `;
            modal.appendChild(hud);
            hud.querySelector('#rain-quit-btn').addEventListener('click', () => { cleanupRuntime(); activeGame = 'menu'; render(); });

            const stage = document.createElement('div');
            stage.className = 'treat-rain-stage';
            const petEl = document.createElement('div');
            petEl.className = 'rain-catcher-pet';
            petEl.style.left = `${rainPetX}%`;
            petEl.innerHTML = getPetSVG(pet.type, pet.stage, EMOTION_STATES.PLAYFUL, 'idle', { motion: 'walk' });
            stage.appendChild(petEl);
            modal.appendChild(stage);

            const ctrlBar = document.createElement('div');
            ctrlBar.className = 'rain-controls-row';
            ctrlBar.innerHTML = `
                <button class="btn-secondary" id="rain-left-btn"><i class="fa-solid fa-arrow-left"></i> Move Left</button>
                <span style="font-size:0.78rem; color:var(--text-muted); font-weight:700;">Use Arrow keys, buttons, or move pointer!</span>
                <button class="btn-secondary" id="rain-right-btn">Move Right <i class="fa-solid fa-arrow-right"></i></button>
            `;
            modal.appendChild(ctrlBar);

            const movePet = (nextX) => {
                rainPetX = Math.max(10, Math.min(90, nextX));
                petEl.style.left = `${rainPetX}%`;
            };

            ctrlBar.querySelector('#rain-left-btn').addEventListener('click', () => movePet(rainPetX - 12));
            ctrlBar.querySelector('#rain-right-btn').addEventListener('click', () => movePet(rainPetX + 12));
            stage.addEventListener('mousemove', (e) => {
                const rect = stage.getBoundingClientRect();
                if (rect.width > 0) movePet(((e.clientX - rect.left) / rect.width) * 100);
            });

            rainKeyHandler = (e) => {
                if (e.key === 'ArrowLeft') movePet(rainPetX - 10);
                else if (e.key === 'ArrowRight') movePet(rainPetX + 10);
            };
            if (typeof window !== 'undefined' && typeof window.addEventListener === 'function') {
                window.addEventListener('keydown', rainKeyHandler);
            }

            let dropUid = 0;
            registerInterval(() => {
                const roll = Math.random();
                const kind = roll < 0.22 ? 'bug' : (roll < 0.45 ? 'gold' : 'berry');
                const x = Math.floor(Math.random() * 82) + 9;
                const el = document.createElement('div');
                el.className = `rain-drop drop-${kind}`;
                el.style.left = `${x}%`;
                el.style.top = '0%';
                el.innerHTML = kind === 'bug'
                    ? `<i class="fa-solid fa-bug"></i>`
                    : (kind === 'gold' ? `<i class="fa-solid fa-star"></i>` : `<i class="fa-solid fa-apple-whole"></i>`);
                stage.appendChild(el);
                rainItems.push({ id: ++dropUid, x, y: 0, speed: 3.4 + Math.random() * 1.8, kind, el });
            }, 560);

            registerInterval(() => {
                for (let i = rainItems.length - 1; i >= 0; i--) {
                    const it = rainItems[i];
                    it.y += it.speed;
                    it.el.style.top = `${it.y}%`;
                    // Check catch near bottom (74-92% height, within 11% X)
                    if (it.y >= 74 && it.y <= 92 && Math.abs(it.x - rainPetX) <= 11) {
                        rainScore += it.kind === 'gold' ? 20 : (it.kind === 'berry' ? 10 : -10);
                        rainScore = Math.max(0, rainScore);
                        const sEl = modal.querySelector('#rain-score-val');
                        if (sEl) sEl.textContent = String(rainScore);
                        it.el.remove();
                        rainItems.splice(i, 1);
                    } else if (it.y > 100) {
                        it.el.remove();
                        rainItems.splice(i, 1);
                    }
                }
            }, 60);

            registerInterval(() => {
                rainTimer -= 1;
                const tEl = modal.querySelector('#rain-time-val');
                if (tEl) tEl.textContent = `${rainTimer}s`;
                if (rainTimer <= 0) {
                    const pts = Math.min(Math.max(15, Math.round(rainScore / 4)), 35);
                    const xp = Math.min(Math.max(12, Math.round(rainScore / 6)), 22);
                    finishGameWithReward(
                        'Treat Rain Complete',
                        `${escapeHtml(pet.name)} caught treats for ${rainScore} points!`,
                        pts, xp, 15, 15
                    );
                }
            }, 1000);
        } else if (activeGame === 'result' && gameResult) {
            const resDiv = document.createElement('div');
            resDiv.className = 'game-result-box';
            resDiv.innerHTML = `
                <div style="width: 118px; height: 118px; margin: 0 auto;">
                    ${getPetSVG(pet.type, pet.stage, EMOTION_STATES.ECSTATIC, 'idle', { motion: 'anim-pet-ecstatic' })}
                </div>
                <h3>${gameResult.title}! 🎉</h3>
                <p>${gameResult.summaryText}</p>
                <div class="game-reward-chips">
                    <span>+${gameResult.points} Care Pts</span>
                    <span>+${gameResult.xp} XP</span>
                    <span>+${gameResult.bond} Bond</span>
                </div>
                <div style="display:flex; gap:10px; justify-content:center; margin-top:1.3rem;">
                    <button class="btn-secondary" id="play-again-btn">Play Another Game</button>
                    <button class="btn-primary" id="finish-game-btn">Back to Sanctuary</button>
                </div>
            `;
            modal.appendChild(resDiv);
            resDiv.querySelector('#play-again-btn').addEventListener('click', () => { activeGame = 'menu'; render(); });
            resDiv.querySelector('#finish-game-btn').addEventListener('click', closeModal);
        }

        overlay.appendChild(modal);
    }

    overlay.addEventListener('click', (e) => {
        if (e.target === overlay) closeModal();
    });

    render();
    document.body.appendChild(overlay);
}

/* ==========================================================================
   ByteBuddy - Interactive Flashcards & Quick Code Drills
   Bite-sized swipeable revision cards for Python, JavaScript, DSA & Web
   ========================================================================== */

import { getPetSVG } from '../companion/PetSVG.js';
import { EmotionEngine, EMOTION_STATES } from '../companion/EmotionEngine.js';

const FLASHCARD_DECK = [
    {
        id: 'fc_py_1',
        topic: 'Python',
        color: '#0ea5e9',
        bg: '#f0f9ff',
        prompt: 'How do you create a dictionary with key "name" and value "Pyra" in Python?',
        code: 'pet = ???',
        answer: 'pet = {"name": "Pyra"}',
        tip: 'Curly braces { } with colon key:value pairs create dictionaries in O(1) lookup time.'
    },
    {
        id: 'fc_py_2',
        topic: 'Python',
        color: '#0ea5e9',
        bg: '#f0f9ff',
        prompt: 'What does list comprehension [x * 2 for x in [1, 2, 3]] return?',
        code: '[x * 2 for x in [1, 2, 3]]',
        answer: '[2, 4, 6]',
        tip: 'List comprehensions build a new transformed list in a single concise expression.'
    },
    {
        id: 'fc_py_3',
        topic: 'Python',
        color: '#0ea5e9',
        bg: '#f0f9ff',
        prompt: 'How do you safely get a dictionary key without raising KeyError if it is missing?',
        code: 'stats.???("mana", 0)',
        answer: 'stats.get("mana", 0)',
        tip: '.get(key, default) returns your fallback value cleanly when a key is absent.'
    },
    {
        id: 'fc_js_1',
        topic: 'JavaScript',
        color: '#f59e0b',
        bg: '#fffbeb',
        prompt: 'What is the difference between === and == in JavaScript?',
        code: '"5" == 5  vs  "5" === 5',
        answer: '=== checks strict equality (value AND type); == performs type coercion.',
        tip: 'Always prefer === in modern JavaScript to avoid unexpected implicit type conversions.'
    },
    {
        id: 'fc_js_2',
        topic: 'JavaScript',
        color: '#f59e0b',
        bg: '#fffbeb',
        prompt: 'Which array method creates a new array containing only elements that pass a test?',
        code: 'nums.???(n => n > 10)',
        answer: 'nums.filter(n => n > 10)',
        tip: 'Use .filter() to keep matching items, .map() to transform items, and .reduce() to combine them.'
    },
    {
        id: 'fc_js_3',
        topic: 'JavaScript',
        color: '#f59e0b',
        bg: '#fffbeb',
        prompt: 'How do you destructure name and level from a companion object?',
        code: 'const ??? = pet;',
        answer: 'const { name, level } = pet;',
        tip: 'Object destructuring extracts properties directly into local variables cleanly.'
    },
    {
        id: 'fc_dsa_1',
        topic: 'DSA & Logic',
        color: '#8b5cf6',
        bg: '#faf5ff',
        prompt: 'What is the time complexity of Binary Search on a sorted array of N items?',
        code: 'mid = (low + high) // 2',
        answer: 'O(log N)',
        tip: 'Binary search halves the remaining search interval on every comparison step.'
    },
    {
        id: 'fc_dsa_2',
        topic: 'DSA & Logic',
        color: '#8b5cf6',
        bg: '#faf5ff',
        prompt: 'Which data structure follows LIFO (Last-In, First-Out) order?',
        code: 'push() & pop()',
        answer: 'Stack',
        tip: 'Call stacks, undo history, and bracket-matching parsers all rely on Stacks (vs FIFO Queues).'
    },
    {
        id: 'fc_dsa_3',
        topic: 'DSA & Logic',
        color: '#8b5cf6',
        bg: '#faf5ff',
        prompt: 'Why is a Hash Map preferred for frequency counting?',
        code: 'counts[item] = (counts[item] || 0) + 1',
        answer: 'Average O(1) insert and lookup time.',
        tip: 'Converting nested loops into a Hash Map often drops runtime from O(N^2) to O(N).'
    },
    {
        id: 'fc_web_1',
        topic: 'HTML & CSS',
        color: '#10b981',
        bg: '#ecfdf5',
        prompt: 'Which CSS property aligns items along the main axis inside display: flex?',
        code: 'display: flex;\n???: center;',
        answer: 'justify-content: center;',
        tip: 'justify-content controls the main axis; align-items controls the cross axis.'
    },
    {
        id: 'fc_web_2',
        topic: 'HTML & CSS',
        color: '#10b981',
        bg: '#ecfdf5',
        prompt: 'Which semantic HTML tag represents self-contained content like a blog post or card?',
        code: '<???>...</???>',
        answer: '<article>',
        tip: 'Semantic tags (<article>, <nav>, <main>, <section>) boost accessibility and screen-reader clarity.'
    }
];

export function renderFlashcardDrills(container, stateManager, onExitToPaths = null) {
    const { user, pet } = stateManager.state;

    let selectedTopic = 'All';
    let queue = [];
    let currentIdx = 0;
    let isFlipped = false;
    let combo = 0;
    let maxCombo = 0;
    let masteredCount = 0;
    let sessionDone = false;

    const topics = ['All', 'Python', 'JavaScript', 'DSA & Logic', 'HTML & CSS'];

    function loadDeck(topic) {
        selectedTopic = topic;
        const filtered = topic === 'All'
            ? FLASHCARD_DECK
            : FLASHCARD_DECK.filter(c => c.topic === topic);
        queue = [...filtered].sort(() => Math.random() - 0.5);
        currentIdx = 0;
        isFlipped = false;
        combo = 0;
        maxCombo = 0;
        masteredCount = 0;
        sessionDone = false;
    }

    loadDeck('All');

    function completeSession() {
        sessionDone = true;
        const xpGain = 15 + maxCombo * 2;
        const ptsGain = 15;
        user.points = (user.points || 0) + ptsGain;
        user.flashcardDrills = (user.flashcardDrills || 0) + 1;
        EmotionEngine.addBond(stateManager, 8);
        stateManager.addXP(xpGain);
        stateManager.saveState();
        stateManager.showToast(`⚡ Drill Complete! +${xpGain} XP, +${ptsGain} Care Pts & +8 Bond!`, 'success');
        render();
    }

    function render() {
        container.innerHTML = '';

        const shell = document.createElement('div');
        shell.className = 'flashcards-shell';

        // Topic Bar + Stats
        const topRow = document.createElement('div');
        topRow.className = 'flashcard-topbar';

        const topicPills = document.createElement('div');
        topicPills.className = 'flashcard-topic-pills';
        topics.forEach(t => {
            const btn = document.createElement('button');
            btn.className = `editor-btn-small ${selectedTopic === t ? 'active' : ''}`;
            btn.style.cssText = selectedTopic === t
                ? 'background: var(--accent-purple); color: white; border-color: var(--accent-purple-dark);'
                : 'background: white;';
            btn.textContent = t;
            btn.addEventListener('click', () => {
                loadDeck(t);
                render();
            });
            topicPills.appendChild(btn);
        });
        topRow.appendChild(topicPills);

        const statsRow = document.createElement('div');
        statsRow.className = 'flashcard-stats-row';
        statsRow.innerHTML = `
            <span class="flash-stat-chip combo"><i class="fa-solid fa-fire"></i> ${combo}x Combo</span>
            <span class="flash-stat-chip">${Math.min(currentIdx + 1, queue.length)} / ${queue.length}</span>
            ${onExitToPaths ? '<button class="editor-btn-small" id="back-paths-btn"><i class="fa-solid fa-book-open"></i> Lesson Paths</button>' : ''}
        `;
        topRow.appendChild(statsRow);
        shell.appendChild(topRow);

        if (onExitToPaths && topRow.querySelector('#back-paths-btn')) {
            topRow.querySelector('#back-paths-btn').addEventListener('click', onExitToPaths);
        }

        // Progress Bar
        const progressPct = queue.length > 0 ? Math.round(((sessionDone ? queue.length : currentIdx) / queue.length) * 100) : 0;
        const progBar = document.createElement('div');
        progBar.className = 'flashcard-progress-outer';
        progBar.innerHTML = `<div class="flashcard-progress-fill" style="width:${progressPct}%;"></div>`;
        shell.appendChild(progBar);

        if (sessionDone) {
            const finishCard = document.createElement('div');
            finishCard.className = 'flashcard-finish-panel glass-panel';
            finishCard.innerHTML = `
                <div style="width: 120px; height: 120px; margin: 0 auto 0.6rem auto;">
                    ${getPetSVG(pet.type, pet.stage, EMOTION_STATES.PROUD, 'idle', { motion: 'anim-pet-ecstatic' })}
                </div>
                <h2 style="font-family: var(--font-header); color: var(--text-main); margin-bottom: 6px;">Quick Drill Mastered! ⚡</h2>
                <p style="color: var(--text-muted); font-size: 0.92rem; margin-bottom: 1.2rem;">
                    ${pet.name} cheered you through <strong>${masteredCount}</strong> cards with a best streak of <strong>${maxCombo}x</strong>!
                </p>
                <div style="display:flex; gap:10px; justify-content:center; flex-wrap:wrap;">
                    <button class="btn-primary" id="drill-again-btn"><i class="fa-solid fa-rotate"></i> Practice Again</button>
                    ${onExitToPaths ? '<button class="btn-secondary" id="drill-paths-btn">Back to Lesson Paths</button>' : ''}
                </div>
            `;
            shell.appendChild(finishCard);
            finishCard.querySelector('#drill-again-btn').addEventListener('click', () => {
                loadDeck(selectedTopic);
                render();
            });
            const exitBtn = finishCard.querySelector('#drill-paths-btn');
            if (exitBtn && onExitToPaths) exitBtn.addEventListener('click', onExitToPaths);
        } else {
            const card = queue[currentIdx];

            // Study Buddy Header
            const cardStage = document.createElement('div');
            cardStage.className = 'flashcard-stage';
            cardStage.innerHTML = `
                <div class="flashcard-interactive ${isFlipped ? 'is-flipped' : ''}" id="active-flashcard" title="Click to flip card">
                    <div class="flashcard-face flashcard-front">
                        <div class="flashcard-badge" style="color:${card.color}; background:${card.bg};">${card.topic} • Question</div>
                        <h3>${card.prompt}</h3>
                        <pre class="flashcard-code">${card.code}</pre>
                        <div class="flashcard-hint-line"><i class="fa-solid fa-hand-pointer"></i> Click card to reveal answer</div>
                    </div>
                    <div class="flashcard-face flashcard-back">
                        <div class="flashcard-badge" style="color:#059669; background:#ecfdf5;">Answer & Key Insight</div>
                        <div class="flashcard-answer-box">${card.answer}</div>
                        <p class="flashcard-tip"><i class="fa-solid fa-lightbulb" style="color:var(--accent-amber);"></i> ${card.tip}</p>
                        <div class="flashcard-hint-line"><i class="fa-solid fa-rotate"></i> Click to flip back</div>
                    </div>
                </div>
            `;
            shell.appendChild(cardStage);

            const activeCardEl = cardStage.querySelector('#active-flashcard');
            activeCardEl.addEventListener('click', () => {
                isFlipped = !isFlipped;
                activeCardEl.classList.toggle('is-flipped', isFlipped);
            });

            // Action Controls
            const ctrlBar = document.createElement('div');
            ctrlBar.className = 'flashcard-controls';
            ctrlBar.innerHTML = `
                <button class="btn-secondary" id="fc-review-btn" style="border-color:#fda4af; color:#be123c;">
                    <i class="fa-solid fa-rotate-left"></i> Review Again
                </button>
                <button class="btn-secondary" id="fc-flip-btn">
                    <i class="fa-solid fa-repeat"></i> Flip Card
                </button>
                <button class="btn-primary" id="fc-gotit-btn">
                    <i class="fa-solid fa-check"></i> Got It!
                </button>
            `;
            shell.appendChild(ctrlBar);

            ctrlBar.querySelector('#fc-flip-btn').addEventListener('click', () => {
                isFlipped = !isFlipped;
                activeCardEl.classList.toggle('is-flipped', isFlipped);
            });

            ctrlBar.querySelector('#fc-review-btn').addEventListener('click', () => {
                combo = 0;
                // Push card to end of queue so learner sees it again before finishing
                const missed = queue.splice(currentIdx, 1)[0];
                queue.push(missed);
                isFlipped = false;
                stateManager.showToast('Added back to the end of your drill queue!', 'info');
                render();
            });

            ctrlBar.querySelector('#fc-gotit-btn').addEventListener('click', () => {
                combo += 1;
                maxCombo = Math.max(maxCombo, combo);
                masteredCount += 1;
                currentIdx += 1;
                isFlipped = false;
                if (currentIdx >= queue.length) {
                    completeSession();
                } else {
                    render();
                }
            });
        }

        container.appendChild(shell);
    }

    render();
}

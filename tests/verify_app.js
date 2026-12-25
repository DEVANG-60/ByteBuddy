const fs = require('fs');
const path = require('path');
const html = fs.readFileSync(path.join(__dirname, '..', 'ByteBuddyOffline.html'), 'utf8');
const match = html.match(/<script>([\s\S]*?)<\/script>/);
if (!match) throw new Error('Could not extract inline <script> from ByteBuddyOffline.html');
const scriptCode = match[1];

class MockClassList {
    constructor(el) { this.el = el; this._set = new Set(); }
    syncFromStr(str) {
        this._set = new Set(String(str || '').trim().split(/\s+/).filter(Boolean));
    }
    add(...cls) { cls.forEach(c => { if (c) this._set.add(c); }); this.el._className = [...this._set].join(' '); }
    remove(...cls) { cls.forEach(c => this._set.delete(c)); this.el._className = [...this._set].join(' '); }
    toggle(c, force) {
        const has = force !== undefined ? force : !this._set.has(c);
        if (has) this._set.add(c); else this._set.delete(c);
        this.el._className = [...this._set].join(' ');
        return has;
    }
    contains(c) { return this._set.has(c); }
}

class MockElement {
    constructor(tagName = 'div') {
        this.tagName = tagName.toUpperCase();
        this.children = [];
        this.parentNode = null;
        this.listeners = {};
        this._innerHTML = '';
        this._textContent = '';
        this._className = '';
        this.classList = new MockClassList(this);
        this.style = { setProperty() {} };
        this.dataset = {};
        this.id = '';
        this.title = '';
        this.type = '';
        this.value = '';
        this.checked = false;
        this.attrs = {};
    }
    get className() { return this._className; }
    set className(val) { this._className = val || ''; this.classList.syncFromStr(this._className); }
    setAttribute(k, v) {
        this.attrs[k] = String(v);
        if (k === 'class') this.className = v;
        else if (k === 'id') this.id = v;
        else if (k.startsWith('data-')) {
            const camel = k.slice(5).replace(/-([a-z])/g, (_, ch) => ch.toUpperCase());
            this.dataset[camel] = String(v);
        }
        else this[k] = v;
    }
    getAttribute(k) {
        if (k in this.attrs) return this.attrs[k];
        if (k === 'id') return this.id || null;
        if (k === 'class') return this.className || null;
        return this[k] !== undefined ? String(this[k]) : null;
    }
    appendChild(child) {
        child.parentNode = this;
        this.children.push(child);
        return child;
    }
    remove() {
        if (this.parentNode) {
            this.parentNode.children = this.parentNode.children.filter(c => c !== this);
            this.parentNode = null;
        }
    }
    addEventListener(evt, fn) {
        if (!this.listeners[evt]) this.listeners[evt] = [];
        this.listeners[evt].push(fn);
    }
    click(evtObj = {}) {
        const fns = this.listeners['click'] || [];
        const ev = Object.assign({
            clientX: 250, clientY: 220, target: this,
            stopPropagation() {}, preventDefault() {}
        }, evtObj);
        fns.forEach(fn => fn(ev));
    }
    getBoundingClientRect() {
        return { left: 0, top: 0, width: 800, height: 480 };
    }
    get innerHTML() { return this._innerHTML; }
    set innerHTML(val) {
        this._innerHTML = String(val || '');
        // Minimal attribute parser so querySelector works on template HTML too
        this.children = [];
        const ids = [...this._innerHTML.matchAll(/<([a-zA-Z0-9-]+)([^>]*)>/g)];
        for (const m of ids) {
            const el = new MockElement(m[1]);
            const attrs = m[2];
            for (const am of attrs.matchAll(/([a-zA-Z0-9-]+)="([^"]*)"/g)) {
                el.setAttribute(am[1], am[2]);
            }
            this.children.push(el);
            el.parentNode = this;
        }
    }
    get textContent() { return this._textContent || this._innerHTML.replace(/<[^>]+>/g, ''); }
    set textContent(v) { this._textContent = String(v || ''); }
    querySelectorAll(sel) {
        const res = [];
        const match = (el) => {
            const attrMatch = sel.match(/^(\.[a-zA-Z0-9_-]+)?\[([a-zA-Z0-9_-]+)(?:="([^"]*)")?\]$/);
            if (attrMatch) {
                const clsOk = !attrMatch[1] || el.classList.contains(attrMatch[1].slice(1));
                const attrVal = el.getAttribute(attrMatch[2]);
                return clsOk && (attrMatch[3] !== undefined ? attrVal === attrMatch[3] : attrVal !== null);
            }
            if (sel.startsWith('#')) return el.id === sel.slice(1);
            if (sel.startsWith('.')) return el.classList.contains(sel.slice(1));
            return el.tagName.toLowerCase() === sel.toLowerCase();
        };
        const walk = (node) => {
            for (const c of node.children) {
                if (match(c)) res.push(c);
                walk(c);
            }
        };
        walk(this);
        return res;
    }
    querySelector(sel) { return this.querySelectorAll(sel)[0] || null; }
}

const body = new MockElement('body');
const idCache = new Map();
const appEl = new MockElement('div'); appEl.id = 'app'; idCache.set('app', appEl);
const toastEl = new MockElement('div'); toastEl.id = 'toast-container'; idCache.set('toast-container', toastEl);
body.appendChild(appEl);
body.appendChild(toastEl);

const storage = new Map();
const localStorage = {
    getItem(k) { return storage.has(k) ? storage.get(k) : null; },
    setItem(k, v) { storage.set(k, String(v)); },
    removeItem(k) { storage.delete(k); }
};

const trackedIntervals = [];
const trackedTimeouts = [];
const windowListeners = {};

const mockWin = {
    innerWidth: 1280,
    innerHeight: 800,
    localStorage,
    navigator: {},
    document: {
        body,
        createElement: (tag) => new MockElement(tag),
        getElementById: (id) => {
            const found = body.querySelector('#' + id);
            if (found) return found;
            if (!idCache.has(id)) {
                const el = new MockElement('div');
                el.id = id;
                idCache.set(id, el);
            }
            return idCache.get(id);
        },
        querySelector: (sel) => body.querySelector(sel),
        querySelectorAll: (sel) => body.querySelectorAll(sel),
        addEventListener: () => {}
    },
    addEventListener: (e, fn) => {
        if (!windowListeners[e]) windowListeners[e] = [];
        windowListeners[e].push(fn);
    },
    removeEventListener: (e, fn) => {
        if (windowListeners[e]) windowListeners[e] = windowListeners[e].filter(f => f !== fn);
    }
};

global.window = mockWin;
global.document = mockWin.document;
global.localStorage = localStorage;
global.navigator = mockWin.navigator;
global.crypto = undefined;

const origSetInterval = global.setInterval;
const origClearInterval = global.clearInterval;
const origSetTimeout = global.setTimeout;
const origClearTimeout = global.clearTimeout;

global.setInterval = (fn, ms) => {
    const id = origSetInterval(fn, ms);
    trackedIntervals.push(id);
    return id;
};
global.setTimeout = (fn, ms) => {
    const id = origSetTimeout(fn, ms);
    trackedTimeouts.push(id);
    return id;
};

// Expose local stateManager / symbols cleanly by evaluating bundle + test harness in one Function
const wrapped = `
${scriptCode}
return {
    StateManager,
    CloudAdapter,
    AchievementEngine,
    ApiService,
    ClanNetwork,
    buildRandomizedBattleDeck,
    renderPetRoom,
    showSanctuaryGamesModal,
    renderDashboard,
    renderAcademy,
    renderWorkspace,
    renderArena,
    renderSocial,
    renderProjects,
    renderUpdates
};
`;

const factory = new Function(wrapped);
const api = factory();

const sm = new api.StateManager();
Object.assign(sm.state.user, {
    username: 'Tester',
    role: 'student',
    points: 500,
    xp: 240,
    streak: 5,
    activeRoomBackground: 'meadow',
    purchasedItems: ['cloud_bed', 'star_lantern']
});
Object.assign(sm.state.pet, {
    name: 'Pyra',
    type: 'dragon',
    stage: 2,
    level: 4,
    health: 80,
    energy: 75,
    mood: 82,
    bond: 45,
    action: 'idle'
});

// 1. Test all 4 sceneries in PetRoom
const roomHost = new MockElement('div');
for (const bg of ['meadow', 'starlight', 'blossom', 'lagoon']) {
    sm.state.user.activeRoomBackground = bg;
    api.renderPetRoom(roomHost, sm);
    const backdrop = roomHost.querySelector('.sanctuary-scenery-backdrop');
    if (!backdrop || !backdrop.innerHTML.includes('<svg')) {
        throw new Error('Missing SVG scenery backdrop for theme: ' + bg);
    }
    const landmarks = roomHost.querySelectorAll('.sanctuary-landmark');
    const visitPills = roomHost.querySelectorAll('.location-visit-pill');
    if (landmarks.length !== 4 || visitPills.length !== 5) {
        throw new Error(`Expected 4 landmarks & 5 visit pills (Open Field + 4 scenes) for ${bg}, got ${landmarks.length} / ${visitPills.length}`);
    }
}

// 1b. Test clicking each of the 4 Play Area options displays its bespoke close-up scene & action
const layout = roomHost.querySelector('.pet-room-layout');
const expectedSceneMarkers = {
    swing: 'gz-sky',
    pond: 'pd-sky',
    camp: 'cp-sky',
    shrine: 'sh-sky'
};
for (const [locId, svgMarker] of Object.entries(expectedSceneMarkers)) {
    const pill = roomHost.querySelectorAll('.location-visit-pill').find(p => p.dataset.locId === locId);
    if (!pill) throw new Error('Missing play area pill: ' + locId);
    pill.click();
    if (!layout.classList.contains('in-play-scene')) throw new Error('Layout missing in-play-scene for ' + locId);
    const backdropHtml = roomHost.querySelector('.sanctuary-scenery-backdrop').innerHTML;
    if (!backdropHtml.includes(svgMarker)) throw new Error('Backdrop did not switch to close-up scene SVG for ' + locId);
    const banner = roomHost.querySelector('#play-area-scene-banner');
    if (!banner || banner.style.display !== 'flex') throw new Error('Play area scene banner not displayed for ' + locId);
    const actionBtn = banner.querySelector('#scene-special-action-btn');
    if (!actionBtn) throw new Error('Missing scene special action button for ' + locId);
    actionBtn.click();
}
// Exit back to Open Field
roomHost.querySelector('#scene-exit-btn').click();
if (layout.classList.contains('in-play-scene')) throw new Error('Failed to exit back to Open Field');

// 2. Test clicking Dance Party, Trick, Landmark, and 4 Mini-Games Modal
const danceBtn = roomHost.querySelector('#pet-dance-btn');
const trickBtn = roomHost.querySelector('#pet-trick-btn');
if (!danceBtn || !trickBtn) throw new Error('Missing dance or trick button');
danceBtn.click();
trickBtn.click();
roomHost.querySelectorAll('.sanctuary-landmark')[0].click();

// 3. Open 4-game Sanctuary Arcade and launch each mini-game
const miniBtn = roomHost.querySelector('#pet-minigame-btn');
miniBtn.click();
const overlay = body.querySelector('.codex-modal-overlay');
if (!overlay) throw new Error('Sanctuary games modal did not open');
const cards = overlay.querySelectorAll('.game-choice-card');
if (cards.length !== 4) throw new Error('Expected 4 mini-game cards, found ' + cards.length);

// Enter Rune Memory Match and back
overlay.querySelector('#pick-memory-btn').click();
if (overlay.querySelectorAll('.rune-card').length !== 12) throw new Error('Memory cards should be 12');
overlay.querySelector('#back-to-game-menu').click();

// Enter Bug Catcher Arcade and quit
overlay.querySelector('#pick-catcher-btn').click();
if (!overlay.querySelector('.bug-catcher-stage')) throw new Error('Bug catcher stage missing');
overlay.querySelector('#catcher-quit-btn').click();

// Enter Rune Sequence Echo and quit
overlay.querySelector('#pick-simon-btn').click();
if (overlay.querySelectorAll('.simon-pad-btn').length !== 4) throw new Error('Simon pads should be 4');
overlay.querySelector('#simon-quit-btn').click();

// Enter Treat Rain Catcher, check window keydown listener & quit cleanup
overlay.querySelector('#pick-rain-btn').click();
if (!overlay.querySelector('.treat-rain-stage')) throw new Error('Treat rain stage missing');
if (!windowListeners['keydown'] || windowListeners['keydown'].length === 0) throw new Error('Treat rain keydown listener missing');
overlay.querySelector('#rain-quit-btn').click();
if (windowListeners['keydown'].length !== 0) throw new Error('Treat rain keydown listener leaked after quit');
overlay.querySelector('#game-close-btn').click();

// 4. Smoke render remaining major screens & deeply verify Dashboard + Academy (120 modules)
const stageHost = new MockElement('div');
api.renderDashboard(stageHost, sm);
if (!stageHost.querySelector('.dashboard-hero-bar')) throw new Error('Dashboard hero bar missing');
if (stageHost.querySelectorAll('.hero-jump-chip').length !== 5) throw new Error('Expected 5 hero jump chips');
if (stageHost.querySelectorAll('.quick-activity-tile').length !== 4) throw new Error('Expected 4 dashboard activity tiles');
if (stageHost.querySelectorAll('.stat-mini-card').length !== 6) throw new Error('Expected 6 coder stats cards');
if (stageHost.querySelectorAll('.trophy-filter-btn').length !== 3) throw new Error('Expected 3 trophy filter buttons');
stageHost.querySelector('#refresh-quests-btn').click();
if (sm.state.user.missions.length !== 3) throw new Error('Daily quests refresh failed');
stageHost.querySelectorAll('.trophy-filter-btn')[1].click();
if (api.AchievementEngine.getSummary(sm.state.user).totalCount !== 14) {
    throw new Error('Expected 14 Trophy Badges in Achievements catalog');
}

// 4b. Verify Dashboard v2 Daily Retention (7-Day Vault Check-In, Daily Spin Wheel, 60s Brain Byte, Goal Vibe Switcher)
if (!stageHost.querySelector('#daily-checkin-card') || stageHost.querySelectorAll('.vault-day-tile').length !== 7) {
    throw new Error('Dashboard 7-Day Streak Vault missing');
}
const claimBtn = stageHost.querySelector('#claim-daily-checkin-btn');
const beforeCheckInStreak = sm.state.user.streak;
claimBtn.click();
if (sm.state.user.streak !== beforeCheckInStreak + 1 || !sm.state.user.lastDailyClaimDate) {
    throw new Error('Daily 7-Day Vault claim did not increment streak & persist claim date');
}

// Open Spin Wheel Modal & Spin
stageHost.querySelector('#open-spin-wheel-btn').click();
const spinModal = stageHost.querySelector('#spin-wheel-modal');
if (!spinModal) throw new Error('Daily Spin Wheel modal did not open');
spinModal.querySelector('#spin-now-btn').click();
if (!sm.state.user.lastSpinDate) throw new Error('Spin Wheel did not persist lastSpinDate');
stageHost.querySelector('#close-spin-btn').click();

// Solve Daily 60s Brain Byte (all current Brain Bytes have ans === 1)
const brainOptBtn = stageHost.querySelectorAll('[data-brain-opt]')[1];
if (!brainOptBtn) throw new Error('Missing Daily 60s Brain Byte option buttons');
brainOptBtn.click();
if (!sm.state.user.lastBrainByteDate) throw new Error('Daily Brain Byte completion did not persist');

// Switch Daily Goal Vibe
stageHost.querySelectorAll('[data-vibe]').find(b => b.getAttribute('data-vibe') === 'battle').click();
if (sm.state.user.dailyFocusVibe !== 'battle') throw new Error('Daily Goal Vibe switch failed');

// Verify Academy Catalog, Telemetry, Category Filters, Explorer Mode & Multi-Example Lesson Studio
api.renderAcademy(stageHost, sm);
const cardsAcad = stageHost.querySelectorAll('.language-catalog-card');
if (cardsAcad.length !== 8) throw new Error('Expected 8 language tracks in Academy, got ' + cardsAcad.length);
const acadBody = stageHost.querySelector('#academy-content');
if (!acadBody || !acadBody.innerHTML.includes('120 Modules')) throw new Error('Academy should advertise 120 Modules across 8 tracks');

// Filter Web Frontend (html, css, javascript = 3 cards)
const webFilter = stageHost.querySelectorAll('.academy-filter-pill').find(p => p.getAttribute('data-filter') === 'web' || p.innerHTML.includes('Web Frontend'));
if (!webFilter) throw new Error('Missing Web Frontend filter pill');
webFilter.click();
if (stageHost.querySelectorAll('.language-catalog-card').length !== 3) {
    throw new Error('Expected 3 cards under Web Frontend filter');
}

// Enter Python Pathway (reset filter -> click Python)
stageHost.querySelectorAll('.academy-filter-pill')[0].click();
const pyCard = stageHost.querySelectorAll('.language-catalog-card')[0];
pyCard.click();
if (stageHost.querySelectorAll('.timeline-node').length !== 15) {
    throw new Error('Expected 15 modules inside Python Basic->Advanced pathway, got ' + stageHost.querySelectorAll('.timeline-node').length);
}

// Toggle Free Explorer mode and open an Advanced module directly (py_3_5)
stageHost.querySelector('#toggle-explorer-btn').click();
const advNode = stageHost.querySelectorAll('.timeline-node')[14];
if (advNode.classList.contains('locked')) throw new Error('Explorer Mode failed to unlock Advanced modules');
advNode.click();

// Verify Multi-Example Tabs, Trace Output Drawer, Takeaways & Pitfalls inside Lesson Studio
const exTabs = stageHost.querySelectorAll('.lesson-example-tab');
if (exTabs.length < 2) throw new Error('Expected at least 2 example tabs inside lesson view');
exTabs[1].click();
stageHost.querySelector('#run-example-output-btn').click();
if (!stageHost.querySelector('.lesson-output-drawer')) throw new Error('Trace Output drawer did not open');
if (!stageHost.querySelector('.lesson-takeaways-card') || !stageHost.querySelector('.lesson-pitfall-box')) {
    throw new Error('Missing Key Takeaways or Pitfall card in Lesson Studio');
}

// Answer quiz Option B (index 1 for py_3_5 Context Managers) and check reward
const beforeXP = sm.state.user.xp;
const beforeLevel = sm.state.user.level;
const beforePts = sm.state.user.points;
stageHost.querySelectorAll('.quiz-option-card')[1].click();
stageHost.querySelector('#quiz-check-btn').click();
if (!sm.state.user.completedLessons.includes('py_3_5')) throw new Error('py_3_5 was not marked completed');
if (sm.state.user.points < beforePts + 15) throw new Error('Completing py_3_5 did not award at least +15 points');
if (sm.state.user.level <= beforeLevel && sm.state.user.xp <= beforeXP) throw new Error('Completing py_3_5 module did not grant XP reward');

// Switch cleanly to Flashcard Drills & back
sm.state.ui.academyActiveLessonId = null;
sm.state.ui.academyActiveLang = null;
api.renderAcademy(stageHost, sm);
stageHost.querySelector('#mode-flashcards-btn').click();

// 5. Verify all 5 Pet Signature Logic Abilities in Workspace & Academy Quizzes
for (const species of ['dragon', 'kitsune', 'griffin', 'kirin', 'phoenix']) {
    sm.state.pet.type = species;
    sm.state.pet.health = 65;
    sm.state.pet.energy = 60;
    sm.state.pet.mood = 70;

    // Dashboard shows companion's signature logic power card
    api.renderDashboard(stageHost, sm);
    if (!stageHost.querySelector('.dashboard-ability-card')) {
        throw new Error('Missing dashboard ability card for ' + species);
    }

    // Workspace invokes unique ability directly on starter code & terminal
    api.renderWorkspace(stageHost, sm);
    const wsAbilityBtn = stageHost.querySelector('#use-pet-ability-btn');
    if (!wsAbilityBtn) throw new Error('Missing #use-pet-ability-btn for ' + species);
    wsAbilityBtn.click();
    const termOut = stageHost.querySelector('.console-output').textContent;
    if (!termOut || !termOut.includes('[')) {
        throw new Error('Workspace companion ability did not log output for ' + species);
    }
    if (species === 'dragon' && !stageHost.querySelector('.editor-textarea').value.includes('level = 1')) {
        throw new Error('Pyra (dragon) failed to auto-repair level = 1 in Variables quest');
    }
    if (species === 'kirin' && sm.state.pet.energy < 80) {
        throw new Error('Lumina (kirin) failed to restore Energy in Workspace');
    }
    if (species === 'phoenix' && sm.state.pet.health < 90) {
        throw new Error('Solara (phoenix) failed to restore Health on resurrection');
    }

    // Academy Quiz invokes companion power cleanly
    sm.state.ui.academyMode = 'paths';
    sm.state.ui.academyActiveLang = 'python';
    sm.state.ui.academyActiveLessonId = 'py_1_2';
    api.renderAcademy(stageHost, sm);
    const quizPowerBtn = stageHost.querySelector('#academy-pet-power-btn');
    if (!quizPowerBtn) throw new Error('Missing #academy-pet-power-btn for ' + species);
    quizPowerBtn.click();
    if (!stageHost.querySelector('.quiz-ability-banner')) {
        throw new Error('Academy quiz ability banner did not appear for ' + species);
    }
    if ((species === 'dragon' || species === 'phoenix') && stageHost.querySelectorAll('.eliminated-opt').length !== 2) {
        throw new Error(`${species} should eliminate 2 wrong quiz options`);
    }
}

api.renderArena(stageHost, sm);
api.renderSocial(stageHost, sm);

// 6. Verify Enhanced Project Studio (12 projects, Simple->Very Hard filters, Build-From-Scratch Blueprint, Wizard & Helper)
api.renderProjects(stageHost, sm);
const allProjCards = stageHost.querySelectorAll('.template-card');
if (allProjCards.length !== 12) {
    throw new Error('Expected 12 multi-language project templates, got ' + allProjCards.length);
}

// Verify each difficulty filter shows 3 templates cleanly
for (const diff of ['Simple', 'Intermediate', 'Hard', 'Very Hard']) {
    const pill = stageHost.querySelectorAll('.diff-pill').find(p => p.getAttribute('data-diff') === diff);
    if (!pill) throw new Error('Missing difficulty filter pill: ' + diff);
    pill.click();
    const filteredCount = stageHost.querySelectorAll('.template-card').length;
    if (filteredCount !== 3) {
        throw new Error(`Expected 3 projects in ${diff} tier, got ${filteredCount}`);
    }
}

// Switch back to All and verify Engineering Blueprint Tabs (Anatomy/Logic/Structure, Build Steps, Future Reuse, Academy Ideas)
stageHost.querySelectorAll('.diff-pill')[0].click();
if (!stageHost.querySelector('#project-blueprint-panel') || !stageHost.querySelector('#project-anatomy-view')) {
    throw new Error('Project Anatomy (Logic, Stack & Structure) view missing');
}
const bpTabs = stageHost.querySelectorAll('[data-bp-tab]');
if (bpTabs.length !== 4) throw new Error('Expected 4 Engineering Blueprint tabs, got ' + bpTabs.length);

// Check Future Project Reuse tab
bpTabs.find(b => b.getAttribute('data-bp-tab') === 'future').click();
if (!stageHost.querySelector('#project-future-view')) {
    throw new Error('Future Project Reuse tab did not render');
}

// Check Academy -> Build Ideas tab & scaffold an idea based on completed lessons
bpTabs.find(b => b.getAttribute('data-bp-tab') === 'ideas').click();
if (!stageHost.querySelector('#project-academy-ideas-view')) {
    throw new Error('Academy -> Build Ideas view did not render');
}
const scaffoldBtns = stageHost.querySelectorAll('[data-scaffold-idea]');
if (scaffoldBtns.length < 4) throw new Error('Expected multiple Academy-linked project ideas');
scaffoldBtns[0].click();
if (!stageHost.querySelector('#project-title-input').value) {
    throw new Error('Scaffolding Academy project idea did not set project title');
}

// Reload Mythic Pet Card & switch to Build Steps tab for Blank Canvas + Step Insert
stageHost.querySelectorAll('.template-card')[0].click();
stageHost.querySelectorAll('[data-bp-tab]').find(b => b.getAttribute('data-bp-tab') === 'steps').click();
if (stageHost.querySelectorAll('.blueprint-step-card').length !== 4) {
    throw new Error('Expected 4 step-by-step Build-From-Scratch cards');
}
stageHost.querySelector('#blank-canvas-btn').click();
if (!stageHost.querySelector('.sandbox-editor-textarea').value.includes('Step 1: Build HTML structure')) {
    throw new Error('Start Blank Canvas did not clear HTML editor');
}
stageHost.querySelectorAll('[data-insert-step]')[0].click();
if (!stageHost.querySelector('.sandbox-editor-textarea').value.trim()) {
    throw new Error('Step snippet insert failed to add code');
}

// Open Custom Project Wizard & generate custom blueprint + Live Helper report
stageHost.querySelector('#open-custom-wizard-btn').click();
const wizModal = stageHost.querySelector('#custom-project-modal');
if (!wizModal) throw new Error('Custom Project Wizard modal did not open');
wizModal.querySelector('#wiz-title').value = 'Graph Path Finder';
wizModal.querySelector('#wiz-topic').value = 'Systems & AI';
wizModal.querySelector('#wiz-diff').value = 'Very Hard';
wizModal.querySelector('#wiz-lang').value = 'Python Logic + Web UI';
wizModal.querySelector('#generate-custom-btn').click();

if (stageHost.querySelector('#project-title-input').value !== 'Graph Path Finder') {
    throw new Error('Custom Project Wizard did not apply generated project title');
}
if (!stageHost.querySelector('#project-helper-box')) {
    throw new Error('Live Build Helper box did not display after custom scaffold');
}

// 7. Verify Enhanced Workspace (8 Quests, 4 Bug Clinic cases, 4 Sandbox Presets, Python Transpiler, Memory Watch, Clues, Format/Save Draft)
api.renderWorkspace(stageHost, sm);
const questCards = stageHost.querySelectorAll('.workspace-list-item');
if (questCards.length !== 8) {
    throw new Error('Expected 8 progressive quests in Workspace, got ' + questCards.length);
}

// Reveal Step Clue
stageHost.querySelector('#hint-reveal-btn').click();
if (!stageHost.querySelector('#workspace-clue-box')) {
    throw new Error('Progressive Step Clue box failed to reveal');
}

// Jump to Recursion quest & execute Python starter live
const recCard = questCards.find(c => c.dataset.questId === 'recursion');
if (!recCard) throw new Error('Missing recursion quest card');
recCard.click();
stageHost.querySelector('#workspace-run-btn').click();
const recOut = stageHost.querySelector('.console-output').textContent;
if (!recOut.includes('24') || !recOut.includes('ALL TESTS PASSED')) {
    throw new Error('Python recursion quest failed live transpiled execution: ' + recOut);
}

// Jump to Bug Clinic (expect 4 bugs)
stageHost.querySelectorAll('.workspace-mode-btn').find(b => b.dataset.wsMode === 'clinic').click();
if (stageHost.querySelectorAll('.workspace-list-item').length !== 4) {
    throw new Error('Expected 4 Bug Clinic cases');
}

// Test Format, Save Draft, and Reset buttons cleanly
stageHost.querySelector('#workspace-format-btn').click();
stageHost.querySelector('#workspace-save-note-btn').click();
if (!sm.state.user.workspaceDrafts['clinic:bug_1:python']) {
    throw new Error('Save Draft did not persist workspace draft');
}
stageHost.querySelector('#workspace-reset-btn').click();

// Jump to Sandbox (4 presets), run Team Stats preset and inspect Memory Watch variables
stageHost.querySelectorAll('.workspace-mode-btn').find(b => b.dataset.wsMode === 'sandbox').click();
const presetBtns = stageHost.querySelectorAll('.sandbox-preset-btn');
if (presetBtns.length !== 4) throw new Error('Expected 4 Sandbox presets, got ' + presetBtns.length);
presetBtns[3].click(); // Team Score Stats
stageHost.querySelector('#workspace-run-btn').click();
stageHost.querySelector('#workspace-memory-tab').click();
const memWatch = stageHost.querySelector('#workspace-var-watch');
if (!memWatch || !memWatch.innerHTML.includes('avg') || !memWatch.innerHTML.includes('82')) {
    throw new Error('Memory Watch failed to display live computed avg variable (82)');
}

// 8. Verify Multi-User Clan Network (Real Player DMs, Make Clan, Join by Code, Host & Play Clan Game)
sm.currentUser = 'Tester';
sm.state.user.username = 'Tester';
const seedDb = api.ApiService.getDb();
seedDb.push({
    username: 'Tester',
    password: 'hash-tester',
    state: JSON.parse(JSON.stringify(sm.state))
});
seedDb.push({
    username: 'Aarav_Dev',
    password: 'hash-test',
    state: {
        user: { username: 'Aarav_Dev', level: 5, accuracy: 97, points: 350 },
        pet: { adopted: true, type: 'phoenix', name: 'Solaris', level: 5, stage: 2 }
    }
});
api.ApiService.saveDb(seedDb);

api.renderSocial(stageHost, sm);

// Verify real user Aarav_Dev shows up with REAL pill in Online list
const dmBtns = stageHost.querySelectorAll('[data-dm-user]');
const aaravDmBtn = dmBtns.find(b => b.getAttribute('data-dm-user') === 'Aarav_Dev');
if (!aaravDmBtn) throw new Error('Real registered player Aarav_Dev not listed in Clan Network');

// Send shared DM to real player Aarav_Dev
aaravDmBtn.click();
const chatIn = stageHost.querySelector('#clan-chat-input');
chatIn.value = 'Hey Aarav! Join our custom clan sprint!';
stageHost.querySelector('#clan-chat-send').click();
const sharedHub = api.ClanNetwork.getHub(sm.state.user, sm.state.pet);
const dmKey = api.ClanNetwork.getDmKey('Tester', 'Aarav_Dev');
if (!sharedHub.channels[dmKey] || !sharedHub.channels[dmKey].some(m => m.sender === 'Tester' && m.text.includes('custom clan sprint'))) {
    throw new Error('Shared real-user DM did not persist in ClanNetwork');
}

// Create Custom Clan with Focus Track, Privacy & Quest Goal
stageHost.querySelector('#open-create-clan-btn').click();
const ccModal = stageHost.querySelector('#create-clan-modal');
if (!ccModal) throw new Error('Create Clan modal did not open');
ccModal.querySelector('#new-clan-name').value = 'Mythic Code Squad';
ccModal.querySelector('#new-clan-emblem').value = '🐉';
ccModal.querySelector('#new-clan-focus').value = 'Python';
ccModal.querySelector('#new-clan-privacy').value = 'invite';
ccModal.querySelector('#new-clan-quest').value = 'Ship 1000 Loops';
ccModal.querySelector('#new-clan-motto').value = 'Win every coding sprint!';
ccModal.querySelector('#submit-create-clan-btn').click();
const updatedHubAfterCreate = api.ClanNetwork.getHub(sm.state.user, sm.state.pet);
const createdClan = updatedHubAfterCreate.clans.find(c => c.id === sm.state.user.activeClanId);
if (!createdClan || createdClan.name !== 'Mythic Code Squad' || !createdClan.inviteCode.startsWith('BB-') || createdClan.focusTopic !== 'Python' || createdClan.privacy !== 'invite') {
    throw new Error('Created custom clan missing name, focusTopic, privacy, or BB- invite code');
}
if (!stageHost.querySelector('.guild-card').innerHTML.includes(createdClan.inviteCode)) {
    throw new Error('Guild card UI did not display new clan invite code');
}

// Verify Leader Manage Clan modal & Live Chat Setup modal
stageHost.querySelector('#manage-clan-btn').click();
const mcModal = stageHost.querySelector('#manage-clan-modal');
if (!mcModal) throw new Error('Leader Manage Clan modal did not open');
mcModal.querySelector('#edit-clan-motto').value = 'Live Real Chat Champions!';
mcModal.querySelector('#save-manage-clan-btn').click();
if (api.ClanNetwork.getHub(sm.state.user, sm.state.pet).clans.find(c => c.id === createdClan.id).motto !== 'Live Real Chat Champions!') {
    throw new Error('Leader Manage Clan settings update did not persist');
}

stageHost.querySelector('#live-chat-setup-btn').click();
const lcsModal = stageHost.querySelector('#live-chat-setup-modal');
if (!lcsModal) throw new Error('Live Real-User Chat Setup modal did not open');
lcsModal.querySelector('#close-live-setup-btn').click();

// Verify concurrent real-user mergeHubs preserves messages from two separate devices
const chKey = `${createdClan.id}:general`;
const hubUserA = JSON.parse(JSON.stringify(api.ClanNetwork.getHub(sm.state.user, sm.state.pet)));
const hubUserB = JSON.parse(JSON.stringify(hubUserA));
hubUserA.channels[chKey].push({ id: 'msg_device_a', ts: Date.now() + 1, sender: 'Tester', text: 'From Laptop!', time: '1:00 PM' });
hubUserB.channels[chKey].push({ id: 'msg_device_b', ts: Date.now() + 2, sender: 'Aarav_Dev', text: 'From Phone!', time: '1:00 PM' });
const mergedMulti = api.ClanNetwork.mergeHubs(hubUserA, hubUserB);
if (!mergedMulti.channels[chKey].some(m => m.id === 'msg_device_a') || !mergedMulti.channels[chKey].some(m => m.id === 'msg_device_b')) {
    throw new Error('ClanNetwork.mergeHubs dropped concurrent real-user messages');
}

// Verify sending message in clan chat stays clean (no forced bot spam when Bot Replies OFF)
const clanChatIn = stageHost.querySelector('#clan-chat-input');
clanChatIn.value = 'Anyone online to review Python loops?';
stageHost.querySelector('#clan-chat-send').click();
if (stageHost.querySelector('.chat-typing-indicator')) {
    throw new Error('Unexpected fake NPC bot typing indicator triggered while Bot Replies are OFF');
}

// Host a Clan Game with Custom Question inside our new Clan
stageHost.querySelector('#games-tab-btn').click();
stageHost.querySelector('#open-host-game-btn').click();
const hgModal = stageHost.querySelector('#host-game-modal');
if (!hgModal) throw new Error('Host Clan Game modal did not open');
hgModal.querySelector('#host-game-title').value = 'Dragon Speed Cup';
hgModal.querySelector('#host-game-type').value = 'quiz';
hgModal.querySelector('#host-game-topic').value = 'python';
hgModal.querySelector('#host-game-duration').value = '30';
hgModal.querySelector('#host-custom-q').value = 'Which creature guards this clan?';
hgModal.querySelector('#host-custom-a').value = 'Flame Drake';
hgModal.querySelector('#host-custom-b').value = 'Stone Golem';
hgModal.querySelector('#submit-host-game-btn').click();

// Play the hosted game completely and verify Leaderboard + Crown Winner
const playGameBtn = stageHost.querySelector('[data-play-game]');
if (!playGameBtn) throw new Error('Hosted Clan Game card missing Play button');
playGameBtn.click();
for (let step = 0; step < 5; step++) {
    const qModal = stageHost.querySelector('#clan-game-player-modal');
    if (!qModal) break;
    const opts = qModal.querySelectorAll('[data-q-opt]');
    if (opts.length > 0) opts[0].click();
}
const endBtn = stageHost.querySelector('[data-end-game]');
if (!endBtn) throw new Error('Host End & Crown Winner button missing');
endBtn.click();

// Verify Join by Code switches back to BB-MAIN
stageHost.querySelector('#open-join-code-btn').click();
const jcModal = stageHost.querySelector('#join-code-modal');
jcModal.querySelector('#join-code-input').value = 'BB-MAIN';
jcModal.querySelector('#submit-join-code-btn').click();
if (sm.state.user.activeClanId !== 'clan_bits_bytes') {
    throw new Error('Join by Code did not switch active clan to BB-MAIN');
}

// 9. Verify Enhanced Battle Arena (5 Bosses, 4 Battle Modes, Randomized Decks + Shuffled Choices, Chaos Modifiers, Items & Ult)
const pyDeck = api.buildRandomizedBattleDeck('python', 'duel', 9);
const chaosDeck = api.buildRandomizedBattleDeck('mixed', 'chaos', 9);
if (pyDeck.length !== 9 || chaosDeck.length !== 9) {
    throw new Error('Expected 9 randomized questions per Arena battle deck');
}
if (!pyDeck.every(q => Array.isArray(q.opts) && q.ans >= 0 && q.ans < q.opts.length)) {
    throw new Error('Invalid shuffled answer index inside Arena battle deck');
}
const chaosLangSet = new Set(chaosDeck.map(q => q.langBadge));
if (chaosLangSet.size < 2) {
    throw new Error('Chaos Scramble deck did not mix across multiple languages');
}

api.renderArena(stageHost, sm);
if (stageHost.querySelectorAll('[data-battle-mode]').length !== 4) {
    throw new Error('Expected 4 Battle Mode cards in Arena Lobby');
}
if (stageHost.querySelectorAll('[data-boss]').length !== 5) {
    throw new Error('Expected 5 Bosses in Arena Lobby');
}
// Switch to Chaos Scramble mode & launch Memory Leak Hydra fight
const chaosBtn = stageHost.querySelectorAll('[data-battle-mode]').find(b => b.getAttribute('data-battle-mode') === 'chaos');
chaosBtn.click();
const hydraBtn = stageHost.querySelectorAll('[data-boss]').find(b => b.getAttribute('data-boss') === 'hydra');
if (!hydraBtn) throw new Error('Missing Memory Leak Hydra boss card');
hydraBtn.click();
stageHost.querySelector('#enter-now-btn').click();
if (!stageHost.querySelector('#chaos-modifier-banner')) {
    throw new Error('Chaos Scramble combat did not display active wave modifier banner');
}
if (!stageHost.querySelector('#arena-potion-btn') || !stageHost.querySelector('#arena-freeze-btn') || !stageHost.querySelector('#arena-ult-btn')) {
    throw new Error('Arena tactical item belt or Ultimate meter button missing');
}
stageHost.querySelector('#arena-freeze-btn').click();
stageHost.querySelector('#arena-potion-btn').click();
stageHost.querySelector('#arena-retreat-btn').click();

// 10. Verify Academy Multi-Technique Learning Studio (TL;DR, Visual Flow, Line-by-Line Walkthrough, Active Recall, Feynman & Confidence)
sm.state.ui.academyMode = 'paths';
sm.state.ui.academyActiveLang = 'python';
sm.state.ui.academyActiveLessonId = 'py_1_1';
api.renderAcademy(stageHost, sm);

if (!stageHost.querySelector('#academy-technique-bar') || !stageHost.querySelector('#lesson-tldr-box')) {
    throw new Error('Academy technique bar or TL;DR box missing');
}
if (!stageHost.querySelector('#line-walkthrough-box') || !stageHost.querySelector('#active-recall-card') || !stageHost.querySelector('#feynman-card')) {
    throw new Error('Missing Line-by-Line Walkthrough, Active Recall, or Feynman card');
}
// Check Active Recall answer ('print' for py_1_1)
const recallIn = stageHost.querySelector('#recall-answer-input');
recallIn.value = 'print';
stageHost.querySelector('#check-recall-btn').click();
if (!sm.state.user.recallCleared || !sm.state.user.recallCleared.includes('py_1_1')) {
    throw new Error('Active Recall check did not record py_1_1 completion & bonus XP');
}
// Save Confidence rating and switch to Feynman focus tab
const confBtn = stageHost.querySelectorAll('.conf-btn').find(b => b.getAttribute('data-conf') === 'master');
if (!confBtn) throw new Error('Missing Confidence rating buttons');
confBtn.click();
if (sm.state.user.lessonConfidence['py_1_1'] !== 'master') {
    throw new Error('Lesson confidence rating did not persist');
}
stageHost.querySelectorAll('.tech-pill').find(b => b.getAttribute('data-technique') === 'feynman').click();
if (!stageHost.querySelector('#feynman-card') || stageHost.querySelector('#lesson-tldr-box')) {
    throw new Error('Feynman focus mode did not isolate Feynman/Rules view cleanly');
}

api.renderUpdates(stageHost, sm);
const collectHtml = (node) => [node.innerHTML || '', ...node.children.map(collectHtml)].join('');
if (!collectHtml(stageHost).includes('v4.5') || !stageHost.querySelector('#export-backup-btn') || !stageHost.querySelector('#import-backup-btn') || !stageHost.querySelector('#cloud-config-btn')) {
    throw new Error('UpdatesCenter v4.5 release notes, Save Backup/Restore, or Cloud Sync button missing');
}

// Verify CloudAdapter config lifecycle & Workspace Mobile Symbol Bar
if (api.CloudAdapter.isEnabled()) {
    throw new Error('CloudAdapter should default to disabled (Local-First) without credentials');
}
api.CloudAdapter.setConfig({ url: 'https://demo.supabase.co', anonKey: 'test-anon-key' });
if (!api.CloudAdapter.isEnabled()) {
    throw new Error('CloudAdapter failed to activate after setConfig');
}
api.CloudAdapter.clearConfig();
if (api.CloudAdapter.isEnabled()) {
    throw new Error('CloudAdapter failed to clearConfig cleanly');
}

api.renderWorkspace(stageHost, sm);
const symKeys = stageHost.querySelectorAll('.mobile-code-key');
if (!symKeys.length) {
    throw new Error('Workspace mobile symbol toolbar missing');
}
const wsEditor = stageHost.querySelector('.editor-textarea');
const beforeCodeLen = wsEditor.value.length;
symKeys[1].click(); // inserts '()'
if (wsEditor.value.length !== beforeCodeLen + 2) {
    throw new Error('Workspace mobile symbol toolbar did not insert snippet into editor');
}

// 11. Verify Global Ctrl+K Quick Command Palette & ByteSound engine
sm.openCommandPalette();
const cmdPalette = body.querySelector('#bytebuddy-cmd-palette');
if (!cmdPalette || !cmdPalette.querySelector('#cmd-filter-input') || cmdPalette.querySelectorAll('.cmd-result-row').length < 6) {
    throw new Error('Global Quick Command Palette failed to render quick-jump actions');
}

// Cleanup timers so Node exits immediately
trackedIntervals.forEach(id => origClearInterval(id));
trackedTimeouts.forEach(id => origClearTimeout(id));
console.log('ALL ACADEMY V2 (5 LEARNING TECHNIQUES, RECALL, FEYNMAN, CONFIDENCE), ARENA V2, CLAN NETWORK, WORKSPACE V2 & ALL SCREENS VERIFIED!');

// Multi-language, multi-difficulty Project Studio Catalog,
// Build-From-Scratch Step Blueprints & Custom Project Assistant

export const DIFFICULTY_LEVELS = [
    { id: 'All', label: 'All Levels', color: '#475569' },
    { id: 'Simple', label: 'Simple', color: '#16a34a' },
    { id: 'Intermediate', label: 'Intermediate', color: '#2563eb' },
    { id: 'Hard', label: 'Hard', color: '#d97706' },
    { id: 'Very Hard', label: 'Very Hard', color: '#dc2626' }
];

export const PROJECT_TOPICS = [
    { id: 'All', label: 'All Topics' },
    { id: 'Web & UI', label: 'Web & UI' },
    { id: 'Games', label: 'Games' },
    { id: 'Data & SQL', label: 'Data & SQL' },
    { id: 'Systems & AI', label: 'Systems & AI' }
];

export const PROJECT_TEMPLATES = [
    // ==================== SIMPLE ====================
    {
        id: 'pet_card',
        title: 'Mythic Pet Card',
        icon: '🐉',
        difficulty: 'Simple',
        topic: 'Web & UI',
        language: 'HTML / CSS / JS',
        estimatedMins: 15,
        desc: 'Build an interactive profile card with live DOM counter updates and theme gradients.',
        architecture: '1. Semantic HTML card container -> 2. Centered flexbox CSS layout with gradient button -> 3. JS click listener updating the DOM counter.',
        referenceCode: '// Core JS pattern: query element + update state on click\nconst btn = document.getElementById("cheer-btn");\nlet cheers = 0;\nbtn.addEventListener("click", () => { cheers++; });',
        steps: [
            {
                title: 'Step 1: Structure the Card HTML',
                explanation: 'Start from scratch with one semantic `.card` wrapper containing an avatar badge, title, stat counter, and action button.',
                fileTab: 'html',
                tip: 'Always give interactive buttons and dynamic numbers unique `id` attributes so JavaScript can grab them cleanly.',
                snippet: '<div class="card">\n  <div class="badge">MYTHIC</div>\n  <h2>Pet Showcase</h2>\n  <button id="cheer-btn">Cheers: <span id="count">0</span></button>\n</div>'
            },
            {
                title: 'Step 2: Style Card Surface & Shadow',
                explanation: 'Center the card on a soft light canvas with `display: flex`, rounded corners, crisp shadows, and a smooth hover transition.',
                fileTab: 'css',
                tip: 'Use `transition: transform 0.2s` on buttons so clicks feel physical.',
                snippet: '.card { background: #fff; border-radius: 20px; padding: 28px; box-shadow: 0 14px 30px rgba(15,23,42,0.1); }'
            },
            {
                title: 'Step 3: Wire State & Click Event',
                explanation: 'Track a `cheers` state variable in JavaScript, increment it on click, and write the updated number back into `#count`.',
                fileTab: 'js',
                tip: 'Never mutate UI only visually — keep a real JS variable as your single source of truth.',
                snippet: 'let cheers = 0;\ndocument.getElementById("cheer-btn").onclick = () => {\n  cheers++;\n  document.getElementById("count").textContent = cheers;\n};'
            },
            {
                title: 'Step 4: Add Milestone Feedback',
                explanation: 'Trigger a celebration message and console log whenever cheers hit a milestone like multiples of 5.',
                fileTab: 'js',
                tip: 'Using modulo (`cheers % 5 === 0`) is a clean way to fire milestone rewards.',
                snippet: 'if (cheers % 5 === 0) console.log("Milestone reached:", cheers);'
            }
        ],
        html: `<div class="pet-card">
  <div class="badge">✨ BYTEBUDDY EDITION</div>
  <div class="avatar">🐉</div>
  <h1>Pyra the Flame Drake</h1>
  <p class="subtitle">Mythic Stage • Coding Guardian</p>
  <button id="cheer-btn">🔥 Send Sparkle (<span id="cheer-count">0</span>)</button>
  <p id="status-msg" class="status-msg">Click to energize your companion!</p>
</div>`,
        css: `body {
  font-family: 'Segoe UI', system-ui, sans-serif;
  background: linear-gradient(135deg, #f8fafc, #e0e7ff);
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 100vh;
  margin: 0;
}
.pet-card {
  background: white;
  border-radius: 24px;
  padding: 2.2rem;
  width: 320px;
  text-align: center;
  box-shadow: 0 20px 40px rgba(30, 41, 59, 0.12);
  border: 2px solid #e2e8f0;
}
.badge {
  display: inline-block;
  background: #ede9fe;
  color: #6d28d9;
  font-size: 0.72rem;
  font-weight: 800;
  padding: 5px 12px;
  border-radius: 999px;
}
.avatar { font-size: 4.5rem; margin: 14px 0; transition: transform 0.2s; }
h1 { margin: 0 0 6px; color: #0f172a; font-size: 1.45rem; }
.subtitle { color: #64748b; margin: 0 0 18px; font-size: 0.9rem; }
#cheer-btn {
  background: linear-gradient(135deg, #6366f1, #8b5cf6);
  color: white;
  border: none;
  padding: 12px 22px;
  font-size: 1rem;
  font-weight: 700;
  border-radius: 14px;
  cursor: pointer;
  transition: transform 0.15s;
}
#cheer-btn:active { transform: scale(0.95); }
.status-msg { margin: 14px 0 0; font-size: 0.85rem; color: #475569; font-weight: 600; }`,
        js: `let cheers = 0;
const btn = document.getElementById('cheer-btn');
const countEl = document.getElementById('cheer-count');
const statusEl = document.getElementById('status-msg');
const avatarEl = document.querySelector('.avatar');

btn.addEventListener('click', () => {
  cheers++;
  countEl.textContent = cheers;
  avatarEl.style.transform = 'scale(1.18) rotate(-5deg)';
  setTimeout(() => avatarEl.style.transform = 'scale(1)', 160);
  if (cheers % 5 === 0) {
    statusEl.textContent = \`🎉 Streak x\${cheers}! Pyra glows brighter!\`;
    console.log('Sparkle milestone:', cheers);
  } else {
    statusEl.textContent = \`Sparkle boost +\${cheers}!\`;
  }
});`
    },
    {
        id: 'pomodoro_timer',
        title: 'Focus Pomodoro Timer',
        icon: '⏱️',
        difficulty: 'Simple',
        topic: 'Web & UI',
        language: 'HTML / CSS / JS',
        estimatedMins: 20,
        desc: 'Build a real coding countdown clock with Start, Pause, Reset & mode presets.',
        architecture: '1. Clock display + control buttons -> 2. Clean tabular-nums CSS -> 3. `setInterval` ticking 1s with clearInterval guard.',
        referenceCode: '// Prevent double timers by clearing any previous interval first\nclearInterval(timerId);\ntimerId = setInterval(() => { seconds--; renderTime(); }, 1000);',
        steps: [
            {
                title: 'Step 1: Time Display & Mode Controls',
                explanation: 'Create a large readout element (`#clock`) plus Start, Pause, Reset, and 25m/5m preset buttons.',
                fileTab: 'html',
                tip: 'Wrap timer buttons in a flex row so mobile screens keep everything tidy.',
                snippet: '<div class="clock" id="clock">25:00</div>\n<button id="start-btn">Start</button> <button id="pause-btn">Pause</button>'
            },
            {
                title: 'Step 2: Crisp Digital Typography',
                explanation: 'Use `font-variant-numeric: tabular-nums` so numbers never jitter left/right as seconds change.',
                fileTab: 'css',
                tip: 'Tabular numerals make countdown clocks look studio-grade.',
                snippet: '.clock { font-size: 3.4rem; font-weight: 800; font-variant-numeric: tabular-nums; }'
            },
            {
                title: 'Step 3: Format MM:SS & Run Interval',
                explanation: 'Store remaining seconds (`1500` for 25m). Format with `Math.floor(sec / 60)` and `String(sec % 60).padStart(2, "0")`.',
                fileTab: 'js',
                tip: 'Always check `if (timerId) return;` before starting another `setInterval`.',
                snippet: 'function formatTime(s) {\n  return String(Math.floor(s/60)).padStart(2,"0") + ":" + String(s%60).padStart(2,"0");\n}'
            },
            {
                title: 'Step 4: Mode Switching & Completion Alert',
                explanation: 'Add 25-min Focus vs 5-min Break presets and stop cleanly at `0` with a session complete message.',
                fileTab: 'js',
                tip: 'Update a status pill whenever the mode changes.',
                snippet: 'if (remaining <= 0) { clearInterval(timerId); timerId = null; statusEl.textContent = "Session Complete!"; }'
            }
        ],
        html: `<div class="timer-shell">
  <div class="mode-row">
    <button class="mode-btn active" data-mins="25">💻 Deep Focus (25m)</button>
    <button class="mode-btn" data-mins="5">☕ Quick Break (5m)</button>
  </div>
  <div id="clock" class="clock">25:00</div>
  <p id="timer-status" class="timer-status">Ready to focus</p>
  <div class="ctrl-row">
    <button id="start-btn" class="primary">▶ Start</button>
    <button id="pause-btn">⏸ Pause</button>
    <button id="reset-btn">↺ Reset</button>
  </div>
</div>`,
        css: `body { font-family: 'Segoe UI', system-ui, sans-serif; background: #f8fafc; display: flex; justify-content: center; align-items: center; min-height: 100vh; margin: 0; }
.timer-shell { background: #fff; padding: 28px; border-radius: 22px; border: 1px solid #e2e8f0; width: 340px; text-align: center; box-shadow: 0 12px 30px rgba(15,23,42,0.08); }
.mode-row { display: flex; gap: 8px; justify-content: center; margin-bottom: 16px; }
.mode-btn { padding: 7px 12px; border-radius: 10px; border: 1px solid #e2e8f0; background: #f8fafc; color: #475569; font-weight: 700; cursor: pointer; font-size: 0.8rem; }
.mode-btn.active { background: #eff6ff; color: #2563eb; border-color: #93c5fd; }
.clock { font-size: 3.6rem; font-weight: 900; color: #0f172a; font-variant-numeric: tabular-nums; letter-spacing: -1px; margin: 8px 0; }
.timer-status { color: #64748b; font-size: 0.9rem; margin: 0 0 18px; font-weight: 600; }
.ctrl-row { display: flex; gap: 8px; justify-content: center; }
.ctrl-row button { padding: 10px 16px; border-radius: 12px; border: 1px solid #cbd5e1; background: #fff; font-weight: 700; cursor: pointer; color: #334155; }
.ctrl-row button.primary { background: #2563eb; color: #fff; border-color: #2563eb; }`,
        js: `let defaultSecs = 25 * 60;
let remaining = defaultSecs;
let timerId = null;

const clockEl = document.getElementById('clock');
const statusEl = document.getElementById('timer-status');

function renderClock() {
  const m = String(Math.floor(remaining / 60)).padStart(2, '0');
  const s = String(remaining % 60).padStart(2, '0');
  clockEl.textContent = m + ':' + s;
}

document.getElementById('start-btn').onclick = () => {
  if (timerId) return;
  statusEl.textContent = 'Timer running...';
  timerId = setInterval(() => {
    if (remaining <= 0) {
      clearInterval(timerId);
      timerId = null;
      statusEl.textContent = '🎉 Session Complete!';
      console.log('Pomodoro completed!');
      return;
    }
    remaining--;
    renderClock();
  }, 1000);
};

document.getElementById('pause-btn').onclick = () => {
  clearInterval(timerId);
  timerId = null;
  statusEl.textContent = 'Paused';
};

document.getElementById('reset-btn').onclick = () => {
  clearInterval(timerId);
  timerId = null;
  remaining = defaultSecs;
  statusEl.textContent = 'Reset ready';
  renderClock();
};

document.querySelectorAll('.mode-btn').forEach(btn => {
  btn.onclick = () => {
    document.querySelectorAll('.mode-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    clearInterval(timerId);
    timerId = null;
    defaultSecs = Number(btn.dataset.mins) * 60;
    remaining = defaultSecs;
    statusEl.textContent = btn.textContent.trim();
    renderClock();
  };
});
renderClock();`
    },
    {
        id: 'unit_converter',
        title: 'Dev Unit & Base Converter',
        icon: '📐',
        difficulty: 'Simple',
        topic: 'Data & SQL',
        language: 'Python Logic + JS',
        estimatedMins: 15,
        desc: 'Convert Decimal <-> Binary/Hex & Bytes/KB/MB/GB live as you type.',
        architecture: '1. Numeric input + base selector -> 2. Clean 2-column output grid -> 3. Pure converter functions using `.toString(base)` & powers of 1024.',
        referenceCode: '# Python reference equivalent:\nnum = 42\nprint(bin(num), hex(num), oct(num))  # 0b101010 0x2a 0o52',
        steps: [
            {
                title: 'Step 1: Number Input & Result Cards',
                explanation: 'Build a clean numeric input plus 4 output slots for Binary, Hexadecimal, Octal, and Megabyte equivalents.',
                fileTab: 'html',
                tip: 'Use `input` events instead of a submit button so conversions update instantly.',
                snippet: '<input id="num-in" type="number" value="255" />\n<div id="bin-out"></div><div id="hex-out"></div>'
            },
            {
                title: 'Step 2: 2x2 Grid Styling',
                explanation: 'Lay out the outputs in a `grid-template-columns: 1fr 1fr` box with monospace font for hex/binary alignment.',
                fileTab: 'css',
                tip: 'Monospace fonts make `0b11111111` easy to inspect bit-by-bit.',
                snippet: '.grid { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; } code { font-family: monospace; }'
            },
            {
                title: 'Step 3: Write Pure Conversion Helpers',
                explanation: 'In JavaScript, `Math.floor(n).toString(2)` converts to binary and `.toString(16).toUpperCase()` gives hex.',
                fileTab: 'js',
                tip: 'Handle `Number.isNaN(val)` or negative numbers gracefully so the UI never displays `"NaN"`.',
                snippet: 'const n = Math.max(0, Math.floor(Number(input.value) || 0));\nbinOut.textContent = "0b" + n.toString(2);'
            },
            {
                title: 'Step 4: Quick Preset Chips',
                explanation: 'Add common programmer constants (`255`, `1024`, `4096`) as clickable preset chips for fast testing.',
                fileTab: 'js',
                tip: 'Testing edge values (`0`, `255`, `1024`) catches formatting bugs early.',
                snippet: 'document.querySelectorAll("[data-val]").forEach(b => b.onclick = () => { input.value = b.dataset.val; convert(); });'
            }
        ],
        html: `<div class="conv-box">
  <h2>📐 Dev Number & Memory Lab</h2>
  <input id="num-in" type="number" value="255" min="0" />
  <div class="preset-row">
    <button data-val="42">42</button>
    <button data-val="255">255 (1 Byte)</button>
    <button data-val="1024">1024 (1 KB)</button>
    <button data-val="65535">65535 (16-bit)</button>
  </div>
  <div class="res-grid">
    <div class="res-card"><span>Binary (Base 2)</span><code id="bin-out">-</code></div>
    <div class="res-card"><span>Hex (Base 16)</span><code id="hex-out">-</code></div>
    <div class="res-card"><span>Octal (Base 8)</span><code id="oct-out">-</code></div>
    <div class="res-card"><span>Bits Needed</span><code id="bits-out">-</code></div>
  </div>
</div>`,
        css: `body { font-family: 'Segoe UI', sans-serif; background: #f8fafc; display: flex; justify-content: center; padding: 30px; margin: 0; }
.conv-box { background: #fff; border: 1px solid #e2e8f0; border-radius: 20px; padding: 24px; width: 380px; box-shadow: 0 10px 26px rgba(15,23,42,0.06); }
h2 { margin: 0 0 12px; font-size: 1.2rem; color: #0f172a; }
#num-in { width: 100%; box-sizing: border-box; padding: 12px; font-size: 1.2rem; font-weight: 700; border: 2px solid #cbd5e1; border-radius: 12px; margin-bottom: 10px; }
.preset-row { display: flex; flex-wrap: wrap; gap: 6px; margin-bottom: 14px; }
.preset-row button { background: #eff6ff; color: #2563eb; border: 1px solid #bfdbfe; border-radius: 8px; padding: 5px 9px; font-size: 0.78rem; font-weight: 700; cursor: pointer; }
.res-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; }
.res-card { background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 12px; padding: 10px 12px; }
.res-card span { display: block; font-size: 0.74rem; color: #64748b; font-weight: 700; margin-bottom: 4px; }
.res-card code { font-family: 'Consolas', monospace; font-size: 0.95rem; font-weight: 800; color: #0f172a; word-break: break-all; }`,
        js: `const numIn = document.getElementById('num-in');
function convert() {
  const n = Math.max(0, Math.floor(Number(numIn.value) || 0));
  document.getElementById('bin-out').textContent = '0b' + n.toString(2);
  document.getElementById('hex-out').textContent = '0x' + n.toString(16).toUpperCase();
  document.getElementById('oct-out').textContent = '0o' + n.toString(8);
  document.getElementById('bits-out').textContent = (n === 0 ? 1 : n.toString(2).length) + ' bits';
}
numIn.addEventListener('input', convert);
document.querySelectorAll('[data-val]').forEach(btn => {
  btn.onclick = () => { numIn.value = btn.dataset.val; convert(); };
});
convert();`
    },

    // ==================== INTERMEDIATE ====================
    {
        id: 'cookie_clicker',
        title: 'Star Treat Clicker',
        icon: '🌟',
        difficulty: 'Intermediate',
        topic: 'Games',
        language: 'HTML / CSS / JS',
        estimatedMins: 25,
        desc: 'Build an idle game economy with passive auto-generators, scaling shop costs & game loop.',
        architecture: '1. Score HUD + Click Target + Upgrade Shop -> 2. Game state (`stars`, `perClick`, `autoPerSec`) -> 3. Economy cost formula + `setInterval` tick.',
        referenceCode: '// Exponential upgrade pricing prevents trivial infinity\nlet cost = Math.floor(baseCost * Math.pow(1.4, ownedCount));',
        steps: [
            {
                title: 'Step 1: Game HUD & Big Target Button',
                explanation: 'Lay out current Stars balance, passive Stars/sec readout, a central clickable Star Orb, and upgrade shop buttons.',
                fileTab: 'html',
                tip: 'Group shop buttons cleanly so you can disable unaffordable upgrades automatically.',
                snippet: '<div class="stat">⭐ <strong id="stars">0</strong></div>\n<button id="orb-btn">🌟 Collect</button>'
            },
            {
                title: 'Step 2: Tactile Button Feedback & Shop Cards',
                explanation: 'Make the star orb glow on hover and shrink slightly (`scale(0.92)`) on click.',
                fileTab: 'css',
                tip: 'Clear disabled button states (`opacity: 0.45`) teach players pricing immediately.',
                snippet: 'button:disabled { opacity: 0.45; cursor: not-allowed; }'
            },
            {
                title: 'Step 3: Implement State & Shop Scaling',
                explanation: 'Write an `updateUI()` function that syncs numbers and disables upgrades when `stars < cost`. Scale prices by `1.4x` after purchase.',
                fileTab: 'js',
                tip: 'Centralizing rendering in `updateUI()` prevents stale UI counts.',
                snippet: 'function buyUpgrade(cost, bonus) {\n  if (stars < cost) return;\n  stars -= cost;\n  perSec += bonus;\n  updateUI();\n}'
            },
            {
                title: 'Step 4: Add 1-Second Game Economy Loop',
                explanation: 'Run `setInterval(() => { stars += perSec; updateUI(); }, 1000)` to power idle progression.',
                fileTab: 'js',
                tip: 'Log big upgrade purchases to the console so you can verify balancing.',
                snippet: 'setInterval(() => { if (autoPerSec > 0) { stars += autoPerSec; updateUI(); } }, 1000);'
            }
        ],
        html: `<div class="game">
  <h2>🌟 Star Treat Clicker</h2>
  <div class="hud">
    <div class="stat"><span>Stars</span><strong id="stars">0</strong></div>
    <div class="stat"><span>Auto / sec</span><strong id="rate">0</strong></div>
  </div>
  <button id="star-btn" class="star-btn">🌟 Collect Star</button>
  <div class="shop">
    <button id="buy-power" class="shop-item">⚡ +1 Click Power (Cost: <span id="cost-power">15</span>)</button>
    <button id="buy-auto" class="shop-item">🤖 Auto-Sprinkler +2/s (Cost: <span id="cost-auto">30</span>)</button>
  </div>
</div>`,
        css: `body { font-family: 'Segoe UI', sans-serif; background: #fefce8; display: flex; justify-content: center; padding: 28px; margin: 0; }
.game { background: #fff; border: 2px solid #fde047; border-radius: 24px; padding: 26px; width: 340px; text-align: center; box-shadow: 0 14px 30px rgba(202,138,4,0.12); }
.hud { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; margin: 14px 0 18px; }
.stat { background: #fef9c3; padding: 10px; border-radius: 12px; color: #854d0e; }
.stat span { display: block; font-size: 0.78rem; font-weight: 700; }
.stat strong { font-size: 1.5rem; }
.star-btn { width: 100%; background: linear-gradient(135deg, #f59e0b, #d97706); color: #fff; border: none; padding: 16px; border-radius: 16px; font-size: 1.15rem; font-weight: 800; cursor: pointer; margin-bottom: 14px; transition: transform 0.1s; }
.star-btn:active { transform: scale(0.94); }
.shop { display: flex; flex-direction: column; gap: 8px; }
.shop-item { padding: 11px; border-radius: 12px; border: 1px solid #e2e8f0; background: #f8fafc; font-weight: 700; cursor: pointer; color: #0f172a; }
.shop-item:disabled { opacity: 0.45; cursor: not-allowed; }`,
        js: `let stars = 0, clickPower = 1, autoPerSec = 0;
let costPower = 15, costAuto = 30;

const starsEl = document.getElementById('stars');
const rateEl = document.getElementById('rate');
const buyPowerBtn = document.getElementById('buy-power');
const buyAutoBtn = document.getElementById('buy-auto');

function updateUI() {
  starsEl.textContent = stars;
  rateEl.textContent = autoPerSec;
  document.getElementById('cost-power').textContent = costPower;
  document.getElementById('cost-auto').textContent = costAuto;
  buyPowerBtn.disabled = stars < costPower;
  buyAutoBtn.disabled = stars < costAuto;
}

document.getElementById('star-btn').onclick = () => {
  stars += clickPower;
  updateUI();
};

buyPowerBtn.onclick = () => {
  if (stars < costPower) return;
  stars -= costPower;
  clickPower += 1;
  costPower = Math.floor(costPower * 1.6);
  updateUI();
};

buyAutoBtn.onclick = () => {
  if (stars < costAuto) return;
  stars -= costAuto;
  autoPerSec += 2;
  costAuto = Math.floor(costAuto * 1.65);
  console.log('Unlocked Auto-Sprinkler, rate:', autoPerSec);
  updateUI();
};

setInterval(() => {
  if (autoPerSec > 0) {
    stars += autoPerSec;
    updateUI();
  }
}, 1000);
updateUI();`
    },
    {
        id: 'quiz_card',
        title: 'Code Quiz Widget',
        icon: '🧠',
        difficulty: 'Intermediate',
        topic: 'Web & UI',
        language: 'HTML / CSS / JS',
        estimatedMins: 25,
        desc: 'Interactive multi-question quiz driven by a clean array of objects & score tracking.',
        architecture: '1. Progress bar + question container -> 2. Choice button states (correct/wrong) -> 3. Data array rendered dynamically without reloading.',
        referenceCode: '// Store quiz questions as structured objects so adding 50 more takes zero UI edits\nconst questions = [{ q: "...", choices: ["A", "B"], answer: 0 }];',
        steps: [
            {
                title: 'Step 1: Define Question Data Schema',
                explanation: 'Keep questions in a clean JS array (`[{ q, choices, answer }]`) separate from rendering code.',
                fileTab: 'js',
                tip: 'Data-driven UI lets you scale from 3 questions to 100 without touching HTML.',
                snippet: 'const bank = [{ q: "2 + 2 * 2?", choices: ["6", "8", "4"], answer: 0 }];'
            },
            {
                title: 'Step 2: Build Progress & Option Container',
                explanation: 'Create a single `#question-text` heading, an empty `#choices` div, and `#feedback` banner.',
                fileTab: 'html',
                tip: 'Avoid hardcoding question buttons in HTML — generate them cleanly inside JS.',
                snippet: '<div id="progress"></div>\n<h3 id="q-text"></h3>\n<div id="choices"></div>'
            },
            {
                title: 'Step 3: Render Question & Check Answers',
                explanation: 'Clear `#choices`, create one button per choice, compare `idx === item.answer`, and lock buttons until Next is clicked.',
                fileTab: 'js',
                tip: 'Locking buttons after picking prevents double-scoring the same question.',
                snippet: 'if (idx === item.answer) { score++; btn.classList.add("correct"); }'
            },
            {
                title: 'Step 4: End-Screen Score Summary',
                explanation: 'When `current >= bank.length`, show total accuracy and a Play Again reset button.',
                fileTab: 'js',
                tip: 'Resetting `current = 0; score = 0;` lets the quiz replay smoothly.',
                snippet: 'if (current >= bank.length) showSummary();'
            }
        ],
        html: `<div class="quiz-card">
  <div class="quiz-top">
    <span id="q-progress">Question 1 / 3</span>
    <span id="q-score">Score: 0</span>
  </div>
  <h2 id="q-text">Loading...</h2>
  <div id="choices" class="choices"></div>
  <p id="feedback" class="feedback"></p>
  <button id="next-btn" class="next-btn" style="display:none;">Next Question →</button>
</div>`,
        css: `body { font-family: 'Segoe UI', sans-serif; background: #eff6ff; display: flex; justify-content: center; padding: 30px; margin: 0; }
.quiz-card { background: #fff; width: 380px; border-radius: 20px; padding: 24px; border: 1px solid #dbeafe; box-shadow: 0 12px 26px rgba(37,99,235,0.08); }
.quiz-top { display: flex; justify-content: space-between; font-size: 0.85rem; font-weight: 700; color: #2563eb; margin-bottom: 12px; }
h2 { margin: 0 0 16px; color: #0f172a; font-size: 1.15rem; }
.choices { display: flex; flex-direction: column; gap: 8px; }
.choice-btn { padding: 11px 14px; border-radius: 12px; border: 1px solid #cbd5e1; background: #f8fafc; text-align: left; font-weight: 600; cursor: pointer; color: #1e293b; }
.choice-btn.correct { background: #dcfce7; border-color: #16a34a; color: #166534; }
.choice-btn.wrong { background: #fee2e2; border-color: #dc2626; color: #991b1b; }
.feedback { min-height: 22px; font-weight: 700; font-size: 0.9rem; margin: 12px 0; }
.next-btn { width: 100%; padding: 11px; border-radius: 12px; border: none; background: #2563eb; color: #fff; font-weight: 700; cursor: pointer; }`,
        js: `const bank = [
  { q: 'Which CSS property creates a flexible row or column layout?', choices: ['display: grid', 'display: flex', 'position: fixed'], answer: 1 },
  { q: 'What does JSON stand for?', choices: ['JavaScript Object Notation', 'Java Syntax Open Network', 'Joined String Output Node'], answer: 0 },
  { q: 'Which SQL clause filters rows matching a condition?', choices: ['ORDER BY', 'GROUP BY', 'WHERE'], answer: 2 }
];
let current = 0, score = 0;

function renderQuestion() {
  const nextBtn = document.getElementById('next-btn');
  const feedback = document.getElementById('feedback');
  nextBtn.style.display = 'none';
  feedback.textContent = '';

  if (current >= bank.length) {
    document.getElementById('q-progress').textContent = 'Finished!';
    document.getElementById('q-text').textContent = \`🎉 Final Score: \${score} / \${bank.length}\`;
    document.getElementById('choices').innerHTML = '';
    nextBtn.textContent = '↻ Play Again';
    nextBtn.style.display = 'block';
    nextBtn.onclick = () => { current = 0; score = 0; nextBtn.textContent = 'Next Question →'; renderQuestion(); };
    return;
  }

  const item = bank[current];
  document.getElementById('q-progress').textContent = \`Question \${current + 1} / \${bank.length}\`;
  document.getElementById('q-score').textContent = \`Score: \${score}\`;
  document.getElementById('q-text').textContent = item.q;
  const box = document.getElementById('choices');
  box.innerHTML = '';

  item.choices.forEach((label, idx) => {
    const btn = document.createElement('button');
    btn.className = 'choice-btn';
    btn.textContent = label;
    btn.onclick = () => {
      Array.from(box.children).forEach(b => b.disabled = true);
      if (idx === item.answer) {
        score++;
        btn.classList.add('correct');
        feedback.textContent = '✅ Spot on!';
      } else {
        btn.classList.add('wrong');
        box.children[item.answer].classList.add('correct');
        feedback.textContent = '❌ Good try — check the highlighted answer!';
      }
      document.getElementById('q-score').textContent = \`Score: \${score}\`;
      nextBtn.style.display = 'block';
      nextBtn.onclick = () => { current++; renderQuestion(); };
    };
    box.appendChild(btn);
  });
}
renderQuestion();`
    },
    {
        id: 'study_tracker',
        title: 'Study Task Planner',
        icon: '📝',
        difficulty: 'Intermediate',
        topic: 'Web & UI',
        language: 'HTML / CSS / JS',
        estimatedMins: 30,
        desc: 'CRUD task list with live filtering, completion percentages & safe array state updates.',
        architecture: '1. Form input + filter bar -> 2. Styled task rows with Done/Delete actions -> 3. Pure state array (`todos`) re-rendered on add/toggle/remove.',
        referenceCode: '// Clean state mutation: map/filter returns a fresh array cleanly\ntodos = todos.filter((_, idx) => idx !== targetIndex);',
        steps: [
            {
                title: 'Step 1: Task Form & Filter Controls',
                explanation: 'Use a `<form>` so hitting Enter submits automatically without requiring extra keydown code.',
                fileTab: 'html',
                tip: 'Call `e.preventDefault()` on submit so the sandbox page never reloads.',
                snippet: '<form id="task-form"><input id="task-in" required /><button>Add</button></form>'
            },
            {
                title: 'Step 2: Task Row Cards & Done States',
                explanation: 'Apply `text-decoration: line-through; opacity: 0.6;` on completed items for instant visual clarity.',
                fileTab: 'css',
                tip: 'Flexbox with `justify-content: space-between` keeps checkboxes and delete icons aligned.',
                snippet: '.task-row.done span { text-decoration: line-through; opacity: 0.6; }'
            },
            {
                title: 'Step 3: Manage Tasks Array & Re-Render',
                explanation: 'Keep `tasks = [{ id, text, done }]`. Render the list cleanly from this array on every change.',
                fileTab: 'js',
                tip: 'Compute remaining vs done counts dynamically during render.',
                snippet: 'function addTask(text) { tasks.push({ id: Date.now(), text, done: false }); render(); }'
            },
            {
                title: 'Step 4: Add Filter Tabs (All / Active / Done)',
                explanation: 'Store `filterMode` and slice/filter the rendered list cleanly before building DOM elements.',
                fileTab: 'js',
                tip: 'Filtering only the view keeps your underlying `tasks` array intact.',
                snippet: 'const visible = tasks.filter(t => filter === "all" || (filter === "done" ? t.done : !t.done));'
            }
        ],
        html: `<div class="planner">
  <div class="plan-head">
    <h2>📝 Study Task Planner</h2>
    <span id="plan-summary" class="pill">0 / 0 Done</span>
  </div>
  <form id="task-form" class="task-form">
    <input id="task-in" type="text" placeholder="e.g. Solve 2 array problems..." required />
    <button type="submit">+ Add</button>
  </form>
  <div class="filters">
    <button class="f-btn active" data-filter="all">All</button>
    <button class="f-btn" data-filter="active">Active</button>
    <button class="f-btn" data-filter="done">Done</button>
  </div>
  <ul id="task-list" class="task-list"></ul>
</div>`,
        css: `body { font-family: 'Segoe UI', sans-serif; background: #f8fafc; display: flex; justify-content: center; padding: 26px; margin: 0; }
.planner { background: #fff; border: 1px solid #e2e8f0; border-radius: 20px; padding: 22px; width: 390px; box-shadow: 0 10px 26px rgba(15,23,42,0.06); }
.plan-head { display: flex; justify-content: space-between; align-items: center; margin-bottom: 14px; }
h2 { margin: 0; font-size: 1.15rem; color: #0f172a; }
.pill { background: #dcfce7; color: #166534; font-weight: 700; font-size: 0.78rem; padding: 4px 10px; border-radius: 999px; }
.task-form { display: flex; gap: 8px; margin-bottom: 12px; }
.task-form input { flex: 1; padding: 10px 12px; border: 1px solid #cbd5e1; border-radius: 10px; }
.task-form button { padding: 10px 16px; border: none; border-radius: 10px; background: #2563eb; color: #fff; font-weight: 700; cursor: pointer; }
.filters { display: flex; gap: 6px; margin-bottom: 12px; }
.f-btn { padding: 5px 11px; border-radius: 8px; border: 1px solid #e2e8f0; background: #f8fafc; font-size: 0.8rem; font-weight: 700; cursor: pointer; color: #475569; }
.f-btn.active { background: #2563eb; color: #fff; border-color: #2563eb; }
.task-list { list-style: none; padding: 0; margin: 0; display: flex; flex-direction: column; gap: 8px; }
.task-row { display: flex; align-items: center; justify-content: space-between; padding: 10px 12px; border-radius: 12px; border: 1px solid #e2e8f0; background: #f8fafc; }
.task-row.done span { text-decoration: line-through; opacity: 0.55; }
.task-left { display: flex; align-items: center; gap: 8px; font-weight: 600; color: #1e293b; cursor: pointer; }
.del-btn { border: none; background: #fee2e2; color: #b91c1c; border-radius: 8px; padding: 4px 8px; font-weight: 700; cursor: pointer; }`,
        js: `let tasks = [
  { id: 1, text: 'Practice binary search logic', done: true },
  { id: 2, text: 'Build responsive flexbox navbar', done: false }
];
let filter = 'all';

function render() {
  const doneCount = tasks.filter(t => t.done).length;
  document.getElementById('plan-summary').textContent = \`\${doneCount} / \${tasks.length} Done\`;
  const list = document.getElementById('task-list');
  list.innerHTML = '';

  tasks
    .filter(t => filter === 'all' || (filter === 'done' ? t.done : !t.done))
    .forEach(t => {
      const li = document.createElement('li');
      li.className = 'task-row' + (t.done ? ' done' : '');
      li.innerHTML = \`<label class="task-left"><input type="checkbox" \${t.done ? 'checked' : ''} /><span></span></label><button class="del-btn">✕</button>\`;
      li.querySelector('span').textContent = t.text;
      li.querySelector('input').onchange = () => { t.done = !t.done; render(); };
      li.querySelector('.del-btn').onclick = () => { tasks = tasks.filter(x => x.id !== t.id); render(); };
      list.appendChild(li);
    });
}

document.getElementById('task-form').onsubmit = (e) => {
  e.preventDefault();
  const inp = document.getElementById('task-in');
  if (!inp.value.trim()) return;
  tasks.push({ id: Date.now(), text: inp.value.trim(), done: false });
  inp.value = '';
  render();
};

document.querySelectorAll('.f-btn').forEach(b => {
  b.onclick = () => {
    document.querySelectorAll('.f-btn').forEach(x => x.classList.remove('active'));
    b.classList.add('active');
    filter = b.dataset.filter;
    render();
  };
});
render();`
    },

    // ==================== HARD ====================
    {
        id: 'portfolio_hero',
        title: 'Dev Portfolio Showcase',
        icon: '💼',
        difficulty: 'Hard',
        topic: 'Web & UI',
        language: 'HTML / CSS / JS',
        estimatedMins: 35,
        desc: 'Multi-section portfolio site with category filters, CSS Grid cards & project detail drawer.',
        architecture: '1. Sticky hero + filter bar -> 2. Responsive auto-fit CSS Grid -> 3. Dynamic rendering + interactive preview drawer.',
        referenceCode: '/* Responsive grid with zero media queries needed */\ngrid-template-columns: repeat(auto-fit, minmax(220px, 1fr));',
        steps: [
            {
                title: 'Step 1: Hero Banner & Filter Pills',
                explanation: 'Create a bold developer intro, skill tags, and category filter buttons (`All`, `Frontend`, `AI`).',
                fileTab: 'html',
                tip: 'Lead with 1 clear sentence explaining what you build.',
                snippet: '<header class="hero"><h1>Alex • Builder</h1><div id="filters"></div></header>'
            },
            {
                title: 'Step 2: CSS Grid Project Showcase',
                explanation: 'Use `grid-template-columns: repeat(auto-fit, minmax(180px, 1fr))` so cards adapt across desktop & mobile automatically.',
                fileTab: 'css',
                tip: 'Subtle hover lifts (`translateY(-3px)`) make cards invite clicks.',
                snippet: '.proj-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(180px, 1fr)); gap: 12px; }'
            },
            {
                title: 'Step 3: Filterable Project Data Array',
                explanation: 'Store project items with `{ title, stack, category, summary }` and filter dynamically when tabs are clicked.',
                fileTab: 'js',
                tip: 'Re-using a single `renderGrid(cat)` helper keeps filter buttons fast and DRY.',
                snippet: 'const visible = cat === "All" ? projects : projects.filter(p => p.category === cat);'
            },
            {
                title: 'Step 4: Live Case Study Inspector',
                explanation: 'Clicking any project card opens an inline case-study panel showing architecture notes and live stats.',
                fileTab: 'js',
                tip: 'Always show a clear close or switch action so users can explore multiple works.',
                snippet: 'card.onclick = () => { detailBox.textContent = p.summary; };'
            }
        ],
        html: `<div class="site">
  <header class="hero">
    <span class="tag">🚀 OPEN TO COLLABORATE</span>
    <h1>Full-Stack Builder Portfolio</h1>
    <p>Shipping clean UI, interactive games, and smart data tools.</p>
    <div class="tab-bar">
      <button class="t-btn active" data-cat="All">All</button>
      <button class="t-btn" data-cat="Frontend">Frontend</button>
      <button class="t-btn" data-cat="Systems">Systems</button>
    </div>
  </header>
  <div id="proj-grid" class="proj-grid"></div>
  <div id="case-box" class="case-box">👆 Click a project card to inspect its architecture notes.</div>
</div>`,
        css: `body { font-family: 'Segoe UI', sans-serif; background: #f8fafc; margin: 0; padding: 20px; color: #0f172a; }
.site { max-width: 680px; margin: 0 auto; }
.hero { background: linear-gradient(135deg, #1e293b, #334155); color: #fff; padding: 24px; border-radius: 20px; margin-bottom: 16px; }
.tag { font-size: 0.72rem; font-weight: 800; background: rgba(255,255,255,0.16); padding: 4px 10px; border-radius: 999px; }
.hero h1 { margin: 10px 0 6px; font-size: 1.5rem; }
.hero p { margin: 0 0 14px; color: #cbd5e1; font-size: 0.92rem; }
.tab-bar { display: flex; gap: 8px; }
.t-btn { background: rgba(255,255,255,0.14); color: #fff; border: none; padding: 6px 14px; border-radius: 9px; font-weight: 700; cursor: pointer; }
.t-btn.active { background: #3b82f6; }
.proj-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(190px, 1fr)); gap: 12px; margin-bottom: 14px; }
.card { background: #fff; border: 1px solid #e2e8f0; border-radius: 16px; padding: 16px; cursor: pointer; transition: transform 0.16s, border-color 0.16s; }
.card:hover { transform: translateY(-3px); border-color: #3b82f6; }
.card h3 { margin: 0 0 6px; font-size: 1rem; }
.card small { color: #2563eb; font-weight: 700; }
.case-box { background: #eff6ff; border: 1px solid #bfdbfe; border-radius: 14px; padding: 14px 16px; font-size: 0.9rem; font-weight: 600; color: #1e3a8a; }`,
        js: `const projects = [
  { title: '🎨 Pixel Shader Toy', stack: 'Canvas + Math', category: 'Frontend', notes: 'Built a real-time 60fps gradient wave renderer using sin/cos pixel loops.' },
  { title: '⚡ Task Queue Sim', stack: 'Go / Worker Pool', category: 'Systems', notes: 'Implemented buffered channels and exponential backoff retry logic.' },
  { title: '📊 Metric Explorer', stack: 'HTML Grid + SQL', category: 'Frontend', notes: 'Designed instant client-side aggregation tables with zero layout shift.' }
];
let activeCat = 'All';

function renderPortfolio() {
  const grid = document.getElementById('proj-grid');
  grid.innerHTML = '';
  projects
    .filter(p => activeCat === 'All' || p.category === activeCat)
    .forEach(p => {
      const card = document.createElement('div');
      card.className = 'card';
      card.innerHTML = \`<h3></h3><small></small>\`;
      card.querySelector('h3').textContent = p.title;
      card.querySelector('small').textContent = p.stack;
      card.onclick = () => {
        document.getElementById('case-box').textContent = \`🔍 \${p.title} (\${p.stack}): \${p.notes}\`;
      };
      grid.appendChild(card);
    });
}
document.querySelectorAll('.t-btn').forEach(b => {
  b.onclick = () => {
    document.querySelectorAll('.t-btn').forEach(x => x.classList.remove('active'));
    b.classList.add('active');
    activeCat = b.dataset.cat;
    renderPortfolio();
  };
});
renderPortfolio();`
    },
    {
        id: 'python_ai_bot',
        title: 'Rule-Based AI Buddy Lab',
        icon: '🤖',
        difficulty: 'Hard',
        topic: 'Systems & AI',
        language: 'Python NLP + Web UI',
        estimatedMins: 40,
        desc: 'Build a pattern-matching AI intent classifier with confidence scoring & live test chat.',
        architecture: '1. Chat transcript + quick-intent chips -> 2. Bubble styling -> 3. Keyword-weight NLP scoring table mapping user messages to best matching intent.',
        referenceCode: '# Python intent classifier equivalent:\ndef classify(text, intents):\n    tokens = set(text.lower().split())\n    return max(intents, key=lambda it: len(tokens & set(it["keys"])))',
        steps: [
            {
                title: 'Step 1: Define Intent Knowledge Dictionary',
                explanation: 'Model each intent with `name`, weighted `keywords` array, and a helpful `reply` template.',
                fileTab: 'js',
                tip: 'Giving multi-word phrases higher weights beats naive first-match `if/else` chains.',
                snippet: 'const intents = [{ tag: "loop", keys: ["loop", "for", "while", "iterate"], reply: "Use for..of when reading values!" }];'
            },
            {
                title: 'Step 2: Chat Transcript & Composer HTML',
                explanation: 'Create a scrollable `#chat-log`, prompt input form, and clickable test chips so anyone can benchmark intents.',
                fileTab: 'html',
                tip: 'Scroll `chatLog.scrollTop = chatLog.scrollHeight` after every message.',
                snippet: '<div id="chat-log"></div><form id="chat-form"><input id="msg-in" /></form>'
            },
            {
                title: 'Step 3: Write Tokenize & Score Classifier',
                explanation: 'Split input into lowercase words, count overlapping intent keywords, compute a confidence %, and return the top match.',
                fileTab: 'js',
                tip: 'Always include a friendly fallback intent when score === 0.',
                snippet: 'function classifyIntent(msg) { /* tokenize + count matches per intent */ }'
            },
            {
                title: 'Step 4: Display Match Confidence Badge',
                explanation: 'Print which intent matched and why (matched keywords) inside the reply bubble for transparent debugging.',
                fileTab: 'js',
                tip: 'Explainable confidence scores help tune missing keywords quickly.',
                snippet: 'appendBubble("bot", reply + " (Intent: " + best.tag + ", " + pct + "% match)");'
            }
        ],
        html: `<div class="bot-lab">
  <div class="bot-head"><strong>🤖 PyIntent Classifier Lab</strong><span>Python NLP Logic Simulator</span></div>
  <div id="chat-log" class="chat-log"></div>
  <div class="chips">
    <button data-q="How do I write a for loop?">Ask Loops</button>
    <button data-q="My array is undefined bug">Debug Bug</button>
    <button data-q="What is Big O complexity?">Big O Help</button>
  </div>
  <form id="chat-form" class="chat-form">
    <input id="msg-in" type="text" placeholder="Type a coding question..." required />
    <button type="submit">Send</button>
  </form>
</div>`,
        css: `body { font-family: 'Segoe UI', sans-serif; background: #f8fafc; display: flex; justify-content: center; padding: 20px; margin: 0; }
.bot-lab { background: #fff; border: 1px solid #e2e8f0; border-radius: 20px; width: 420px; overflow: hidden; box-shadow: 0 12px 28px rgba(15,23,42,0.08); }
.bot-head { background: #0f172a; color: #fff; padding: 14px 18px; display: flex; justify-content: space-between; align-items: center; font-size: 0.9rem; }
.bot-head span { font-size: 0.72rem; background: #334155; padding: 3px 8px; border-radius: 999px; }
.chat-log { height: 220px; overflow-y: auto; padding: 14px; display: flex; flex-direction: column; gap: 10px; background: #f8fafc; }
.bubble { max-width: 85%; padding: 10px 13px; border-radius: 14px; font-size: 0.86rem; line-height: 1.45; }
.bubble.user { align-self: flex-end; background: #2563eb; color: #fff; }
.bubble.bot { align-self: flex-start; background: #fff; border: 1px solid #e2e8f0; color: #1e293b; }
.bubble small { display: block; margin-top: 4px; font-size: 0.72rem; color: #64748b; font-weight: 700; }
.chips { padding: 8px 12px; display: flex; gap: 6px; border-top: 1px solid #e2e8f0; background: #fff; }
.chips button { font-size: 0.75rem; border: 1px solid #cbd5e1; background: #f8fafc; border-radius: 8px; padding: 4px 8px; cursor: pointer; font-weight: 700; }
.chat-form { display: flex; gap: 8px; padding: 12px; border-top: 1px solid #e2e8f0; }
.chat-form input { flex: 1; padding: 9px 12px; border: 1px solid #cbd5e1; border-radius: 10px; }
.chat-form button { padding: 9px 14px; border: none; background: #2563eb; color: #fff; border-radius: 10px; font-weight: 700; cursor: pointer; }`,
        js: `const INTENTS = [
  { tag: 'LOOPS', keys: ['loop', 'for', 'while', 'repeat', 'iterate'], reply: 'Use a for-loop when you know the count, and while-loops when waiting on a condition!' },
  { tag: 'DEBUG', keys: ['bug', 'error', 'undefined', 'null', 'fix', 'crash'], reply: 'Check null/undefined values right above the failing line using console.log!' },
  { tag: 'COMPLEXITY', keys: ['big', 'o', 'speed', 'complexity', 'fast', 'time'], reply: 'O(1) is constant lookup (Hash Map), while O(n log n) powers fast sorting!' }
];

const logEl = document.getElementById('chat-log');
function addBubble(role, text, meta) {
  const div = document.createElement('div');
  div.className = 'bubble ' + role;
  div.textContent = text;
  if (meta) {
    const s = document.createElement('small');
    s.textContent = meta;
    div.appendChild(s);
  }
  logEl.appendChild(div);
  logEl.scrollTop = logEl.scrollHeight;
}

function classify(text) {
  const words = text.toLowerCase().replace(/[^a-z0-9 ]/g, '').split(/\\s+/);
  let best = null, topHits = 0;
  INTENTS.forEach(it => {
    const hits = it.keys.filter(k => words.includes(k)).length;
    if (hits > topHits) { topHits = hits; best = it; }
  });
  if (!best) return { reply: 'Tell me if this is about loops, debugging bugs, or Big-O speed!', meta: 'Fallback intent (0 keyword hits)' };
  const conf = Math.min(99, 55 + topHits * 18);
  return { reply: best.reply, meta: \`Matched \${best.tag} • Confidence: \${conf}%\` };
}

function handleQuery(q) {
  addBubble('user', q);
  const res = classify(q);
  console.log('Intent result:', res.meta);
  setTimeout(() => addBubble('bot', res.reply, res.meta), 150);
}

document.getElementById('chat-form').onsubmit = (e) => {
  e.preventDefault();
  const inp = document.getElementById('msg-in');
  if (!inp.value.trim()) return;
  handleQuery(inp.value.trim());
  inp.value = '';
};
document.querySelectorAll('.chips button').forEach(b => { b.onclick = () => handleQuery(b.dataset.q); });
addBubble('bot', 'Hi! Ask me about loops, bugs, or Big-O to test my keyword classifier.', 'Ready');`
    },
    {
        id: 'sql_mini_engine',
        title: 'Mini SQL Query & Data Lab',
        icon: '🗄️',
        difficulty: 'Hard',
        topic: 'Data & SQL',
        language: 'SQL + JS Engine',
        estimatedMins: 40,
        desc: 'Interactive table query runner supporting SELECT filters, WHERE thresholds, & ORDER BY sorting.',
        architecture: '1. Query builder toolbar -> 2. Crisp data table styling -> 3. Pipeline simulating SQL WHERE filter -> ORDER BY sort -> Aggregate COUNT/AVG.',
        referenceCode: '-- Real SQL equivalent executed by this lab:\nSELECT name, track, score\nFROM students\nWHERE score >= 85\nORDER BY score DESC;',
        steps: [
            {
                title: 'Step 1: Model Table Rows as Objects',
                explanation: 'Define a clean `STUDENTS` table array where each object has identical columns (`id`, `name`, `track`, `score`).',
                fileTab: 'js',
                tip: 'Keeping types consistent (`score` always Number) avoids broken `<` / `>` comparisons.',
                snippet: 'const STUDENTS = [{ name: "Maya", track: "Python", score: 94 }];'
            },
            {
                title: 'Step 2: Build Filter & Sort Query Controls',
                explanation: 'Add dropdowns/sliders for Track filter (`WHERE track`), minimum score (`WHERE score >=`), and Sort column (`ORDER BY`).',
                fileTab: 'html',
                tip: 'Echo the generated SQL query string right above the table so learners connect UI to SQL!',
                snippet: '<pre id="sql-preview"></pre>\n<table id="data-table"></table>'
            },
            {
                title: 'Step 3: Execute Filter -> Sort -> Aggregate Pipeline',
                explanation: 'Filter rows first (`WHERE`), sort a shallow copy second (`ORDER BY`), and calculate `AVG(score)` in one pass.',
                fileTab: 'js',
                tip: 'Always `[...rows].sort(...)` so sorting never mutates your original dataset.',
                snippet: 'const filtered = STUDENTS.filter(r => r.score >= minScore);'
            },
            {
                title: 'Step 4: Highlight Top Performers & Row Count',
                explanation: 'Show total returned rows + live mean score badge and highlight rows above 90.',
                fileTab: 'js',
                tip: 'Guard against division by zero (`rows.length ? total / rows.length : 0`).',
                snippet: 'const avg = rows.length ? (rows.reduce((s, r) => s + r.score, 0) / rows.length).toFixed(1) : 0;'
            }
        ],
        html: `<div class="sql-app">
  <h2>🗄️ Mini SQL Query Workbench</h2>
  <div class="controls">
    <select id="track-sel">
      <option value="ALL">Track: ALL</option>
      <option value="Python">Track: Python</option>
      <option value="JS">Track: JS</option>
      <option value="SQL">Track: SQL</option>
    </select>
    <select id="min-score">
      <option value="0">Score >= 0</option>
      <option value="80">Score >= 80</option>
      <option value="90">Score >= 90</option>
    </select>
    <select id="sort-dir">
      <option value="DESC">ORDER BY score DESC</option>
      <option value="ASC">ORDER BY score ASC</option>
    </select>
  </div>
  <pre id="sql-preview" class="sql-preview"></pre>
  <div id="agg-bar" class="agg-bar"></div>
  <table>
    <thead><tr><th>Name</th><th>Track</th><th>Score</th></tr></thead>
    <tbody id="tbody"></tbody>
  </table>
</div>`,
        css: `body { font-family: 'Segoe UI', sans-serif; background: #f8fafc; padding: 20px; margin: 0; }
.sql-app { max-width: 560px; margin: 0 auto; background: #fff; border: 1px solid #e2e8f0; border-radius: 20px; padding: 20px; box-shadow: 0 10px 26px rgba(15,23,42,0.06); }
h2 { margin: 0 0 12px; font-size: 1.15rem; color: #0f172a; }
.controls { display: flex; flex-wrap: wrap; gap: 8px; margin-bottom: 10px; }
select { padding: 7px 10px; border-radius: 9px; border: 1px solid #cbd5e1; font-weight: 600; background: #fff; }
.sql-preview { background: #0f172a; color: #38bdf8; padding: 10px 14px; border-radius: 10px; font-size: 0.8rem; margin: 0 0 10px; overflow-x: auto; }
.agg-bar { font-size: 0.84rem; font-weight: 700; color: #166534; background: #dcfce7; padding: 7px 12px; border-radius: 9px; margin-bottom: 10px; }
table { width: 100%; border-collapse: collapse; font-size: 0.9rem; }
th, td { padding: 9px 10px; border-bottom: 1px solid #e2e8f0; text-align: left; }
th { background: #f8fafc; color: #475569; font-size: 0.78rem; text-transform: uppercase; }`,
        js: `const STUDENTS = [
  { name: 'Maya', track: 'Python', score: 96 },
  { name: 'Leo', track: 'JS', score: 88 },
  { name: 'Zara', track: 'SQL', score: 93 },
  { name: 'Noah', track: 'Python', score: 74 },
  { name: 'Aria', track: 'JS', score: 91 },
  { name: 'Sam', track: 'SQL', score: 82 }
];

function runQuery() {
  const track = document.getElementById('track-sel').value;
  const minScore = Number(document.getElementById('min-score').value);
  const dir = document.getElementById('sort-dir').value;

  const whereParts = [];
  if (track !== 'ALL') whereParts.push(\`track = '\${track}'\`);
  if (minScore > 0) whereParts.push(\`score >= \${minScore}\`);
  const whereClause = whereParts.length ? \`WHERE \${whereParts.join(' AND ')}\\n\` : '';
  document.getElementById('sql-preview').textContent = \`SELECT name, track, score\\nFROM students\\n\${whereClause}ORDER BY score \${dir};\`;

  const rows = STUDENTS
    .filter(r => (track === 'ALL' || r.track === track) && r.score >= minScore)
    .sort((a, b) => dir === 'DESC' ? b.score - a.score : a.score - b.score);

  const avg = rows.length ? (rows.reduce((s, r) => s + r.score, 0) / rows.length).toFixed(1) : '0.0';
  document.getElementById('agg-bar').textContent = \`COUNT(*): \${rows.length} rows  •  AVG(score): \${avg}\`;

  const tbody = document.getElementById('tbody');
  tbody.innerHTML = '';
  rows.forEach(r => {
    const tr = document.createElement('tr');
    tr.innerHTML = \`<td></td><td></td><td><strong>\${r.score}</strong></td>\`;
    tr.children[0].textContent = r.name;
    tr.children[1].textContent = r.track;
    tbody.appendChild(tr);
  });
}
['track-sel', 'min-score', 'sort-dir'].forEach(id => document.getElementById(id).onchange = runQuery);
runQuery();`
    },

    // ==================== VERY HARD ====================
    {
        id: 'orb_canvas',
        title: '2D Physics Orb Sandbox',
        icon: '🫧',
        difficulty: 'Very Hard',
        topic: 'Games',
        language: 'C++ Logic + Canvas JS',
        estimatedMins: 50,
        desc: '60fps gravity, elastic wall bounce, damping & click-spawn particle engine on HTML5 Canvas.',
        architecture: '1. Canvas stage + gravity slider -> 2. Crisp dark viewport -> 3. Object-oriented Orb struct array stepped via `requestAnimationFrame`.',
        referenceCode: '// C++ vector physics step equivalent:\nfor (auto &orb : orbs) {\n  orb.vy += gravity;\n  orb.x += orb.vx; orb.y += orb.vy;\n  if (orb.y + orb.r > height) { orb.y = height - orb.r; orb.vy *= -0.82f; }\n}',
        steps: [
            {
                title: 'Step 1: Set Up Canvas & Physics Constants',
                explanation: 'Obtain `ctx = canvas.getContext("2d")` and define `gravity` + `restitution` (bounciness factor `0.85`).',
                fileTab: 'js',
                tip: 'Values below `1.0` for bounce restitution make balls settle realistically instead of bouncing forever.',
                snippet: 'const ctx = canvas.getContext("2d");\nlet gravity = 0.35, bounce = 0.84;'
            },
            {
                title: 'Step 2: Model Orb Particles & Click Spawner',
                explanation: 'Each orb stores `{ x, y, vx, vy, r, color }`. Clicking the canvas spawns a new orb with random velocity.',
                fileTab: 'js',
                tip: 'Randomize velocity around zero (`(Math.random() - 0.5) * 8`) for organic arcs.',
                snippet: 'canvas.onclick = (e) => { orbs.push({ x: e.offsetX, y: e.offsetY, vx: 3, vy: -5, r: 16, color: "#38bdf8" }); };'
            },
            {
                title: 'Step 3: Resolve Floor & Wall Collisions',
                explanation: 'Clamp `y` inside `[r, H - r]` BEFORE flipping `vy = -vy * bounce` so orbs never get stuck inside walls.',
                fileTab: 'js',
                tip: 'Clamping position before inverting velocity fixes the classic sticky-floor physics bug!',
                snippet: 'if (o.y + o.r > H) { o.y = H - o.r; o.vy *= -bounce; }'
            },
            {
                title: 'Step 4: Run Smooth requestAnimationFrame Loop',
                explanation: 'Clear frame with subtle trail (`rgba(15,23,42,0.28)`), update all orbs, draw circles, and schedule next frame.',
                fileTab: 'js',
                tip: 'Using semi-transparent clearRect creates silky motion trails for free.',
                snippet: 'function tick() { ctx.fillStyle="rgba(15,23,42,0.28)"; ctx.fillRect(0,0,W,H); /* step */ requestAnimationFrame(tick); }'
            }
        ],
        html: `<div class="phys-wrap">
  <div class="phys-bar">
    <strong>🫧 Click canvas to spawn orbs!</strong>
    <label>Gravity <input id="grav-rng" type="range" min="0" max="80" value="35" /></label>
    <button id="clear-orbs">Clear</button>
  </div>
  <canvas id="orb-canvas" width="500" height="300"></canvas>
</div>`,
        css: `body { font-family: 'Segoe UI', sans-serif; background: #f8fafc; display: flex; justify-content: center; padding: 18px; margin: 0; }
.phys-wrap { background: #fff; border: 1px solid #e2e8f0; border-radius: 20px; padding: 14px; box-shadow: 0 12px 30px rgba(15,23,42,0.08); }
.phys-bar { display: flex; flex-wrap: wrap; gap: 10px; align-items: center; justify-content: space-between; margin-bottom: 10px; font-size: 0.85rem; }
.phys-bar button { padding: 5px 12px; border: 1px solid #cbd5e1; border-radius: 8px; background: #f8fafc; font-weight: 700; cursor: pointer; }
canvas { display: block; border-radius: 14px; background: #0f172a; cursor: crosshair; max-width: 100%; }`,
        js: `const canvas = document.getElementById('orb-canvas');
const ctx = canvas.getContext('2d');
const COLORS = ['#38bdf8', '#a78bfa', '#34d399', '#fbbf24', '#fb7185'];
let gravity = 0.35;
let orbs = [
  { x: 140, y: 80, vx: 3.5, vy: -2, r: 18, color: '#38bdf8' },
  { x: 300, y: 110, vx: -2.8, vy: 1, r: 22, color: '#a78bfa' }
];

document.getElementById('grav-rng').oninput = (e) => { gravity = Number(e.target.value) / 100; };
document.getElementById('clear-orbs').onclick = () => { orbs = []; };

canvas.onclick = (e) => {
  const rect = canvas.getBoundingClientRect();
  const x = (e.clientX - rect.left) * (canvas.width / rect.width);
  const y = (e.clientY - rect.top) * (canvas.height / rect.height);
  orbs.push({
    x, y,
    vx: (Math.random() - 0.5) * 9,
    vy: -Math.random() * 5 - 1,
    r: 12 + Math.random() * 14,
    color: COLORS[orbs.length % COLORS.length]
  });
};

function loop() {
  ctx.fillStyle = 'rgba(15, 23, 42, 0.3)';
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  orbs.forEach(o => {
    o.vy += gravity;
    o.x += o.vx;
    o.y += o.vy;
    if (o.x - o.r < 0) { o.x = o.r; o.vx *= -0.9; }
    if (o.x + o.r > canvas.width) { o.x = canvas.width - o.r; o.vx *= -0.9; }
    if (o.y + o.r > canvas.height) { o.y = canvas.height - o.r; o.vy *= -0.84; o.vx *= 0.99; }
    if (o.y - o.r < 0) { o.y = o.r; o.vy *= -0.84; }

    ctx.beginPath();
    ctx.arc(o.x, o.y, o.r, 0, Math.PI * 2);
    ctx.fillStyle = o.color;
    ctx.fill();
  });
  requestAnimationFrame(loop);
}
loop();`
    },
    {
        id: 'snake_arcade',
        title: 'Grid Snake Arcade Engine',
        icon: '🐍',
        difficulty: 'Very Hard',
        topic: 'Games',
        language: 'Canvas + Game Loop',
        estimatedMins: 55,
        desc: 'Complete grid-based arcade engine with direction queue, self-collision check & food spawning.',
        architecture: '1. Scoreboard + Canvas + Touch D-pad -> 2. Retro grid surface -> 3. Fixed-timestep tick loop pushing head cell and popping tail unless eating.',
        referenceCode: '// Classic grid snake shift:\nconst nextHead = { x: snake[0].x + dx, y: snake[0].y + dy };\nsnake.unshift(nextHead);\nif (!ateFood) snake.pop();',
        steps: [
            {
                title: 'Step 1: Grid Coordinate System',
                explanation: 'Divide a `320x320` canvas into `16x16` cells of `20px` each so positions stay exact integers.',
                fileTab: 'js',
                tip: 'Grid math is cleaner and bug-free compared to floating-point collision rectangles.',
                snippet: 'const CELL = 20, GRID = 16;'
            },
            {
                title: 'Step 2: Prevent 180-Degree Reversal Bug',
                explanation: 'Check `if (newDx !== -dx)` before accepting an input so pressing Down while going Up cannot instantly kill the snake.',
                fileTab: 'js',
                tip: 'Input guarding makes arcade controls feel crisp and fair.',
                snippet: 'if (nx !== -dx || ny !== -dy) { nextDx = nx; nextDy = ny; }'
            },
            {
                title: 'Step 3: Head Growth, Wall Wrap & Collision Check',
                explanation: 'Unshift `head` onto `snake`. Check self-collision with `.some(...)`, then spawn new food outside the snake body.',
                fileTab: 'js',
                tip: 'Also add clickable on-screen arrow buttons so mobile preview works smoothly!',
                snippet: 'if (snake.some(seg => seg.x === head.x && seg.y === head.y)) gameOver();'
            },
            {
                title: 'Step 4: High-Contrast Canvas Render & Restart',
                explanation: 'Paint grid backdrop, red glowing apple, bright head segment, and instant Restart button.',
                fileTab: 'js',
                tip: 'A fixed tick (`135ms`) keeps speed consistent across 60Hz and 144Hz monitors.',
                snippet: 'setInterval(stepGame, 135);'
            }
        ],
        html: `<div class="arcade">
  <div class="arc-head"><span>🐍 Grid Snake</span><strong id="score-lbl">Score: 0</strong><button id="restart-btn">↺ Reset</button></div>
  <canvas id="snake-cv" width="320" height="320"></canvas>
  <div class="dpad">
    <button data-dir="0,-1">⬆</button>
    <div class="mid-pad"><button data-dir="-1,0">⬅</button><button data-dir="0,1">⬇</button><button data-dir="1,0">➡</button></div>
  </div>
</div>`,
        css: `body { font-family: 'Segoe UI', sans-serif; background: #f8fafc; display: flex; justify-content: center; padding: 14px; margin: 0; }
.arcade { background: #fff; border: 1px solid #e2e8f0; border-radius: 20px; padding: 16px; text-align: center; box-shadow: 0 10px 26px rgba(15,23,42,0.08); }
.arc-head { display: flex; justify-content: space-between; align-items: center; margin-bottom: 10px; font-weight: 800; }
.arc-head button { padding: 4px 10px; border-radius: 8px; border: 1px solid #cbd5e1; background: #f8fafc; font-weight: 700; cursor: pointer; }
canvas { background: #0f172a; border-radius: 12px; display: block; margin: 0 auto 10px; }
.dpad { display: flex; flex-direction: column; align-items: center; gap: 4px; }
.mid-pad { display: flex; gap: 4px; }
.dpad button { width: 42px; height: 34px; border-radius: 8px; border: 1px solid #cbd5e1; background: #f8fafc; font-size: 1rem; cursor: pointer; }`,
        js: `const cv = document.getElementById('snake-cv');
const ctx = cv.getContext('2d');
const CELL = 20, GRID = 16;
let snake, dx, dy, food, score, alive;

function spawnFood() {
  do {
    food = { x: Math.floor(Math.random() * GRID), y: Math.floor(Math.random() * GRID) };
  } while (snake.some(s => s.x === food.x && s.y === food.y));
}

function reset() {
  snake = [{ x: 8, y: 8 }, { x: 7, y: 8 }, { x: 6, y: 8 }];
  dx = 1; dy = 0; score = 0; alive = true;
  spawnFood();
  document.getElementById('score-lbl').textContent = 'Score: 0';
}

function setDir(nx, ny) {
  if (nx === -dx && ny === -dy) return;
  dx = nx; dy = ny;
}

window.addEventListener('keydown', (e) => {
  if (e.key === 'ArrowUp') setDir(0, -1);
  if (e.key === 'ArrowDown') setDir(0, 1);
  if (e.key === 'ArrowLeft') setDir(-1, 0);
  if (e.key === 'ArrowRight') setDir(1, 0);
});
document.querySelectorAll('[data-dir]').forEach(b => {
  b.onclick = () => { const [nx, ny] = b.dataset.dir.split(',').map(Number); setDir(nx, ny); };
});
document.getElementById('restart-btn').onclick = reset;

function tick() {
  if (!alive) return;
  const head = { x: (snake[0].x + dx + GRID) % GRID, y: (snake[0].y + dy + GRID) % GRID };
  if (snake.some(s => s.x === head.x && s.y === head.y)) {
    alive = false;
    document.getElementById('score-lbl').textContent = 'Game Over! Score: ' + score;
    return;
  }
  snake.unshift(head);
  if (head.x === food.x && head.y === food.y) {
    score += 10;
    document.getElementById('score-lbl').textContent = 'Score: ' + score;
    spawnFood();
  } else {
    snake.pop();
  }

  ctx.fillStyle = '#0f172a';
  ctx.fillRect(0, 0, 320, 320);
  ctx.fillStyle = '#f43f5e';
  ctx.fillRect(food.x * CELL + 2, food.y * CELL + 2, CELL - 4, CELL - 4);
  snake.forEach((seg, i) => {
    ctx.fillStyle = i === 0 ? '#4ade80' : '#22c55e';
    ctx.fillRect(seg.x * CELL + 1, seg.y * CELL + 1, CELL - 2, CELL - 2);
  });
}

reset();
setInterval(tick, 145);`
    },
    {
        id: 'go_worker_visualizer',
        title: 'Concurrent Worker Pool Lab',
        icon: '⚙️',
        difficulty: 'Very Hard',
        topic: 'Systems & AI',
        language: 'Go Channels + Async JS',
        estimatedMins: 55,
        desc: 'Simulate Go-style goroutine worker pools processing a shared job queue with live worker slots.',
        architecture: '1. Enqueue button + concurrency slider -> 2. Worker slot progress bars -> 3. Async FIFO queue draining N jobs simultaneously.',
        referenceCode: '// Go goroutine worker pool pattern:\nfor w := 1; w <= workers; w++ {\n  go func(id int) {\n    for job := range jobs { results <- process(job) }\n  }(w)\n}',
        steps: [
            {
                title: 'Step 1: Shared FIFO Job Queue',
                explanation: 'Maintain `queue = []` holding pending job objects (`{ id, ms }`) plus a `workers` slot array.',
                fileTab: 'js',
                tip: 'FIFO (`push` to enqueue, `shift` to dequeue) guarantees fair ordering.',
                snippet: 'const queue = [];\nfunction enqueue(ms) { queue.push({ id: ++seq, ms }); dispatch(); }'
            },
            {
                title: 'Step 2: Build Worker Slots & Queue UI',
                explanation: 'Render fixed worker cards (`Worker #1`, `Worker #2`, `Worker #3`) showing IDLE vs BUSY status.',
                fileTab: 'html',
                tip: 'Visualizing internal queue depth teaches backpressure immediately.',
                snippet: '<div id="workers"></div><div id="queue-count">Pending: 0</div>'
            },
            {
                title: 'Step 3: Implement Non-Blocking Dispatcher',
                explanation: 'Whenever a worker finishes, mark it free and immediately invoke `dispatch()` to pull the next queued job.',
                fileTab: 'js',
                tip: 'Dispatching recursively on completion ensures maximum worker throughput without polling.',
                snippet: 'while (queue.length > 0 && busy < maxWorkers) { runJob(queue.shift()); }'
            },
            {
                title: 'Step 4: Track Completed Jobs & Throughput',
                explanation: 'Log finished job IDs and total completed jobs in real time inside the console and metrics bar.',
                fileTab: 'js',
                tip: 'Burst-enqueue 8 jobs at once to watch all 3 workers saturate and drain cleanly!',
                snippet: 'doneCount++; console.log("Worker", slot, "completed job #" + job.id);'
            }
        ],
        html: `<div class="pool-lab">
  <h2>⚙️ Worker Pool Concurrency Lab</h2>
  <p class="sub">Models Go channels & bounded worker pools draining an async queue.</p>
  <div class="bar">
    <button id="add-one">+ Enqueue 1 Job</button>
    <button id="add-burst" class="primary">🚀 Enqueue Burst (6 Jobs)</button>
  </div>
  <div class="metrics">
    <span>Queued: <strong id="q-cnt">0</strong></span>
    <span>Completed: <strong id="done-cnt">0</strong></span>
  </div>
  <div id="worker-grid" class="worker-grid"></div>
</div>`,
        css: `body { font-family: 'Segoe UI', sans-serif; background: #f8fafc; padding: 20px; margin: 0; display: flex; justify-content: center; }
.pool-lab { background: #fff; border: 1px solid #e2e8f0; border-radius: 20px; padding: 20px; width: 420px; box-shadow: 0 10px 26px rgba(15,23,42,0.06); }
h2 { margin: 0 0 4px; font-size: 1.15rem; }
.sub { margin: 0 0 14px; font-size: 0.82rem; color: #64748b; }
.bar { display: flex; gap: 8px; margin-bottom: 12px; }
.bar button { flex: 1; padding: 9px; border-radius: 10px; border: 1px solid #cbd5e1; background: #f8fafc; font-weight: 700; cursor: pointer; }
.bar button.primary { background: #2563eb; color: #fff; border-color: #2563eb; }
.metrics { display: flex; justify-content: space-between; background: #f1f5f9; padding: 8px 12px; border-radius: 10px; font-size: 0.85rem; margin-bottom: 12px; }
.worker-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 8px; }
.w-card { padding: 12px; border-radius: 12px; border: 1px solid #e2e8f0; text-align: center; font-size: 0.8rem; font-weight: 700; }
.w-card.idle { background: #f8fafc; color: #64748b; }
.w-card.busy { background: #dcfce7; border-color: #4ade80; color: #166534; }`,
        js: `const workers = [null, null, null];
const queue = [];
let seq = 0, completed = 0;

function renderPool() {
  document.getElementById('q-cnt').textContent = queue.length;
  document.getElementById('done-cnt').textContent = completed;
  const grid = document.getElementById('worker-grid');
  grid.innerHTML = '';
  workers.forEach((job, i) => {
    const div = document.createElement('div');
    div.className = 'w-card ' + (job ? 'busy' : 'idle');
    div.innerHTML = \`<div>Worker #\${i + 1}</div><small>\${job ? 'Job #' + job.id + ' (' + job.ms + 'ms)' : 'IDLE'}</small>\`;
    grid.appendChild(div);
  });
}

function dispatch() {
  for (let i = 0; i < workers.length; i++) {
    if (!workers[i] && queue.length > 0) {
      const job = queue.shift();
      workers[i] = job;
      setTimeout(() => {
        console.log('Worker #' + (i + 1) + ' finished job #' + job.id);
        workers[i] = null;
        completed++;
        dispatch();
      }, job.ms);
    }
  }
  renderPool();
}

function enqueue(count) {
  for (let k = 0; k < count; k++) {
    queue.push({ id: ++seq, ms: 600 + Math.floor(Math.random() * 900) });
  }
  dispatch();
}

document.getElementById('add-one').onclick = () => enqueue(1);
document.getElementById('add-burst').onclick = () => enqueue(6);
renderPool();`
    }
];

/**
 * Generates a custom scratch scaffold + tailored 4-step Build Blueprint
 * for a user's own idea (Custom Project Wizard).
 */
export function generateCustomProjectBlueprint({ title, topic, difficulty, languageFocus }) {
    const cleanTitle = (title || 'My Custom Project').trim();
    const safeTopic = topic || 'Web & UI';
    const safeDiff = difficulty || 'Intermediate';
    const safeLang = languageFocus || 'HTML / CSS / JS';

    const starterMap = {
        'Web & UI': {
            goal: 'an interactive user interface with live DOM state updates',
            btnText: '⚡ Trigger Action',
            jsSample: `const logBox = document.getElementById('custom-log');\nlet actions = 0;\ndocument.getElementById('main-action').onclick = () => {\n  actions++;\n  logBox.textContent = 'Run #' + actions + ': state updated successfully!';\n  console.log('${cleanTitle} action #' + actions);\n};`
        },
        'Games': {
            goal: 'a game loop, score counter, and responsive win/lose rules',
            btnText: '🎮 Play Turn',
            jsSample: `const logBox = document.getElementById('custom-log');\nlet score = 0;\ndocument.getElementById('main-action').onclick = () => {\n  score += 10;\n  logBox.textContent = '🏆 Score: ' + score + ' — Add enemy or timer rules next!';\n};`
        },
        'Data & SQL': {
            goal: 'a structured dataset table with filtering and live aggregate metrics',
            btnText: '🔍 Run Data Query',
            jsSample: `const records = [{ item: 'Alpha', value: 42 }, { item: 'Beta', value: 88 }];\nconst logBox = document.getElementById('custom-log');\ndocument.getElementById('main-action').onclick = () => {\n  const total = records.reduce((s, r) => s + r.value, 0);\n  logBox.textContent = '📊 Filtered ' + records.length + ' rows | SUM = ' + total;\n};`
        },
        'Systems & AI': {
            goal: 'a rule engine, async queue, or stateful algorithmic pipeline',
            btnText: '🧠 Run Pipeline Step',
            jsSample: `const logBox = document.getElementById('custom-log');\nlet step = 0;\ndocument.getElementById('main-action').onclick = () => {\n  step++;\n  logBox.textContent = '⚙️ Pipeline Step #' + step + ' executed cleanly.';\n};`
        }
    };

    const spec = starterMap[safeTopic] || starterMap['Web & UI'];

    return {
        id: 'custom_' + Date.now(),
        title: cleanTitle,
        icon: '🛠️',
        difficulty: safeDiff,
        topic: safeTopic,
        language: safeLang,
        estimatedMins: safeDiff === 'Simple' ? 20 : safeDiff === 'Intermediate' ? 35 : 50,
        isCustom: true,
        desc: `Custom ${safeDiff} ${safeTopic} project in ${safeLang}: ${spec.goal}.`,
        architecture: `1. Define your core ${safeTopic} HTML layout -> 2. Style clean surface + visual states in CSS -> 3. Store state variables & wire event logic in JS -> 4. Test edge cases in the Console.`,
        referenceCode: `// Custom Architecture Blueprint (${safeLang} • ${safeDiff})\n// 1. State variables at top\n// 2. Pure helper functions in middle\n// 3. Event listeners + initial render() at bottom`,
        steps: [
            {
                title: `Step 1: Sketch "${cleanTitle}" HTML Skeleton`,
                explanation: `Start clean: add a heading, inputs/controls your user touches, and a dedicated status/output element for ${spec.goal}.`,
                fileTab: 'html',
                tip: 'Give every interactive control an explicit `id` before opening the JS tab.',
                snippet: `<div id="result-box">Waiting for input...</div>`
            },
            {
                title: 'Step 2: Craft Clean Visual Hierarchy',
                explanation: 'Use spacing (`padding: 20px`), readable borders, and clear button hierarchy so primary actions stand out.',
                fileTab: 'css',
                tip: 'Good layout structure makes bugs easier to see immediately.',
                snippet: `.panel { background: #fff; border: 1px solid #e2e8f0; border-radius: 16px; padding: 20px; }`
            },
            {
                title: 'Step 3: Connect State & Helper Functions',
                explanation: `Declare your state variables at the top of app.js and extract small single-purpose functions for your ${safeTopic} logic.`,
                fileTab: 'js',
                tip: 'Keep data transformations separate from DOM updates whenever possible.',
                snippet: `function handleStep(state) {\n  // TODO: update state & return result\n  return state;\n}`
            },
            {
                title: 'Step 4: Handle Edge Cases & Polish',
                explanation: 'Test empty inputs, zero values, and rapid repeated clicks. Log checkpoints to the console panel below.',
                fileTab: 'js',
                tip: 'Use the "Get Build Help" button anytime for live diagnostics on your code!',
                snippet: `console.log("${cleanTitle} checkpoint verified!");`
            }
        ],
        html: `<div class="custom-app">
  <span class="badge">${safeDiff.toUpperCase()} • ${safeTopic.toUpperCase()}</span>
  <h1>🛠️ ${cleanTitle}</h1>
  <p class="desc">Target stack: <strong>${safeLang}</strong>. Follow the 4-step Build Blueprint above and edit this starter!</p>
  <button id="main-action">${spec.btnText}</button>
  <div id="custom-log" class="log-box">Ready to build from scratch — click above or edit app.js!</div>
</div>`,
        css: `body { font-family: 'Segoe UI', system-ui, sans-serif; background: #f8fafc; display: flex; justify-content: center; padding: 28px; margin: 0; }
.custom-app { background: #fff; border: 1px solid #e2e8f0; border-radius: 20px; padding: 26px; width: 390px; box-shadow: 0 12px 28px rgba(15,23,42,0.07); }
.badge { display: inline-block; background: #eff6ff; color: #2563eb; font-size: 0.72rem; font-weight: 800; padding: 4px 10px; border-radius: 999px; }
h1 { margin: 10px 0 6px; font-size: 1.35rem; color: #0f172a; }
.desc { color: #64748b; font-size: 0.88rem; margin: 0 0 16px; line-height: 1.5; }
#main-action { width: 100%; padding: 12px; border: none; border-radius: 12px; background: #2563eb; color: #fff; font-weight: 700; cursor: pointer; font-size: 0.95rem; }
.log-box { margin-top: 14px; background: #f8fafc; border: 1px dashed #cbd5e1; padding: 12px; border-radius: 12px; font-size: 0.86rem; color: #334155; font-weight: 600; }`,
        js: spec.jsSample
    };
}

/**
 * Inspects the user's current HTML/CSS/JS and returns friendly companion coaching hints,
 * DOM binding diagnostics, and next-step feature suggestions.
 */
export function analyzeProjectHelper({ codeFiles, activeTab, projectTitle, petName, petAbility }) {
    const html = (codeFiles?.html || '').trim();
    const css = (codeFiles?.css || '').trim();
    const js = (codeFiles?.js || '').trim();

    const tips = [];
    const htmlIds = new Set([...html.matchAll(/id=["']([^"']+)["']/g)].map(m => m[1]));
    const referencedJsIds = [...js.matchAll(/getElementById\(["']([^"']+)["']\)/g)].map(m => m[1]);
    const missingIds = referencedJsIds.filter(id => !htmlIds.has(id));

    if (!html) {
        tips.push('🧱 **HTML is empty:** Start with a wrapper container `<div class="app">` and give interactive buttons clear `id="..."` attributes.');
    }
    if (missingIds.length > 0) {
        tips.push(`⚠️ **Missing HTML ID check:** \`app.js\` calls \`getElementById("${missingIds[0]}")\`, which is not in \`index.html\` yet — adding \`id="${missingIds[0]}"\` fixes null errors!`);
    }
    if (js.length > 0 && !js.includes('addEventListener') && !js.includes('onclick') && !js.includes('onchange') && !js.includes('onsubmit')) {
        tips.push('🖱️ **Make it interactive:** Attach `.onclick` or `.addEventListener("click", ...)` so user actions update your state live.');
    }
    if (css.length < 40) {
        tips.push('🎨 **Polish the UI:** Add `border-radius`, `padding`, and a flexbox/grid layout in `style.css` to make your app feel sharp on Desktop & Mobile preview.');
    }
    if (html && css && js && missingIds.length === 0) {
        tips.push(`✅ **Solid foundation on "${projectTitle || 'your build'}"!** All referenced DOM IDs match cleanly.`);
        if (activeTab === 'js' && !js.includes('localStorage')) {
            tips.push('💾 **Next Upgrade Idea:** Persist user progress with `localStorage.setItem(...)` or test edge cases inside `console.log(...)`.');
        } else if (activeTab === 'html') {
            tips.push('📱 **Responsive Tip:** Click **Mobile (375px)** above the preview to verify buttons wrap cleanly on small screens.');
        } else {
            tips.push('🧪 **Power Feature:** Extract repeating DOM updates into one reusable `render()` helper to keep your code modular.');
        }
    }

    const companionNote = petAbility
        ? `${petAbility.icon} **${petName || 'Buddy'} (${petAbility.shortTitle}):** Watching your ${activeTab.toUpperCase()} tab — test small changes often and inspect the Console panel below!`
        : `🐾 **Buddy Tip:** Test one step at a time using Auto-Run Preview!`;

    return {
        statusOk: missingIds.length === 0 && Boolean(html),
        tips,
        companionNote
    };
}

export const PROJECT_ANATOMY_DETAILS = {
    pet_card: {
        stackUsed: ['Semantic HTML5 Container', 'CSS3 Flexbox & Gradient Background', 'DOM querySelector & textContent', 'Modulo (%) Milestone Check'],
        structureTree: `project-card/\n├── index.html   -> Card wrapper, badge, avatar, #cheer-btn, #status-msg\n├── style.css    -> Viewport centering, shadows, tactile :active scale\n└── app.js       -> cheers counter state + click listener + milestone check`,
        logicBehind: 'Maintains `cheers` as the single source of truth in JS memory. Each click increments state, syncs text into `#cheer-count`, animates the CSS `transform` briefly, and uses modulo (`cheers % 5 === 0`) to trigger milestone celebrations.',
        futureUses: [
            'Reuse this exact State -> DOM Sync pattern for Social Like buttons, Product Quick-View cards, or Author Bio widgets.',
            'Swap click triggers for API fetch stats to build a live GitHub/Portfolio Profile Card.'
        ],
        academyConcepts: ['Variables & Counters', 'DOM Event Listeners', 'Modulo (%) Remainder']
    },
    pomodoro_timer: {
        stackUsed: ['HTML Mode Dataset Buttons', 'CSS tabular-nums Typography', 'setInterval / clearInterval Guard', 'Math.floor & padStart(2, "0")'],
        structureTree: `pomodoro-timer/\n├── index.html   -> Mode selector pills ([data-mins]), #clock readout, controls\n├── style.css    -> Tabular digital clock font + active mode highlight\n└── app.js       -> remaining seconds state, interval lock guard, MM:SS formatter`,
        logicBehind: 'Stores total remaining seconds as a single integer (`1500`s for 25m). Divides by 60 (`Math.floor`) for minutes and `% 60` for seconds, guarding `if (timerId) return;` so multiple intervals never double-tick.',
        futureUses: [
            'Apply this exact interval-lock timer pattern to Quiz Exam Clocks, Workout Interval Timers, or Auction Countdowns.',
            'Combine with Notification Audio / localStorage to track focused hours in a productivity SaaS.'
        ],
        academyConcepts: ['Time Math (/ and %)', 'State Flags & Guards', 'Data Attributes']
    },
    unit_converter: {
        stackUsed: ['Live Input Event Binding', 'CSS 2x2 Auto Grid', 'Number.toString(radix) Base Conversion', 'Preset Constant Chips'],
        structureTree: `unit-converter/\n├── index.html   -> Numeric #num-in, preset buttons, 4 base output cards\n├── style.css    -> 2-column CSS Grid + monospace bit alignment\n└── app.js       -> Math.max/floor guard + binary/hex/octal convert()`,
        logicBehind: 'Listens to real-time `input` keystrokes (zero submit reload needed), sanitizes non-numeric inputs to `>= 0` integers, and converts into Base-2, Base-16, and Base-8 using `.toString(base)`.',
        futureUses: [
            'Reuse reactive `input -> pureTransform() -> render()` for Currency Calculators, Color HEX-to-RGB tools, or Macro Calculators.',
            'Foundation for building developer utilities and instant browser extensions.'
        ],
        academyConcepts: ['Number Bases & Binary', 'Input Event Handlers', 'Pure Converter Functions']
    },
    cookie_clicker: {
        stackUsed: ['Idle Economy Game Loop', 'Exponential Cost Scaling (cost * 1.6^n)', 'Disabled Button Affordability Guard', 'setInterval Passive Income Tick'],
        structureTree: `star-clicker/\n├── index.html   -> Stars/Rate HUD, collect orb, Upgrade Shop buttons\n├── style.css    -> Tactile press feedback + clear :disabled shop styling\n└── app.js       -> Central updateUI(), buy handlers & 1s passive tick`,
        logicBehind: 'Separates game economy variables (`stars`, `clickPower`, `autoPerSec`) from the UI. Every click or 1-second tick updates state and runs `updateUI()`, which automatically locks upgrades you cannot yet afford.',
        futureUses: [
            'Reuse centralized `state + updateUI()` rendering for Shopping Carts, Budget Planners, or SaaS Pricing Calculators.',
            'Apply exponential cost scaling for RPG stat upgrade systems and progression curves.'
        ],
        academyConcepts: ['Loops & Timers', 'Functions & Encapsulation', 'Conditional Guards']
    },
    quiz_card: {
        stackUsed: ['Array of Question Objects', 'Dynamic DOM Element Factory', 'Correct/Wrong State Classes', 'Replayable Pointer Index'],
        structureTree: `quiz-widget/\n├── index.html   -> Progress header, question title, empty #choices mount\n├── style.css    -> .correct (green) & .wrong (red) choice states\n└── app.js       -> bank[] schema, renderQuestion(), choice lock guard`,
        logicBehind: 'Stores all quiz data in a plain JS array (`bank`) decoupled from HTML markup. `renderQuestion()` clears `#choices`, generates choice buttons via loop, locks further clicks after selection, and advances to an end-screen summary.',
        futureUses: [
            'Reuse data-driven array rendering to build Multi-Step Onboarding Forms, Flashcard Apps, or Interactive Surveys.',
            'Scale from 3 items to 500 JSON questions fetched from a backend API with zero HTML edits.'
        ],
        academyConcepts: ['Lists & Arrays', 'Dictionaries / Objects', 'Loops & Iterations']
    },
    study_tracker: {
        stackUsed: ['HTML Form Submit Prevention', 'CRUD State Array (tasks)', 'Immutable Array.filter() Deletes', 'Live View Filtering (All/Active/Done)'],
        structureTree: `study-planner/\n├── index.html   -> Submit form, filter tabs, dynamic #task-list\n├── style.css    -> Completed line-through states + flex row alignment\n└── app.js       -> tasks[] array + add/toggle/delete/filter -> render()`,
        logicBehind: 'Follows unidirectional data flow: adding, checking, or deleting only mutates `tasks[]`, then calls `render()`. Filtering runs on the view layer without destroying hidden tasks.',
        futureUses: [
            'Core blueprint behind Trello boards, Issue Trackers, Inventory Managers, and Bookmark Organizers.',
            'Add `localStorage.setItem("tasks", JSON.stringify(tasks))` in 3 lines to persist forever across refreshes.'
        ],
        academyConcepts: ['Array filter() / map()', 'Form Submission', 'CRUD Logic']
    },
    portfolio_hero: {
        stackUsed: ['CSS Grid repeat(auto-fit, minmax())', 'Gradient Hero Banner', 'Dynamic Category Filter Tabs', 'Inline Case-Study Inspector'],
        structureTree: `portfolio-site/\n├── index.html   -> Hero header, category pills, #proj-grid, #case-box\n├── style.css    -> Media-query-free responsive CSS Grid + card hover lift\n└── app.js       -> projects[] catalog + filterable renderPortfolio()`,
        logicBehind: 'Combines modern responsive CSS Grid (`auto-fit, minmax`) with data-driven card rendering and an inline detail drawer that reveals deep architecture notes when clicked.',
        futureUses: [
            'Turn directly into your personal Resume Portfolio, Agency Showcase, or SaaS Feature Gallery.',
            'Reusable pattern for E-commerce Catalogs, Recipe Finders, or Photography Galleries.'
        ],
        academyConcepts: ['CSS Grid Layout', 'Array Filtering', 'Component Cards']
    },
    python_ai_bot: {
        stackUsed: ['Tokenized Intent Keyword Scoring', 'Python NLP Dictionary Design', 'Scrollable Chat Bubble UI', 'Match Confidence Percentage Calc'],
        structureTree: `ai-buddy-lab/\n├── index.html   -> Chat log viewport, quick test chips, prompt form\n├── style.css    -> User (right) vs Bot (left) flex bubbles + meta tags\n└── app.js       -> INTENTS knowledge table, classify(), appendBubble()`,
        logicBehind: 'Normalizes user text to lowercase words, intersects words against each intent dictionary (`LOOPS`, `DEBUG`, `COMPLEXITY`), ranks by keyword hit count, computes confidence %, and returns an explainable reply or fallback.',
        futureUses: [
            'Foundation for FAQ Support Widgets, CLI Command Routers, Search Autocomplete Rankers, or Chatbot Guards.',
            'Mirrors Python NLP bag-of-words classification cleanly before adding LLM APIs.'
        ],
        academyConcepts: ['Dictionaries & Sets', 'String Methods & Split', 'Scoring Loops']
    },
    sql_mini_engine: {
        stackUsed: ['SQL Query String Builder', 'WHERE -> ORDER BY -> COUNT/AVG Pipeline', 'Shallow Array Copy Sort ([...rows].sort)', 'Dynamic HTML Table Renderer'],
        structureTree: `sql-workbench/\n├── index.html   -> Query filter dropdowns, #sql-preview, #agg-bar, table\n├── style.css    -> Dark SQL preview strip + clean tabular data borders\n└── app.js       -> STUDENTS table array + runQuery() filter/sort/avg`,
        logicBehind: 'Simulates a relational query engine in memory: builds a live readable SQL statement, runs `WHERE` predicates with `.filter()`, sorts a fresh copy with `.sort()`, and aggregates `COUNT(*)` and `AVG(score)` in one pass.',
        futureUses: [
            'Direct pattern for Admin Analytics Dashboards, Finance Ledgers, Leaderboard Tables, and CSV Explorers.',
            'Teaches exact execution order of SQL (`WHERE` before `ORDER BY` & aggregates).'
        ],
        academyConcepts: ['SQL SELECT / WHERE / ORDER BY', 'Array Filter & Reduce', 'Immutability']
    },
    orb_canvas: {
        stackUsed: ['HTML5 2D Canvas API', 'Euler Physics Integration (vy += g)', 'Elastic Wall Collision Clamp + Restitution', '60fps requestAnimationFrame Loop'],
        structureTree: `physics-orbs/\n├── index.html   -> Gravity range control, Clear button, #orb-canvas\n├── style.css    -> Responsive canvas frame + control toolbar\n└── app.js       -> Orb state objects, pointer coordinate math, loop()`,
        logicBehind: 'Each frame applies downward acceleration (`vy += gravity`), advances `(x, y)`, clamps particles strictly inside `[r, width - r]` before inverting velocity by `-0.84` damping (preventing sticky floor bugs), and redraws on Canvas.',
        futureUses: [
            'Core physics engine behind 2D Games, Interactive Particle Backgrounds, Confetti FX, and Physics Simulators.',
            'Maps 1:1 to C++/SDL or Python Pygame coordinate-velocity particle loops.'
        ],
        academyConcepts: ['Canvas 2D Drawing', 'Game Loops & Math', 'Objects & Arrays']
    },
    snake_arcade: {
        stackUsed: ['Integer Grid Coordinate System', 'Input Direction Reversal Guard', 'Array unshift() + pop() Body Shift', 'Collision Detection (.some())'],
        structureTree: `snake-arcade/\n├── index.html   -> Score header, #snake-cv Canvas, mobile D-pad\n├── style.css    -> Retro dark viewport + touch D-pad controls\n└── app.js       -> snake[] segments, tick(), spawnFood(), collision`,
        logicBehind: 'Models the snake as an ordered array of `{x, y}` grid cells. Each tick computes the next head position, checks self-collision, unshifts the new head onto index 0, and pops the tail UNLESS food was eaten.',
        futureUses: [
            'Teaches deque-style movement logic useful in Pathfinding Visualizers, Pac-Man Clones, and Grid Puzzles.',
            'Combining keyboard listeners with mobile touch buttons makes any web game mobile-ready.'
        ],
        academyConcepts: ['2D Grids & Coordinates', 'Arrays (unshift / pop)', 'Collision Conditionals']
    },
    go_worker_visualizer: {
        stackUsed: ['FIFO Job Queue (push / shift)', 'Fixed Worker Slot Pool ([null, null, null])', 'Recursive Async Dispatcher', 'Throughput & Pending Telemetry'],
        structureTree: `worker-pool/\n├── index.html   -> Enqueue controls, queue/done counters, #worker-grid\n├── style.css    -> IDLE vs BUSY worker card status styling\n└── app.js       -> queue[], workers[], dispatch() non-blocking drain`,
        logicBehind: 'Simulates Go goroutines reading from a shared buffered channel: incoming tasks enter `queue[]`; `dispatch()` assigns queued jobs to any `null` worker slot immediately and re-dispatches as soon as a worker completes.',
        futureUses: [
            'Exact architecture behind Rate Limiters, Image/Video Upload Queues, Web Scrapers, and API Batch Processors.',
            'Prepares you directly for async queues in Go, Python `asyncio`, and Node.js worker pools.'
        ],
        academyConcepts: ['Concurrency & Queues', 'Async Timers', 'Recursion / Event-Driven Flow']
    }
};

export function enrichProjectAnatomy(proj) {
    if (!proj) return null;
    const detail = PROJECT_ANATOMY_DETAILS[proj.id];
    if (detail) return { ...proj, ...detail };
    return {
        ...proj,
        stackUsed: [`HTML5 Structure`, `CSS3 Responsive Card UI`, `${proj.language || 'JavaScript'} State & Events`, `Console Diagnostics`],
        structureTree: `${(proj.title || 'custom-app').toLowerCase().replace(/[^a-z0-9]+/g, '-')}/\n├── index.html   -> UI controls, forms & output display slots\n├── style.css    -> Spacing, visual hierarchy & status colors\n└── app.js       -> App state variables, pure logic helpers & handlers`,
        logicBehind: `Stores your ${proj.topic || 'app'} state variables in memory, runs pure helper functions when the user interacts, and re-renders the DOM output cleanly.`,
        futureUses: [
            `Expand this ${proj.topic || 'custom'} scaffold by saving user data in localStorage or connecting a JSON API.`,
            `Reuse the State -> Logic -> Render pattern for dashboards, calculators, or portfolio demos.`
        ],
        academyConcepts: [proj.topic || 'Core Logic', proj.difficulty || 'Builder', 'Modular Functions']
    };
}

export const ACADEMY_IDEA_CATEGORIES = [
    { id: 'all', label: 'All Ideas' },
    { id: 'unlocked', label: 'Unlocked by My Academy Progress' },
    { id: 'Foundations', label: 'Variables & Conditionals' },
    { id: 'Loops & Arrays', label: 'Loops & Arrays' },
    { id: 'Web & Data', label: 'HTML, CSS & SQL' },
    { id: 'Advanced', label: 'OOP, Async & AI' }
];

const ACADEMY_TO_PROJECT_IDEAS = [
    {
        id: 'idea_bmi_calc',
        title: 'Smart Fitness & Hydration Calculator',
        category: 'Foundations',
        triggerPrefixes: ['py_1_2', 'py_1_3', 'js_1_2', 'jv_1_2', 'cp_1_2'],
        academySkill: 'Variables, Arithmetic & If/Else Conditionals',
        topic: 'Web & UI',
        difficulty: 'Simple',
        languageFocus: 'HTML / CSS / JS',
        logicSummary: 'Takes weight & activity inputs, computes daily target formula, and branches feedback (`Low`, `Optimal`, `Athlete`) using `if / else if / else`.',
        futureValue: 'Teaches validated form math and conditional UI badges used in FinTech & HealthTech apps.'
    },
    {
        id: 'idea_flash_quiz',
        title: 'Timed Vocabulary Flashcard Quizzer',
        category: 'Loops & Arrays',
        triggerPrefixes: ['py_2_1', 'py_2_3', 'js_2_1', 'js_2_3'],
        academySkill: 'Loops, Lists/Arrays & Indexing',
        topic: 'Web & UI',
        difficulty: 'Intermediate',
        languageFocus: 'HTML / CSS / JS',
        logicSummary: 'Stores word-meaning objects in an array, shuffles order with a loop, tracks streak score, and displays final accuracy %.',
        futureValue: 'Core engine for EdTech quiz apps, trivia games, and multi-step onboarding wizards.'
    },
    {
        id: 'idea_expense_sql',
        title: 'Monthly Budget & Expense Filter Ledger',
        category: 'Web & Data',
        triggerPrefixes: ['sq_1_1', 'sq_2_1', 'sq_2_3', 'py_2_4', 'ht_2_1', 'cs_2_1'],
        academySkill: 'Tables, WHERE Filtering, Sorting & Sums',
        topic: 'Data & SQL',
        difficulty: 'Hard',
        languageFocus: 'SQL + JS Engine',
        logicSummary: 'Stores transactions `{ category, amount, date }`, filters by category, sums totals with `reduce()`, and ranks top expenses cleanly.',
        futureValue: 'Directly translates to real-world Admin Finance Panels, E-commerce Orders, and CSV Dashboards.'
    },
    {
        id: 'idea_boss_turn_rpg',
        title: 'Turn-Based Hero vs Monster Arena',
        category: 'Loops & Arrays',
        triggerPrefixes: ['py_2_2', 'py_3_1', 'js_2_2', 'jv_2_2'],
        academySkill: 'Functions, Return Values & Object State',
        topic: 'Games',
        difficulty: 'Intermediate',
        languageFocus: 'HTML / CSS / JS',
        logicSummary: 'Creates modular `attack(dmg)`, `heal(amt)`, and `checkWinner()` functions mutating hero and boss HP objects each turn.',
        futureValue: 'Demonstrates clean separation of game state logic from UI buttons.'
    },
    {
        id: 'idea_smart_triage',
        title: 'AI Helpdesk Ticket Triage Classifier',
        category: 'Advanced',
        triggerPrefixes: ['py_2_4', 'py_2_5', 'py_3_1', 'js_3_1', 'go_3_1'],
        academySkill: 'Dictionaries/Sets, Lambdas & Keyword Scoring',
        topic: 'Systems & AI',
        difficulty: 'Hard',
        languageFocus: 'Python Logic + Web UI',
        logicSummary: 'Scores incoming support tickets against urgency/topic keyword sets to auto-route tickets (`Billing`, `Bug`, `Feature`) with priority tags.',
        futureValue: 'Real pattern behind SaaS automated routing, spam filters, and rule engines.'
    },
    {
        id: 'idea_rate_queue',
        title: 'API Request Queue & Retry Simulator',
        category: 'Advanced',
        triggerPrefixes: ['js_3_1', 'js_3_5', 'go_2_2', 'go_3_1', 'cp_3_1'],
        academySkill: 'Async Event Loop, Queues & Concurrency',
        topic: 'Systems & AI',
        difficulty: 'Very Hard',
        languageFocus: 'Go Concurrency + JS',
        logicSummary: 'Simulates concurrent worker slots draining queued API tasks with rate-limiting and retry counts.',
        futureValue: 'Essential backend architecture for scraping jobs, upload pipelines, and distributed workers.'
    }
];

export function getAcademyProjectRecommendations(completedLessons = [], filterCategory = 'all') {
    const doneSet = new Set(Array.isArray(completedLessons) ? completedLessons : []);
    return ACADEMY_TO_PROJECT_IDEAS
        .map(idea => {
            const matchedLessons = idea.triggerPrefixes.filter(id => doneSet.has(id));
            return {
                ...idea,
                isUnlockedByAcademy: matchedLessons.length > 0 || doneSet.size >= 2,
                matchedCount: matchedLessons.length
            };
        })
        .filter(item => {
            if (filterCategory === 'all') return true;
            if (filterCategory === 'unlocked') return item.isUnlockedByAcademy;
            return item.category === filterCategory;
        });
}

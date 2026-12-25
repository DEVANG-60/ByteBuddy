/* ==========================================================================
   ByteBuddy - Enhanced Coding Challenge Workspace & Friendly ByteGPT Mentor
   Featuring 8 Quests, 4 Bug Clinic Cases, Live Python-to-JS Runner,
   Memory Variable Watch, Smart Auto-Indent Editor, Draft Persistence & ByteGPT
   ========================================================================== */

import { getPetSVG, getPetMetadata } from '../companion/PetSVG.js';
import { getPetAbility, invokeWorkspaceAbility } from '../companion/PetAbilities.js';
import { EmotionEngine, EMOTION_STATES } from '../companion/EmotionEngine.js';
import { ByteGPTService } from './ByteGPT.js';
import { escapeHtml } from '../../main.js';

/**
 * Lightweight, safe Python-to-JavaScript transpiler for Beginner-to-Advanced
 * Workspace execution (supports def, recursion, if/elif/else, for/range, while,
 * lists/dicts, print, len, sum, upper/lower/strip, and runtime loop guard).
 */
function compilePythonToJs(pyCode) {
    const rawLines = String(pyCode || '').replace(/\r\n/g, '\n').split('\n');
    const jsLines = [
        'let _loopOps = 0;',
        'const _guard = () => { if (++_loopOps > 5000) throw new Error("Infinite loop prevented (>5000 iterations)"); };'
    ];
    const indentStack = [0];
    const globalVars = new Set();
    const funcNames = new Set();
    let localVars = new Set();

    const stripComment = (line) => {
        let inQuote = null;
        for (let i = 0; i < line.length; i++) {
            const ch = line[i];
            if ((ch === '"' || ch === "'") && line[i - 1] !== '\\') {
                if (inQuote === ch) inQuote = null;
                else if (!inQuote) inQuote = ch;
            } else if (ch === '#' && !inQuote) {
                return line.slice(0, i);
            }
        }
        return line;
    };

    const translateExpr = (expr) => {
        // Mask strings so replacements never corrupt quoted literals
        const strings = [];
        let masked = String(expr).replace(/("(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*')/g, (m) => {
            strings.push(m);
            return `__PYSTR_${strings.length - 1}__`;
        });
        masked = masked
            .replace(/\bTrue\b/g, 'true')
            .replace(/\bFalse\b/g, 'false')
            .replace(/\bNone\b/g, 'null')
            .replace(/\band\b/g, '&&')
            .replace(/\bor\b/g, '||')
            .replace(/\bnot\s+/g, '!')
            .replace(/\bprint\s*\(/g, '_pyPrint(')
            .replace(/\blen\s*\(/g, '_pyLen(')
            .replace(/\bsum\s*\(/g, '_pySum(')
            .replace(/\.append\s*\(/g, '.push(')
            .replace(/\.upper\s*\(\s*\)/g, '.toUpperCase()')
            .replace(/\.lower\s*\(\s*\)/g, '.toLowerCase()')
            .replace(/\.strip\s*\(\s*\)/g, '.trim()')
            .replace(/==/g, '===')
            .replace(/!=/g, '!==');
        return masked.replace(/__PYSTR_(\d+)__/g, (_, i) => strings[Number(i)]);
    };

    rawLines.forEach((rawLine, idx) => {
        const lineNum = idx + 1;
        const cleanLine = stripComment(rawLine);
        const trimmed = cleanLine.trim();
        if (!trimmed) return;

        const indent = cleanLine.match(/^(\s*)/)[1].length;

        while (indent < indentStack[indentStack.length - 1]) {
            indentStack.pop();
            jsLines.push('}');
        }

        if (indent === 0) {
            localVars = new Set();
        }

        if (/^return\b/.test(trimmed) && indent === 0) {
            throw new SyntaxError(`Line ${lineNum}: 'return' sits at column 0 — indent it inside your function body.`);
        }

        // Single-line guard: if cond: statement
        const inlineIf = trimmed.match(/^if\s+([^:]+):\s+(.+)$/);
        if (inlineIf) {
            jsLines.push(`if (${translateExpr(inlineIf[1].trim())}) { ${translateExpr(inlineIf[2].trim())}; }`);
            return;
        }

        if (/^(def|if|elif|else|for|while)\b/.test(trimmed) && !trimmed.endsWith(':')) {
            throw new SyntaxError(`Expected ':' at end of line ${lineNum}: ${trimmed}`);
        }

        // def fn(params):
        const defMatch = trimmed.match(/^def\s+([a-zA-Z_][a-zA-Z0-9_]*)\s*\(([^)]*)\)\s*:$/);
        if (defMatch) {
            const fnName = defMatch[1];
            const params = defMatch[2].split(',').map(p => p.trim()).filter(Boolean);
            funcNames.add(fnName);
            localVars = new Set(params);
            jsLines.push(`function ${fnName}(${params.join(', ')}) {`);
            indentStack.push(indent + 1);
            return;
        }

        // for x in range(...):
        const rangeMatch = trimmed.match(/^for\s+([a-zA-Z_][a-zA-Z0-9_]*)\s+in\s+range\(([^)]+)\)\s*:$/);
        if (rangeMatch) {
            const loopVar = rangeMatch[1];
            const args = rangeMatch[2].split(',').map(a => translateExpr(a.trim()));
            const start = args.length >= 2 ? args[0] : '0';
            const stop = args.length >= 2 ? args[1] : args[0];
            localVars.add(loopVar);
            jsLines.push(`for (let ${loopVar} = ${start}; ${loopVar} < ${stop}; ${loopVar}++) { _guard();`);
            indentStack.push(indent + 1);
            return;
        }

        // for x in iterable:
        const forInMatch = trimmed.match(/^for\s+([a-zA-Z_][a-zA-Z0-9_]*)\s+in\s+(.+)\s*:$/);
        if (forInMatch) {
            const loopVar = forInMatch[1];
            const iter = translateExpr(forInMatch[2].trim());
            localVars.add(loopVar);
            jsLines.push(`for (const ${loopVar} of ${iter}) { _guard();`);
            indentStack.push(indent + 1);
            return;
        }

        // while cond:
        const whileMatch = trimmed.match(/^while\s+(.+)\s*:$/);
        if (whileMatch) {
            jsLines.push(`while (${translateExpr(whileMatch[1])}) { _guard();`);
            indentStack.push(indent + 1);
            return;
        }

        // if / elif / else
        const ifMatch = trimmed.match(/^if\s+(.+)\s*:$/);
        if (ifMatch) {
            jsLines.push(`if (${translateExpr(ifMatch[1])}) {`);
            indentStack.push(indent + 1);
            return;
        }
        const elifMatch = trimmed.match(/^elif\s+(.+)\s*:$/);
        if (elifMatch) {
            jsLines.push(`else if (${translateExpr(elifMatch[1])}) {`);
            indentStack.push(indent + 1);
            return;
        }
        if (/^else\s*:$/.test(trimmed)) {
            jsLines.push('else {');
            indentStack.push(indent + 1);
            return;
        }

        // Assignment check: a = expr (not += or ==)
        const assignMatch = trimmed.match(/^([a-zA-Z_][a-zA-Z0-9_]*)\s*=\s*(.*)$/);
        if (assignMatch && !trimmed.startsWith('return')) {
            const varName = assignMatch[1];
            const rhs = assignMatch[2].trim();
            if (!rhs) {
                throw new SyntaxError(`Line ${lineNum}: Variable '${varName}' has no assigned value after '='`);
            }
            const tRhs = translateExpr(rhs);
            if (indent === 0) {
                if (!globalVars.has(varName)) {
                    globalVars.add(varName);
                    jsLines.push(`let ${varName} = ${tRhs};`);
                } else {
                    jsLines.push(`${varName} = ${tRhs};`);
                }
            } else if (!localVars.has(varName) && !globalVars.has(varName)) {
                localVars.add(varName);
                jsLines.push(`let ${varName} = ${tRhs};`);
            } else {
                jsLines.push(`${varName} = ${tRhs};`);
            }
            return;
        }

        jsLines.push(`${translateExpr(trimmed)};`);
    });

    while (indentStack.length > 1) {
        indentStack.pop();
        jsLines.push('}');
    }

    const exportedVars = [...globalVars].map(v => `${v}: typeof ${v} !== 'undefined' ? ${v} : undefined`);
    const exportedFuncs = [...funcNames].map(f => `${f}: typeof ${f} === 'function' ? ${f} : undefined`);
    jsLines.push(`return { vars: { ${exportedVars.join(', ')} }, functions: { ${exportedFuncs.join(', ')} } };`);

    return jsLines.join('\n');
}

export function renderWorkspace(container, stateManager) {
    const { user, pet } = stateManager.state;
    const petMeta = getPetMetadata(pet.type);
    const petAbility = getPetAbility(pet.type);
    if (!user.workspaceDrafts || typeof user.workspaceDrafts !== 'object') {
        user.workspaceDrafts = {};
    }

    // Active Workspace State
    let activeMode = 'quests';      // 'quests', 'clinic', 'sandbox'
    let activeLang = 'python';      // 'python', 'javascript'
    let activeChallengeId = 'variables';
    let userCode = '';
    let terminalOutput = 'Ready to run! Write your code above and press "Run Code" (or Ctrl+Enter).\n';
    let terminalStatus = 'idle';     // 'idle', 'running', 'success', 'error'
    let outputTab = 'terminal';      // 'terminal', 'memory'
    let lastTestResults = [];
    let lastCapturedVars = {};
    let petReactionMood = EMOTION_STATES.CURIOUS;
    let isByteGPTOpen = true;
    let byteGptTyping = false;
    let lastByteGptTopic = 'variables';
    let abilityCharges = 2;
    let doubleRewardArmed = false;
    let hintRevealed = false;

    const displayUserName = user.username && user.username !== 'LocalUser' ? user.username : 'friend';

    let chatHistory = [
        {
            sender: 'gpt',
            text: `Hey ${displayUserName}! 👋 I'm **ByteGPT**, your coding buddy. **${pet.name}** and I are right here with you!\n\nWhenever something feels tricky—even tiny syntax stuff—just ask me like you're talking to a friend. Click a quick button below or type any doubt!`,
            time: 'Just now'
        }
    ];

    // --- EXPANDED CURATED QUESTS CURRICULUM (8 Quests, Beginner -> Advanced) ---
    const QUESTS = [
        {
            id: 'variables',
            title: '1. Variables & Pet Training',
            difficulty: 'Beginner',
            topic: 'Variables & Memory',
            icon: 'fa-box-archive',
            desc: `Every companion needs memory to remember its stats! Initialize two variables for <strong>${escapeHtml(pet.name)}</strong>.`,
            analogy: `Think of a variable as a labeled treasure chest. Writing <code>energy = 100</code> places 100 inside the chest labeled 'energy'.`,
            python: {
                instruction: `Set <code>pet_name = "${escapeHtml(pet.name)}"</code> and <code>level = 1</code>, then run <code>print(pet_name, level)</code>.`,
                template: `# Initialize variables for your companion\npet_name = "${pet.name}"\nlevel = \n\n# Output the variables\nprint(pet_name, level)\n`,
                tests: [
                    { name: `pet_name == "${pet.name}"`, test: (ctx) => ctx.vars.pet_name === pet.name },
                    { name: `level == 1`, test: (ctx) => Number(ctx.vars.level) === 1 }
                ],
                aiHint: `Assign 1 to level like this: level = 1 (without quotes around numbers!).`
            },
            javascript: {
                instruction: `Declare <code>const petName = "${escapeHtml(pet.name)}";</code> and <code>let level = 1;</code>, then log both.`,
                template: `// Declare companion variables in JavaScript\nconst petName = "${pet.name}";\nlet level = \n\nconsole.log(petName, level);\n`,
                tests: [
                    { name: `petName === "${pet.name}"`, test: (ctx) => ctx.vars.petName === pet.name },
                    { name: `level === 1`, test: (ctx) => Number(ctx.vars.level) === 1 }
                ],
                aiHint: `Finish the line with: let level = 1;`
            }
        },
        {
            id: 'conditionals',
            title: '2. Mythic Health Conditionals',
            difficulty: 'Beginner',
            topic: 'Logic & Decision Making',
            icon: 'fa-code-branch',
            desc: `Teach ${escapeHtml(pet.name)} to make decisions! Check health and return the pet's mood status.`,
            analogy: `Conditionals are like road forks: IF it's raining, carry an umbrella; ELSE, enjoy the sunshine!`,
            python: {
                instruction: `Write <code>check_mood(hp)</code> returning <code>"happy"</code> if <code>hp >= 50</code>, else <code>"needs_rest"</code>.`,
                template: `def check_mood(hp):\n    # Write if/else logic here\n    if hp >= 50:\n        return "happy"\n    else:\n        return "needs_rest"\n\nprint(check_mood(80))\nprint(check_mood(20))\n`,
                tests: [
                    { name: `check_mood(80) == "happy"`, test: (ctx) => ctx.functions.check_mood && ctx.functions.check_mood(80) === 'happy' },
                    { name: `check_mood(25) == "needs_rest"`, test: (ctx) => ctx.functions.check_mood && ctx.functions.check_mood(25) === 'needs_rest' }
                ],
                aiHint: `Check that lines inside if and else are indented 4 spaces.`
            },
            javascript: {
                instruction: `Write <code>checkMood(hp)</code> returning <code>"happy"</code> if <code>hp >= 50</code>, else <code>"needs_rest"</code>.`,
                template: `function checkMood(hp) {\n    if (hp >= 50) {\n        return "happy";\n    } else {\n        return "needs_rest";\n    }\n}\n\nconsole.log(checkMood(80));\nconsole.log(checkMood(20));\n`,
                tests: [
                    { name: `checkMood(80) === "happy"`, test: (ctx) => ctx.functions.checkMood && ctx.functions.checkMood(80) === 'happy' },
                    { name: `checkMood(25) === "needs_rest"`, test: (ctx) => ctx.functions.checkMood && ctx.functions.checkMood(25) === 'needs_rest' }
                ],
                aiHint: `Wrap each if/else branch neatly inside { } curly braces.`
            }
        },
        {
            id: 'loops',
            title: '3. Repetitive Training Loops',
            difficulty: 'Intermediate',
            topic: 'Loops & Iterations',
            icon: 'fa-rotate',
            desc: `Train ${escapeHtml(pet.name)} across multiple laps! Sum every lap number using a loop.`,
            analogy: `A loop is like repeating a favorite song 5 times automatically instead of pressing Play each time.`,
            python: {
                instruction: `Write <code>train_laps(count)</code> returning the sum from <code>1</code> to <code>count</code>.`,
                template: `def train_laps(count):\n    total = 0\n    for i in range(1, count + 1):\n        total += i\n    return total\n\nprint("Total power:", train_laps(5))\n`,
                tests: [
                    { name: `train_laps(5) == 15`, test: (ctx) => ctx.functions.train_laps && ctx.functions.train_laps(5) === 15 },
                    { name: `train_laps(3) == 6`, test: (ctx) => ctx.functions.train_laps && ctx.functions.train_laps(3) === 6 }
                ],
                aiHint: `Remember range(1, count + 1) stops right before count + 1, so it includes count!`
            },
            javascript: {
                instruction: `Write <code>trainLaps(count)</code> returning the sum from <code>1</code> to <code>count</code>.`,
                template: `function trainLaps(count) {\n    let total = 0;\n    for (let i = 1; i <= count; i++) {\n        total += i;\n    }\n    return total;\n}\n\nconsole.log("Total power:", trainLaps(5));\n`,
                tests: [
                    { name: `trainLaps(5) === 15`, test: (ctx) => ctx.functions.trainLaps && ctx.functions.trainLaps(5) === 15 },
                    { name: `trainLaps(3) === 6`, test: (ctx) => ctx.functions.trainLaps && ctx.functions.trainLaps(3) === 6 }
                ],
                aiHint: `Use i <= count so the final lap is included.`
            }
        },
        {
            id: 'arrays',
            title: '4. Mythic Inventory Arrays',
            difficulty: 'Intermediate',
            topic: 'Lists & Arrays',
            icon: 'fa-boxes-stacked',
            desc: `Organize snacks and gemstones for ${escapeHtml(pet.name)} inside an ordered list.`,
            analogy: `An array is like a row of numbered lockers starting at 0—you can store and add items in order!`,
            python: {
                instruction: `Create <code>inventory</code> list and write <code>add_item(item)</code> using <code>.append()</code>.`,
                template: `inventory = ["Star Berry", "Mana Crystal", "Golden Feather"]\n\ndef add_item(item):\n    inventory.append(item)\n    return inventory\n\nprint(add_item("Sun Spark"))\n`,
                tests: [
                    { name: `inventory contains "Star Berry"`, test: (ctx) => Array.isArray(ctx.vars.inventory) && ctx.vars.inventory.includes('Star Berry') },
                    { name: `add_item appends new item`, test: (ctx) => ctx.functions.add_item && ctx.functions.add_item('TestGem').includes('TestGem') }
                ],
                aiHint: `Use inventory.append(item) in Python to add to the end of a list.`
            },
            javascript: {
                instruction: `Create <code>inventory</code> array and write <code>addItem(item)</code> using <code>.push()</code>.`,
                template: `let inventory = ["Star Berry", "Mana Crystal", "Golden Feather"];\n\nfunction addItem(item) {\n    inventory.push(item);\n    return inventory;\n}\n\nconsole.log(addItem("Sun Spark"));\n`,
                tests: [
                    { name: `inventory contains "Star Berry"`, test: (ctx) => Array.isArray(ctx.vars.inventory) && ctx.vars.inventory.includes('Star Berry') },
                    { name: `addItem pushes new item`, test: (ctx) => ctx.functions.addItem && ctx.functions.addItem('TestGem').includes('TestGem') }
                ],
                aiHint: `Use inventory.push(item) in JavaScript to append an item.`
            }
        },
        {
            id: 'strings',
            title: '5. Rune Battle Cry Formatter',
            difficulty: 'Intermediate',
            topic: 'Strings & Text Ops',
            icon: 'fa-font',
            desc: `Clean messy battle spells for ${escapeHtml(pet.name)} by trimming spaces, uppercasing, and adding <code>"!"</code>.`,
            analogy: `String methods act like a polish cloth—strip messy edge spaces and polish every letter uppercase!`,
            python: {
                instruction: `Write <code>format_shout(msg)</code> returning trimmed uppercase text + <code>"!"</code>.`,
                template: `def format_shout(msg):\n    cleaned = msg.strip().upper()\n    return cleaned + "!"\n\nprint(format_shout("  flame burst  "))\n`,
                tests: [
                    { name: `format_shout("  go  ") == "GO!"`, test: (ctx) => ctx.functions.format_shout && ctx.functions.format_shout('  go  ') === 'GO!' },
                    { name: `format_shout("spark") == "SPARK!"`, test: (ctx) => ctx.functions.format_shout && ctx.functions.format_shout('spark') === 'SPARK!' }
                ],
                aiHint: `Chain msg.strip().upper() and concatenate + "!".`
            },
            javascript: {
                instruction: `Write <code>formatShout(msg)</code> returning trimmed uppercase text + <code>"!"</code>.`,
                template: `function formatShout(msg) {\n    const cleaned = msg.trim().toUpperCase();\n    return cleaned + "!";\n}\n\nconsole.log(formatShout("  flame burst  "));\n`,
                tests: [
                    { name: `formatShout("  go  ") === "GO!"`, test: (ctx) => ctx.functions.formatShout && ctx.functions.formatShout('  go  ') === 'GO!' },
                    { name: `formatShout("spark") === "SPARK!"`, test: (ctx) => ctx.functions.formatShout && ctx.functions.formatShout('spark') === 'SPARK!' }
                ],
                aiHint: `Use msg.trim().toUpperCase() + "!".`
            }
        },
        {
            id: 'objects',
            title: '6. Companion Stat Profile',
            difficulty: 'Intermediate',
            topic: 'Dictionaries & Objects',
            icon: 'fa-address-card',
            desc: `Upgrade key-value stats in ${escapeHtml(pet.name)}'s profile object cleanly.`,
            analogy: `Dictionaries/Objects store stats by name (like "power": 50) instead of guessing index numbers!`,
            python: {
                instruction: `Write <code>buff_power(stats, boost)</code> adding <code>boost</code> to <code>stats["power"]</code> and returning <code>stats</code>.`,
                template: `profile = {"name": "${pet.name}", "power": 40}\n\ndef buff_power(stats, boost):\n    stats["power"] = stats["power"] + boost\n    return stats\n\nprint(buff_power(profile, 15))\n`,
                tests: [
                    { name: `buff_power boosts power accurately`, test: (ctx) => ctx.functions.buff_power && ctx.functions.buff_power({ name: 'Pyra', power: 40 }, 15).power === 55 },
                    { name: `profile dictionary created`, test: (ctx) => ctx.vars.profile && ctx.vars.profile.name === pet.name }
                ],
                aiHint: `Read stats["power"], add boost, assign back to stats["power"], and return stats.`
            },
            javascript: {
                instruction: `Write <code>buffPower(stats, boost)</code> adding <code>boost</code> to <code>stats.power</code> and returning <code>stats</code>.`,
                template: `const profile = { name: "${pet.name}", power: 40 };\n\nfunction buffPower(stats, boost) {\n    stats.power += boost;\n    return stats;\n}\n\nconsole.log(buffPower(profile, 15));\n`,
                tests: [
                    { name: `buffPower boosts power accurately`, test: (ctx) => ctx.functions.buffPower && ctx.functions.buffPower({ name: 'Pyra', power: 40 }, 15).power === 55 },
                    { name: `profile object created`, test: (ctx) => ctx.vars.profile && ctx.vars.profile.name === pet.name }
                ],
                aiHint: `Use stats.power += boost; then return stats;`
            }
        },
        {
            id: 'recursion',
            title: '7. Recursive XP Factorial',
            difficulty: 'Advanced',
            topic: 'Recursion & Base Cases',
            icon: 'fa-infinity',
            desc: `Unlock multiplier combos using a function that calls itself until hitting the base case <code>n <= 1</code>.`,
            analogy: `Imagine opening nested Russian dolls until reaching the tiny solid center doll (base case = 1)!`,
            python: {
                instruction: `Write recursive <code>factorial(n)</code> returning <code>1</code> when <code>n <= 1</code>, else <code>n * factorial(n - 1)</code>.`,
                template: `def factorial(n):\n    if n <= 1:\n        return 1\n    return n * factorial(n - 1)\n\nprint("4! =", factorial(4))\n`,
                tests: [
                    { name: `factorial(4) == 24`, test: (ctx) => ctx.functions.factorial && ctx.functions.factorial(4) === 24 },
                    { name: `factorial(1) == 1`, test: (ctx) => ctx.functions.factorial && ctx.functions.factorial(1) === 1 }
                ],
                aiHint: `Never omit the base case if n <= 1: return 1!`
            },
            javascript: {
                instruction: `Write recursive <code>factorial(n)</code> returning <code>1</code> when <code>n <= 1</code>, else <code>n * factorial(n - 1)</code>.`,
                template: `function factorial(n) {\n    if (n <= 1) {\n        return 1;\n    }\n    return n * factorial(n - 1);\n}\n\nconsole.log("4! =", factorial(4));\n`,
                tests: [
                    { name: `factorial(4) === 24`, test: (ctx) => ctx.functions.factorial && ctx.functions.factorial(4) === 24 },
                    { name: `factorial(1) === 1`, test: (ctx) => ctx.functions.factorial && ctx.functions.factorial(1) === 1 }
                ],
                aiHint: `Stop recursion with if (n <= 1) return 1; before calling factorial(n - 1).`
            }
        },
        {
            id: 'filtering',
            title: '8. Boss Raid Squad Filter',
            difficulty: 'Advanced',
            topic: 'Filtering & Algorithms',
            icon: 'fa-filter',
            desc: `Pick only battle-ready fighters from a score list who meet the minimum power threshold.`,
            analogy: `Think of an airport VIP gate: only scores >= minimum pass through into the squad array!`,
            python: {
                instruction: `Write <code>elite_squad(scores, minimum)</code> returning a new list of scores <code>>= minimum</code>.`,
                template: `def elite_squad(scores, minimum):\n    ready = []\n    for s in scores:\n        if s >= minimum:\n            ready.append(s)\n    return ready\n\nprint(elite_squad([35, 82, 50, 91], 50))\n`,
                tests: [
                    { name: `Filters [35, 82, 50, 91] >= 50 -> [82, 50, 91]`, test: (ctx) => ctx.functions.elite_squad && JSON.stringify(ctx.functions.elite_squad([35, 82, 50, 91], 50)) === JSON.stringify([82, 50, 91]) },
                    { name: `Handles empty matches cleanly`, test: (ctx) => ctx.functions.elite_squad && JSON.stringify(ctx.functions.elite_squad([10, 20], 50)) === '[]' }
                ],
                aiHint: `Loop over scores and ready.append(s) whenever s >= minimum.`
            },
            javascript: {
                instruction: `Write <code>eliteSquad(scores, minimum)</code> returning a filtered array of scores <code>>= minimum</code>.`,
                template: `function eliteSquad(scores, minimum) {\n    return scores.filter(s => s >= minimum);\n}\n\nconsole.log(eliteSquad([35, 82, 50, 91], 50));\n`,
                tests: [
                    { name: `Filters [35, 82, 50, 91] >= 50 -> [82, 50, 91]`, test: (ctx) => ctx.functions.eliteSquad && JSON.stringify(ctx.functions.eliteSquad([35, 82, 50, 91], 50)) === JSON.stringify([82, 50, 91]) },
                    { name: `Handles empty matches cleanly`, test: (ctx) => ctx.functions.eliteSquad && JSON.stringify(ctx.functions.eliteSquad([10, 20], 50)) === '[]' }
                ],
                aiHint: `scores.filter(s => s >= minimum) builds the exact subset array!`
            }
        }
    ];

    // --- EXPANDED BUG CLINIC (4 DEBUGGING CHALLENGES) ---
    const BUG_CHALLENGES = [
        {
            id: 'bug_1',
            title: 'The Glitched Health Bar Bug',
            bugDesc: `${escapeHtml(pet.name)} is dizzy from a syntax bug in the healing helper! Fix the broken function to restore health.`,
            python: {
                buggyCode: `# BUG REPORT: Fix the indentation so return sits inside the function!\ndef calculate_hp(current, healing):\n    total = current + healing\nreturn total\n\nprint(calculate_hp(50, 30))\n`,
                tests: [{ name: 'calculate_hp(50, 30) == 80', test: (ctx) => ctx.functions.calculate_hp && ctx.functions.calculate_hp(50, 30) === 80 }],
                fixHint: `In Python, indent 'return total' with 4 spaces so it belongs inside calculate_hp!`
            },
            javascript: {
                buggyCode: `// BUG REPORT: Close the function block with a curly brace '}'!\nfunction calculateHp(current, healing) {\n    let total = current + healing;\n    return total;\n\nconsole.log(calculateHp(50, 30));\n`,
                tests: [{ name: 'calculateHp(50, 30) === 80', test: (ctx) => ctx.functions.calculateHp && ctx.functions.calculateHp(50, 30) === 80 }],
                fixHint: `Add a closing '}' right after 'return total;' to close calculateHp.`
            }
        },
        {
            id: 'bug_2',
            title: 'The Infinite Food Glitch',
            bugDesc: `The snack dispenser needs to serve exactly 3 berries! Check the loop boundary and counter.`,
            python: {
                buggyCode: `# BUG: Make sure give_snacks() stops after adding 3 berries!\ndef give_snacks():\n    count = 0\n    snacks = []\n    while count < 2: # Wait — this only gives 2 berries!\n        snacks.append("Berry")\n        count += 1\n    return snacks\n\nprint(give_snacks())\n`,
                tests: [{ name: 'give_snacks() returns 3 berries', test: (ctx) => ctx.functions.give_snacks && ctx.functions.give_snacks().length === 3 }],
                fixHint: `Change 'while count < 2:' to 'while count < 3:' so it loops 3 times.`
            },
            javascript: {
                buggyCode: `// BUG: Make sure giveSnacks() pushes exactly 3 berries!\nfunction giveSnacks() {\n    let snacks = [];\n    for (let i = 0; i < 2; i++) {\n        snacks.push("Berry");\n    }\n    return snacks;\n}\n\nconsole.log(giveSnacks());\n`,
                tests: [{ name: 'giveSnacks() returns 3 berries', test: (ctx) => ctx.functions.giveSnacks && ctx.functions.giveSnacks().length === 3 }],
                fixHint: `Update the loop condition from 'i < 2' to 'i < 3'.`
            }
        },
        {
            id: 'bug_3',
            title: 'The Silent Return Thief',
            bugDesc: `The multiplier computes XP silently without returning it! Add the missing <code>return</code> keyword.`,
            python: {
                buggyCode: `# BUG: boost_xp() computes tripled XP, but forgets to return it!\ndef boost_xp(xp):\n    result = xp * 3\n\nprint(boost_xp(10))\n`,
                tests: [{ name: 'boost_xp(10) == 30', test: (ctx) => ctx.functions.boost_xp && ctx.functions.boost_xp(10) === 30 }],
                fixHint: `Add 'return result' (indented 4 spaces) inside boost_xp.`
            },
            javascript: {
                buggyCode: `// BUG: boostXp() computes tripled XP, but forgets to return it!\nfunction boostXp(xp) {\n    const result = xp * 3;\n}\n\nconsole.log(boostXp(10));\n`,
                tests: [{ name: 'boostXp(10) === 30', test: (ctx) => ctx.functions.boostXp && ctx.functions.boostXp(10) === 30 }],
                fixHint: `Add 'return result;' inside boostXp!`
            }
        },
        {
            id: 'bug_4',
            title: 'Empty List Guard Crisis',
            bugDesc: `Passing an empty array <code>[]</code> into the average calculator breaks! Add an early check returning <code>0</code>.`,
            python: {
                buggyCode: `# BUG: safe_avg([]) divides by zero when scores is empty!\ndef safe_avg(scores):\n    return sum(scores) / len(scores)\n\nprint(safe_avg([80, 100]))\nprint(safe_avg([]))\n`,
                tests: [
                    { name: 'safe_avg([80, 100]) == 90', test: (ctx) => ctx.functions.safe_avg && ctx.functions.safe_avg([80, 100]) === 90 },
                    { name: 'safe_avg([]) == 0', test: (ctx) => ctx.functions.safe_avg && ctx.functions.safe_avg([]) === 0 }
                ],
                fixHint: `Add 'if len(scores) == 0: return 0' at the top of safe_avg!`
            },
            javascript: {
                buggyCode: `// BUG: safeAvg([]) divides by 0 and produces NaN!\nfunction safeAvg(scores) {\n    const total = scores.reduce((a, b) => a + b, 0);\n    return total / scores.length;\n}\n\nconsole.log(safeAvg([80, 100]));\nconsole.log(safeAvg([]));\n`,
                tests: [
                    { name: 'safeAvg([80, 100]) === 90', test: (ctx) => ctx.functions.safeAvg && ctx.functions.safeAvg([80, 100]) === 90 },
                    { name: 'safeAvg([]) === 0', test: (ctx) => ctx.functions.safeAvg && ctx.functions.safeAvg([]) === 0 }
                ],
                fixHint: `Add 'if (scores.length === 0) return 0;' right before dividing!`
            }
        }
    ];

    const SANDBOX_PRESETS = [
        {
            id: 'intro',
            label: '🐾 Companion Intro',
            python: `# ByteBuddy Python Sandbox\npet_name = "${pet.name}"\npower = 50\nprint("Hello from", pet_name)\n\nfor i in range(1, 4):\n    print("Sparkle wave:", i * power)\n`,
            javascript: `// ByteBuddy JavaScript Sandbox\nconst petName = "${pet.name}";\nlet power = 50;\nconsole.log("Hello from " + petName + "!");\n\nfor (let i = 1; i <= 3; i++) {\n    console.log("Sparkle wave:", i * power);\n}\n`
        },
        {
            id: 'fizzbuzz',
            label: '⚡ Mini FizzBuzz',
            python: `for n in range(1, 16):\n    if n % 15 == 0:\n        print(n, "-> FizzBuzz")\n    elif n % 3 == 0:\n        print(n, "-> Fizz")\n    elif n % 5 == 0:\n        print(n, "-> Buzz")\n    else:\n        print(n)\n`,
            javascript: `for (let n = 1; n <= 15; n++) {\n    if (n % 15 === 0) console.log(n + " -> FizzBuzz");\n    else if (n % 3 === 0) console.log(n + " -> Fizz");\n    else if (n % 5 === 0) console.log(n + " -> Buzz");\n    else console.log(n);\n}\n`
        },
        {
            id: 'pyramid',
            label: '🔺 Star Pyramid',
            python: `rows = 4\nrow_str = ""\nfor r in range(1, rows + 1):\n    row_str = ""\n    for c in range(0, r):\n        row_str += "* "\n    print(row_str)\n`,
            javascript: `const rows = 4;\nfor (let r = 1; r <= rows; r++) {\n    console.log("* ".repeat(r));\n}\n`
        },
        {
            id: 'stats',
            label: '🧮 Team Score Stats',
            python: `scores = [72, 88, 95, 64, 91]\ntotal = sum(scores)\ncount = len(scores)\navg = total / count\nprint("Team Total:", total, "| Avg:", avg)\n`,
            javascript: `const scores = [72, 88, 95, 64, 91];\nconst total = scores.reduce((a, b) => a + b, 0);\nconst avg = total / scores.length;\nconsole.log("Team Total:", total, "| Avg:", avg);\n`
        }
    ];

    const QUICK_SNIPPETS = {
        python: [
            { label: '+ print()', code: '\nprint("Hello!")' },
            { label: '+ if / else', code: '\nif x >= 10:\n    print("Ready")\nelse:\n    print("Low")' },
            { label: '+ for loop', code: '\nfor i in range(1, 4):\n    print(i)' },
            { label: '+ def func', code: '\ndef helper(val):\n    return val * 2' }
        ],
        javascript: [
            { label: '+ console.log', code: '\nconsole.log("Hello!");' },
            { label: '+ if / else', code: '\nif (x >= 10) {\n    console.log("Ready");\n} else {\n    console.log("Low");\n}' },
            { label: '+ for loop', code: '\nfor (let i = 1; i <= 3; i++) {\n    console.log(i);\n}' },
            { label: '+ function', code: '\nfunction helper(val) {\n    return val * 2;\n}' }
        ]
    };

    const getDraftKey = () => `${activeMode}:${activeChallengeId}:${activeLang}`;

    function loadTemplate(ignoreSavedDraft = false) {
        lastTestResults = [];
        lastCapturedVars = {};
        terminalStatus = 'idle';
        abilityCharges = 2;
        doubleRewardArmed = false;
        hintRevealed = false;
        terminalOutput = 'Ready to run! Write your code above and press "Run Code" (or Ctrl+Enter).\n';

        const saved = !ignoreSavedDraft && user.workspaceDrafts[getDraftKey()];
        if (saved) {
            userCode = saved;
            return;
        }

        if (activeMode === 'quests') {
            const ch = QUESTS.find(q => q.id === activeChallengeId) || QUESTS[0];
            userCode = ch[activeLang].template;
            lastByteGptTopic = ch.id;
        } else if (activeMode === 'clinic') {
            const bug = BUG_CHALLENGES.find(b => b.id === activeChallengeId) || BUG_CHALLENGES[0];
            userCode = bug[activeLang].buggyCode;
            lastByteGptTopic = 'bugs';
        } else {
            userCode = SANDBOX_PRESETS[0][activeLang];
        }
    }
    loadTemplate();

    function formatChatMarkdown(raw) {
        let html = escapeHtml(raw);
        html = html.replace(/```([\s\S]*?)```/g, (_, blk) => `<pre class="gpt-code-block">${blk.trim()}</pre>`);
        html = html.replace(/`([^`]+)`/g, '<code class="gpt-inline-code">$1</code>');
        html = html.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>');
        html = html.replace(/\*(.*?)\*/g, '<em>$1</em>');
        html = html.replace(/\n/g, '<br>');
        return html;
    }

    function askByteGPT(questionText) {
        const text = (questionText || '').trim();
        if (!text) return;

        isByteGPTOpen = true;
        chatHistory.push({ sender: 'user', text, time: 'Now' });
        byteGptTyping = true;
        render();

        const currentQuest = activeMode === 'quests' ? (QUESTS.find(q => q.id === activeChallengeId) || QUESTS[0]) : null;
        const currentBug = activeMode === 'clinic' ? (BUG_CHALLENGES.find(b => b.id === activeChallengeId) || BUG_CHALLENGES[0]) : null;

        setTimeout(() => {
            const response = ByteGPTService.replyToDoubt(text, {
                userName: displayUserName,
                petName: pet.name,
                activeLang,
                activeMode,
                quest: currentQuest,
                bug: currentBug,
                userCode,
                lastTopic: lastByteGptTopic,
                terminalStatus,
                terminalOutput
            });
            lastByteGptTopic = response.topic;
            byteGptTyping = false;
            chatHistory.push({ sender: 'gpt', text: response.reply, time: 'Just now' });
            render();
        }, 320);
    }

    // --- UNIFIED CODE EVALUATION ENGINE (JS + LIVE PYTHON TRANSPILER) ---
    function evaluateWorkspaceCode() {
        const capturedLogs = [];
        let executionSuccess = false;
        const testResults = [];
        let contextVars = {};
        let contextFuncs = {};

        try {
            if (activeLang === 'javascript') {
                const sandboxLog = (...args) => {
                    capturedLogs.push(args.map(a => typeof a === 'object' ? JSON.stringify(a) : String(a)).join(' '));
                };

                const runnerFn = new Function('console', `
                    "use strict";
                    ${userCode}
                    return {
                        vars: {
                            petName: typeof petName !== 'undefined' ? petName : undefined,
                            level: typeof level !== 'undefined' ? level : undefined,
                            inventory: typeof inventory !== 'undefined' ? inventory : undefined,
                            profile: typeof profile !== 'undefined' ? profile : undefined,
                            scores: typeof scores !== 'undefined' ? scores : undefined,
                            total: typeof total !== 'undefined' ? total : undefined,
                            avg: typeof avg !== 'undefined' ? avg : undefined
                        },
                        functions: {
                            checkMood: typeof checkMood === 'function' ? checkMood : undefined,
                            trainLaps: typeof trainLaps === 'function' ? trainLaps : undefined,
                            addItem: typeof addItem === 'function' ? addItem : undefined,
                            formatShout: typeof formatShout === 'function' ? formatShout : undefined,
                            buffPower: typeof buffPower === 'function' ? buffPower : undefined,
                            factorial: typeof factorial === 'function' ? factorial : undefined,
                            eliteSquad: typeof eliteSquad === 'function' ? eliteSquad : undefined,
                            calculateHp: typeof calculateHp === 'function' ? calculateHp : undefined,
                            giveSnacks: typeof giveSnacks === 'function' ? giveSnacks : undefined,
                            boostXp: typeof boostXp === 'function' ? boostXp : undefined,
                            safeAvg: typeof safeAvg === 'function' ? safeAvg : undefined
                        }
                    };
                `);

                const res = runnerFn({ log: sandboxLog, error: sandboxLog, warn: sandboxLog });
                contextVars = res.vars || {};
                contextFuncs = res.functions || {};
            } else {
                const compiledBody = compilePythonToJs(userCode);
                const pyPrint = (...args) => {
                    capturedLogs.push(args.map(a => typeof a === 'object' ? JSON.stringify(a) : String(a)).join(' '));
                };
                const pyLen = (val) => {
                    if (Array.isArray(val) || typeof val === 'string') return val.length;
                    if (val && typeof val === 'object') return Object.keys(val).length;
                    return 0;
                };
                const pySum = (arr) => Array.isArray(arr) ? arr.reduce((s, n) => s + Number(n || 0), 0) : 0;

                const runnerFn = new Function('_pyPrint', '_pyLen', '_pySum', compiledBody);
                const res = runnerFn(pyPrint, pyLen, pySum);
                contextVars = res.vars || {};
                contextFuncs = res.functions || {};
            }

            // Clean undefined keys out of contextVars for clean Memory Watch display
            const cleanVars = {};
            Object.keys(contextVars).forEach(k => {
                if (contextVars[k] !== undefined) cleanVars[k] = contextVars[k];
            });
            lastCapturedVars = cleanVars;

            let activeItem = null;
            if (activeMode === 'quests') activeItem = QUESTS.find(q => q.id === activeChallengeId);
            else if (activeMode === 'clinic') activeItem = BUG_CHALLENGES.find(b => b.id === activeChallengeId);

            if (activeItem && activeItem[activeLang] && activeItem[activeLang].tests) {
                const tests = activeItem[activeLang].tests;
                let passedCount = 0;
                tests.forEach(t => {
                    let passed = false;
                    try {
                        passed = Boolean(t.test({ vars: contextVars, functions: contextFuncs, logs: capturedLogs }));
                    } catch (_) {
                        passed = false;
                    }
                    if (passed) passedCount++;
                    testResults.push({ name: t.name, passed });
                });
                executionSuccess = passedCount === tests.length;
            } else {
                executionSuccess = true;
            }
            return { capturedLogs, results: testResults, executionSuccess, error: null, vars: cleanVars };
        } catch (err) {
            lastCapturedVars = {};
            return { capturedLogs, results: [], executionSuccess: false, error: `${err.name}: ${err.message}`, vars: {} };
        }
    }

    // --- COMPANION SIGNATURE LOGIC ABILITY HANDLER ---
    function triggerWorkspaceCompanionAbility() {
        if (abilityCharges <= 0) {
            stateManager.showToast(`All companion ability charges used for this challenge! Reset or switch quests to recharge.`, 'warning');
            return;
        }
        const currentQuest = activeMode === 'quests' ? (QUESTS.find(q => q.id === activeChallengeId) || QUESTS[0]) : null;
        const currentBug = activeMode === 'clinic' ? (BUG_CHALLENGES.find(b => b.id === activeChallengeId) || BUG_CHALLENGES[0]) : null;

        const outcome = invokeWorkspaceAbility({
            pet,
            user,
            stateManager,
            lang: activeLang,
            mode: activeMode,
            code: userCode,
            quest: currentQuest,
            bug: currentBug,
            probeTestsFn: evaluateWorkspaceCode
        });

        abilityCharges -= 1;
        if (outcome.updatedCode !== null && outcome.updatedCode !== undefined) {
            userCode = outcome.updatedCode;
        }
        if (outcome.activateDoubleReward) {
            doubleRewardArmed = true;
        }

        petReactionMood = outcome.petMood || EMOTION_STATES.ECSTATIC;
        terminalStatus = 'idle';
        terminalOutput = outcome.logOutput + '\n';
        chatHistory.push({ sender: 'gpt', text: outcome.chatNote, time: 'Just now' });
        EmotionEngine.addBond(stateManager, 5);
        stateManager.saveState();
        stateManager.showToast(outcome.toast, 'success');
        render();
    }

    // --- CODE EXECUTION ENGINE ---
    function executeUserCode() {
        terminalStatus = 'running';
        user.workspaceDrafts[getDraftKey()] = userCode;
        const evalRes = evaluateWorkspaceCode();

        if (evalRes.error) {
            terminalStatus = 'error';
            lastTestResults = [];
            petReactionMood = activeMode === 'clinic' ? EMOTION_STATES.GLITCHED : EMOTION_STATES.DETERMINED;
            const bondData = EmotionEngine.getBondInfo(pet.bond || 0);
            const coachQuote = EmotionEngine.getVoiceQuote(pet.type, petReactionMood, { name: displayUserName, stage: pet.stage, bondLevel: bondData.level });
            terminalOutput = `Traceback:\n  ${evalRes.error}\n\n🐾 ${pet.name}: "${coachQuote}"\n💡 Tip: You can also unleash ${pet.name}'s ${petAbility.name} ability!`;
            render();
            return;
        }

        const capturedLogs = evalRes.capturedLogs;
        const testResults = evalRes.results;
        const executionSuccess = evalRes.executionSuccess;

        lastTestResults = testResults;
        let outText = capturedLogs.length > 0 ? capturedLogs.join('\n') + '\n\n' : '';
        if (testResults.length > 0) {
            outText += '--- Test Suite Results ---\n';
            testResults.forEach(tr => {
                outText += tr.passed ? `[✓ PASS] ${tr.name}\n` : `[✗ FAIL] ${tr.name}\n`;
            });
        }

        if (executionSuccess) {
            terminalStatus = 'success';
            petReactionMood = EMOTION_STATES.ECSTATIC;
            EmotionEngine.addBond(stateManager, 15);
            const bondData = EmotionEngine.getBondInfo(pet.bond || 0);
            const cheerQuote = EmotionEngine.getVoiceQuote(pet.type, EMOTION_STATES.ECSTATIC, { name: displayUserName, stage: pet.stage, bondLevel: bondData.level });
            outText += `\n✨ ALL TESTS PASSED! ${pet.name} cheered (+15 Bond)!\n🐾 "${cheerQuote}"\n`;

            const xpMult = doubleRewardArmed ? 1.5 : 1;
            const ptsMult = doubleRewardArmed ? 2 : 1;
            const surgeNote = doubleRewardArmed ? ' (🦊 2x Surge!)' : '';

            if (activeMode === 'quests' && !user.completedChallenges.includes(activeChallengeId)) {
                user.completedChallenges.push(activeChallengeId);
                const xpGain = Math.round(25 * xpMult);
                const ptsGain = 20 * ptsMult;
                stateManager.addXP(xpGain);
                user.points += ptsGain;
                stateManager.showToast(`Quest Cleared${surgeNote}! +${xpGain} XP, +${ptsGain} Care Pts & +15 Bond! 🌟`, 'success');
            } else if (activeMode === 'clinic') {
                pet.health = 100;
                pet.mood = 100;
                user.bugsCured = (user.bugsCured || 0) + 1;
                const xpGain = Math.round(40 * xpMult);
                const ptsGain = 30 * ptsMult;
                stateManager.addXP(xpGain);
                user.points += ptsGain;
                stateManager.showToast(`Bug cured${surgeNote}! ${pet.name} healed! +${xpGain} XP & +${ptsGain} Pts! 💖`, 'success');
            } else {
                const xpGain = Math.round(5 * xpMult);
                stateManager.addXP(xpGain);
                stateManager.showToast(`Code ran cleanly${surgeNote}! +${xpGain} XP`, 'info');
            }
            doubleRewardArmed = false;
            stateManager.saveState();
        } else {
            terminalStatus = 'error';
            petReactionMood = EMOTION_STATES.DETERMINED;
            const bondData = EmotionEngine.getBondInfo(pet.bond || 0);
            const encourageQuote = EmotionEngine.getVoiceQuote(pet.type, EMOTION_STATES.DETERMINED, { name: displayUserName, stage: pet.stage, bondLevel: bondData.level });
            outText += `\n🐾 ${pet.name}: "${encourageQuote}"\nSome checks didn't pass yet—ask ByteGPT on the right or tap ${petAbility.name}!\n`;
        }

        terminalOutput = outText;
        render();
    }

    // --- RENDER ---
    function render() {
        container.innerHTML = '';

        const layout = document.createElement('div');
        layout.className = `workspace-layout ${isByteGPTOpen ? 'with-gpt' : ''}`;

        // 1. LEFT PANEL: Missions, Instructions & Companion
        const leftPanel = document.createElement('div');
        leftPanel.className = 'challenge-details-panel';

        const modeNav = document.createElement('div');
        modeNav.className = 'workspace-mode-nav';
        const modes = [
            { id: 'quests', label: 'Quests (8)', icon: 'fa-book-bookmark' },
            { id: 'clinic', label: 'Bug Clinic (4)', icon: 'fa-heart-pulse' },
            { id: 'sandbox', label: 'Sandbox', icon: 'fa-shapes' }
        ];
        modes.forEach(m => {
            const btn = document.createElement('button');
            btn.className = `workspace-mode-btn ${activeMode === m.id ? 'active' : ''}`;
            btn.dataset.wsMode = m.id;
            btn.innerHTML = `<i class="fa-solid ${m.icon}"></i> ${m.label}`;
            btn.addEventListener('click', () => {
                user.workspaceDrafts[getDraftKey()] = userCode;
                activeMode = m.id;
                activeChallengeId = m.id === 'quests' ? 'variables' : (m.id === 'clinic' ? 'bug_1' : 'sandbox');
                loadTemplate();
                render();
            });
            modeNav.appendChild(btn);
        });
        leftPanel.appendChild(modeNav);

        if (activeMode === 'quests') {
            const clearedNum = QUESTS.filter(q => user.completedChallenges.includes(q.id)).length;
            const progHeader = document.createElement('div');
            progHeader.className = 'workspace-quest-progress';
            progHeader.innerHTML = `<span>Quest Track</span><strong>${clearedNum} / ${QUESTS.length} Cleared</strong>`;
            leftPanel.appendChild(progHeader);

            const listContainer = document.createElement('div');
            listContainer.className = 'workspace-item-list workspace-item-scroll';
            QUESTS.forEach(q => {
                const isCleared = user.completedChallenges.includes(q.id);
                const isCurrent = activeChallengeId === q.id;
                const card = document.createElement('div');
                card.className = `workspace-list-item ${isCurrent ? 'active' : ''}`;
                card.dataset.questId = q.id;
                card.innerHTML = `
                    <span><i class="fa-solid ${q.icon}"></i> ${q.title}</span>
                    ${isCleared ? '<i class="fa-solid fa-circle-check" style="color: var(--accent-green);"></i>' : `<span class="item-diff">${q.difficulty}</span>`}
                `;
                card.addEventListener('click', () => {
                    user.workspaceDrafts[getDraftKey()] = userCode;
                    activeChallengeId = q.id;
                    loadTemplate();
                    render();
                });
                listContainer.appendChild(card);
            });
            leftPanel.appendChild(listContainer);
        } else if (activeMode === 'clinic') {
            const listContainer = document.createElement('div');
            listContainer.className = 'workspace-item-list workspace-item-scroll';
            BUG_CHALLENGES.forEach(b => {
                const isCurrent = activeChallengeId === b.id;
                const card = document.createElement('div');
                card.className = `workspace-list-item clinic ${isCurrent ? 'active' : ''}`;
                card.dataset.bugId = b.id;
                card.innerHTML = `<span><i class="fa-solid fa-virus"></i> ${b.title}</span>`;
                card.addEventListener('click', () => {
                    user.workspaceDrafts[getDraftKey()] = userCode;
                    activeChallengeId = b.id;
                    loadTemplate();
                    render();
                });
                listContainer.appendChild(card);
            });
            leftPanel.appendChild(listContainer);
        }

        const currentQuest = QUESTS.find(q => q.id === activeChallengeId) || QUESTS[0];
        const currentBug = BUG_CHALLENGES.find(b => b.id === activeChallengeId) || BUG_CHALLENGES[0];

        const infoBox = document.createElement('div');
        infoBox.className = 'workspace-mission-card';
        if (activeMode === 'quests') {
            infoBox.innerHTML = `
                <h3>${currentQuest.title}</h3>
                <p>${currentQuest.desc}</p>
                <div class="mission-analogy-box">
                    <i class="fa-solid fa-lightbulb" style="color: var(--accent-amber);"></i>
                    <span><strong>Analogy:</strong> ${currentQuest.analogy}</span>
                </div>
                <div class="mission-goal-line">🎯 <strong>Goal:</strong> ${currentQuest[activeLang].instruction}</div>
                <button type="button" class="editor-btn-small workspace-hint-btn" id="hint-reveal-btn">
                    <i class="fa-solid fa-key"></i> ${hintRevealed ? 'Hide Clue' : 'Reveal Step Clue'}
                </button>
                ${hintRevealed ? `<div class="workspace-clue-box" id="workspace-clue-box">${escapeHtml(currentQuest[activeLang].aiHint)}</div>` : ''}
            `;
        } else if (activeMode === 'clinic') {
            infoBox.innerHTML = `
                <h3 style="color: var(--accent-coral-dark);"><i class="fa-solid fa-notes-medical"></i> ${currentBug.title}</h3>
                <p>${currentBug.bugDesc}</p>
                <button type="button" class="editor-btn-small workspace-hint-btn" id="hint-reveal-btn">
                    <i class="fa-solid fa-stethoscope"></i> ${hintRevealed ? 'Hide Doctor Clue' : 'Reveal Doctor Clue'}
                </button>
                ${hintRevealed ? `<div class="mission-clinic-clue" id="workspace-clue-box"><i class="fa-solid fa-stethoscope"></i> <strong>Clue:</strong> ${escapeHtml(currentBug[activeLang].fixHint)}</div>` : ''}
            `;
        } else {
            infoBox.innerHTML = `
                <h3>Creative Sandbox Playground</h3>
                <p>Write real Python or JavaScript freely! Try loops, functions, math, or launch a Sandbox preset below:</p>
                <div class="sandbox-presets-row" id="sandbox-presets-row">
                    ${SANDBOX_PRESETS.map(p => `<button type="button" class="snippet-chip-btn sandbox-preset-btn" data-preset="${p.id}">${p.label}</button>`).join('')}
                </div>
            `;
        }

        const hintBtn = infoBox.querySelector('#hint-reveal-btn');
        if (hintBtn) {
            hintBtn.addEventListener('click', () => {
                hintRevealed = !hintRevealed;
                render();
            });
        }
        infoBox.querySelectorAll('.sandbox-preset-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                const p = SANDBOX_PRESETS.find(x => x.id === btn.getAttribute('data-preset'));
                if (!p) return;
                userCode = p[activeLang];
                stateManager.showToast(`Loaded "${p.label}" preset!`, 'info');
                render();
            });
        });

        leftPanel.appendChild(infoBox);

        // Companion Widget
        const bondData = EmotionEngine.getBondInfo(pet.bond || 0);
        let companionMotion = 'idle';
        if (petReactionMood === EMOTION_STATES.ECSTATIC) companionMotion = 'anim-pet-ecstatic';
        else if (petReactionMood === EMOTION_STATES.CURIOUS) companionMotion = 'anim-pet-curious';
        else if (petReactionMood === EMOTION_STATES.GLITCHED) companionMotion = 'anim-pet-glitch';
        else if (petReactionMood === EMOTION_STATES.AFFECTIONATE) companionMotion = 'anim-pet-purr';

        const companionQuote = EmotionEngine.getVoiceQuote(pet.type, petReactionMood, {
            name: displayUserName,
            stage: pet.stage,
            bondLevel: bondData.level
        });

        const companionWidget = document.createElement('div');
        companionWidget.id = 'workspace-companion-widget';
        companionWidget.className = 'workspace-companion-card';
        companionWidget.title = `Click to high-five ${pet.name}!`;
        companionWidget.innerHTML = `
            <div id="workspace-pet-avatar" class="workspace-pet-avatar">
                ${getPetSVG(pet.type, pet.stage, petReactionMood, 'idle', { motion: companionMotion })}
            </div>
            <div style="flex: 1; min-width: 0;">
                <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:2px;">
                    <h4>${escapeHtml(pet.name)}</h4>
                    <span class="emotion-badge-pill" style="font-size:0.7rem; padding:2px 7px;">${petReactionMood.toUpperCase()}</span>
                </div>
                <div class="bond-sub"><i class="fa-solid ${bondData.icon}" style="color:#f43f5e;"></i> ${bondData.title} • Lv. ${bondData.level}</div>
                <div id="workspace-pet-speech" class="pet-speech-line">
                    ${terminalStatus === 'success' ? `✨ "${companionQuote}"` : `👀 "${companionQuote}"`}
                </div>
            </div>
        `;
        companionWidget.addEventListener('click', () => {
            petReactionMood = EMOTION_STATES.AFFECTIONATE;
            EmotionEngine.addBond(stateManager, 5);
            stateManager.showToast(`🐾 High-five with ${pet.name}! +5 Bond!`, 'success');
            render();
        });
        leftPanel.appendChild(companionWidget);

        // Signature Logic-Solving Companion Ability Panel
        const abilityPanel = document.createElement('div');
        abilityPanel.className = 'workspace-ability-panel';
        abilityPanel.style.cssText = `background: ${petAbility.bgGlow}; border: 1.5px solid ${petAbility.borderColor};`;
        abilityPanel.innerHTML = `
            <div class="workspace-ability-head">
                <span class="ability-title-pill" style="color:${petAbility.color};">
                    <i class="fa-solid ${petAbility.icon}"></i> ${escapeHtml(petAbility.name)}
                </span>
                <span class="ability-charges-tag">${abilityCharges}/2 Charges${doubleRewardArmed ? ' • 🦊 2x Active' : ''}</span>
            </div>
            <p class="workspace-ability-desc">${escapeHtml(petAbility.workspaceDesc)}</p>
            <button type="button" class="btn-primary workspace-ability-btn" id="use-pet-ability-btn" ${abilityCharges <= 0 ? 'disabled' : ''} style="background:${petAbility.color}; border-color:${petAbility.color}; border-bottom-color:rgba(0,0,0,0.22);">
                <i class="fa-solid ${petAbility.icon}"></i> Activate ${escapeHtml(petAbility.shortTitle)}
            </button>
        `;
        abilityPanel.querySelector('#use-pet-ability-btn').addEventListener('click', (e) => {
            e.stopPropagation();
            triggerWorkspaceCompanionAbility();
        });
        leftPanel.appendChild(abilityPanel);

        layout.appendChild(leftPanel);

        // 2. CENTER PANEL: Code Editor, Power Tools, Snippets, Terminal & Memory Watch
        const rightPanel = document.createElement('div');
        rightPanel.className = 'editor-wrapper';

        const headerBar = document.createElement('div');
        headerBar.className = 'editor-header-bar';

        const langTabs = document.createElement('div');
        langTabs.style.cssText = 'display: flex; gap: 6px; align-items:center;';
        ['python', 'javascript'].forEach(lang => {
            const btn = document.createElement('button');
            btn.className = `editor-btn-small ${activeLang === lang ? 'active' : ''}`;
            btn.dataset.lang = lang;
            btn.style.cssText = activeLang === lang ? 'background: var(--accent-green); color: white; border-color: var(--accent-green-dark);' : '';
            btn.innerHTML = `<i class="fa-brands fa-${lang === 'python' ? 'python' : 'js'}"></i> ${lang === 'python' ? 'Python' : 'JavaScript'}`;
            btn.addEventListener('click', () => {
                user.workspaceDrafts[getDraftKey()] = userCode;
                activeLang = lang;
                loadTemplate();
                render();
            });
            langTabs.appendChild(btn);
        });
        headerBar.appendChild(langTabs);

        const headerActions = document.createElement('div');
        headerActions.style.cssText = 'display: flex; gap: 6px; align-items:center; flex-wrap: wrap;';

        const headerAbilityBtn = document.createElement('button');
        headerAbilityBtn.className = 'editor-btn-small';
        headerAbilityBtn.id = 'header-ability-btn';
        headerAbilityBtn.disabled = abilityCharges <= 0;
        headerAbilityBtn.style.cssText = `background: ${petAbility.bgGlow}; color: ${petAbility.color}; border-color: ${petAbility.borderColor}; font-weight: 800;`;
        headerAbilityBtn.innerHTML = `<i class="fa-solid ${petAbility.icon}"></i> ${escapeHtml(petAbility.shortTitle)} (${abilityCharges})`;
        headerAbilityBtn.addEventListener('click', triggerWorkspaceCompanionAbility);
        headerActions.appendChild(headerAbilityBtn);

        const formatBtn = document.createElement('button');
        formatBtn.className = 'editor-btn-small';
        formatBtn.id = 'workspace-format-btn';
        formatBtn.title = 'Normalize tabs to 4 spaces and trim trailing whitespace';
        formatBtn.innerHTML = `<i class="fa-solid fa-wand-sparkles"></i> Format`;
        formatBtn.addEventListener('click', () => {
            userCode = userCode
                .split('\n')
                .map(line => line.replace(/\t/g, '    ').replace(/\s+$/, ''))
                .join('\n');
            stateManager.showToast('Formatted code cleanly ✨', 'info');
            render();
        });
        headerActions.appendChild(formatBtn);

        const copyBtn = document.createElement('button');
        copyBtn.className = 'editor-btn-small';
        copyBtn.id = 'workspace-copy-btn';
        copyBtn.innerHTML = `<i class="fa-regular fa-copy"></i> Copy`;
        copyBtn.addEventListener('click', () => {
            if (typeof navigator !== 'undefined' && navigator.clipboard && navigator.clipboard.writeText) {
                navigator.clipboard.writeText(userCode).catch(() => {});
            }
            stateManager.showToast('Copied code to clipboard!', 'success');
        });
        headerActions.appendChild(copyBtn);

        const saveDraftBtn = document.createElement('button');
        saveDraftBtn.className = 'editor-btn-small';
        saveDraftBtn.id = 'workspace-save-note-btn';
        saveDraftBtn.innerHTML = `<i class="fa-solid fa-floppy-disk"></i> Save Draft`;
        saveDraftBtn.addEventListener('click', () => {
            user.workspaceDrafts[getDraftKey()] = userCode;
            stateManager.saveState();
            stateManager.showToast('Draft saved locally! 💾', 'success');
        });
        headerActions.appendChild(saveDraftBtn);

        const toggleGptBtn = document.createElement('button');
        toggleGptBtn.className = 'editor-btn-small';
        toggleGptBtn.style.cssText = isByteGPTOpen
            ? 'background: var(--accent-purple); color: white; border-color: var(--accent-purple-dark);'
            : 'border-color: var(--accent-purple); color: var(--accent-purple-dark);';
        toggleGptBtn.innerHTML = `<i class="fa-solid fa-comments"></i> ByteGPT ${isByteGPTOpen ? 'On' : 'Buddy'}`;
        toggleGptBtn.addEventListener('click', () => {
            isByteGPTOpen = !isByteGPTOpen;
            render();
        });
        headerActions.appendChild(toggleGptBtn);

        const resetBtn = document.createElement('button');
        resetBtn.className = 'editor-btn-small';
        resetBtn.id = 'workspace-reset-btn';
        resetBtn.innerHTML = `<i class="fa-solid fa-arrow-rotate-left"></i> Reset`;
        resetBtn.addEventListener('click', () => {
            delete user.workspaceDrafts[getDraftKey()];
            stateManager.saveState();
            loadTemplate(true);
            stateManager.showToast('Reset to clean starter template!', 'info');
            render();
        });
        headerActions.appendChild(resetBtn);
        headerBar.appendChild(headerActions);
        rightPanel.appendChild(headerBar);

        // Quick Syntax Helper Chips Bar
        const helperBar = document.createElement('div');
        helperBar.className = 'workspace-snippet-bar';
        helperBar.innerHTML = `<span class="snippet-prefix">Insert:</span>`;
        (QUICK_SNIPPETS[activeLang] || []).forEach(sn => {
            const sBtn = document.createElement('button');
            sBtn.className = 'snippet-chip-btn';
            sBtn.textContent = sn.label;
            sBtn.addEventListener('click', () => {
                userCode += sn.code;
                render();
            });
            helperBar.appendChild(sBtn);
        });
        rightPanel.appendChild(helperBar);

        // Code Editor with Synced Line Numbers + Smart Indentation
        const editorWorkspace = document.createElement('div');
        editorWorkspace.className = 'editor-workspace';

        const lineNumbers = document.createElement('div');
        lineNumbers.className = 'editor-line-numbers';

        const textarea = document.createElement('textarea');
        textarea.className = 'editor-textarea';
        textarea.value = userCode;
        textarea.spellcheck = false;

        const updateLines = () => {
            const count = textarea.value.split('\n').length;
            lineNumbers.innerHTML = Array.from({ length: count }, (_, i) => i + 1).join('<br>');
        };
        updateLines();

        textarea.addEventListener('scroll', () => {
            lineNumbers.scrollTop = textarea.scrollTop;
        });

        textarea.addEventListener('input', (e) => {
            userCode = e.target.value;
            updateLines();
            if (petReactionMood !== EMOTION_STATES.CURIOUS) {
                petReactionMood = EMOTION_STATES.CURIOUS;
                const avatar = document.getElementById('workspace-pet-avatar');
                if (avatar) {
                    avatar.innerHTML = getPetSVG(pet.type, pet.stage, EMOTION_STATES.CURIOUS, 'idle', { motion: 'anim-pet-curious' });
                }
                const speech = document.getElementById('workspace-pet-speech');
                if (speech) {
                    const curiousQuote = EmotionEngine.getVoiceQuote(pet.type, EMOTION_STATES.CURIOUS, {
                        name: displayUserName,
                        stage: pet.stage,
                        bondLevel: bondData.level
                    });
                    speech.innerHTML = `👀 "${curiousQuote}"`;
                }
            }
        });

        textarea.addEventListener('keydown', (e) => {
            if (e.key === 'Tab') {
                e.preventDefault();
                const start = textarea.selectionStart;
                const end = textarea.selectionEnd;
                textarea.value = textarea.value.substring(0, start) + '    ' + textarea.value.substring(end);
                textarea.selectionStart = textarea.selectionEnd = start + 4;
                userCode = textarea.value;
                updateLines();
            } else if (e.key === 'Enter' && !(e.ctrlKey || e.metaKey)) {
                const start = textarea.selectionStart;
                const end = textarea.selectionEnd;
                const before = textarea.value.substring(0, start);
                const curLine = before.split('\n').pop() || '';
                const baseIndent = (curLine.match(/^(\s*)/) || ['', ''])[1];
                const extraIndent = /[:{]\s*$/.test(curLine.trim()) ? '    ' : '';
                if (baseIndent || extraIndent) {
                    e.preventDefault();
                    const insert = '\n' + baseIndent + extraIndent;
                    textarea.value = before + insert + textarea.value.substring(end);
                    textarea.selectionStart = textarea.selectionEnd = start + insert.length;
                    userCode = textarea.value;
                    updateLines();
                }
            } else if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
                e.preventDefault();
                executeUserCode();
            }
        });

        editorWorkspace.appendChild(lineNumbers);
        editorWorkspace.appendChild(textarea);
        rightPanel.appendChild(editorWorkspace);

        // Quick Touch Symbol Toolbar (helps mobile/tablet & fast coding)
        const symbolBar = document.createElement('div');
        symbolBar.className = 'mobile-code-toolbar';
        const quickKeys = [
            { label: 'Tab', insert: '    ' },
            { label: '()', insert: '()' },
            { label: '{}', insert: '{}' },
            { label: '[]', insert: '[]' },
            { label: '""', insert: '""' },
            { label: ':', insert: ':' },
            { label: ';', insert: ';' },
            { label: '=', insert: ' = ' },
            { label: '=>', insert: ' => ' },
            { label: 'def', insert: 'def ' }
        ];
        symbolBar.innerHTML = quickKeys.map((k, idx) =>
            `<button type="button" class="mobile-code-key" data-sym-idx="${idx}">${escapeHtml(k.label)}</button>`
        ).join('');
        symbolBar.querySelectorAll('.mobile-code-key').forEach((btn) => {
            btn.addEventListener('click', () => {
                const idx = Number(btn.getAttribute('data-sym-idx'));
                const snippet = quickKeys[idx]?.insert || '';
                const start = typeof textarea.selectionStart === 'number' ? textarea.selectionStart : textarea.value.length;
                const end = typeof textarea.selectionEnd === 'number' ? textarea.selectionEnd : start;
                textarea.value = textarea.value.slice(0, start) + snippet + textarea.value.slice(end);
                const caret = start + (snippet === '()' || snippet === '{}' || snippet === '[]' || snippet === '""' ? 1 : snippet.length);
                if (typeof textarea.setSelectionRange === 'function') {
                    textarea.focus();
                    textarea.setSelectionRange(caret, caret);
                }
                userCode = textarea.value;
                updateLines();
            });
        });
        rightPanel.appendChild(symbolBar);

        // Visual Test Results Strip
        if (lastTestResults.length > 0) {
            const pillsStrip = document.createElement('div');
            pillsStrip.className = 'workspace-test-pills';
            pillsStrip.innerHTML = lastTestResults.map(tr => `
                <span class="test-result-pill ${tr.passed ? 'pass' : 'fail'}">
                    <i class="fa-solid ${tr.passed ? 'fa-circle-check' : 'fa-circle-xmark'}"></i>
                    ${escapeHtml(tr.name)}
                </span>
            `).join('');
            rightPanel.appendChild(pillsStrip);
        }

        // Terminal & Live Memory / Variables Watch Panel
        const consolePanel = document.createElement('div');
        consolePanel.className = 'console-panel';
        const varKeys = Object.keys(lastCapturedVars);
        consolePanel.innerHTML = `
            <div class="console-header">
                <div class="console-tab-group">
                    <button type="button" class="console-tab-btn ${outputTab === 'terminal' ? 'active' : ''}" data-out-tab="terminal">
                        <i class="fa-solid fa-terminal"></i> Terminal Output
                    </button>
                    <button type="button" class="console-tab-btn ${outputTab === 'memory' ? 'active' : ''}" data-out-tab="memory" id="workspace-memory-tab">
                        <i class="fa-solid fa-microchip"></i> Memory Watch (${varKeys.length})
                    </button>
                </div>
                <span style="color: ${terminalStatus === 'success' ? '#4ade80' : (terminalStatus === 'error' ? '#f87171' : '#94a3b8')}; font-weight: 700;">
                    ${terminalStatus === 'success' ? '● PASSED' : (terminalStatus === 'error' ? '● NEEDS FIX' : '● READY')}
                </span>
            </div>
        `;
        consolePanel.querySelectorAll('[data-out-tab]').forEach(tabBtn => {
            tabBtn.addEventListener('click', () => {
                outputTab = tabBtn.getAttribute('data-out-tab');
                render();
            });
        });

        if (outputTab === 'memory') {
            const memBox = document.createElement('div');
            memBox.className = 'workspace-memory-watch';
            memBox.id = 'workspace-var-watch';
            if (varKeys.length === 0) {
                memBox.innerHTML = `<div class="memory-empty">No variables captured yet — click <strong>Run Code</strong> to inspect variable states live!</div>`;
            } else {
                memBox.innerHTML = varKeys.map(k => {
                    const rawVal = lastCapturedVars[k];
                    const formatted = typeof rawVal === 'string' ? `"${rawVal}"` : JSON.stringify(rawVal);
                    return `
                        <div class="memory-var-chip">
                            <span class="mem-name">${escapeHtml(k)}</span>
                            <code class="mem-val">${escapeHtml(String(formatted))}</code>
                        </div>
                    `;
                }).join('');
            }
            consolePanel.appendChild(memBox);
        } else {
            const consoleOut = document.createElement('div');
            consoleOut.className = `console-output ${terminalStatus}`;
            consoleOut.textContent = terminalOutput;
            consolePanel.appendChild(consoleOut);
        }
        rightPanel.appendChild(consolePanel);

        // Run Bar
        const runBar = document.createElement('div');
        runBar.className = 'editor-run-bar';
        runBar.innerHTML = `<div style="font-size:0.84rem; font-weight:600; color:var(--text-muted);">Press <kbd style="background:#e2e8f0; padding:2px 6px; border-radius:4px; font-family:monospace;">Ctrl+Enter</kbd> to run • Smart auto-indent enabled</div>`;

        const runBtn = document.createElement('button');
        runBtn.className = 'btn-primary';
        runBtn.id = 'workspace-run-btn';
        runBtn.style.cssText = 'padding: 10px 26px; font-size: 0.96rem;';
        runBtn.innerHTML = `<i class="fa-solid fa-play"></i> Run Code`;
        runBtn.addEventListener('click', executeUserCode);
        runBar.appendChild(runBtn);
        rightPanel.appendChild(runBar);
        layout.appendChild(rightPanel);

        // 3. RIGHT PANEL: Friendly Human-Like ByteGPT Mentor Chat
        if (isByteGPTOpen) {
            const gptPanel = document.createElement('div');
            gptPanel.className = 'bytegpt-mentor-panel';

            const gptHeader = document.createElement('div');
            gptHeader.className = 'bytegpt-mentor-header';
            gptHeader.innerHTML = `
                <div class="gpt-identity">
                    <div class="gpt-avatar-badge"><i class="fa-solid fa-sparkles"></i></div>
                    <div>
                        <h4>ByteGPT Buddy</h4>
                        <span><span class="online-dot" style="display:inline-block; margin-right:4px;"></span>Friendly Coding Helper</span>
                    </div>
                </div>
                <button class="gpt-min-btn" id="gpt-close-btn" title="Minimize ByteGPT"><i class="fa-solid fa-minus"></i></button>
            `;
            gptPanel.appendChild(gptHeader);
            gptHeader.querySelector('#gpt-close-btn').addEventListener('click', () => {
                isByteGPTOpen = false;
                render();
            });

            const gptThread = document.createElement('div');
            gptThread.className = 'bytegpt-chat-thread';
            gptThread.id = 'bytegpt-chat-thread';
            gptThread.innerHTML = chatHistory.map(msg => `
                <div class="gpt-msg-wrap ${msg.sender === 'user' ? 'from-user' : 'from-gpt'}">
                    <div class="gpt-msg-bubble ${msg.sender === 'user' ? 'user' : 'gpt'}">
                        ${formatChatMarkdown(msg.text)}
                    </div>
                </div>
            `).join('') + (byteGptTyping ? `<div class="gpt-typing-row">ByteGPT is thinking of the clearest way to explain...</div>` : '');
            gptPanel.appendChild(gptThread);

            const quickPrompts = document.createElement('div');
            quickPrompts.className = 'bytegpt-quick-prompts';
            const prompts = [
                'Check my code 👀',
                'Explain this topic simply',
                'Show me an example',
                'Explain step by step'
            ];
            prompts.forEach(p => {
                const chip = document.createElement('button');
                chip.className = 'gpt-prompt-chip';
                chip.textContent = p;
                chip.addEventListener('click', () => askByteGPT(p));
                quickPrompts.appendChild(chip);
            });
            gptPanel.appendChild(quickPrompts);

            const gptInputRow = document.createElement('div');
            gptInputRow.className = 'bytegpt-input-row';

            const gptInput = document.createElement('input');
            gptInput.type = 'text';
            gptInput.className = 'bytegpt-chat-input';
            gptInput.placeholder = 'Ask any coding doubt like a friend...';
            gptInput.addEventListener('keydown', (e) => {
                if (e.key === 'Enter' && gptInput.value.trim()) {
                    askByteGPT(gptInput.value);
                }
            });

            const gptSend = document.createElement('button');
            gptSend.className = 'btn-primary bytegpt-chat-send';
            gptSend.innerHTML = `<i class="fa-solid fa-paper-plane"></i>`;
            gptSend.addEventListener('click', () => {
                if (gptInput.value.trim()) askByteGPT(gptInput.value);
            });

            gptInputRow.appendChild(gptInput);
            gptInputRow.appendChild(gptSend);
            gptPanel.appendChild(gptInputRow);

            layout.appendChild(gptPanel);

            setTimeout(() => {
                const tEl = document.getElementById('bytegpt-chat-thread');
                if (tEl) tEl.scrollTop = tEl.scrollHeight;
            }, 10);
        }

        container.appendChild(layout);
    }

    render();
}

/* ==========================================================================
   ByteBuddy - ByteGPT Friendly Human-Like Coding Mentor Service
   Conversational doubt solver, live code reviewer & step-by-step explainer
   ========================================================================== */

export class ByteGPTService {
    /**
     * Inspect user's editor code & return friendly, human-sounding feedback
     */
    static analyzeUserCode(code, lang, context = {}) {
        const { questId, mode, questTitle, petName = 'your buddy', lastError = '' } = context;
        const trimmed = (code || '').trim();
        const lines = (code || '').split('\n');

        if (!trimmed) {
            return {
                mood: 'encouraging',
                text: `Hey, looks like your editor is totally blank right now! No stress at all—hit **"Reset Template"** at the top of the editor or ask me **"Show me an example"** and we'll build it together line by line. 😊`
            };
        }

        const tips = [];

        // Check unfinished assignment like `level =`
        lines.forEach((line, idx) => {
            const clean = line.trim();
            if (/^(let\s+|const\s+|var\s+)?[a-zA-Z_][a-zA-Z0-9_]*\s*=\s*$/.test(clean)) {
                tips.push(`On **line ${idx + 1}** (\`${clean}\`), you started creating a variable with \`=\`, but left the right side empty! Think of it like putting a label on a jar—you still need to put a value inside (for example \`1\`).`);
            }
        });

        if (lang === 'python') {
            // Missing colon after def / if / elif / else / for / while
            lines.forEach((line, idx) => {
                const clean = line.trim();
                if (/^(def|if|elif|else|for|while)\b/.test(clean) && !clean.startsWith('#') && !clean.endsWith(':')) {
                    tips.push(`Quick catch on **line ${idx + 1}**! In Python, lines starting with \`def\`, \`if\`, \`else\`, or \`for\` always end with a colon \`:\`—that tells Python "hey, an indented block is coming next!"`);
                }
            });

            // Unindented return inside calculate_hp or functions
            if (/def\s+[a-zA-Z_]+\([^)]*\):[\s\S]*\nreturn\b/.test(code)) {
                tips.push(`Aha! Look at your \`return\` line—it starts right at the left edge without spaces. Python uses **indentation (4 spaces)** to know which lines belong *inside* a function. Push \`return\` 4 spaces to the right and it'll snap right into place!`);
            }

            // Using .push() in Python
            if (/\.push\(/.test(code)) {
                tips.push(`Ooh, good instinct, wrong language 😅! In **JavaScript** lists use \`.push()\`, while in **Python** lists use \`.append(item)\`. Swap \`.push\` for \`.append\`!`);
            }

            // Using === in Python
            if (/===/.test(code)) {
                tips.push(`Small syntax note: \`===\` is a JavaScript operator. In Python, just two equals signs (\`==\`) checks if two values match!`);
            }

            // Loops quest check: range(1, count) instead of count + 1
            if (questId === 'loops' && /range\(\s*1\s*,\s*count\s*\)/.test(code)) {
                tips.push(`You're *so* close on that loop! One tricky Python quirk: \`range(1, count)\` stops **just before** \`count\`. So \`range(1, 5)\` only counts \`1, 2, 3, 4\`. Change it to \`range(1, count + 1)\` so the final lap gets included!`);
            }
        } else {
            // JavaScript checks
            const openBraces = (code.match(/\{/g) || []).length;
            const closeBraces = (code.match(/\}/g) || []).length;
            if (openBraces > closeBraces) {
                tips.push(`Hold on—I counted **${openBraces} opening \`{\`** braces but only **${closeBraces} closing \`}\`** braces! Every \`{\` needs a matching \`}\` partner at the end of its block.`);
            } else if (closeBraces > openBraces) {
                tips.push(`Looks like there's an extra closing \`}\` somewhere! Count your \`{\` and \`}\` pairs from top to bottom so they match cleanly.`);
            }

            if (/\.append\(/.test(code)) {
                tips.push(`Tiny mix-up between languages! Python uses \`.append()\`, whereas **JavaScript** arrays use \`.push(item)\`.`);
            }

            if (questId === 'loops' && /i\s*<\s*count\b/.test(code) && !/i\s*<=\s*count\b/.test(code)) {
                tips.push(`Watch that loop boundary! With \`i < count\`, if \`count\` is \`5\`, the loop stops at \`4\`. Using \`i <= count\` lets it finish the 5th lap too!`);
            }
        }

        if (/def\s+|function\s+/.test(code) && !/\breturn\b/.test(code)) {
            tips.push(`Heads up! You defined a function, but I don't see a \`return\` keyword inside it. Printing only shows output on screen—\`return\` actually hands the value back to the caller/tests!`);
        }

        if (/\/\s*len\(|\/\s*[a-zA-Z_]+\.length/.test(code) && !/if\s+not\s+|==\s*0|===?\s*0|length\s*===?\s*0/.test(code)) {
            tips.push(`Quick edge-case tip: dividing by list length crashes or returns \`NaN\`/\`Infinity\` if the list is empty \`[]\`. Add an early \`if\` check for length \`0\`!`);
        }

        if (lastError) {
            tips.push(`Your terminal also flagged: \`${lastError}\`. Usually that just means a typo, missing bracket, or unquoted text!`);
        }

        if (tips.length > 0) {
            return {
                mood: 'helpful',
                text: `Alright, let's peek at your ${lang === 'python' ? 'Python' : 'JavaScript'} code together! 👀\n\n${tips.join('\n\n')}\n\nTry tweaking that and hit **Run Code**—you've totally got this!`
            };
        }

        return {
            mood: 'proud',
            text: `I just read through your code for **${questTitle || mode}** and the syntax actually looks clean! ✨\n\nIf a test is still red, double-check two tiny details:\n• Exact variable or function **spelling** (e.g., \`${lang === 'python' ? 'pet_name' : 'petName'}\`)\n• Whether your function uses **\`return\`** instead of only printing!\n\nWant me to walk through how this concept works step by step?`
        };
    }

    /**
     * Generate a warm, conversational, human-style answer to any user doubt
     */
    static replyToDoubt(rawQuestion, stateCtx = {}) {
        const q = (rawQuestion || '').trim();
        const lower = q.toLowerCase();
        const {
            userName = 'friend',
            petName = 'Pyra',
            activeLang = 'python',
            activeMode = 'quests',
            quest = null,
            bug = null,
            userCode = '',
            lastTopic = null,
            terminalStatus = 'idle',
            terminalOutput = ''
        } = stateCtx;

        const isPy = activeLang === 'python';
        const topicFallback = quest ? quest.id : (lastTopic || 'variables');

        // 1. Check my code / what's wrong / why failing
        if (
            lower.includes('check my code') ||
            lower.includes('wrong') ||
            lower.includes('failing') ||
            lower.includes('not working') ||
            lower.includes('debug') ||
            lower.includes('fix') ||
            (lower.includes('why') && (lower.includes('error') || lower.includes('fail') || lower.includes('red')))
        ) {
            const errLine = terminalStatus === 'error'
                ? (terminalOutput.split('\n').find(l => l.includes('Error') || l.includes('FAIL')) || '')
                : '';
            const analysis = this.analyzeUserCode(userCode, activeLang, {
                questId: quest ? quest.id : '',
                mode: activeMode,
                questTitle: quest ? quest.title : (bug ? bug.title : 'Sandbox'),
                petName,
                lastError: errLine
            });
            return { topic: topicFallback, reply: analysis.text };
        }

        // 2. Greetings / friendly small talk
        if (/^(hi|hey|hello|yo|sup|hola|good morning|good evening)\b/.test(lower)) {
            return {
                topic: topicFallback,
                reply: `Hey ${userName}! 👋 Great to code with you and **${petName}** today!\n\nWhenever a concept feels fuzzy—whether it's variables, loops, functions, or a weird error—just ask me in plain words like you're texting a friend. What's on your mind right now?`
            };
        }

        if (lower.includes('thank') || lower.includes('got it') || lower.includes('makes sense') || lower.includes('awesome')) {
            return {
                topic: topicFallback,
                reply: `Anytime, ${userName}! 🎉 That lightbulb moment when code finally clicks is the best feeling ever. Give **${petName}** a quick high-five and try running your code—I'm right here if another question pops up!`
            };
        }

        // 3. Follow-up requests ("show me an example", "explain simpler", "step by step")
        if (lower.includes('example') || lower.includes('show me')) {
            return this._getTopicExample(lastTopic || topicFallback, activeLang, petName);
        }

        if (lower.includes('step') || lower.includes('simpler') || lower.includes('confused') || lower.includes('still don') || lower.includes('explain this topic')) {
            const target = this._detectTopic(lower) || lastTopic || topicFallback;
            return this._getDeepExplanation(target, activeLang, userName, petName, true);
        }

        // 4. Specific Topic Detection
        const detected = this._detectTopic(lower);
        if (detected) {
            return this._getDeepExplanation(detected, activeLang, userName, petName, false);
        }

        // 5. Contextual quest/bug guidance if question is general ("help", "hint", "what do i do")
        if (activeMode === 'quests' && quest) {
            return {
                topic: quest.id,
                reply: `Let's tackle **${quest.title}** together! Here's the friend-version of what this quest is asking:\n\n1. **The Big Idea:** ${quest.analogy}\n2. **Your Goal:** ${quest[activeLang].aiHint}\n\nWant me to explain **${quest.topic}** from scratch, or should I **check your code** right now?`
            };
        }

        if (activeMode === 'clinic' && bug) {
            return {
                topic: 'bugs',
                reply: `Let's put on our bug-doctor glasses 🩺 for **${bug.title}**!\n\n${bug[activeLang].fixHint}\n\nThink of debugging like reading a recipe to see which step got skipped. Click **"Check my code"** if you want me to point right at the tricky line!`
            };
        }

        return {
            topic: topicFallback,
            reply: `Good question! Right now you're in **${isPy ? 'Python' : 'JavaScript'} ${activeMode === 'sandbox' ? 'Sandbox' : 'Practice'}**.\n\nIf you tell me which part feels confusing—like *"What does \`return\` do?"*, *"Explain loops like I'm 10"*, or *"Check my code"*—I'll break it down clearly with an everyday example! 😊`
        };
    }

    static _detectTopic(lower) {
        if (lower.includes('variable') || lower.includes('const') || lower.includes('let') || lower.includes('pet_name') || lower.includes('petname')) return 'variables';
        if (lower.includes('if') || lower.includes('else') || lower.includes('condition') || lower.includes('boolean') || lower.includes('>=') || lower.includes('==')) return 'conditionals';
        if (lower.includes('loop') || lower.includes('for ') || lower.includes('while') || lower.includes('range') || lower.includes('i++') || lower.includes('lap')) return 'loops';
        if (lower.includes('array') || lower.includes('list') || lower.includes('append') || lower.includes('push') || lower.includes('index') || lower.includes('inventory')) return 'arrays';
        if (lower.includes('dict') || lower.includes('object') || lower.includes('key') || lower.includes('profile') || lower.includes('stats')) return 'objects';
        if (lower.includes('recurs') || lower.includes('factorial') || lower.includes('base case')) return 'recursion';
        if (lower.includes('filter') || lower.includes('squad') || lower.includes('sort') || lower.includes('threshold')) return 'filtering';
        if (lower.includes('function') || lower.includes('def ') || lower.includes('return') || lower.includes('parameter') || lower.includes('argument')) return 'functions';
        if (lower.includes('indent') || lower.includes('brace') || lower.includes('bug') || lower.includes('error') || lower.includes('syntax')) return 'bugs';
        if (lower.includes('print') || lower.includes('console.log') || lower.includes('string') || lower.includes('quote') || lower.includes('cipher') || lower.includes('upper')) return 'strings';
        return null;
    }

    static _getDeepExplanation(topic, lang, userName, petName, extraSimple = false) {
        const isPy = lang === 'python';

        const library = {
            variables: {
                simple: `Okay, imagine you have moving boxes in your room and you stick a name tag on each box 📦.\n\nIn code, a **variable** is just that labeled box!\n• The **label** is the variable name (like \`${isPy ? 'pet_name' : 'petName'}\` or \`level\`).\n• The **stuff inside** is the value (like \`"${petName}"\` or \`1\`).\n\nSo when you write:\n\`${isPy ? `level = 1` : `let level = 1;`}\`\nYou're telling the computer: *"Hey, remember that \`level\` holds the number \`1\`!"*\n\nQuick rule of thumb: put **quotes** around words (\`"${petName}"\`), and **no quotes** around numbers (\`1\`) so you can still do math with them!`,
                full: `Great question, ${userName}! Let's make **variables** super intuitive.\n\nThink of your computer's memory like a wall of labeled lockers 🗄️:\n• **Name on the locker:** \`${isPy ? 'pet_name' : 'petName'}\`\n• **Stored inside:** \`"${petName}"\`\n\nWhenever you type \`${isPy ? 'print(pet_name)' : 'console.log(petName)'}\`, the computer runs over to that locker, peeks inside, and reads out \`${petName}\`!\n\nWhy do we use \`"\` quotes for names like \`"${petName}"\` but NOT for \`level = 1\`?\n• \`"1"\` with quotes = text (like a house number on a letter).\n• \`1\` without quotes = a real number you can level up with \`level + 1\`!`
            },
            conditionals: {
                simple: `Think of **if / else** like a smart traffic light 🚦!\n\nYou ask one Yes/No question:\n• **IF** the answer is Yes (\`hp >= 50\` is true) ➔ run the first block (\`return "happy"\`).\n• **ELSE** (meaning it was No) ➔ run the backup block (\`return "needs_rest"\`).\n\nIt's literally just teaching **${petName}** to choose between two paths!`,
                full: `**Conditionals (\`if\` / \`else\`)** are how code makes decisions—just like checking the weather before leaving home ☔:\n\n1. **Condition check:** \`hp >= 50\` asks *"Is health at least 50?"*\n2. **True branch (\`if\`):** If yes, the computer enters the first indented/\`{ }\` block and returns \`"happy"\`.\n3. **Fallback branch (\`else\`):** If no, it skips straight to \`else\` and returns \`"needs_rest"\`.\n\n${isPy ? 'Watch out in Python: both `if` and `else` lines MUST end with `:` and indent the next line!' : 'In JavaScript, wrap the condition in `( )` and each branch in `{ }`.'}`
            },
            loops: {
                simple: `Imagine doing 5 push-ups 💪—instead of writing *"do push-up"* 5 separate times, a **loop** says *"repeat this action 5 times!"*\n\nIn your quest, the variable \`i\` is just a lap counter:\n• Lap 1: \`i = 1\` ➔ add 1\n• Lap 2: \`i = 2\` ➔ add 2\n...up to \`count\`!\n\nThat's why \`total += i\` slowly adds up \`1 + 2 + 3 + 4 + 5 = 15\`!`,
                full: `Loops save us from copy-pasting the same line a hundred times! Here's how to trace a loop in your head like a pro 🔄:\n\n1. Start with a score bucket: \`${isPy ? 'total = 0' : 'let total = 0;'}\`\n2. Run the counter \`i\` from \`1\` up to \`count\`:\n   ${isPy ? '`for i in range(1, count + 1):`' : '`for (let i = 1; i <= count; i++)`'}\n3. On every lap, drop \`i\` into the bucket: \`total += i\`\n\n${isPy ? 'Heads up: Python `range(a, b)` stops **before** `b`, which is why we write `count + 1`!' : 'Notice `i <= count` includes `count` itself—if you wrote `<`, it would stop one lap early!'}`
            },
            arrays: {
                simple: `An **${isPy ? 'list' : 'array'}** is just a shopping basket 🧺 that holds multiple items in order!\n\nInstead of making \`item1\`, \`item2\`, \`item3\`, you put them all inside square brackets \`[ ... ]\`:\n\`["Star Berry", "Mana Crystal"]\`\n\nAnd to drop a new snack at the end of the basket, use \`${isPy ? 'inventory.append(item)' : 'inventory.push(item)'}\`!`,
                full: `**${isPy ? 'Lists' : 'Arrays'}** keep multiple values neatly lined up in numbered slots (starting at index **0**!).\n\n• \`inventory[0]\` ➔ \`"Star Berry"\`\n• \`inventory[1]\` ➔ \`"Mana Crystal"\`\n\nTo add a brand-new item to the back of the line, call:\n\`${isPy ? 'inventory.append(item)' : 'inventory.push(item)'}\`\n\nAnd don't forget to \`return inventory\` at the end of your function so the caller gets the updated list back!`
            },
            objects: {
                simple: `Think of a **${isPy ? 'dictionary' : 'object'}** like a mini RPG character sheet 📄!\n\nInstead of remembering slot numbers \`0, 1, 2\`, each trait gets a readable **key**:\n\`{ name: "${petName}", power: 40 }\`\n\nGrab a stat anytime with \`${isPy ? 'stats["power"]' : 'stats.power'}\`!`,
                full: `**${isPy ? 'Dictionaries' : 'Objects'}** map meaningful string keys to values in O(1) instant lookup time.\n\n• Read a stat: \`${isPy ? 'stats["power"]' : 'stats.power'}\`\n• Update a stat: \`${isPy ? 'stats["power"] += boost' : 'stats.power += boost;'}\`\n\nAlways mutate or return the updated \`${isPy ? 'dict' : 'object'}\` cleanly inside helper functions!`
            },
            recursion: {
                simple: `**Recursion** is when a function solves a big problem by solving one slightly smaller piece and calling itself 🔄—like climbing stairs one step at a time until you hit step 1 (**the base case**)!`,
                full: `Every recursive function needs **two essential parts** or it loops forever:\n1. **Base case:** When input hits \`<= 1\`, immediately \`return 1\` and stop recursing.\n2. **Recursive step:** Shrink the problem (\`n * factorial(n - 1)\`) so each call marches closer to the base case.`
            },
            filtering: {
                simple: `**Filtering** is like a bouncer checking passes at the door 🪪: check each item in your list against a rule (\`score >= min_score\`), and keep only the winners in a fresh list!`,
                full: `Filtering turns raw lists into targeted subsets cleanly:\n${isPy ? '• Start with `ready = []`, loop `for s in scores:`, and `ready.append(s)` when `s >= threshold`.' : '• Use `scores.filter(s => s >= threshold)` (or a `for` loop) to collect only qualifying scores!'}\n\nNotice it never deletes items from the original input unless you overwrite it.`
            },
            functions: {
                simple: `Think of a **function** like a **magic vending machine** 🥤!\n\n1. You give it an input (called a **parameter**, like \`hp\`).\n2. It does some work inside.\n3. **\`return\`** is the chute that hands the answer back out to you!\n\nIf you forget \`return\`, the machine does the work quietly and hands back nothing (\`${isPy ? 'None' : 'undefined'}\`)!`,
                full: `Let's clear up the #1 beginner mystery: **\`return\` vs \`${isPy ? 'print' : 'console.log'}\`**!\n\n• **\`${isPy ? 'print()' : 'console.log()'}\`** only displays text on your screen for humans to read—your program can't reuse it.\n• **\`return\`** actually hands the result back to whoever called the function so tests (and other code!) can check or store it.\n\nSo inside functions like \`${isPy ? 'check_mood(hp)' : 'checkMood(hp)'}\`, always use \`return\` to send back your answer!`
            },
            bugs: {
                simple: `Every developer hits bugs daily—seriously, even senior engineers! 🛠️\n\nMost beginner bugs come down to 3 sneaky culprits:\n1. **Indentation / Braces:** ${isPy ? 'Is every line inside your function indented 4 spaces?' : 'Did every `{` get a closing `}`?'}\n2. **Typos / Case:** \`petName\` vs \`petname\` are completely different to a computer.\n3. **Missing Quotes or Colons:** Text needs \`"quotes"\`!`,
                full: `Debugging is just detective work 🔍! When code breaks, check these in order:\n\n• **Line above the error:** Often the mistake (like a missing \`)\` or \`:\`) is right *before* the line the terminal complains about.\n• **Spacing / Blocks:** ${isPy ? 'Python relies on consistent indentation—4 spaces inside `def`, `if`, and loops.' : 'JavaScript relies on `{ ... }` curly braces to group code blocks.'}\n• **Click "Check my code"** above and I'll scan your current editor lines directly for you!`
            },
            strings: {
                simple: `A **string** is just computer-speak for plain text wrapped inside quotes—like \`"${petName}"\` or \`"happy"\`! 💬\n\nYou can shout in uppercase with \`${isPy ? 'text.upper()' : 'text.toUpperCase()'}\`, or measure length with \`${isPy ? 'len(text)' : 'text.length'}\`!`,
                full: `**Strings** represent words, sentences, or secret runes wrapped in \`"double quotes"\` or \`'single quotes'\`.\n\nCommon transformations:\n• **Uppercase:** \`${isPy ? 'word.upper()' : 'word.toUpperCase()'}\`\n• **Length:** \`${isPy ? 'len(word)' : 'word.length'}\`\n• **Clean spaces:** \`${isPy ? 'word.strip()' : 'word.trim()'}\`!`
            }
        };

        const entry = library[topic] || library.variables;
        return {
            topic,
            reply: extraSimple ? entry.simple : entry.full
        };
    }

    static _getTopicExample(topic, lang, petName) {
        const isPy = lang === 'python';
        const examples = {
            variables: isPy
                ? `Here's a clean mini example for **Variables** in Python:\n\`\`\`\npet_name = "${petName}"\nlevel = 1\nprint(pet_name, level)\n\`\`\`\nNotice \`"${petName}"\` has quotes (text), while \`1\` has no quotes (number)!`
                : `Here's a clean mini example for **Variables** in JavaScript:\n\`\`\`\nconst petName = "${petName}";\nlet level = 1;\nconsole.log(petName, level);\n\`\`\`\n\`const\` locks values that don't change, and \`let\` lets values grow later!`,
            conditionals: isPy
                ? `Here's how **if / else** looks in Python:\n\`\`\`\ndef check_mood(hp):\n    if hp >= 50:\n        return "happy"\n    else:\n        return "needs_rest"\n\`\`\`\nSee how both \`return\` lines sit 4 spaces inside their blocks!`
                : `Here's how **if / else** looks in JavaScript:\n\`\`\`\nfunction checkMood(hp) {\n    if (hp >= 50) {\n        return "happy";\n    } else {\n        return "needs_rest";\n    }\n}\n\`\`\``,
            loops: isPy
                ? `Trace this tiny **loop** in Python:\n\`\`\`\ndef train_laps(count):\n    total = 0\n    for i in range(1, count + 1):\n        total += i\n    return total\n\`\`\`\nIf \`count\` is \`3\`, it adds \`1 + 2 + 3\` and returns \`6\`!`
                : `Trace this tiny **loop** in JavaScript:\n\`\`\`\nfunction trainLaps(count) {\n    let total = 0;\n    for (let i = 1; i <= count; i++) {\n        total += i;\n    }\n    return total;\n}\n\`\`\``,
            arrays: isPy
                ? `Here's adding to a **list** in Python:\n\`\`\`\ninventory = ["Star Berry", "Mana Crystal"]\ndef add_item(item):\n    inventory.append(item)\n    return inventory\n\`\`\``
                : `Here's adding to an **array** in JavaScript:\n\`\`\`\nlet inventory = ["Star Berry", "Mana Crystal"];\nfunction addItem(item) {\n    inventory.push(item);\n    return inventory;\n}\n\`\`\``,
            objects: isPy
                ? `Updating a **dictionary** stat in Python:\n\`\`\`\ndef buff_power(stats, boost):\n    stats["power"] = stats["power"] + boost\n    return stats\n\`\`\``
                : `Updating an **object** stat in JavaScript:\n\`\`\`\nfunction buffPower(stats, boost) {\n    stats.power += boost;\n    return stats;\n}\n\`\`\``,
            recursion: isPy
                ? `Clean recursive **factorial** in Python:\n\`\`\`\ndef factorial(n):\n    if n <= 1:\n        return 1\n    return n * factorial(n - 1)\n\`\`\``
                : `Clean recursive **factorial** in JavaScript:\n\`\`\`\nfunction factorial(n) {\n    if (n <= 1) return 1;\n    return n * factorial(n - 1);\n}\n\`\`\``,
            filtering: isPy
                ? `Filtering scores in Python:\n\`\`\`\ndef elite_squad(scores, minimum):\n    ready = []\n    for s in scores:\n        if s >= minimum:\n            ready.append(s)\n    return ready\n\`\`\``
                : `Filtering scores in JavaScript:\n\`\`\`\nfunction eliteSquad(scores, minimum) {\n    return scores.filter(s => s >= minimum);\n}\n\`\`\``,
            strings: isPy
                ? `Formatting a rune message in Python:\n\`\`\`\ndef format_shout(msg):\n    return msg.strip().upper() + "!"\n\`\`\``
                : `Formatting a rune message in JavaScript:\n\`\`\`\nfunction formatShout(msg) {\n    return msg.trim().toUpperCase() + "!";\n}\n\`\`\``,
            functions: isPy
                ? `Here's a clean function with **return**:\n\`\`\`\ndef calculate_hp(current, healing):\n    total = current + healing\n    return total\n\`\`\``
                : `Here's a clean function with **return**:\n\`\`\`\nfunction calculateHp(current, healing) {\n    let total = current + healing;\n    return total;\n}\n\`\`\``
        };

        return {
            topic,
            reply: (examples[topic] || examples.variables) + `\n\nWant me to walk through how each line runs?`
        };
    }
}

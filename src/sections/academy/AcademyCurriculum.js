/* ==========================================================================
   ByteBuddy - Academy Curriculum Expansion & Deep Learning Metadata
   Expands every track to 15 structured modules (5 Basic, 5 Intermediate, 5 Advanced)
   with multi-example sandboxes, expected outputs, key takeaways, and pitfalls.
   ========================================================================== */

export const ACADEMY_EXTRA_MODULES = {
    python: [
        {
            id: "py_1_4",
            level: 1,
            levelName: "Basic Foundations",
            title: "Strings, Slicing & F-Strings",
            icon: "fa-solid fa-quote-right",
            duration: "5 min",
            tags: ["Strings", "Formatting"],
            concept: "Strings in Python are sequences of characters wrapped in single or double quotes. Python provides formatted string literals (`f\"...\"`) to embed variables cleanly, slicing (`text[start:end]`) to extract substrings, and helpful built-in methods like `.strip()`, `.lower()`, and `.replace()`.",
            analogy: "Think of an f-string like a fill-in-the-blank greeting card: Python automatically drops live variable values right inside the `{curly_braces}` before mailing it to `print()`.",
            example: "hero = '  Pyra  '\nclean = hero.strip().upper()\nlevel = 4\nprint(f'Hero: {clean} | Lv.{level}')\nprint(clean[0:2])",
            output: "Hero: PYRA | Lv.4\nPY",
            examples: [
                {
                    label: "Core Syntax: F-Strings & Methods",
                    code: "hero = '  Pyra  '\nclean = hero.strip().upper()\nlevel = 4\nprint(f'Hero: {clean} | Lv.{level}')",
                    output: "Hero: PYRA | Lv.4"
                },
                {
                    label: "Real-World Pattern: Slicing & Email Normalize",
                    code: "raw_email = '  Devang@ByteBuddy.DEV '\nclean_email = raw_email.strip().lower()\ndomain = clean_email.split('@')[1]\nprint(f'Domain: {domain}')",
                    output: "Domain: bytebuddy.dev"
                }
            ],
            keyPoints: [
                "Strings are immutable: `.strip()` and `.upper()` return a new string rather than mutating the original.",
                "Use `f'Score: {xp * 2}'` for clean, readable interpolation instead of `+ str(...)` concatenation.",
                "Slice indices use `[start:stop]` where `stop` is excluded (`'Byte'[0:2]` -> `'By'`)."
            ],
            pitfall: "Forgetting the `f` prefix before the opening quote prints `{variable}` literally instead of evaluating its value!",
            question: "What does `'ByteBuddy'[0:4]` evaluate to in Python?",
            options: ["'ByteB'", "'Byte'", "'yteB'", "'Bud'"],
            answer: 1,
            hint: "Python slicing starts at index 0 and stops just BEFORE index 4 (indices 0, 1, 2, 3)."
        },
        {
            id: "py_1_5",
            level: 1,
            levelName: "Basic Foundations",
            title: "Type Casting & Safe Arithmetic",
            icon: "fa-solid fa-calculator",
            duration: "5 min",
            tags: ["Types", "Casting"],
            concept: "Because user input (`input()`) always arrives as a string (`str`), real programs frequently convert between types using constructors like `int()`, `float()`, `str()`, and `bool()`. Python also offers exact float division (`/`), floor integer division (`//`), modulo remainder (`%`), and exponentiation (`**`).",
            analogy: "Type casting is like converting currency at a border: `'50'` as text looks like a number to humans, so `int('50')` stamps it into real math currency the CPU can add or multiply.",
            example: "raw_xp = '120'\nbonus = 30\ntotal = int(raw_xp) + bonus\nprint('Total XP:', total)\nprint('Whole levels (// 50):', total // 50)",
            output: "Total XP: 150\nWhole levels (// 50): 3",
            examples: [
                {
                    label: "Core Syntax: Explicit Type Casting",
                    code: "raw_xp = '120'\ntotal = int(raw_xp) + 30\nprint(type(total), total)",
                    output: "<class 'int'> 150"
                },
                {
                    label: "Real-World Pattern: Division vs Floor & Modulo",
                    code: "coins = 17\npets = 5\nprint('Exact:', coins / pets)\nprint('Each gets:', coins // pets, 'Leftover:', coins % pets)",
                    output: "Exact: 3.4\nEach gets: 3 Leftover: 2"
                }
            ],
            keyPoints: [
                "`/` always returns a `float` (e.g. `10 / 2 == 5.0`), whereas `//` performs floor division.",
                "The modulo operator `%` gives the remainder—ideal for checking `n % 2 == 0` (even numbers).",
                "`bool(value)` returns `False` for `0`, `''`, `[]`, and `None`, and `True` for non-empty values."
            ],
            pitfall: "Trying `'Score: ' + 100` raises a `TypeError` in Python; convert with `str(100)` or use an f-string `f'Score: {100}'`.",
            question: "Which Python operator gives you the whole-number quotient without any decimal remainder (e.g., `17 __ 5 == 3`)?",
            options: ["%", "//", "/", "**"],
            answer: 1,
            hint: "It uses two forward slashes for integer floor division."
        },
        {
            id: "py_2_4",
            level: 2,
            levelName: "Intermediate Logic",
            title: "Dictionaries & Unique Sets",
            icon: "fa-solid fa-key",
            duration: "6 min",
            tags: ["Data Structures", "Hash Maps"],
            concept: "Dictionaries (`dict`) store key-value pairs for instant O(1) lookups using curly braces `{key: value}` and safe `.get(key, default)` retrieval. Sets (`set`) store unordered collections of unique elements, automatically deduplicating entries and supporting mathematical union/intersection.",
            analogy: "A list is a numbered backpack, while a dictionary is a labeled contact book—look up `'Kitsu'` directly without scanning every slot from 0 onward.",
            example: "stats = {'name': 'Kitsu', 'mood': 95}\nprint(stats.get('bond', 0))\nbadges = {'loop', 'array', 'loop'}\nprint(len(badges))",
            output: "0\n2",
            examples: [
                {
                    label: "Core Syntax: Safe Dictionary Lookups",
                    code: "pet = {'name': 'Lumina', 'stage': 2}\npet['xp'] = 240\nfor key, val in pet.items():\n    print(f'{key}: {val}')",
                    output: "name: Lumina\nstage: 2\nxp: 240"
                },
                {
                    label: "Real-World Pattern: Fast Frequency & Deduplication",
                    code: "tags = ['python', 'ai', 'python', 'web']\nunique_tags = set(tags)\nprint('Unique count:', len(unique_tags))",
                    output: "Unique count: 3"
                }
            ],
            keyPoints: [
                "Use `dict.get('key', fallback)` to avoid crashing with a `KeyError` when a key is absent.",
                "Create an empty set with `set()`, never `{}` (which creates an empty dictionary).",
                "Dictionary keys must be immutable types such as strings, numbers, or tuples."
            ],
            pitfall: "Writing `empty = {}` creates an empty `dict`, NOT an empty `set`.",
            question: "How do you safely read key `'rank'` from dictionary `player` so it returns `'Bronze'` instead of throwing a KeyError if missing?",
            options: ["player['rank']", "player.find('rank', 'Bronze')", "player.get('rank', 'Bronze')", "player.fetch('rank')"],
            answer: 2,
            hint: "Dictionaries expose a `.get(key, default)` helper method."
        },
        {
            id: "py_2_5",
            level: 2,
            levelName: "Intermediate Logic",
            title: "List Comprehensions & Lambdas",
            icon: "fa-solid fa-bolt",
            duration: "6 min",
            tags: ["Pythonic", "Functional"],
            concept: "List comprehensions condense multi-line `for` loops into a clean, fast expression: `[transform for item in iterable if condition]`. Paired with anonymous `lambda` functions inside `sorted(items, key=...)`, they let Python express data transformations concisely.",
            analogy: "Instead of setting up an empty bowl, picking apples one by one, slicing them, and dropping them in over 4 lines, a comprehension is a single assembly rule: `[slice(a) for a in basket if a.ripe]`.",
            example: "nums = [1, 2, 3, 4, 5]\nsquares_even = [n * n for n in nums if n % 2 == 0]\nprint(squares_even)",
            output: "[4, 16]",
            examples: [
                {
                    label: "Core Syntax: Filtered Comprehension",
                    code: "scores = [45, 82, 91, 60]\npassed = [s for s in scores if s >= 70]\nprint(passed)",
                    output: "[82, 91]"
                },
                {
                    label: "Real-World Pattern: Custom Sorting with Lambda",
                    code: "pets = [('Pyra', 4), ('Lumina', 7), ('Kitsu', 2)]\nranked = sorted(pets, key=lambda p: p[1], reverse=True)\nprint(ranked[0])",
                    output: "('Lumina', 7)"
                }
            ],
            keyPoints: [
                "Comprehensions work for lists `[x for x in ...]`, sets `{x for x in ...}`, and dicts `{k: v for k, v in ...}`.",
                "Use `sorted(list, key=lambda item: item['xp'])` for custom multi-field sorting.",
                "Keep comprehensions to 1–2 simple clauses; if nested deeply, prefer a clear `for` loop for readability."
            ],
            pitfall: "Nesting 3+ loops inside one comprehension makes code hard to read and debug—clarity beats brevity.",
            question: "What does `[x * 10 for x in [1, 2, 3] if x > 1]` produce?",
            options: ["[10, 20, 30]", "[20, 30]", "[2, 3]", "[10]"],
            answer: 1,
            hint: "Only values greater than 1 (`2` and `3`) pass the `if` filter before being multiplied by 10."
        },
        {
            id: "py_3_4",
            level: 3,
            levelName: "Advanced Engineering",
            title: "Decorators & Lazy Generators",
            icon: "fa-solid fa-layer-group",
            duration: "7 min",
            tags: ["Architecture", "Memory"],
            concept: "A Generator (`yield`) produces values one at a time on demand rather than allocating a huge list in memory—ideal for streaming large datasets. A Decorator (`@wrapper`) wraps an existing function to add cross-cutting behavior like timing, logging, or permission checks cleanly.",
            analogy: "A generator is like a playlist streaming songs one track at a time instead of downloading 10,000 MP3s upfront; a decorator is like adding an automatic timestamp stamp onto any document passing through a printer.",
            example: "def countdown(n):\n    while n > 0:\n        yield n\n        n -= 1\n\nprint(list(countdown(3)))",
            output: "[3, 2, 1]",
            examples: [
                {
                    label: "Core Syntax: Memory-Light Generator",
                    code: "def gen_ids(limit):\n    for i in range(1, limit + 1):\n        yield f'ID-{i}'\n\nfor uid in gen_ids(3):\n    print(uid)",
                    output: "ID-1\nID-2\nID-3"
                },
                {
                    label: "Real-World Pattern: Logger Decorator",
                    code: "def log_call(fn):\n    def wrapper(*args):\n        print('Running:', fn.__name__)\n        return fn(*args)\n    return wrapper\n\n@log_call\ndef train(): return 'Level Up!'\nprint(train())",
                    output: "Running: train\nLevel Up!"
                }
            ],
            keyPoints: [
                "`yield` pauses the function and saves its local state until the next `next()` call or loop step.",
                "Generator expressions `(x * x for x in range(1000000))` consume O(1) constant memory.",
                "`@my_decorator` above `def fn()` is syntactic sugar for `fn = my_decorator(fn)`."
            ],
            pitfall: "A generator is exhausted after one full pass—iterating over the same generator variable a second time yields nothing.",
            question: "Which Python keyword pauses a generator function and returns the next value lazily without terminating its state?",
            options: ["return", "yield", "pause", "await"],
            answer: 1,
            hint: "Instead of `return`, generators use a 5-letter verb meaning to produce or give forth."
        },
        {
            id: "py_3_5",
            level: 3,
            levelName: "Advanced Engineering",
            title: "Context Managers, JSON & Files",
            icon: "fa-solid fa-file-code",
            duration: "7 min",
            tags: ["I/O", "Engineering"],
            concept: "Production Python uses `with open(...)` Context Managers to guarantee files or network sockets close cleanly even when exceptions occur. Combined with the standard `json` module (`json.dumps` / `json.loads`), applications serialize configuration and state reliably.",
            analogy: "A `with` context manager is like an automatic hotel door closer: even if you drop your luggage in the hallway (an error happens), the lock always clicks shut cleanly behind you.",
            example: "import json\npayload = {'companion': 'Solara', 'stage': 3}\nraw = json.dumps(payload)\nprint(raw)\nrestored = json.loads(raw)\nprint(restored['companion'])",
            output: "{\"companion\": \"Solara\", \"stage\": 3}\nSolara",
            examples: [
                {
                    label: "Core Syntax: Safe Context Manager",
                    code: "# Safely opens & guarantees closing\nwith open('save.txt', 'w', encoding='utf-8') as f:\n    f.write('XP=500')\nprint('File closed automatically:', f.closed)",
                    output: "File closed automatically: True"
                },
                {
                    label: "Real-World Pattern: JSON State Serialization",
                    code: "import json\ndata = {'streak': 7, 'badges': ['loop', 'oop']}\ntext = json.dumps(data)\nloaded = json.loads(text)\nprint(loaded['badges'][1])",
                    output: "oop"
                }
            ],
            keyPoints: [
                "Always pass `encoding='utf-8'` when reading/writing text files for cross-platform safety.",
                "`json.dumps()` serializes dicts to JSON strings; `json.loads()` parses JSON strings back to dicts.",
                "Never leave raw `open()` calls unclosed—always wrap resource acquisition inside `with`."
            ],
            pitfall: "Remember `json.dump` writes to a file object, while `json.dumps` (`s` = string) returns a formatted JSON string.",
            question: "Why should file operations in Python always use a `with open(...) as f:` context manager?",
            options: ["It compresses the file automatically", "It guarantees the file is properly closed even if an error happens", "It converts binary files to JSON", "It runs file I/O in parallel threads"],
            answer: 1,
            hint: "Context managers automate resource cleanup (`__exit__`) immediately when leaving the block."
        }
    ],
    javascript: [
        {
            id: "js_1_4",
            level: 1,
            levelName: "Basic Foundations",
            title: "Template Literals & Objects",
            icon: "fa-solid fa-brackets-curly",
            duration: "5 min",
            tags: ["Objects", "ES6"],
            concept: "JavaScript Objects store structured key-value properties inside curly braces `{ key: value }`. Combined with ES6 Template Literals (backticks `` `...` `` with `${expr}` interpolation), you can assemble dynamic UI messages and cleanly inspect nested properties.",
            analogy: "An Object is like a backpack with named pockets (`pet.name`, `pet.xp`), while backticks are magic labels that automatically evaluate `${pet.xp + 10}` inline.",
            example: "const pet = { name: 'Kitsu', stage: 2, bond: 80 };\nconsole.log(`${pet.name} (Stage ${pet.stage}) ready!`);\npet.bond += 15;\nconsole.log('Bond:', pet.bond);",
            output: "Kitsu (Stage 2) ready!\nBond: 95",
            examples: [
                {
                    label: "Core Syntax: Object Properties & Backticks",
                    code: "const card = { title: 'JS Loops', xp: 25 };\nconsole.log(`Quest: ${card.title} (+${card.xp} XP)`);",
                    output: "Quest: JS Loops (+25 XP)"
                },
                {
                    label: "Real-World Pattern: Dynamic Key & Methods",
                    code: "const companion = {\n  name: 'Pyra',\n  greet() { return `Roar! I am ${this.name}`; }\n};\nconsole.log(companion.greet());",
                    output: "Roar! I am Pyra"
                }
            ],
            keyPoints: [
                "Use dot notation (`obj.key`) when you know the property name statically, and bracket notation (`obj[dynamicKey]`) for computed keys.",
                "Template literals natively preserve multi-line formatting without `\\n` escapes.",
                "Strict equality `===` avoids unexpected coercion bugs unlike loose `==`."
            ],
            pitfall: "Using regular single quotes `'${name}'` instead of backticks `` `${name}` `` prints the raw `${name}` characters!",
            question: "Which quote characters must wrap a JavaScript template literal in order for `${expression}` interpolation to run?",
            options: ["Double quotes \" \"", "Single quotes ' '", "Backticks ` `", "Parentheses ( )"],
            answer: 2,
            hint: "It's the tilted quote key typically located above the Tab key (`~` / `` ` ``)."
        },
        {
            id: "js_1_5",
            level: 1,
            levelName: "Basic Foundations",
            title: "Destructuring & Default Params",
            icon: "fa-solid fa-box-archive",
            duration: "5 min",
            tags: ["ES6", "Clean Code"],
            concept: "Destructuring extracts properties from objects or elements from arrays into standalone variables in one readable statement. Combined with default function parameters (`(name = 'Friend') => ...`), functions stay resilient even when optional arguments are omitted.",
            analogy: "Instead of reaching into a toolbox three separate times (`box.hammer`, `box.wrench`, `box.saw`), destructuring lifts out `const { hammer, wrench } = box;` onto your workbench at once.",
            example: "const user = { name: 'Asha', streak: 9 };\nconst { name, streak, tier = 'Pro' } = user;\nconsole.log(name, streak, tier);",
            output: "Asha 9 Pro",
            examples: [
                {
                    label: "Core Syntax: Object & Array Destructuring",
                    code: "const [first, second] = ['Pyra', 'Zephyr', 'Solara'];\nconst { xp = 0 } = { xp: 150 };\nconsole.log(first, second, xp);",
                    output: "Pyra Zephyr 150"
                },
                {
                    label: "Real-World Pattern: Options Object with Defaults",
                    code: "function rewardPet({ xp = 10, moodBoost = 5 } = {}) {\n  return `+${xp} XP & +${moodBoost} Mood`;\n}\nconsole.log(rewardPet({ xp: 25 }));",
                    output: "+25 XP & +5 Mood"
                }
            ],
            keyPoints: [
                "Provide fallbacks inside destructuring (`const { role = 'student' } = user`) to handle missing keys safely.",
                "Rename extracted properties with `const { name: petName } = pet`.",
                "Supplying `= {}` after an options parameter prevents crashes when the caller passes zero arguments."
            ],
            pitfall: "Destructuring `undefined` or `null` (`const { id } = null`) throws a `TypeError` unless defaulted.",
            question: "What does `const { mood = 50, energy } = { energy: 90 };` assign to `mood`?",
            options: ["undefined", "null", "50", "Throws ReferenceError"],
            answer: 2,
            hint: "When `mood` is missing or `undefined` in the object, the destructuring default `= 50` kicks in."
        },
        {
            id: "js_2_4",
            level: 2,
            levelName: "Intermediate Logic",
            title: "Closures & Lexical Scope",
            icon: "fa-solid fa-vault",
            duration: "6 min",
            tags: ["Scope", "Closures"],
            concept: "A Closure is created when an inner function remembers and continues accessing variables from its outer lexical scope even after the outer function has finished returning. Closures power private state counters, event callbacks, and factory functions in JavaScript.",
            analogy: "Think of a closure like a backpack carried out of an office building: even after the outer function's door locks, the inner function still carries its remembered variables inside its private backpack.",
            example: "function createComboCounter() {\n  let combo = 0;\n  return () => ++combo;\n}\nconst hit = createComboCounter();\nconsole.log(hit(), hit(), hit());",
            output: "1 2 3",
            examples: [
                {
                    label: "Core Syntax: Private State Factory",
                    code: "function makeAdder(step) {\n  return (val) => val + step;\n}\nconst addTen = makeAdder(10);\nconsole.log(addTen(5), addTen(20));",
                    output: "15 30"
                },
                {
                    label: "Real-World Pattern: Encapsulated Energy Tracker",
                    code: "function petMeter(start) {\n  let energy = start;\n  return {\n    dash() { energy = Math.max(0, energy - 15); return energy; }\n  };\n}\nconst pyra = petMeter(100);\nconsole.log(pyra.dash());",
                    output: "85"
                }
            ],
            keyPoints: [
                "Closures keep private variables (`combo`, `energy`) safe from accidental external mutation.",
                "Functions declared with `let` inside `for` loops create a fresh lexical binding per iteration.",
                "Each invocation of the outer factory creates an independent closure instance."
            ],
            pitfall: "Using `var` inside an async `for` loop shares a single variable across all iterations, a classic pre-ES6 closure bug.",
            question: "What allows an inner JavaScript function to keep using `count` after its outer `counterFactory()` function has already returned?",
            options: ["Global hoisting", "Lexical closure", "JSON serialization", "Event bubbling"],
            answer: 1,
            hint: "An inner function bundled with its surrounding lexical scope is called a ___."
        },
        {
            id: "js_2_5",
            level: 2,
            levelName: "Intermediate Logic",
            title: "Spread, Rest & Optional Chaining",
            icon: "fa-solid fa-diagram-project",
            duration: "6 min",
            tags: ["Immutability", "Modern JS"],
            concept: "The Spread operator (`...`) expands iterables or clones objects immutably (`{ ...pet, level: 5 }`), whereas Rest parameters (`(...args)`) gather variable numbers of arguments into an array. Modern Optional Chaining (`?.`) and Nullish Coalescing (`??`) safely navigate nested API objects.",
            analogy: "Spread unpacks an envelope onto a table (`[...a, ...b]`); Optional Chaining (`user?.pet?.name`) checks whether each room door exists before stepping inside so you never crash into `Cannot read properties of undefined`.",
            example: "const base = { name: 'Zephyr', hp: 80 };\nconst buffed = { ...base, hp: 100 };\nconst missing = base?.clan?.title ?? 'Solo Coder';\nconsole.log(buffed.hp, missing);",
            output: "100 Solo Coder",
            examples: [
                {
                    label: "Core Syntax: Immutable Clone & Merge",
                    code: "const a = [1, 2];\nconst combined = [...a, 3, 4];\nconsole.log(combined);",
                    output: "[1, 2, 3, 4]"
                },
                {
                    label: "Real-World Pattern: Safe API Access with ?. & ??",
                    code: "const res = { stats: { score: 0 } };\nconst score = res?.stats?.score ?? 100;\nconst rank = res?.profile?.rank ?? 'Rookie';\nconsole.log(score, rank);",
                    output: "0 Rookie"
                }
            ],
            keyPoints: [
                "`??` only falls back for `null` or `undefined`—unlike `||`, it preserves valid `0`, `false`, or `''` values!",
                "Object spread performs a shallow copy; nested objects still share references unless spread deeper.",
                "Rest `(...nums)` must always be the final parameter in a function signature."
            ],
            pitfall: "Using `count || 10` when `count` is `0` accidentally replaces `0` with `10`; use `count ?? 10` instead.",
            question: "Why is `score ?? 10` safer than `score || 10` when `score` can validly be `0`?",
            options: ["`??` is faster at runtime", "`??` only triggers fallback on `null` or `undefined`, keeping `0` intact", "`||` throws an error on numbers", "`??` rounds floating point numbers"],
            answer: 1,
            hint: "Zero (`0`) is falsy in `||`, whereas Nullish Coalescing (`??`) only checks nullish (`null`/`undefined`)."
        },
        {
            id: "js_3_4",
            level: 3,
            levelName: "Advanced Engineering",
            title: "ES Modules & Clean Classes",
            icon: "fa-solid fa-cubes-stacked",
            duration: "7 min",
            tags: ["Architecture", "Modules"],
            concept: "Modern JavaScript applications organize code into ES Modules using `export` and `import`, enforcing strict mode and clean dependency graphs. Combined with ES6 `class` inheritance (`extends`, `super()`, `static`), teams structure scalable frontend and Node services cleanly.",
            analogy: "Modules are specialized workshop rooms that export finished tools (`export function ...`), rather than dumping every wrench and wire onto one messy global workbench.",
            example: "class Pet {\n  constructor(name) { this.name = name; }\n  static info() { return 'Mythic Engine v4'; }\n}\nclass Dragon extends Pet {\n  speak() { return `${this.name} breathes sparks!`; }\n}\nconsole.log(new Dragon('Pyra').speak());",
            output: "Pyra breathes sparks!",
            examples: [
                {
                    label: "Core Syntax: Subclass & super()",
                    code: "class Companion { constructor(n) { this.n = n; } }\nclass Phoenix extends Companion {\n  constructor(n) { super(n); this.rebirths = 1; }\n}\nconsole.log(new Phoenix('Solara').rebirths);",
                    output: "1"
                },
                {
                    label: "Real-World Pattern: Named Module Exports",
                    code: "// utils.js\nexport const clamp = (v, min, max) => Math.min(max, Math.max(min, v));\n// main.js: import { clamp } from './utils.js';\nconsole.log(clamp(120, 0, 100));",
                    output: "100"
                }
            ],
            keyPoints: [
                "In subclasses (`extends`), you must call `super(...)` before referencing `this` inside `constructor`.",
                "Named exports (`export function foo`) use curly braces on import (`import { foo }`), while `export default` does not.",
                "`static` methods live on the Class itself (`Pet.info()`), not on instances."
            ],
            pitfall: "Accessing `this.hp = 10` before calling `super()` in a subclass constructor causes an immediate `ReferenceError`.",
            question: "In an ES6 subclass extending a parent class, what must be called inside its `constructor()` before accessing `this`?",
            options: ["this.init()", "parent()", "super()", "prototype()"],
            answer: 2,
            hint: "It invokes the parent class constructor."
        },
        {
            id: "js_3_5",
            level: 3,
            levelName: "Advanced Engineering",
            title: "Event Loop, Debounce & Error Guard",
            icon: "fa-solid fa-gauge-high",
            duration: "7 min",
            tags: ["Performance", "Runtime"],
            concept: "JavaScript executes synchronously on a single Call Stack, while the Event Loop coordinates the Microtask Queue (`Promise.then`, `await`) ahead of the Macrotask Queue (`setTimeout`, DOM events). Real UI engineers also write `debounce` helpers to throttle rapid inputs and wrap async flows in `try/catch`.",
            analogy: "Think of the Event Loop like a polite barista: they finish the current coffee order (Call Stack), immediately handle VIP mobile pre-orders waiting in the express tray (Microtasks/Promises), and then call the next ticket in line (Timers).",
            example: "console.log('1: Sync');\nsetTimeout(() => console.log('3: Timeout'), 0);\nPromise.resolve().then(() => console.log('2: Promise'));",
            output: "1: Sync\n2: Promise\n3: Timeout",
            examples: [
                {
                    label: "Core Syntax: Microtask vs Macrotask Order",
                    code: "console.log('Start');\nsetTimeout(() => console.log('Timer (Macrotask)'), 0);\nPromise.resolve().then(() => console.log('Promise (Microtask)'));\nconsole.log('End');",
                    output: "Start\nEnd\nPromise (Microtask)\nTimer (Macrotask)"
                },
                {
                    label: "Real-World Pattern: Search Input Debounce",
                    code: "function debounce(fn, delay = 250) {\n  let timer;\n  return (...args) => {\n    clearTimeout(timer);\n    timer = setTimeout(() => fn(...args), delay);\n  };\n}\nconsole.log(typeof debounce(() => {}));",
                    output: "function"
                }
            ],
            keyPoints: [
                "Microtasks (resolved Promises) always drain completely before the next `setTimeout` callback executes.",
                "Always wrap `await fetch(...)` calls in `try { ... } catch (err) { ... }` to handle offline or HTTP errors gracefully.",
                "Debouncing avoids firing expensive search/save logic on every single keystroke."
            ],
            pitfall: "Assuming `setTimeout(fn, 0)` runs before a resolved `Promise.then()` callback—Microtasks always take priority!",
            question: "Between a resolved `Promise.then()` callback and a `setTimeout(..., 0)` callback queued during the same tick, which executes first?",
            options: ["setTimeout(..., 0)", "Promise.then() (Microtask Queue)", "Whichever was registered first in the file", "Both execute simultaneously on separate threads"],
            answer: 1,
            hint: "The JavaScript Event Loop always empties the Microtask Queue (Promises) before picking the next timer task."
        }
    ],
    java: [
        {
            id: "jv_1_4",
            level: 1,
            levelName: "Basic Foundations",
            title: "Strings, StringBuilder & Methods",
            icon: "fa-solid fa-quote-right",
            duration: "5 min",
            tags: ["Strings", "Memory"],
            concept: "In Java, `String` objects are immutable—every `+` concatenation creates a brand new String instance in memory. Always compare Java String contents with `.equals()` rather than `==`, and use `StringBuilder` inside loops for O(N) text assembly.",
            analogy: "`String` is like carving words into stone—to change a word you need a fresh stone tablet. `StringBuilder` is an erasable whiteboard designed for fast repeated edits.",
            example: "String a = new String(\"Pyra\");\nString b = new String(\"Pyra\");\nSystem.out.println(a.equals(b)); // true\nStringBuilder sb = new StringBuilder(\"Byte\");\nsb.append(\"Buddy\");\nSystem.out.println(sb.toString());",
            output: "true\nByteBuddy",
            examples: [
                {
                    label: "Core Syntax: .equals() vs ==",
                    code: "String x = new String(\"Java\");\nString y = new String(\"Java\");\nSystem.out.println(x.equals(y));\nSystem.out.println(x.toUpperCase());",
                    output: "true\nJAVA"
                },
                {
                    label: "Real-World Pattern: Fast Loop StringBuilder",
                    code: "StringBuilder log = new StringBuilder();\nfor (int i = 1; i <= 3; i++) {\n    log.append(\"Step \").append(i).append(\" \");\n}\nSystem.out.println(log.toString().trim());",
                    output: "Step 1 Step 2 Step 3"
                }
            ],
            keyPoints: [
                "Use `.equals()` (or `.equalsIgnoreCase()`) to compare String text—`==` only compares memory addresses!",
                "`StringBuilder` avoids quadratic memory allocation when concatenating strings inside loops.",
                "Calling `" + "val" + ".charAt(0)` or `.length()` reads characters safely on Strings."
            ],
            pitfall: "Comparing two user-entered strings with `str1 == str2` can evaluate to `false` even when their text matches identically!",
            question: "Which expression properly compares the text contents of two Java `String` variables `s1` and `s2`?",
            options: ["s1 == s2", "s1.equals(s2)", "s1.same(s2)", "s1 === s2"],
            answer: 1,
            hint: "`==` checks object reference equality; Strings provide an instance method to check character contents."
        },
        {
            id: "jv_1_5",
            level: 1,
            levelName: "Basic Foundations",
            title: "Type Casting & Enhanced Switch",
            icon: "fa-solid fa-shuffle",
            duration: "5 min",
            tags: ["Casting", "Control Flow"],
            concept: "Java converts smaller numeric types (`int` -> `double`) automatically via Widening Casting, while Narrowing Casting (`double` -> `int`) requires an explicit `(int)` cast. Modern Java (14+) also supports clean arrow `switch` expressions without fallthrough bugs.",
            analogy: "Pouring water from a small teacup (`int`) into a pitcher (`double`) happens automatically (widening). Pouring from a pitcher into a teacup requires an explicit funnel `(int)` acknowledging decimal overflow spills off.",
            example: "double ratio = 9.87;\nint roundedDown = (int) ratio;\nString badge = switch (roundedDown) {\n    case 9, 10 -> \"Elite\";\n    default -> \"Learner\";\n};\nSystem.out.println(roundedDown + \" -> \" + badge);",
            output: "9 -> Elite",
            examples: [
                {
                    label: "Core Syntax: Narrowing Cast & Integer Division",
                    code: "int points = 7, tasks = 2;\ndouble avg = (double) points / tasks;\nSystem.out.println(avg);",
                    output: "3.5"
                },
                {
                    label: "Real-World Pattern: Modern Switch Expression",
                    code: "int stage = 3;\nString rank = switch (stage) {\n    case 1 -> \"Hatchling\";\n    case 2 -> \"Youth\";\n    case 3 -> \"Sovereign\";\n    default -> \"Egg\";\n};\nSystem.out.println(rank);",
                    output: "Sovereign"
                }
            ],
            keyPoints: [
                "`7 / 2` evaluates to `3` (integer division) unless at least one operand is cast to `(double)`.",
                "Modern `case X -> value;` switch syntax prevents accidental fallthrough without needing `break;`.",
                "`Integer.parseInt(\"42\")` converts numeric text into primitive `int`."
            ],
            pitfall: "Computing `double pct = 3 / 4;` yields `0.0` because integer division runs BEFORE storing into `double`—cast `(double) 3 / 4`!",
            question: "What does `int result = (int) 7.9;` assign to `result` in Java?",
            options: ["8", "7", "7.9", "Compilation Error"],
            answer: 1,
            hint: "Narrowing cast `(int)` truncates decimals toward zero rather than rounding."
        },
        {
            id: "jv_2_4",
            level: 2,
            levelName: "Intermediate Logic",
            title: "ArrayList, HashMap & Interfaces",
            icon: "fa-solid fa-layer-group",
            duration: "6 min",
            tags: ["Collections", "OOP"],
            concept: "Unlike fixed-size arrays, Java's `ArrayList<T>` dynamically resizes as items are added via `.add()`, and `HashMap<K, V>` maps unique keys to values. Interfaces define clean contracts (`interface Trainable { void train(); }`) that unrelated classes can implement cleanly.",
            analogy: "An `ArrayList` is an expandable accordion binder, while an Interface is a USB standard plug: any device implementing the contract plugs into the system seamlessly.",
            example: "ArrayList<String> skills = new ArrayList<>();\nskills.add(\"Loops\");\nskills.add(\"Streams\");\nSystem.out.println(skills.size() + \" -> \" + skills.get(0));",
            output: "2 -> Loops",
            examples: [
                {
                    label: "Core Syntax: Generic ArrayList",
                    code: "import java.util.ArrayList;\nArrayList<Integer> xp = new ArrayList<>();\nxp.add(50); xp.add(100);\nSystem.out.println(xp.contains(100));",
                    output: "true"
                },
                {
                    label: "Real-World Pattern: Implementing an Interface",
                    code: "interface Healable { int heal(int amount); }\nclass Pet implements Healable {\n    public int heal(int a) { return 80 + a; }\n}\nSystem.out.println(new Pet().heal(20));",
                    output: "100"
                }
            ],
            keyPoints: [
                "Collections require wrapper classes (`Integer`, `Double`) inside generics rather than primitives (`int`).",
                "`ArrayList` uses `.size()` and `.get(i)`, whereas raw arrays use `.length` and `[i]`.",
                "A class can `extends` only one parent class, yet `implements` multiple Interfaces."
            ],
            pitfall: "Writing `ArrayList<int>` fails to compile; Java generics require the boxed `Integer` wrapper type.",
            question: "Why won't `ArrayList<int> nums = new ArrayList<>();` compile in Java?",
            options: ["ArrayList cannot hold numbers", "Java generics require wrapper objects like `Integer`, not primitives like `int`", "ArrayList requires a fixed initial size", "The `new` keyword is omitted"],
            answer: 1,
            hint: "Java type parameters (`<T>`) must be reference types (`Integer`, `Boolean`, `Double`)."
        },
        {
            id: "jv_2_5",
            level: 2,
            levelName: "Intermediate Logic",
            title: "Encapsulation & Polymorphism",
            icon: "fa-solid fa-shield-halved",
            duration: "6 min",
            tags: ["OOP", "Design"],
            concept: "Encapsulation protects internal fields with `private` visibility and controlled getters/setters. Polymorphism lets a parent reference (`Companion c = new Dragon()`) invoke `@Override` subclass behaviors dynamically at runtime (Dynamic Method Dispatch).",
            analogy: "Think of a remote control with a single `play()` button (parent interface): whether you point it at a MusicPlayer or a GameConsole, each device responds with its own specialized `play()` behavior.",
            example: "class Companion { void speak() { System.out.println(\"...\"); } }\nclass Griffin extends Companion {\n    @Override void speak() { System.out.println(\"Screech!\"); }\n}\nCompanion pet = new Griffin();\npet.speak();",
            output: "Screech!",
            examples: [
                {
                    label: "Core Syntax: @Override Polymorphism",
                    code: "class Boss { int dmg() { return 10; } }\nclass Titan extends Boss { @Override int dmg() { return 25; } }\nBoss b = new Titan();\nSystem.out.println(b.dmg());",
                    output: "25"
                },
                {
                    label: "Real-World Pattern: Encapsulated Health Guard",
                    code: "class PetStats {\n    private int health = 100;\n    public void setHealth(int v) { health = Math.max(0, Math.min(100, v)); }\n    public int getHealth() { return health; }\n}",
                    output: "// Health always clamped between 0 and 100"
                }
            ],
            keyPoints: [
                "Always mark overridden methods with `@Override` so the compiler catches signature typos.",
                "Encapsulation allows validating inputs inside setters without changing external callers.",
                "Polymorphism eliminates fragile `if (type == ...)` chains across large codebases."
            ],
            pitfall: "Misspelling an overridden method name without `@Override` silently creates a brand-new method instead of overriding the parent!",
            question: "What does adding the `@Override` annotation before a subclass method help prevent?",
            options: ["Memory leaks in HashMap", "Silent signature typos that fail to actually override the parent method", "Division by zero errors", "Slow network requests"],
            answer: 1,
            hint: "The compiler verifies that the annotated method actually matches a parent class or interface signature."
        },
        {
            id: "jv_3_4",
            level: 3,
            levelName: "Advanced Engineering",
            title: "Generics & Type Safety",
            icon: "fa-solid fa-boxes-stacked",
            duration: "7 min",
            tags: ["Generics", "Architecture"],
            concept: "Generics (`class Box<T>`) parameterize types across classes and methods, catching type mismatches at compile time instead of crashing with `ClassCastException` at runtime. Bounded types (`<T extends Number>`) constrain generic parameters cleanly.",
            analogy: "A non-generic box holds unlabeled mystery objects (`Object`). A Generic `Crate<Potion>` prints a compile-time barcode on the crate so nobody can accidentally drop a `Sword` inside.",
            example: "class RewardBox<T> {\n    private T item;\n    public RewardBox(T item) { this.item = item; }\n    public T open() { return item; }\n}\nRewardBox<String> badge = new RewardBox<>(\"Mythic\");\nSystem.out.println(badge.open());",
            output: "Mythic",
            examples: [
                {
                    label: "Core Syntax: Generic Helper Method",
                    code: "public static <T> T pickFirst(T a, T b) { return a; }\nSystem.out.println(pickFirst(\"Pyra\", \"Lumina\"));",
                    output: "Pyra"
                },
                {
                    label: "Real-World Pattern: Bounded Numeric Generic",
                    code: "static <T extends Number> double doubleVal(T num) {\n    return num.doubleValue() * 2;\n}\nSystem.out.println(doubleVal(21));",
                    output: "42.0"
                }
            ],
            keyPoints: [
                "Use `<>` diamond inference on the right-hand side (`new ArrayList<>()`) for clean syntax.",
                "Bounded generics `<T extends Comparable<T>>` unlock `.compareTo()` inside generic algorithms.",
                "Generics provide compile-time safety without manual casts."
            ],
            pitfall: "Using raw collections like `List list = new ArrayList();` disables compiler type checking and invites runtime crashes.",
            question: "What is the primary engineering benefit of using Java Generics (like `List<String>`) instead of raw `List`?",
            options: ["It doubles CPU clock speed", "It enforces compile-time type safety without manual casting", "It automatically persists lists to disk", "It enables multiple class inheritance"],
            answer: 1,
            hint: "The compiler prevents putting an `Integer` inside a `List<String>` before the code even runs."
        },
        {
            id: "jv_3_5",
            level: 3,
            levelName: "Advanced Engineering",
            title: "Streams API, Lambdas & Optional",
            icon: "fa-solid fa-water",
            duration: "7 min",
            tags: ["Modern Java", "Functional"],
            concept: "Java 8+ introduced Functional Lambdas (`x -> x * 2`), the Streams API (`.stream().filter(...).map(...).toList()`) for declarative collection pipelines, and `Optional<T>` to model potentially absent return values safely instead of `NullPointerException`.",
            analogy: "A Stream pipeline is like a factory conveyor belt: items flow through a quality filter station, a polish station, and drop cleanly into the output box (`toList()`).",
            example: "List<Integer> nums = List.of(10, 25, 40);\nList<Integer> high = nums.stream()\n    .filter(n -> n >= 20)\n    .map(n -> n + 5)\n    .toList();\nSystem.out.println(high);",
            output: "[30, 45]",
            examples: [
                {
                    label: "Core Syntax: Declarative Stream Pipeline",
                    code: "long count = List.of(\"Pyra\", \"Solara\", \"Kitsu\").stream()\n    .filter(n -> n.length() >= 5)\n    .count();\nSystem.out.println(count);",
                    output: "2"
                },
                {
                    label: "Real-World Pattern: Safe Null Avoidance with Optional",
                    code: "Optional<String> title = Optional.ofNullable(null);\nString safe = title.orElse(\"Apprentice Coder\");\nSystem.out.println(safe);",
                    output: "Apprentice Coder"
                }
            ],
            keyPoints: [
                "Stream intermediate operations (`filter`, `map`) are lazy—nothing runs until a terminal operation (`toList`, `count`, `sum`) triggers them.",
                "Use `optional.orElse(...)` or `.orElseThrow()` instead of calling `.get()` blindly.",
                "Method references like `String::toUpperCase` simplify concise lambdas."
            ],
            pitfall: "Calling `optional.get()` without checking `.isPresent()` still throws `NoSuchElementException`; prefer `.orElse()`.",
            question: "In Java Streams, which operation is a lazy intermediate transform rather than a terminal trigger?",
            options: [".count()", ".toList()", ".filter()", ".forEach()"],
            answer: 2,
            hint: "It returns another `Stream<T>` so you can keep chaining `.map()` or `.sorted()`."
        }
    ],
    html: [
        {
            id: "ht_1_4",
            level: 1,
            levelName: "Basic Foundations",
            title: "Headings Hierarchy, Text & Links",
            icon: "fa-solid fa-heading",
            duration: "4 min",
            tags: ["Hierarchy", "Text"],
            concept: "Headings (`<h1>` through `<h6>`) create an outline hierarchy for readers and search engines—not just visual text size. Paragraphs `<p>`, emphasized text `<strong>` / `<em>`, and relative vs external `<a>` anchor links form clear, navigable web documents.",
            analogy: "Headings work like a textbook Table of Contents: one `<h1>` chapter title per page, `<h2>` sections inside it, and `<h3>` subsections beneath those.",
            example: "<h1>ByteBuddy Guide</h1>\n<h2>Quick Start</h2>\n<p>Use <strong>semantic headings</strong> before jumping to <a href=\"#quiz\">Quiz</a>.</p>",
            output: "Rendered structured outline: H1 > H2 > Paragraph with strong & anchor jump link",
            examples: [
                {
                    label: "Core Syntax: Proper Outline Nesting",
                    code: "<article>\n  <h1>Python Mastery</h1>\n  <h2>1. Variables</h2>\n  <h3>Naming Rules</h3>\n</article>",
                    output: "Clean accessible document tree (H1 -> H2 -> H3)"
                },
                {
                    label: "Real-World Pattern: External Link Security",
                    code: "<a href=\"https://developer.mozilla.org\" target=\"_blank\" rel=\"noopener noreferrer\">\n  Read MDN Docs\n</a>",
                    output: "Opens MDN safely in a new tab without opener window access"
                }
            ],
            keyPoints: [
                "Use CSS `font-size` to style text size—never skip heading levels (`<h1>` straight to `<h4>`).",
                "Pair `target=\"_blank\"` with `rel=\"noopener noreferrer\"` for security and performance.",
                "`<strong>` signals semantic importance, while `<b>` is purely stylistic."
            ],
            pitfall: "Putting multiple unrelated `<h1>` elements or picking `<h3>` purely because its default browser font looks smaller hurts accessibility.",
            question: "When opening an external link with `target=\"_blank\"`, which attribute pair protects against tab-nabbing security risks?",
            options: ["rel=\"noopener noreferrer\"", "type=\"secure\"", "security=\"strict\"", "alt=\"external\""],
            answer: 0,
            hint: "It prevents the newly opened page from reading `window.opener`."
        },
        {
            id: "ht_1_5",
            level: 1,
            levelName: "Basic Foundations",
            title: "Clean Nesting & Block vs Inline",
            icon: "fa-solid fa-object-group",
            duration: "4 min",
            tags: ["DOM Tree", "Structure"],
            concept: "HTML elements default into **Block-level** elements (`<div>`, `<p>`, `<section>`) that stack vertically at full width, and **Inline** elements (`<span>`, `<a>`, `<strong>`) that flow horizontally inside lines of text. Properly closing nested tags in LIFO (last-in, first-out) order keeps the DOM tree valid.",
            analogy: "Block elements are stacked moving crates taking full shelf width; Inline elements are highlighters and sticky labels flowing directly inside a sentence.",
            example: "<section>\n  <p>Earned <span class=\"xp-badge\">+25 XP</span> today!</p>\n</section>",
            output: "Block <p> wraps inline <span> seamlessly inside the sentence line",
            examples: [
                {
                    label: "Core Syntax: Inline Highlight Inside Block",
                    code: "<div class=\"card\">\n  <p>Status: <strong>Online</strong> and <em>Ready</em></p>\n</div>",
                    output: "Status: Online and Ready (single line inside card block)"
                },
                {
                    label: "Real-World Pattern: Valid LIFO Nesting",
                    code: "<!-- Good: innermost tag closes first -->\n<p><strong><em>Level Up!</em></strong></p>",
                    output: "Predictable DOM tree across all browsers"
                }
            ],
            keyPoints: [
                "Never put a block container like `<div>` or `<p>` inside an inline `<span>`.",
                "Always close inner child tags before closing their parent wrapper (`<p><b>hi</b></p>`).",
                "Remember `<button>` vs `<a href>`: buttons trigger in-page actions; anchors navigate to destinations."
            ],
            pitfall: "Overlapping tags like `<p><strong>Text</p></strong>` cause browsers to auto-repair broken DOM trees unpredictably.",
            question: "Which HTML element flows inline within a sentence of text without starting a new line?",
            options: ["<section>", "<p>", "<span>", "<div>"],
            answer: 2,
            hint: "It is the generic inline text wrapper used for badges or highlighted words."
        },
        {
            id: "ht_2_4",
            level: 2,
            levelName: "Intermediate Logic",
            title: "Form Validation & Fieldsets",
            icon: "fa-solid fa-clipboard-check",
            duration: "6 min",
            tags: ["Forms", "UX"],
            concept: "HTML5 includes built-in constraint validation attributes (`required`, `minlength`, `min`, `max`, `pattern`) that validate user inputs right in the browser before submitting. `<fieldset>` and `<legend>` group related radio buttons or profile inputs accessibly, while `<label for=\"...\">` binds labels to inputs.",
            analogy: "Native form validation is like a friendly kiosk attendant checking that you filled in your email format and password length before stamping the paper form.",
            example: "<form>\n  <label for=\"pet-name\">Companion Name:</label>\n  <input id=\"pet-name\" type=\"text\" minlength=\"2\" maxlength=\"16\" required />\n  <button type=\"submit\">Save</button>\n</form>",
            output: "Browser enforces 2-16 character non-empty input before submit",
            examples: [
                {
                    label: "Core Syntax: Label + Required Constraints",
                    code: "<label for=\"age\">Level (1-99):</label>\n<input id=\"age\" type=\"number\" min=\"1\" max=\"99\" required />",
                    output: "Numeric spinner validated automatically between 1 and 99"
                },
                {
                    label: "Real-World Pattern: Accessible Fieldset Group",
                    code: "<fieldset>\n  <legend>Choose Starter Tier</legend>\n  <label><input type=\"radio\" name=\"tier\" value=\"basic\" checked /> Basic</label>\n  <label><input type=\"radio\" name=\"tier\" value=\"pro\" /> Pro</label>\n</fieldset>",
                    output: "Grouped radio choices sharing the same `name` attribute"
                }
            ],
            keyPoints: [
                "Matching `<label for=\"id\">` and `<input id=\"id\">` lets users click the label text to focus the input.",
                "Radio buttons belong to one group only when they share the exact same `name` attribute.",
                "Always back up HTML validation with server/JS checks too."
            ],
            pitfall: "Using `placeholder` text instead of a real `<label>` makes the field meaning vanish as soon as the user types!",
            question: "Which attribute connects a `<label>` element directly to an `<input id=\"email\">` for click-to-focus and screen readers?",
            options: ["name=\"email\"", "for=\"email\"", "target=\"email\"", "link=\"email\""],
            answer: 1,
            hint: "It reads naturally as: label FOR that input's ID."
        },
        {
            id: "ht_2_5",
            level: 2,
            levelName: "Intermediate Logic",
            title: "Select, Datalist & Progress UI",
            icon: "fa-solid fa-sliders",
            duration: "5 min",
            tags: ["Controls", "Semantics"],
            concept: "Beyond text boxes, HTML includes native semantic controls like `<select>` dropdowns with `<optgroup>`, searchable `<datalist>` suggestions paired to `<input list=\"...\">`, `<progress>` bars for task completion, and `<details>`/`<summary>` native accordions without a single line of JavaScript!",
            analogy: "`<details>` + `<summary>` is a built-in folding note card: HTML gives you the expand/collapse toggle natively out of the box.",
            example: "<details>\n  <summary>View Hint</summary>\n  <p>Check your loop index!</p>\n</details>\n<progress value=\"75\" max=\"100\"></progress>",
            output: "Interactive native accordion + 75% semantic progress bar",
            examples: [
                {
                    label: "Core Syntax: Zero-JS Details Accordion",
                    code: "<details open>\n  <summary>Module Outcomes</summary>\n  <p>Master native dropdowns and progress semantics.</p>\n</details>",
                    output: "Expandable accordion initialized open"
                },
                {
                    label: "Real-World Pattern: Searchable Datalist",
                    code: "<input list=\"langs\" placeholder=\"Pick language...\" />\n<datalist id=\"langs\">\n  <option value=\"Python\">\n  <option value=\"JavaScript\">\n  <option value=\"Go\">\n</datalist>",
                    output: "Text box with autocomplete dropdown suggestions"
                }
            ],
            keyPoints: [
                "Use `<progress>` for task progress (0 to max) and `<meter>` for scalar measurements (like battery percentage).",
                "`<details>` + `<summary>` creates keyboard-accessible disclosures natively.",
                "`<datalist>` lets users either pick a suggestion or type custom text."
            ],
            pitfall: "Forgetting to match the `<input list=\"xyz\">` attribute with `<datalist id=\"xyz\">` leaves autocomplete empty.",
            question: "Which native HTML element pair creates an interactive expandable accordion without any JavaScript?",
            options: ["<accordion> & <title>", "<details> & <summary>", "<select> & <option>", "<section> & <aside>"],
            answer: 1,
            hint: "The clickable header sits inside `<summary>` as the first child of `<details>`."
        },
        {
            id: "ht_3_4",
            level: 3,
            levelName: "Advanced Engineering",
            title: "Data Attributes & Native Dialog",
            icon: "fa-solid fa-window-restore",
            duration: "6 min",
            tags: ["Interactive DOM", "HTML5"],
            concept: "Custom `data-*` attributes store clean structured metadata right on HTML elements (`data-lesson-id=\"py_1_1\"`), accessible via `element.dataset.lessonId` in JS. Meanwhile, the native `<dialog>` element provides top-layer modal dialogs with Escape-key dismissal and focus handling.",
            analogy: "`data-*` attributes are sticky Post-it notes attached directly to an element box so JavaScript knows which exact lesson or item ID was clicked.",
            example: "<button id=\"card\" data-lesson-id=\"py_1_4\" data-xp=\"15\">Start</button>\n<script>\n  console.log(card.dataset.lessonId, card.dataset.xp);\n</script>",
            output: "py_1_4 15",
            examples: [
                {
                    label: "Core Syntax: Accessing dataset in JavaScript",
                    code: "// Note kebab-case converts to camelCase automatically!\nconst el = document.querySelector('[data-pet-type]');\nconsole.log(el.dataset.petType);",
                    output: "dragon"
                },
                {
                    label: "Real-World Pattern: Native Modal <dialog>",
                    code: "<dialog id=\"help-modal\">\n  <h3>Quick Tip</h3>\n  <button onclick=\"this.closest('dialog').close()\">Close</button>\n</dialog>\n<!-- Open via: document.getElementById('help-modal').showModal(); -->",
                    output: "Native browser-managed modal with ::backdrop overlay"
                }
            ],
            keyPoints: [
                "`data-user-score=\"90\"` maps automatically to `el.dataset.userScore` (`\"90\"`).",
                "`dialog.showModal()` opens a true modal in the top layer with Escape support; `.show()` opens non-modally.",
                "Style dialog backdrops cleanly with `dialog::backdrop` in CSS."
            ],
            pitfall: "Remember values read from `element.dataset` are always Strings—convert numbers with `Number(...)` before adding!",
            question: "How is the HTML attribute `data-pet-stage=\"2\"` accessed in JavaScript using `.dataset`?",
            options: ["el.dataset['pet-stage']", "el.dataset.petStage", "el.data.petStage", "el.getAttr('stage')"],
            answer: 1,
            hint: "HTML kebab-case names after `data-` automatically convert to JavaScript camelCase."
        },
        {
            id: "ht_3_5",
            level: 3,
            levelName: "Advanced Engineering",
            title: "Responsive Images & Performance",
            icon: "fa-solid fa-gauge",
            duration: "6 min",
            tags: ["Performance", "Media"],
            concept: "Fast websites deliver right-sized media cleanly. HTML provides `loading=\"lazy\"` to defer off-screen images, explicit `width` & `height` attributes to eliminate Cumulative Layout Shift (CLS), and `<picture>` / `srcset` so mobile devices never download massive 4K desktop hero banners.",
            analogy: "Setting `width` & `height` on images reserves the parking space in advance so page text never jumps awkwardly downward once photos finish downloading.",
            example: "<img src=\"pet-400.webp\"\n     srcset=\"pet-400.webp 400w, pet-800.webp 800w\"\n     sizes=\"(max-width: 600px) 100vw, 400px\"\n     width=\"400\" height=\"300\"\n     loading=\"lazy\" alt=\"Dragon Companion\" />",
            output: "Browser selects optimal WebP asset size without layout shift",
            examples: [
                {
                    label: "Core Syntax: Zero-Shift Lazy Image",
                    code: "<img src=\"sanctuary.png\" width=\"640\" height=\"360\" loading=\"lazy\" alt=\"Emerald Sanctuary\" />",
                    output: "Aspect ratio reserved before load; deferred until scrolled near viewport"
                },
                {
                    label: "Real-World Pattern: Art Direction with <picture>",
                    code: "<picture>\n  <source media=\"(min-width: 800px)\" srcset=\"banner-wide.webp\" />\n  <img src=\"banner-square.webp\" alt=\"Academy Banner\" />\n</picture>",
                    output: "Serves wide hero image on desktop, compact crop on mobile"
                }
            ],
            keyPoints: [
                "Never put `loading=\"lazy\"` on your primary above-the-fold hero image—keep critical images eager.",
                "Always keep a fallback `<img>` inside `<picture>` as the final child.",
                "Adding `decoding=\"async\"` keeps main-thread scrolling smooth while decoding large images."
            ],
            pitfall: "Omitting `width` and `height` on images causes annoying layout jumps (poor Core Web Vitals CLS score).",
            question: "Which attribute tells the browser to defer downloading below-the-fold images until the user scrolls near them?",
            options: ["defer=\"true\"", "loading=\"lazy\"", "async=\"image\"", "preload=\"none\""],
            answer: 1,
            hint: "It sets the `loading` strategy to lazy instead of eager."
        }
    ],
    css: [
        {
            id: "cs_1_4",
            level: 1,
            levelName: "Basic Foundations",
            title: "Specificity & The Cascade",
            icon: "fa-solid fa-scale-balanced",
            duration: "5 min",
            tags: ["Cascade", "Selectors"],
            concept: "When multiple CSS rules target the same element, the Cascade resolves conflicts using **Specificity**: ID selectors (`#id` -> 1-0-0) beat Class selectors (`.btn` -> 0-1-0), which beat Tag selectors (`button` -> 0-0-1). If specificity ties, the last rule declared in the CSS file wins.",
            analogy: "Think of specificity as priority badges: Tag (`button`) is a general announcement, Class (`.primary-btn`) is a department memo, and ID (`#hero-btn`) is a personal name badge.",
            example: "button { color: gray; }       /* 0-0-1 */\n.btn { color: #0ea5e9; }     /* 0-1-0 */\n#submit { color: #10b981; }  /* 1-0-0 (Wins!) */",
            output: "Element with <button id='submit' class='btn'> renders #10b981 green",
            examples: [
                {
                    label: "Core Syntax: Specificity Tie-Breaker",
                    code: ".alert { background: #fef3c7; }\n.alert { background: #dcfce7; } /* Equal specificity -> last rule wins! */",
                    output: "Background resolves to #dcfce7"
                },
                {
                    label: "Real-World Pattern: Keep Specificity Flat with Classes",
                    code: "/* Clean maintainable class selector instead of #main ul li a */\n.nav-link { color: #334155; font-weight: 700; }\n.nav-link.is-active { color: #8b5cf6; }",
                    output: "Active nav link overrides base `.nav-link` cleanly (0-2-0 > 0-1-0)"
                }
            ],
            keyPoints: [
                "Prefer reusable `.class` selectors over `#id` in CSS so styles stay easy to override cleanly.",
                "Avoid reaching for `!important` as a shortcut—it creates brittle specificity wars.",
                "Combining `.card.featured` gives `0-2-0` specificity cleanly."
            ],
            pitfall: "Overusing `#ids` or `!important` makes component theming and state overrides frustrating later.",
            question: "Which CSS selector holds the highest specificity among `.card`, `#main-card`, `div.card`, and `div`?",
            options: ["div", ".card", "div.card", "#main-card"],
            answer: 3,
            hint: "ID selectors (`#`) sit in the highest regular specificity column."
        },
        {
            id: "cs_1_5",
            level: 1,
            levelName: "Basic Foundations",
            title: "Units (`rem`, `vw`) & Positioning",
            icon: "fa-solid fa-arrows-up-down-left-right",
            duration: "5 min",
            tags: ["Units", "Layout"],
            concept: "Modern CSS mixes fixed `px` borders with scalable relative units like `rem` (relative to root `<html>` font size), `%`, and `vh`/`vw` viewport percentages. For positioning overlays, `position: relative` creates an anchor box for a child using `position: absolute`, while `sticky` pins headers during scroll.",
            analogy: "`position: relative` on a card turns that card into a framed picture board; then `position: absolute; top: 8px; right: 8px;` pins a 'NEW' badge cleanly in the corner of THAT card rather than the browser window!",
            example: ".card { position: relative; padding: 1.25rem; }\n.badge { position: absolute; top: 10px; right: 10px; }",
            output: ".badge stays anchored 10px from the top-right corner of .card",
            examples: [
                {
                    label: "Core Syntax: Corner Badge Positioning",
                    code: ".pet-stage { position: relative; min-height: 60vh; }\n.vitals-hud { position: absolute; top: 14px; left: 14px; }",
                    output: "Vitals HUD stays cleanly pinned inside .pet-stage"
                },
                {
                    label: "Real-World Pattern: Sticky Top Navigation",
                    code: ".navbar {\n  position: sticky;\n  top: 0;\n  z-index: 20;\n  background: rgba(255, 255, 255, 0.92);\n}",
                    output: "Navbar scrolls with page until reaching top edge, then locks smoothly"
                }
            ],
            keyPoints: [
                "Use `rem` for typography and padding so user browser font preferences scale UI harmoniously.",
                "`position: absolute` always positions relative to its nearest ancestor that has non-`static` positioning (usually `relative`).",
                "`box-sizing: border-box;` keeps `padding` inside declared `width`, preventing unexpected overflow."
            ],
            pitfall: "Forgetting `position: relative` on a parent card causes an `absolute` badge inside it to fly away to the corner of the entire screen!",
            question: "To ensure a child element with `position: absolute; top: 0; right: 0;` stays anchored inside its parent card instead of jumping to the page corner, what should the parent card have?",
            options: ["display: inline", "position: relative", "margin: auto", "float: right"],
            answer: 1,
            hint: "Absolute elements seek the nearest positioned ancestor (commonly `relative`)."
        },
        {
            id: "cs_2_4",
            level: 2,
            levelName: "Intermediate Logic",
            title: "Pseudo-Classes & Pseudo-Elements",
            icon: "fa-solid fa-wand-sparkles",
            duration: "6 min",
            tags: ["Interactive UI", "Selectors"],
            concept: "Pseudo-classes (`:hover`, `:focus-visible`, `:nth-child(odd)`, `:disabled`) style interactive element states dynamically. Pseudo-elements (`::before`, `::after`, `::placeholder`) generate decorative CSS shapes, quotes, or badges without adding extra clutter HTML tags.",
            analogy: "`:hover` reacts to how the element is currently behaving, while `::before` hands the element an invisible virtual sticker right before its text.",
            example: ".btn:hover { transform: translateY(-2px); }\n.btn:focus-visible { outline: 3px solid #0ea5e9; }\n.tag::before { content: '★ '; color: #f59e0b; }",
            output: "Elevated button on hover, clear keyboard ring, golden star prefix",
            examples: [
                {
                    label: "Core Syntax: Accessible Focus & Hover States",
                    code: ".card:hover { border-color: #10b981; }\n.card:focus-visible { box-shadow: 0 0 0 3px rgba(16, 185, 129, 0.3); }",
                    output: "Mouse hover highlights border; Tab focus renders accessible ring"
                },
                {
                    label: "Real-World Pattern: Pure CSS Status Dot via ::before",
                    code: ".status-online::before {\n  content: '';\n  display: inline-block;\n  width: 8px; height: 8px;\n  border-radius: 50%;\n  background: #22c55e;\n}",
                    output: "Green live dot rendered cleanly without extra <span> tags"
                }
            ],
            keyPoints: [
                "Pseudo-elements like `::before` and `::after` require the `content` property (even `content: ''`) to appear!",
                "Prefer `:focus-visible` over hiding outlines so keyboard navigators keep visible focus indicators.",
                "Use `:nth-child(even)` for clean zebra-striped leaderboard or data tables."
            ],
            pitfall: "Forgetting `content: '';` inside a `::before` rule makes the entire decorative element invisible.",
            question: "Which CSS property MUST be declared on `::before` and `::after` pseudo-elements for them to render on screen?",
            options: ["display", "content", "position", "visibility"],
            answer: 1,
            hint: "Even when creating a pure shape with empty text (`''`), this property is mandatory."
        },
        {
            id: "cs_2_5",
            level: 2,
            levelName: "Intermediate Logic",
            title: "Fluid `clamp()` & Auto-Fit Grids",
            icon: "fa-solid fa-table-cells",
            duration: "6 min",
            tags: ["Modern Grid", "Responsive"],
            concept: "Modern CSS lets you build responsive grids and typography cleanly without dozens of breakpoints. `grid-template-columns: repeat(auto-fit, minmax(260px, 1fr))` automatically wraps cards to fit any screen width, and `clamp(min, preferred, max)` fluidly scales font sizes.",
            analogy: "`auto-fit + minmax(260px, 1fr)` is like smart bookshelf dividers that fit 3 books side-by-side on wide desks and gracefully wrap to 2 or 1 on narrow shelves.",
            example: ".cards-grid {\n  display: grid;\n  grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));\n  gap: 20px;\n}\nh1 { font-size: clamp(1.5rem, 3vw, 2.4rem); }",
            output: "Fluid responsive grid cards & smooth scaling heading with zero media queries",
            examples: [
                {
                    label: "Core Syntax: Auto-Responsive Card Grid",
                    code: ".academy-grid {\n  display: grid;\n  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));\n  gap: 1.25rem;\n}",
                    output: "3 columns on desktop -> 2 on tablet -> 1 on phone automatically"
                },
                {
                    label: "Real-World Pattern: Fluid clamp() Typography",
                    code: ".hero-title {\n  font-size: clamp(1.4rem, 2.5vw + 1rem, 2.6rem);\n  line-height: 1.2;\n}",
                    output: "Never shrinks below 1.4rem on mobile or grows past 2.6rem on 4K"
                }
            ],
            keyPoints: [
                "`clamp(MIN, IDEAL, MAX)` replaces multiple font-size `@media` breakpoints in one readable line.",
                "`minmax(min(260px, 100%), 1fr)` ensures cards never overflow very tiny 240px screens.",
                "`gap` adds clean inner gutters between Grid and Flexbox items without outer margin hacks."
            ],
            pitfall: "Passing `0` or an incompatible unit inside `clamp()` or missing spaces around `+` inside `calc()` breaks the expression.",
            question: "What does `repeat(auto-fit, minmax(250px, 1fr))` accomplish inside CSS Grid?",
            options: ["Forces exactly 250 columns", "Automatically fits as many ≥250px columns per row as container space allows", "Centers a single item vertically", "Disables wrapping on mobile"],
            answer: 1,
            hint: "It fluidly adjusts the number of columns based on available width while guaranteeing each column stays at least 250px wide."
        },
        {
            id: "cs_3_4",
            level: 3,
            levelName: "Advanced Engineering",
            title: "Container Queries & `:has()`",
            icon: "fa-solid fa-expand",
            duration: "7 min",
            tags: ["Modern CSS", "Components"],
            concept: "Whereas `@media` queries respond to the entire browser viewport, `@container` queries let reusable UI cards adapt to THEIR OWN parent container's width! Meanwhile, the `:has()` parent relational selector lets a card style itself based on what child state is inside it (e.g. a checked box).",
            analogy: "A `@media` query checks how big the house is; a `@container` query checks how wide the specific shelf is before deciding whether a card lays out horizontally or vertically.",
            example: ".card-host { container-type: inline-size; }\n@container (min-width: 420px) {\n  .pet-card { display: flex; gap: 16px; }\n}\n.field:has(input:invalid) { border-color: #f43f5e; }",
            output: "Component switches layout based on host width; parent highlights invalid child",
            examples: [
                {
                    label: "Core Syntax: Reusable Container Query",
                    code: ".sidebar-slot { container-type: inline-size; }\n@container (max-width: 320px) {\n  .stat-row { flex-direction: column; }\n}",
                    output: "Same component adapts seamlessly in narrow sidebars vs wide dashboards"
                },
                {
                    label: "Real-World Pattern: Parent Styling with :has()",
                    code: ".quiz-card:has(input:checked) {\n  border-color: #10b981;\n  background: #f0fdf4;\n}",
                    output: "Card automatically turns emerald green when its child radio input is checked"
                }
            ],
            keyPoints: [
                "Always declare `container-type: inline-size` on the parent wrapper before writing `@container` rules.",
                "`:has()` eliminates the need for JS toggle classes in many pure-CSS interactive cards.",
                "Supported across all modern evergreen browsers."
            ],
            pitfall: "Forgetting `container-type: inline-size;` on an ancestor causes `@container` queries inside it never to match.",
            question: "How does a CSS `@container` query differ from an `@media` query?",
            options: ["@container only runs in print stylesheets", "@container responds to a parent container's dimensions rather than the full browser viewport", "@container replaces Flexbox", "@container is used to animate SVG paths"],
            answer: 1,
            hint: "It enables truly portable components regardless of whether they sit in a narrow sidebar or wide main panel."
        },
        {
            id: "cs_3_5",
            level: 3,
            levelName: "Advanced Engineering",
            title: "GPU Transforms, Filters & Layering",
            icon: "fa-solid fa-layer-group",
            duration: "7 min",
            tags: ["Performance", "Animation"],
            concept: "High-framerate animations (60fps+) animate GPU-composited properties like `transform` (`translate`, `scale`, `rotate`) and `opacity` instead of CPU-heavy layout properties (`top`, `left`, `width`). CSS `backdrop-filter: blur()`, `filter: drop-shadow()`, and isolated `z-index` stacking contexts polish UI depth cleanly.",
            analogy: "Moving a card via `top`/`left` forces the browser to re-measure the whole page layout every frame, whereas `transform: translateY(-4px)` slides an already-painted sticker smoothly on the graphics card.",
            example: ".floating-badge {\n  backdrop-filter: blur(12px);\n  transform: translate3d(0, -4px, 0) scale(1.02);\n  filter: drop-shadow(0 8px 16px rgba(15, 23, 42, 0.14));\n}",
            output: "Frosted glass pill + silky GPU elevation & crisp SVG drop shadow",
            examples: [
                {
                    label: "Core Syntax: 60fps Hover Transform",
                    code: ".pet-card {\n  transition: transform 0.22s cubic-bezier(0.34, 1.56, 0.64, 1);\n}\n.pet-card:hover { transform: translateY(-6px) scale(1.02); }",
                    output: "Bouncy zero-reflow lift on hover"
                },
                {
                    label: "Real-World Pattern: SVG-Friendly drop-shadow",
                    code: "/* Unlike box-shadow, filter: drop-shadow hugs transparent SVG contours! */\n.mythic-pet svg {\n  filter: drop-shadow(0 10px 16px rgba(139, 92, 246, 0.25));\n}",
                    output: "Aura shadow wraps the dragon/fox silhouette directly"
                }
            ],
            keyPoints: [
                "Use `transform` and `opacity` for smooth keyframe animations instead of animating `width`, `height`, or `margin`.",
                "`filter: drop-shadow(...)` traces actual transparent SVG shapes, whereas `box-shadow` only traces rectangles.",
                "`isolation: isolate` creates a clean local `z-index` stacking context without leaking."
            ],
            pitfall: "Animating `height` or `left`/`margin-top` continuously inside `@keyframes` triggers expensive browser reflows and stutters on mobile devices.",
            question: "Which pair of CSS properties can be animated purely on the GPU compositor without triggering expensive page layout reflows?",
            options: ["width and height", "margin and padding", "transform and opacity", "font-size and border-width"],
            answer: 2,
            hint: "Browser engines composite spatial transforms and transparency directly without re-calculating neighbors."
        }
    ],
    cpp: [
        {
            id: "cp_1_4",
            level: 1,
            levelName: "Basic Foundations",
            title: "`std::string` & Safe User Input",
            icon: "fa-solid fa-quote-right",
            duration: "5 min",
            tags: ["Strings", "STL"],
            concept: "Modern C++ replaces raw C `char[]` arrays with the safe, dynamic `<string>` class (`std::string`). It supports `.length()`, `+` concatenation, and `.substr()`, while `std::getline(std::cin, name)` reads full multi-word lines safely unlike `std::cin >>`, which stops at spaces.",
            analogy: "`std::cin >>` stops at the first space like grabbing only the first word of a title; `std::getline` reads the whole sentence smoothly into an auto-expanding `std::string`.",
            example: "#include <iostream>\n#include <string>\nstd::string pet = \"Solar Drake\";\nstd::cout << pet.substr(0, 5) << \" (len \" << pet.length() << \")\";",
            output: "Solar (len 11)",
            examples: [
                {
                    label: "Core Syntax: Dynamic std::string Operations",
                    code: "std::string tag = \"Byte\";\ntag += \"Buddy\";\nstd::cout << tag << \" | First: \" << tag[0];",
                    output: "ByteBuddy | First: B"
                },
                {
                    label: "Real-World Pattern: Safe Full-Line Input",
                    code: "// Reads entire phrase including spaces cleanly\nstd::string fullName = \"Asha Patel\";\nif (!fullName.empty()) {\n    std::cout << \"Welcome, \" << fullName << \"!\\n\";\n}",
                    output: "Welcome, Asha Patel!"
                }
            ],
            keyPoints: [
                "Always `#include <string>` when using `std::string` and `std::getline`.",
                "Use `.empty()` and `.length()` for clarity and safety.",
                "Unlike Java/Python, C++ `std::string` is mutable—`str[0] = 'X';` works directly!"
            ],
            pitfall: "Mixing `std::cin >> num;` right before `std::getline(...)` leaves a leftover `\\n` newline in the buffer; clear it with `std::cin.ignore()`.",
            question: "Which function reads a complete line of text containing spaces from `std::cin` into a `std::string`?",
            options: ["std::cin >> line;", "std::getline(std::cin, line);", "std::read(line);", "std::scan(line);"],
            answer: 1,
            hint: "It literally reads an entire 'line' stream up to the newline character."
        },
        {
            id: "cp_1_5",
            level: 1,
            levelName: "Basic Foundations",
            title: "References (`&`) & Pass-by-Const-Ref",
            icon: "fa-solid fa-link",
            duration: "5 min",
            tags: ["Memory", "Performance"],
            concept: "A C++ Reference (`int& ref = score;`) is a safe, non-null alias to an existing variable. Passing large objects by `const T&` gives functions zero-copy speed (avoiding cloning large strings or vectors) while guaranteeing the caller's data cannot be modified accidentally.",
            analogy: "Pass-by-value photocopies a 500-page book before reading it. Pass-by-`const&` lets the function read your actual book through a protective glass sheet—instant and tamper-proof!",
            example: "void boostXP(int& xp, int add) { xp += add; }\nvoid printTitle(const std::string& s) { std::cout << s; }\nint myXP = 50;\nboostXP(myXP, 25);\nstd::cout << myXP;",
            output: "75",
            examples: [
                {
                    label: "Core Syntax: Mutating Alias with &",
                    code: "int mood = 60;\nint& moodAlias = mood;\nmoodAlias = 95;\nstd::cout << mood;",
                    output: "95"
                },
                {
                    label: "Real-World Pattern: Zero-Copy const& Parameter",
                    code: "void logPet(const std::string& name) {\n    // name cannot be modified, zero copy made!\n    std::cout << \"Pet: \" << name << \"\\n\";\n}\nlogPet(\"Zephyr\");",
                    output: "Pet: Zephyr"
                }
            ],
            keyPoints: [
                "Use `T&` only when the function intentionally mutates the caller's variable.",
                "Default to `const T&` for non-primitive arguments (`std::string`, `std::vector`) in C++.",
                "References must be initialized on declaration and cannot be reseated or `nullptr`."
            ],
            pitfall: "Passing a huge `std::vector<int>` by value (`void f(std::vector<int> v)`) copies thousands of elements silently on every call!",
            question: "Why is `void printSummary(const std::string& text)` preferred over `void printSummary(std::string text)`?",
            options: ["It allows modifying the caller's variable", "It avoids copying the string in memory while preventing accidental edits", "It converts the string to a pointer automatically", "It prints twice as bright on terminal"],
            answer: 1,
            hint: "`const` guarantees read-only safety while `&` passes an alias without copying bytes."
        },
        {
            id: "cp_2_4",
            level: 2,
            levelName: "Intermediate Logic",
            title: "Structs, Enum Class & Namespaces",
            icon: "fa-solid fa-folder-tree",
            duration: "6 min",
            tags: ["Clean C++", "Types"],
            concept: "C++ `struct` bundles related fields cleanly (public by default), `enum class` defines strongly typed state sets without name collisions, and `namespace` wraps libraries to prevent symbol clashes across multi-file engineering teams.",
            analogy: "`enum class Emotion { Happy, Sleepy }` acts like a sealed color swatch set—you can never accidentally compare `Emotion::Happy` to an unrelated `int`!",
            example: "enum class Stage { Hatchling = 1, Youth, Sovereign };\nstruct PetProfile { std::string name; Stage stage; };\nPetProfile p{\"Pyra\", Stage::Youth};\nstd::cout << p.name << \" stage=\" << (int)p.stage;",
            output: "Pyra stage=2",
            examples: [
                {
                    label: "Core Syntax: Scoped enum class",
                    code: "enum class Mode { Easy, Hard };\nMode m = Mode::Hard;\nif (m == Mode::Hard) std::cout << \"Hardcore!\";",
                    output: "Hardcore!"
                },
                {
                    label: "Real-World Pattern: Namespace Isolation",
                    code: "namespace ByteAudio {\n    int volume = 80;\n}\nstd::cout << ByteAudio::volume;",
                    output: "80"
                }
            ],
            keyPoints: [
                "Prefer `enum class` over unscoped C `enum` so values stay scoped inside `EnumName::Value`.",
                "In C++, the only language difference between `struct` and `class` is default visibility (`public` vs `private`).",
                "Never put `using namespace std;` inside `.h` header files—it pollutes every file that `#include`s it."
            ],
            pitfall: "Writing `using namespace std;` inside a shared header file can trigger subtle naming collisions (e.g. custom `distance` or `count`).",
            question: "In C++, how do `struct` and `class` differ by default when no `public:`/`private:` access label is written?",
            options: ["struct cannot contain functions", "struct members default to `public`, whereas class members default to `private`", "class cannot be stored on the stack", "struct automatically inherits from std::vector"],
            answer: 1,
            hint: "It comes down strictly to default member & inheritance visibility."
        },
        {
            id: "cp_2_5",
            level: 2,
            levelName: "Intermediate Logic",
            title: "Initializer Lists & Method Constness",
            icon: "fa-solid fa-sliders",
            duration: "6 min",
            tags: ["OOP", "Efficiency"],
            concept: "C++ constructors initialize member fields directly before the body runs using Member Initializer Lists (`Pet(std::string n) : name(std::move(n)) {}`). Marking read-only getter methods `const` (`int getHP() const`) allows calling them safely on `const Pet&` objects!",
            analogy: "An initializer list builds the room already painted at move-in time, instead of moving into an empty white room and repainting it afterward inside the constructor body.",
            example: "class Companion {\n    std::string name;\n    int hp;\npublic:\n    Companion(std::string n, int h) : name(n), hp(h) {}\n    int getHP() const { return hp; }\n};\nconst Companion c(\"Lumina\", 100);\nstd::cout << c.getHP();",
            output: "100",
            examples: [
                {
                    label: "Core Syntax: Fast Initializer List",
                    code: "struct Point {\n    int x, y;\n    Point(int px, int py) : x(px), y(py) {}\n};\nPoint pt(10, 20);\nstd::cout << pt.x + pt.y;",
                    output: "30"
                },
                {
                    label: "Real-World Pattern: const-Correct Getters",
                    code: "class Badge { int pts; public: Badge(int p): pts(p) {} int get() const { return pts; } };\nvoid show(const Badge& b) { std::cout << b.get(); }\nshow(Badge(50));",
                    output: "50"
                }
            ],
            keyPoints: [
                "`const` fields and reference members MUST be initialized in the member initializer list.",
                "Class fields always initialize in the order they are declared inside the class, regardless of list order.",
                "Always tag read-only getters with trailing `const` so `const` references can call them."
            ],
            pitfall: "Forgetting trailing `const` on `getHealth()` makes the compiler reject calling `pet.getHealth()` whenever `pet` is passed as `const Pet&`!",
            question: "Why should getter methods like `int getScore() const` include a trailing `const` qualifier in C++?",
            options: ["To convert the return integer into a constant pointer", "To promise the method does not mutate the object so it can be called on `const` references", "To allocate the object in static memory", "To bypass private encapsulation"],
            answer: 1,
            hint: "`const` objects and `const&` parameters may only invoke methods marked `const`."
        },
        {
            id: "cp_3_4",
            level: 3,
            levelName: "Advanced Engineering",
            title: "RAII & Smart Pointers (`unique_ptr`)",
            icon: "fa-solid fa-shield-cat",
            duration: "7 min",
            tags: ["Modern C++", "RAII"],
            concept: "Modern C++ avoids raw `new`/`delete` memory leaks via **RAII** (Resource Acquisition Is Initialization) and `<memory>` smart pointers. `std::unique_ptr<T>` grants sole ownership and deletes the heap object automatically when leaving scope; `std::shared_ptr<T>` uses reference counting for shared ownership.",
            analogy: "A raw `new`/`delete` pointer is like remembering to return a rental car key manually. `std::make_unique` attaches an automatic return drone that flies the resource back the instant the block ends—even if an exception throws!",
            example: "#include <memory>\nauto ptr = std::make_unique<int>(42);\nstd::cout << *ptr << \"\\n\";\n// Automatically freed when ptr leaves scope — zero delete needed!",
            output: "42",
            examples: [
                {
                    label: "Core Syntax: std::make_unique Ownership",
                    code: "#include <memory>\nstruct Pet { int lvl = 3; };\nauto pet = std::make_unique<Pet>();\nstd::cout << pet->lvl;",
                    output: "3"
                },
                {
                    label: "Real-World Pattern: Transfer Ownership via std::move",
                    code: "auto p1 = std::make_unique<int>(99);\nauto p2 = std::move(p1); // p1 becomes nullptr\nstd::cout << (p1 == nullptr) << \" \" << *p2;",
                    output: "1 99"
                }
            ],
            keyPoints: [
                "Prefer `std::make_unique<T>(...)` over raw `new T(...)` in modern C++ (C++14+).",
                "`unique_ptr` has zero runtime overhead over a raw pointer and cannot be accidentally copied.",
                "Use `std::move()` to transfer ownership of a `unique_ptr` cleanly."
            ],
            pitfall: "Trying to copy a `unique_ptr` (`auto b = a;`) fails to compile—exclusive ownership requires transferring via `std::move(a)`.",
            question: "Which Modern C++ smart pointer guarantees exclusive ownership and automatically frees heap memory upon leaving scope?",
            options: ["std::raw_ptr", "std::unique_ptr", "std::auto_free", "std::heap_ref"],
            answer: 1,
            hint: "Only ONE owner can hold it at any time—its name literally reflects uniqueness."
        },
        {
            id: "cp_3_5",
            level: 3,
            levelName: "Advanced Engineering",
            title: "Templates, Lambdas & `<algorithm>`",
            icon: "fa-solid fa-bolt",
            duration: "7 min",
            tags: ["Generic C++", "STL"],
            concept: "C++ Templates (`template <typename T>`) generate type-safe generic functions and data structures at compile time with zero virtual overhead. Paired with inline C++11 Lambdas (`[capture](params) { ... }`) and `<algorithm>` utilities like `std::sort` and `std::find_if`, code stays compact and blazing fast.",
            analogy: "A C++ template is a high-precision 3D printer blueprint: pass `<int>` or `<double>` and the compiler stamps out optimized native machine code tailored specifically for that type!",
            example: "#include <vector>\n#include <algorithm>\nstd::vector<int> v = {30, 10, 20};\nstd::sort(v.begin(), v.end(), [](int a, int b) { return a > b; });\nstd::cout << v[0];",
            output: "30",
            examples: [
                {
                    label: "Core Syntax: Generic Function Template",
                    code: "template <typename T>\nT pickMax(T a, T b) { return (a > b) ? a : b; }\nstd::cout << pickMax(10, 25) << \" \" << pickMax(2.5, 1.2);",
                    output: "25 2.5"
                },
                {
                    label: "Real-World Pattern: Lambda Capture + Count",
                    code: "int minScore = 50;\nstd::vector<int> scores = {20, 65, 80, 40};\nint passed = std::count_if(scores.begin(), scores.end(),\n    [minScore](int s) { return s >= minScore; });\nstd::cout << passed;",
                    output: "2"
                }
            ],
            keyPoints: [
                "Range-based loops (`for (const auto& x : vec)`) eliminate off-by-one iterator errors.",
                "Square brackets `[...]` in a lambda capture local variables by value (`[x]`) or reference (`[&x]`).",
                "`<algorithm>` operations (`std::sort`, `std::count_if`, `std::transform`) run at native optimized speed."
            ],
            pitfall: "Capturing a local variable by reference `[&x]` in a lambda that outlives the current function leaves a dangling reference!",
            question: "In a C++ lambda expression `[&bonus](int xp) { return xp + bonus; }`, what do the leading square brackets `[&bonus]` do?",
            options: ["Declare an array named bonus", "Capture the outer variable `bonus` by reference for use inside the lambda", "Specify a generic template return type", "Sort parameters alphabetically"],
            answer: 1,
            hint: "Square brackets form the lambda capture list."
        }
    ],
    sql: [
        {
            id: "sq_1_4",
            level: 1,
            levelName: "Basic Foundations",
            title: "`INSERT`, `UPDATE` & `DELETE`",
            icon: "fa-solid fa-pen-to-square",
            duration: "5 min",
            tags: ["CRUD", "DML"],
            concept: "Data Manipulation Language (DML) commands modify database rows safely: `INSERT INTO table (...) VALUES (...)` creates records, `UPDATE table SET col = val WHERE ...` modifies matching records, and `DELETE FROM table WHERE ...` removes rows cleanly.",
            analogy: "`UPDATE` without a `WHERE` clause is like painting EVERY house on the street instead of only house `#42`!",
            example: "INSERT INTO companions (id, name, mood) VALUES (4, 'Lumina', 90);\nUPDATE companions SET mood = 100 WHERE id = 4;\nDELETE FROM companions WHERE id = 99;",
            output: "Row 4 inserted & updated to mood=100; row 99 removed cleanly",
            examples: [
                {
                    label: "Core Syntax: Multi-Row INSERT",
                    code: "INSERT INTO badges (code, pts)\nVALUES ('loop_master', 25), ('sql_pro', 40);",
                    output: "2 rows inserted in a single statement"
                },
                {
                    label: "Real-World Pattern: Safe Targeted UPDATE",
                    code: "-- Always run a SELECT with the same WHERE first!\nUPDATE users SET streak = streak + 1\nWHERE id = 12 AND active = 1;",
                    output: "1 row updated safely"
                }
            ],
            keyPoints: [
                "ALWAYS include a strict `WHERE` condition before executing `UPDATE` or `DELETE`.",
                "List explicit column names in `INSERT INTO tbl (col1, col2)` so schema changes never misalign values.",
                "Test destructive conditions with `SELECT * FROM tbl WHERE ...` first."
            ],
            pitfall: "Executing `DELETE FROM users;` with no `WHERE` clause wipes EVERY single row in the table immediately!",
            question: "What happens if you run `UPDATE companions SET mood = 0;` without any `WHERE` clause?",
            options: ["Syntax error prevents running", "Only the first row changes", "Every single row in `companions` has `mood` overwritten to 0", "Nothing changes"],
            answer: 2,
            hint: "`WHERE` restricts which rows are touched—without it, the change applies table-wide."
        },
        {
            id: "sq_1_5",
            level: 1,
            levelName: "Basic Foundations",
            title: "`DISTINCT`, `IN`, `BETWEEN` & `NULL`",
            icon: "fa-solid fa-filter",
            duration: "5 min",
            tags: ["Filtering", "Operators"],
            concept: "Clean SQL filtering relies on `SELECT DISTINCT` to deduplicate values, `IN (...)` to match sets concisely, `BETWEEN a AND b` for inclusive ranges, and `IS NULL` / `IS NOT NULL` to check missing data—because `= NULL` evaluates to unknown (`NULL`), never true!",
            analogy: "`NULL` doesn't mean zero or empty string—it means 'unknown mystery box'. Comparing `box = unknown` is always unknown, so you ask `IS NULL` instead.",
            example: "SELECT DISTINCT pet_type FROM companions\nWHERE stage BETWEEN 2 AND 3\n  AND retired_at IS NULL;",
            output: "Unique evolved pet types that are still active",
            examples: [
                {
                    label: "Core Syntax: Set & Range Filtering",
                    code: "SELECT name, xp FROM quests\nWHERE lang IN ('python', 'go')\n  AND xp BETWEEN 20 AND 50;",
                    output: "Returns Python/Go quests awarding 20..50 XP inclusive"
                },
                {
                    label: "Real-World Pattern: Safe Pattern & NULL Check",
                    code: "SELECT username FROM users\nWHERE bio IS NOT NULL\n  AND username LIKE 'Dev%';",
                    output: "Users with non-null bios starting with 'Dev'"
                }
            ],
            keyPoints: [
                "Use `IS NULL` and `IS NOT NULL`—never `= NULL` or `!= NULL`.",
                "`BETWEEN 10 AND 20` is inclusive of both `10` and `20`.",
                "`IN ('python', 'sql')` is cleaner and less error-prone than chained `OR` clauses."
            ],
            pitfall: "Writing `WHERE deleted_at = NULL` returns ZERO rows in standard SQL—always write `IS NULL`!",
            question: "Which SQL condition properly checks for rows where the `email` column has no stored value (`NULL`)?",
            options: ["WHERE email = NULL", "WHERE email == NULL", "WHERE email IS NULL", "WHERE email EMPTY"],
            answer: 2,
            hint: "SQL uses the two-word operator `IS` rather than `=` for unknown `NULL` values."
        },
        {
            id: "sq_2_4",
            level: 2,
            levelName: "Intermediate Logic",
            title: "`CASE WHEN` & `COALESCE` Logic",
            icon: "fa-solid fa-code-branch",
            duration: "6 min",
            tags: ["Expressions", "Reporting"],
            concept: "SQL adds conditional branching directly inside queries using `CASE WHEN condition THEN val ... ELSE fallback END`, allowing you to bucket scores into tiers cleanly. Meanwhile, `COALESCE(col, 'Default')` returns the first non-null value cleanly.",
            analogy: "`CASE WHEN` works like an inline `if / elif / else` inside your `SELECT` column, turning raw numbers like `950 XP` into readable badges like `'Grandmaster'`.",
            example: "SELECT name,\n  COALESCE(nickname, 'Unnamed') AS display_name,\n  CASE\n    WHEN xp >= 500 THEN 'Sovereign'\n    ELSE 'Apprentice'\n  END AS tier\nFROM users;",
            output: "Returns clean fallback display names alongside computed tier labels",
            examples: [
                {
                    label: "Core Syntax: Bucketing Data with CASE WHEN",
                    code: "SELECT title,\n  CASE WHEN difficulty = 3 THEN 'Hard' ELSE 'Standard' END AS label\nFROM quests;",
                    output: "Labels quests cleanly right inside the result set"
                },
                {
                    label: "Real-World Pattern: Null-Safe Math with COALESCE",
                    code: "SELECT username, (base_xp + COALESCE(bonus_xp, 0)) AS total_xp\nFROM leaderboard;",
                    output: "Prevents `base_xp + NULL` from wiping out the entire sum to NULL!"
                }
            ],
            keyPoints: [
                "Arithmetic with `NULL` (`100 + NULL`) evaluates to `NULL` unless wrapped with `COALESCE(val, 0)`.",
                "You can also count conditionally: `SUM(CASE WHEN passed = 1 THEN 1 ELSE 0 END)`.",
                "Always end a `CASE` block with the `END` keyword."
            ],
            pitfall: "Adding a nullable bonus column directly (`xp + bonus`) turns total XP into `NULL` whenever `bonus` is `NULL`!",
            question: "What does `COALESCE(nickname, username, 'Guest')` return in SQL?",
            options: ["Concatenates all three strings", "Returns the first argument that is NOT `NULL`", "Deletes rows with null nicknames", "Returns all arguments as an array"],
            answer: 1,
            hint: "It scans left-to-right and picks the first non-missing value."
        },
        {
            id: "sq_2_5",
            level: 2,
            levelName: "Intermediate Logic",
            title: "`UNION`, `LEFT JOIN` & Anti-Joins",
            icon: "fa-solid fa-object-ungroup",
            duration: "6 min",
            tags: ["Relational", "Joins"],
            concept: "While `INNER JOIN` drops unmatched records, `LEFT JOIN` preserves every row from the left table—making it ideal to find missing items via `WHERE right.id IS NULL` (an Anti-Join). To stack rows vertically from two matching queries, use `UNION ALL` (keeps all) or `UNION` (deduplicates).",
            analogy: "An `INNER JOIN` only keeps students who turned in a permission slip; a `LEFT JOIN ... WHERE slip.id IS NULL` lists the students who haven't turned one in yet!",
            example: "-- Find companions with zero earned trophies\nSELECT c.name\nFROM companions c\nLEFT JOIN trophies t ON c.id = t.pet_id\nWHERE t.id IS NULL;",
            output: "Companions that do not yet have any matching trophy row",
            examples: [
                {
                    label: "Core Syntax: Vertical Stack with UNION ALL",
                    code: "SELECT name, 'Quest' AS src FROM quests\nUNION ALL\nSELECT name, 'Game' AS src FROM minigames;",
                    output: "Combined unified activity feed list"
                },
                {
                    label: "Real-World Pattern: Anti-Join for Unstarted Users",
                    code: "SELECT u.username\nFROM users u\nLEFT JOIN submissions s ON u.id = s.user_id\nWHERE s.id IS NULL;",
                    output: "Users who have never submitted a single solution yet"
                }
            ],
            keyPoints: [
                "Prefer `UNION ALL` over `UNION` unless you explicitly need slow duplicate sorting/removal.",
                "Every query combined in a `UNION` must select the exact same number of columns with compatible types.",
                "Using `LEFT JOIN` + `IS NULL` is the classic relational pattern for finding 'never happened' gaps."
            ],
            pitfall: "Putting a filter on the right-side table inside `WHERE` (e.g., `WHERE t.tier = 'Gold'`) silently turns your `LEFT JOIN` into an `INNER JOIN`!",
            question: "Which SQL query pattern finds all users from `users` who have zero matching records in `submissions`?",
            options: ["INNER JOIN submissions WHERE submissions.id = NULL", "LEFT JOIN submissions ON ... WHERE submissions.id IS NULL", "RIGHT JOIN submissions", "UNION users AND submissions"],
            answer: 1,
            hint: "`LEFT JOIN` keeps every user and fills `NULL` for missing submissions; checking `IS NULL` isolates the unmatched ones."
        },
        {
            id: "sq_3_4",
            level: 3,
            levelName: "Advanced Engineering",
            title: "Common Table Expressions (CTEs)",
            icon: "fa-solid fa-diagram-next",
            duration: "7 min",
            tags: ["Modern SQL", "Readability"],
            concept: "A Common Table Expression (`WITH cte_name AS (...)`) defines a named temporary result set right above your main query. Instead of cramming deeply nested subqueries inside subqueries, CTEs break complex analytics into clear top-to-bottom steps.",
            analogy: "Nested subqueries read inside-out like Russian dolls. A CTE reads cleanly top-to-bottom like named recipe prep bowls: first `WITH high_earners AS (...)`, then `SELECT * FROM high_earners`.",
            example: "WITH top_coders AS (\n  SELECT user_id, SUM(xp) AS total_xp\n  FROM activity_log\n  GROUP BY user_id\n  HAVING SUM(xp) >= 200\n)\nSELECT u.username, t.total_xp\nFROM users u\nJOIN top_coders t ON u.id = t.user_id;",
            output: "Clean joined leaderboard of users with >= 200 logged XP",
            examples: [
                {
                    label: "Core Syntax: Named CTE Step",
                    code: "WITH active_pets AS (\n  SELECT id, name, mood FROM pets WHERE mood >= 70\n)\nSELECT COUNT(*) FROM active_pets;",
                    output: "Counts happy pets cleanly via named CTE"
                },
                {
                    label: "Real-World Pattern: Chained Multi-CTE Funnel",
                    code: "WITH step1 AS (SELECT id FROM users WHERE active = 1),\nstep2 AS (SELECT user_id FROM lessons WHERE user_id IN (SELECT id FROM step1))\nSELECT COUNT(DISTINCT user_id) FROM step2;",
                    output: "Funnel step counts readable top-to-bottom"
                }
            ],
            keyPoints: [
                "CTEs improve team maintainability by turning 50-line queries into self-documenting steps.",
                "Multiple CTEs are separated by a comma after a single `WITH` keyword (`WITH a AS (...), b AS (...)`).",
                "`WITH RECURSIVE` can traverse hierarchical trees like folders or org charts."
            ],
            pitfall: "Writing a second `WITH` keyword when chaining two CTEs triggers a syntax error—separate them with `, b AS (...)`.",
            question: "Which SQL clause introduces a Common Table Expression (CTE) at the top of a query?",
            options: ["DEFINE", "WITH", "TEMP AS", "DECLARE"],
            answer: 1,
            hint: "It starts with a 4-letter preposition: `___ cte_name AS (SELECT ...)`."
        },
        {
            id: "sq_3_5",
            level: 3,
            levelName: "Advanced Engineering",
            title: "Window Functions (`OVER`, `RANK`)",
            icon: "fa-solid fa-ranking-star",
            duration: "7 min",
            tags: ["Analytics", "Advanced SQL"],
            concept: "Unlike `GROUP BY`, which collapses many rows into one summary row, Window Functions (`SUM(...) OVER (...)`, `RANK() OVER (PARTITION BY ... ORDER BY ...)`) compute rankings, running totals, and peer comparisons WHILE keeping every individual row intact!",
            analogy: "`GROUP BY` squeezes every student into one class-average row; a Window Function leaves every student on their own row and prints their individual rank right beside them.",
            example: "SELECT username, clan_id, xp,\n  RANK() OVER (PARTITION BY clan_id ORDER BY xp DESC) AS clan_rank\nFROM users;",
            output: "Ranks every user inside their own clan without losing individual user rows",
            examples: [
                {
                    label: "Core Syntax: Leaderboard Ties vs Row Numbers",
                    code: "SELECT name, score,\n  ROW_NUMBER() OVER (ORDER BY score DESC) AS row_num,\n  DENSE_RANK() OVER (ORDER BY score DESC) AS tie_rank\nFROM arena_scores;",
                    output: "Assigns both sequential row numbers and tie-aware ranks"
                },
                {
                    label: "Real-World Pattern: Running Cumulative Total",
                    code: "SELECT day_num, xp_earned,\n  SUM(xp_earned) OVER (ORDER BY day_num) AS cumulative_xp\nFROM daily_log;",
                    output: "Displays each day alongside running cumulative XP sum"
                }
            ],
            keyPoints: [
                "The `OVER (...)` clause is what identifies a Window Function.",
                "`PARTITION BY col` resets the window calculation per category (e.g. per language or per clan).",
                "Remember SQL execution order: window functions run AFTER `WHERE` and `GROUP BY`, so filter window results using a CTE!"
            ],
            pitfall: "Putting `WHERE RANK() OVER (...) <= 3` directly in the same query throws an error—wrap it inside a `WITH ranked AS (...)` CTE first!",
            question: "How do SQL Window Functions (`OVER (...)`) differ from aggregate `GROUP BY` queries?",
            options: ["Window functions work only on text columns", "Window functions compute calculations across related rows while preserving each individual row in the output", "Window functions permanently delete duplicate rows", "Window functions bypass database permissions"],
            answer: 1,
            hint: "`GROUP BY` collapses rows into groups; `OVER (...)` keeps every row visible."
        }
    ],
    go: [
        {
            id: "go_1_4",
            level: 1,
            levelName: "Basic Foundations",
            title: "Multi-Return Functions & Explicit Errors",
            icon: "fa-solid fa-circle-exclamation",
            duration: "5 min",
            tags: ["Error Handling", "Functions"],
            concept: "Go intentionally has NO `try/catch` exceptions! Instead, Go functions natively return multiple values—typically `(result, err)`—and callers immediately handle errors with the idiomatic `if err != nil { ... }` guard pattern.",
            analogy: "Instead of tossing a surprise glass bottle across rooms (`throw`), Go politely hands you a two-slot tray `(package, damageReport)` so you inspect `damageReport != nil` right on the spot.",
            example: "func divide(a, b int) (int, error) {\n    if b == 0 { return 0, errors.New(\"zero divisor\") }\n    return a / b, nil\n}\nres, err := divide(10, 2)\nif err == nil { fmt.Println(res) }",
            output: "5",
            examples: [
                {
                    label: "Core Syntax: Returning (Value, error)",
                    code: "func parseXP(raw string) (int, error) {\n    val, err := strconv.Atoi(raw)\n    if err != nil { return 0, err }\n    return val, nil\n}",
                    output: "Clean explicit propagation or fallback with zero hidden throws"
                },
                {
                    label: "Real-World Pattern: Guard Clause Style",
                    code: "if val, err := parseXP(\"250\"); err != nil {\n    fmt.Println(\"Invalid XP:\", err)\n} else {\n    fmt.Println(\"Loaded XP:\", val)\n}",
                    output: "Loaded XP: 250"
                }
            ],
            keyPoints: [
                "`nil` means zero error occurred in Go.",
                "Use `errors.New(...)` or `fmt.Errorf(\"wrap: %w\", err)` to add context when returning errors upward.",
                "Never discard an important error with `_` silently in production code."
            ],
            pitfall: "Ignoring `err` with `val, _ := ...` hides file or network failures until downstream crashes occur.",
            question: "How does idiomatic Go handle runtime failures from functions like file reading or number parsing?",
            options: ["Using `try { } catch (e) { }` blocks", "Functions return `(value, err)` and callers check `if err != nil`", "Using `@Throws` annotations", "Automatic retries built into Go"],
            answer: 1,
            hint: "Go treats errors as ordinary return values inspected right after the call."
        },
        {
            id: "go_1_5",
            level: 1,
            levelName: "Basic Foundations",
            title: "Strings, Runes, Constants & `iota`",
            icon: "fa-solid fa-hashtag",
            duration: "5 min",
            tags: ["Unicode", "Constants"],
            concept: "Go strings store UTF-8 encoded bytes, while Unicode code points are called `rune`s (`int32`). Iterating a string with `for idx, r := range str` decodes full Unicode runes properly. Meanwhile, `iota` auto-increments enum-like `const` declarations cleanly.",
            analogy: "`byte` is a single storage brick; some emojis (`🔥`) need 4 bricks to form one character (`rune`), so `range` reads whole characters smoothly!",
            example: "const (\n    StageEgg = iota\n    StageBaby\n    StageYouth\n    StageSovereign\n)\nfmt.Println(StageYouth) // 2",
            output: "2",
            examples: [
                {
                    label: "Core Syntax: Auto-Numbered Constants with iota",
                    code: "const (\n    RoleStudent = iota + 1 // 1\n    RoleMentor             // 2\n    RoleAdmin              // 3\n)\nfmt.Println(RoleStudent, RoleAdmin)",
                    output: "1 3"
                },
                {
                    label: "Real-World Pattern: Byte Length vs Unicode Rune Count",
                    code: "s := \"Go 🔥\"\nfmt.Println(\"Bytes:\", len(s))\nfmt.Println(\"Runes:\", utf8.RuneCountInString(s))",
                    output: "Bytes: 7\nRunes: 4"
                }
            ],
            keyPoints: [
                "`len(str)` measures UTF-8 byte count, NOT human character count when emojis or accents are present!",
                "`const` blocks reuse the previous expression and increment `iota` starting at `0`.",
                "Strings in Go are immutable slices of bytes."
            ],
            pitfall: "Indexing `str[0]` reads a raw byte, which splits multi-byte emojis in half; iterate with `range` to process runes safely.",
            question: "Inside a Go `const (...)` block, what does the built-in `iota` identifier do?",
            options: ["Allocates dynamic heap pointers", "Auto-generates successive untyped integer constants starting from 0", "Imports external Go packages", "Locks a mutex automatically"],
            answer: 1,
            hint: "Go uses it inside grouped constants (`0, 1, 2, ...`) in place of an `enum` keyword."
        },
        {
            id: "go_2_4",
            level: 2,
            levelName: "Intermediate Logic",
            title: "Maps, Comma-Ok & `range` Loops",
            icon: "fa-solid fa-key",
            duration: "6 min",
            tags: ["Data Structures", "Maps"],
            concept: "Go's built-in `map[KeyType]ValueType` provides hash-table lookups. Always initialize maps via `make(map[string]int)` or literals before writing, and use the two-value \"comma-ok\" idiom (`val, ok := m[k]`) to distinguish a missing key from a stored zero value!",
            analogy: "Checking a `map[string]int` normally returns `0` whether the player has 0 points OR isn't in the game yet. Comma-ok checks `(score, exists)` so you know for certain!",
            example: "xp := map[string]int{\"Pyra\": 120, \"Kitsu\": 0}\nval, ok := xp[\"Unknown\"]\nfmt.Println(val, ok) // 0 false\nfor name, score := range xp {\n    fmt.Println(name, score)\n}",
            output: "0 false\nPyra 120\nKitsu 0",
            examples: [
                {
                    label: "Core Syntax: Comma-Ok Presence Check",
                    code: "scores := map[string]int{\"Pyra\": 0}\nval, exists := scores[\"Pyra\"]\nfmt.Printf(\"val=%d exists=%v\\n\", val, exists)",
                    output: "val=0 exists=true"
                },
                {
                    label: "Real-World Pattern: Counting with make() + delete()",
                    code: "counts := make(map[string]int)\ncounts[\"win\"]++\ndelete(counts, \"temp\")\nfmt.Println(counts[\"win\"])",
                    output: "1"
                }
            ],
            keyPoints: [
                "Writing to an uninitialized `var m map[string]int` (a `nil` map) panics at runtime—always initialize with `make(...)` or `{}`!",
                "Go map iteration order with `range` is intentionally randomized.",
                "`range` returns `(index, valueCopy)` on slices and `(key, value)` on maps."
            ],
            pitfall: "Assigning `var m map[string]int; m[\"a\"] = 1` crashes with `panic: assignment to entry in nil map`!",
            question: "How do you reliably test whether key `\"boss\"` actually exists inside a Go map `scores` (even if its value is `0`)?",
            options: ["scores.hasKey(\"boss\")", "val, ok := scores[\"boss\"] (checking `ok`)", "scores[\"boss\"] != nil", "len(scores[\"boss\"]) > 0"],
            answer: 1,
            hint: "Go's comma-ok lookup returns the value alongside a boolean presence flag."
        },
        {
            id: "go_2_5",
            level: 2,
            levelName: "Intermediate Logic",
            title: "Pointer Receivers & `defer` Cleanup",
            icon: "fa-solid fa-broom",
            duration: "6 min",
            tags: ["Resource Safety", "Structs"],
            concept: "Methods with value receivers `(p Pet)` modify only a copy, whereas pointer receivers `(p *Pet)` mutate the actual struct in place. Meanwhile, Go's `defer` statement schedules cleanup calls (like `file.Close()` or `mu.Unlock()`) to run reliably right when the enclosing function returns, in LIFO order.",
            analogy: "`defer f.Close()` right after opening a file is like putting your car keys on the exit door hook the second you walk in—impossible to forget on the way out!",
            example: "type Pet struct { Energy int }\nfunc (p *Pet) Rest() { p.Energy = 100 }\nbuddy := Pet{Energy: 40}\nbuddy.Rest()\nfmt.Println(buddy.Energy) // 100!",
            output: "100",
            examples: [
                {
                    label: "Core Syntax: Value vs Pointer Receiver",
                    code: "type Counter struct { N int }\nfunc (c *Counter) Inc() { c.N++ }\nc := Counter{}\nc.Inc(); c.Inc()\nfmt.Println(c.N)",
                    output: "2"
                },
                {
                    label: "Real-World Pattern: Deferred Cleanup Order (LIFO)",
                    code: "func demo() {\n    defer fmt.Println(\"2: Final cleanup\")\n    defer fmt.Println(\"1: Inner unlock\")\n    fmt.Println(\"0: Work done\")\n}\ndemo()",
                    output: "0: Work done\n1: Inner unlock\n2: Final cleanup"
                }
            ],
            keyPoints: [
                "Use pointer receivers `(p *Pet)` whenever a method mutates fields or the struct is large.",
                "Arguments to `defer` evaluate immediately, while the function itself runs when returning.",
                "Multiple `defer` statements execute Last-In, First-Out (stack order)."
            ],
            pitfall: "Forgetting the `*` in `func (p Pet) SetMood(m int) { p.Mood = m }` silently updates a temporary copy instead of the caller's pet!",
            question: "What happens if a Go struct method modifies `p.XP += 10` using a value receiver `func (p Pet) AddXP()` instead of `(p *Pet)`?",
            options: ["It throws a compile error", "It updates only a local copy, leaving the original `Pet` unchanged", "It deletes the struct after returning", "It turns `Pet` into a global singleton"],
            answer: 1,
            hint: "Go passes receivers by value unless marked with `*`."
        },
        {
            id: "go_3_4",
            level: 3,
            levelName: "Advanced Engineering",
            title: "Interfaces & Implicit Satisfaction",
            icon: "fa-solid fa-plug",
            duration: "7 min",
            tags: ["Decoupling", "Polymorphism"],
            concept: "Go Interfaces define small behavior contracts (often 1–2 methods like `io.Reader` or `Speaker`). Remarkably, types satisfy interfaces **implicitly** in Go—no `implements` keyword is required! If a struct defines the required methods, it automatically satisfies the interface.",
            analogy: "In Java you sign a contract upfront (`implements`); in Go, if it walks like a Duck and implements `Quack() string`, Go automatically accepts it anywhere a `Ducker` is needed!",
            example: "type Speaker interface { Speak() string }\ntype Dragon struct{}\nfunc (Dragon) Speak() string { return \"Flame!\" }\nvar s Speaker = Dragon{}\nfmt.Println(s.Speak())",
            output: "Flame!",
            examples: [
                {
                    label: "Core Syntax: Small Focused Interfaces",
                    code: "type Rewardable interface { BonusXP() int }\nfunc grant(r Rewardable) { fmt.Println(\"+\", r.BonusXP(), \"XP\") }\n// Any struct with BonusXP() int works automatically!",
                    output: "+ 50 XP"
                },
                {
                    label: "Real-World Pattern: Type Assertion Safely",
                    code: "var val any = \"Mythic\"\nif s, ok := val.(string); ok {\n    fmt.Println(\"String len:\", len(s))\n}",
                    output: "String len: 6"
                }
            ],
            keyPoints: [
                "Keep Go interfaces small and consumer-defined (`type Saver interface { Save() error }`).",
                "`any` (alias for `interface{}`) holds any type, inspectable cleanly via `val, ok := x.(T)` or `switch x.(type)`.",
                "Implicit interfaces make mocking dependencies in unit tests effortless."
            ],
            pitfall: "Writing a bare type assertion `s := x.(string)` without `, ok` panics at runtime if `x` holds an `int`!",
            question: "How does a Go struct declare that it implements an interface like `Speaker`?",
            options: ["Using `struct Dragon implements Speaker`", "By inheriting `extends Speaker`", "Implicitly—simply by defining every method signature listed in `Speaker`", "With an `@Implements` comment"],
            answer: 2,
            hint: "Go features structural (duck-typed) implicit interface satisfaction with zero extra keywords."
        },
        {
            id: "go_3_5",
            level: 3,
            levelName: "Advanced Engineering",
            title: "`select`, `WaitGroup` & `context`",
            icon: "fa-solid fa-network-wired",
            duration: "7 min",
            tags: ["Concurrency", "Production Go"],
            concept: "Production concurrent Go coordinates goroutines cleanly using `sync.WaitGroup` (wait for N workers to finish without `time.Sleep` guesses), `select` to multiplex whichever channel is ready first (with timeouts!), and `context.Context` to propagate deadlines and cancellation across servers.",
            analogy: "`select` is like a multi-line customer desk picking up whichever phone rings first (`case msg := <-ch` or `case <-ctx.Done()`), while `WaitGroup` counts workers checking back in.",
            example: "var wg sync.WaitGroup\nwg.Add(1)\ngo func() {\n    defer wg.Done()\n    fmt.Println(\"Worker complete!\")\n}()\nwg.Wait()",
            output: "Worker complete!",
            examples: [
                {
                    label: "Core Syntax: Coordinated sync.WaitGroup",
                    code: "var wg sync.WaitGroup\nfor i := 1; i <= 2; i++ {\n    wg.Add(1)\n    go func(id int) { defer wg.Done(); fmt.Println(\"Job\", id) }(i)\n}\nwg.Wait()",
                    output: "Both goroutines finish deterministically before Wait() returns"
                },
                {
                    label: "Real-World Pattern: Channel Timeout with select",
                    code: "select {\ncase res := <-apiChan:\n    fmt.Println(\"Got:\", res)\ncase <-time.After(2 * time.Second):\n    fmt.Println(\"Request timed out safely!\")\n}",
                    output: "Prevents goroutines from hanging forever if an API stalls"
                }
            ],
            keyPoints: [
                "Always call `wg.Add(1)` BEFORE launching `go func()`, and put `defer wg.Done()` at the top of the goroutine.",
                "Always propagate `ctx context.Context` as the first parameter of network/DB functions.",
                "Use `select` with `time.After` or `ctx.Done()` so channels never deadlock indefinitely."
            ],
            pitfall: "Calling `wg.Add(1)` *inside* the spawned goroutine creates a race condition where `wg.Wait()` may return before the goroutine even starts!",
            question: "Why should `wg.Add(1)` always be called BEFORE spawning `go worker()` rather than inside `worker()`?",
            options: ["Go syntax prohibits calling WaitGroup inside goroutines", "Otherwise `wg.Wait()` could execute and return before the new goroutine even runs `Add(1)`", "`wg.Add` automatically creates a buffered channel", "To halve stack memory usage"],
            answer: 1,
            hint: "Think about the race between the parent reaching `wg.Wait()` and the runtime scheduling the child goroutine."
        }
    ]
};

/**
 * Curated Deep Learning Enhancements for core existing lessons
 * (Provides multi-example tabs, outputs, takeaways & pitfalls; remaining modules get clean structured defaults)
 */
export const ACADEMY_LESSON_ENRICHMENT = {
    py_1_1: {
        duration: "4 min",
        tags: ["Setup", "Output"],
        output: "Hello, ByteBuddy!",
        examples: [
            { label: "Core Syntax: First Print", code: "print('Hello, ByteBuddy!')", output: "Hello, ByteBuddy!" },
            { label: "Real-World Pattern: Multi-Arg & Separator", code: "print('Level', 1, 'Unlocked', sep=' -> ')", output: "Level -> 1 -> Unlocked" }
        ],
        keyPoints: [
            "Python executes top-to-bottom automatically with zero boilerplate `main()` wrapper needed.",
            "`print(a, b, sep='...')` formats multiple values cleanly without manual spaces."
        ],
        pitfall: "In Python 3, `print` is a function and MUST include parentheses: `print('hi')`, never `print 'hi'`."
    },
    py_1_2: {
        duration: "4 min",
        tags: ["Variables", "Types"],
        output: "Robo",
        examples: [
            { label: "Core Syntax: Dynamic Assignment", code: "pet_name = 'Robo'\npet_xp = 80\nis_sleeping = False\nprint(pet_name, type(pet_xp))", output: "Robo <class 'int'>" },
            { label: "Real-World Pattern: Snake Case & Multi-Assign", code: "health, energy = 100, 95\nhealth -= 15\nprint(f'HP={health}, Energy={energy}')", output: "HP=85, Energy=95" }
        ],
        keyPoints: [
            "Use lowercase `snake_case` for variable names (`pet_xp`, `streak_days`).",
            "`type(x)` reveals the runtime class of any variable."
        ],
        pitfall: "Avoid naming variables after built-in functions like `list`, `str`, or `sum`—doing so shadows them!"
    },
    py_1_3: {
        duration: "5 min",
        tags: ["Control Flow", "Logic"],
        output: "Companion needs sleep!",
        examples: [
            { label: "Core Syntax: Branching with elif", code: "energy = 15\nif energy < 20:\n    print('Needs rest!')\nelse:\n    print('Ready!')", output: "Needs rest!" },
            { label: "Real-World Pattern: Chained Range Comparison", code: "score = 88\nif 80 <= score <= 100:\n    print('Honors Grade!')", output: "Honors Grade!" }
        ],
        keyPoints: [
            "Python uniquely allows natural math chaining: `0 <= x <= 100`.",
            "Combine conditions with readable words: `and`, `or`, `not`."
        ],
        pitfall: "Mixing tabs and spaces in the same indented block causes `IndentationError`."
    },
    py_2_1: {
        duration: "5 min",
        tags: ["Loops", "Iteration"],
        output: "Lap completed: 0\nLap completed: 1\nLap completed: 2",
        examples: [
            { label: "Core Syntax: range() & while", code: "for lap in range(3):\n    print('Lap:', lap)", output: "Lap: 0\nLap: 1\nLap: 2" },
            { label: "Real-World Pattern: enumerate() Index + Value", code: "pets = ['Pyra', 'Kitsu']\nfor idx, name in enumerate(pets, start=1):\n    print(f'#{idx} {name}')", output: "#1 Pyra\n#2 Kitsu" }
        ],
        keyPoints: [
            "Prefer `for idx, item in enumerate(items)` over manual `range(len(items))` indexing.",
            "Use `break` to stop early once a search target is found."
        ],
        pitfall: "Forgetting to decrement or update the loop variable inside `while energy > 0:` creates an infinite loop!"
    },
    py_2_2: {
        duration: "5 min",
        tags: ["Functions", "Modular"],
        output: "Welcome back, Devang",
        examples: [
            { label: "Core Syntax: def & return", code: "def greet(name):\n    return f'Welcome, {name}'\nprint(greet('Devang'))", output: "Welcome, Devang" },
            { label: "Real-World Pattern: Default Parameter & Docstring", code: "def award_xp(base, mult=1.5):\n    \"\"\"Returns scaled XP integer.\"\"\"\n    return int(base * mult)\nprint(award_xp(20), award_xp(20, 2))", output: "30 40" }
        ],
        keyPoints: [
            "Never use a mutable list `[]` as a default argument (`def f(x=[])` shares state across calls—use `x=None`).",
            "Keep functions focused on a single job and return results cleanly rather than only printing."
        ],
        pitfall: "A function with no `return` statement implicitly returns `None`."
    },
    py_3_1: {
        duration: "6 min",
        tags: ["OOP", "Classes"],
        output: "Pixel chirps happily!",
        examples: [
            { label: "Core Syntax: Class Blueprint", code: "class Companion:\n    def __init__(self, name):\n        self.name = name\n    def speak(self): return self.name + ' chirps!'\nprint(Companion('Pixel').speak())", output: "Pixel chirps!" },
            { label: "Real-World Pattern: __repr__ & Method Mutation", code: "class Pet:\n    def __init__(self, hp=80): self.hp = hp\n    def heal(self, amt): self.hp = min(100, self.hp + amt)\np = Pet(); p.heal(30); print(p.hp)", output: "100" }
        ],
        keyPoints: [
            "Instance attributes go inside `__init__(self, ...)` rather than on the class body if mutable.",
            "Always accept `self` as the first parameter of regular instance methods."
        ],
        pitfall: "Defining `items = []` directly on the class body instead of inside `self.items = []` accidentally shares that list across ALL instances!"
    },
    js_2_3: {
        duration: "6 min",
        tags: ["Arrays", "Functional"],
        output: "[2, 4, 6]",
        examples: [
            { label: "Core Syntax: map & filter", code: "const nums = [1, 2, 3, 4];\nconst evenDoubled = nums.filter(n => n % 2 === 0).map(n => n * 2);\nconsole.log(evenDoubled);", output: "[4, 8]" },
            { label: "Real-World Pattern: reduce() Total Score", code: "const scores = [15, 25, 40];\nconst sum = scores.reduce((acc, s) => acc + s, 0);\nconsole.log('Total:', sum);", output: "Total: 80" }
        ],
        keyPoints: [
            "`.map()` and `.filter()` never mutate the original array—they return new arrays.",
            "Always provide an initial accumulator value (`0` or `{}`) as the second argument to `.reduce()`."
        ],
        pitfall: "Remember `.sort()` on numbers sorts alphabetically (`[10, 2]`) unless you pass `(a, b) => a - b`!"
    },
    js_3_1: {
        duration: "6 min",
        tags: ["Async", "Promises"],
        output: "Data",
        examples: [
            { label: "Core Syntax: async / await", code: "const waitVal = () => Promise.resolve('Ready!');\nasync function init() {\n  const msg = await waitVal();\n  console.log(msg);\n}\ninit();", output: "Ready!" },
            { label: "Real-World Pattern: Parallel Promise.all()", code: "async function loadAll() {\n  const [user, pets] = await Promise.all([\n    Promise.resolve('Asha'), Promise.resolve(['Pyra'])\n  ]);\n  console.log(user, pets.length);\n}\nloadAll();", output: "Asha 1" }
        ],
        keyPoints: [
            "Every `async` function automatically wraps its return value inside a `Promise`.",
            "Use `Promise.all([...])` when two independent async requests can run in parallel instead of awaiting sequentially."
        ],
        pitfall: "Forgetting `await` before a Promise gives you `[object Promise]` instead of the resolved data."
    },
    sq_2_3: {
        duration: "6 min",
        tags: ["Joins", "Relational"],
        output: "Joined matching username and companion name",
        examples: [
            { label: "Core Syntax: INNER JOIN", code: "SELECT users.username, pets.name\nFROM users\nINNER JOIN pets ON users.pet_id = pets.id;", output: "Only users with a matching pet row" },
            { label: "Real-World Pattern: Aliased Multi-Table Join", code: "SELECT u.username, c.name AS clan\nFROM users u\nLEFT JOIN clans c ON u.clan_id = c.id;", output: "All users alongside their clan (NULL if unaffiliated)" }
        ],
        keyPoints: [
            "Give short table aliases (`u`, `p`) for clean, readable `ON` join conditions.",
            "Always verify join columns share compatible indexed types (`INT` PK -> `INT` FK)."
        ],
        pitfall: "Omitting the `ON` clause creates a Cartesian `CROSS JOIN` multiplying every row by every row!"
    },
    py_1_1: {
        tldr: "Python runs readable, line-by-line instructions where `print()` displays output right away with zero boilerplate.",
        whyItMatters: "Printing is your #1 debugging superpower—every script and backend checks state by inspecting printed values.",
        doDont: { doText: "print('Hello, ByteBuddy!') with matching quotes", dontText: "Print('Hello') with an uppercase P (raises NameError)" }
    },
    py_1_2: {
        tldr: "Variables are labeled memory names that hold values—Python detects whether a value is text, a number, or True/False automatically.",
        whyItMatters: "Clean variable names eliminate magic numbers and make complex code read like a clear story.",
        doDont: { doText: "score = 150 (numbers stay unquoted)", dontText: "1st_score = 150 (variable names cannot begin with digits)" }
    },
    js_1_1: {
        tldr: "JavaScript brings web pages to life inside the browser Console and DOM with `console.log()` and `const`/`let`.",
        whyItMatters: "Every interactive web app, button click, and React UI runs on JavaScript in the browser.",
        doDont: { doText: "Use const by default and let when values reassign", dontText: "Pollute global scope with var or missing declarations" }
    }
};

function describeCodeLine(line, langName) {
    const t = line.trim();
    if (/^(#|\/\/|<!--|\/\*|--)/.test(t)) return "Developer note / comment (ignored at runtime, written for humans).";
    if (/^(def |function |func |async def |async function )/.test(t)) return "Defines a reusable function block with named parameters.";
    if (/^(class |struct )/.test(t)) return `Declares a custom ${langName} class/blueprint for bundling state and behavior.`;
    if (/^(if |elif |else if |else[:\s{])/.test(t)) return "Checks a boolean condition to branch which code block executes.";
    if (/^(for |while )/.test(t)) return "Repeats the indented/braced block cleanly across items or while true.";
    if (/^return\b/.test(t)) return "Sends the computed result back to whoever called the function.";
    if (/(print\(|console\.log\(|std::cout|fmt\.Println|System\.out\.print)/.test(t)) return "Outputs the current value cleanly so you can inspect it.";
    if (/^(SELECT|INSERT|UPDATE|DELETE|CREATE|FROM|WHERE|JOIN|GROUP BY|ORDER BY)/i.test(t)) return "SQL database clause querying or shaping records cleanly.";
    if (/^<[^>]+>/.test(t)) return "HTML markup tag giving semantic structure to the page element.";
    if (/^[.#@a-zA-Z0-9_-]+\s*\{|\}/.test(t) || /^[a-z-]+\s*:\s*[^;]+;/.test(t)) return "CSS selector/rule defining layout or visual styling.";
    if (/=/.test(t)) return "Assigns or updates a variable/property value in memory.";
    return `Executes this ${langName} statement step cleanly in sequence.`;
}

function buildLineWalkthrough(code, langName) {
    const rawLines = String(code || '').split('\n').map(l => l.trimEnd()).filter(l => l.trim().length > 0);
    return rawLines.slice(0, 6).map((line, i) => ({
        lineNum: i + 1,
        code: line,
        explain: describeCodeLine(line, langName)
    }));
}

function buildActiveRecall(lesson, code) {
    if (lesson.activeRecall) return lesson.activeRecall;
    const text = String(code || '');
    const patterns = [
        { rx: /\b(print)\s*\(/, prompt: "Fill the missing function name that outputs text:", blank: text.replace(/\bprint\s*\(/, "_____("), answer: "print" },
        { rx: /\b(console\.log)\s*\(/, prompt: "Fill the missing JavaScript logging call:", blank: text.replace(/\bconsole\.log\s*\(/, "___________("), answer: "console.log" },
        { rx: /\b(def)\s+[a-zA-Z_]/, prompt: "Fill the missing keyword that starts a Python function:", blank: text.replace(/\bdef\b/, "___"), answer: "def" },
        { rx: /\b(function)\s+[a-zA-Z_]/, prompt: "Fill the missing keyword that declares a JS function:", blank: text.replace(/\bfunction\b/, "________"), answer: "function" },
        { rx: /\b(SELECT)\b/i, prompt: "Fill the SQL keyword used to retrieve columns:", blank: text.replace(/\bSELECT\b/i, "______"), answer: "SELECT" },
        { rx: /\b(return)\b/, prompt: "Fill the missing keyword that sends a value back from a function:", blank: text.replace(/\breturn\b/, "______"), answer: "return" },
        { rx: /\b(const)\b/, prompt: "Fill the keyword that locks a non-reassigned binding:", blank: text.replace(/\bconst\b/, "_____"), answer: "const" },
        { rx: /\b(for)\b/, prompt: "Fill the keyword that starts this loop:", blank: text.replace(/\bfor\b/, "___"), answer: "for" }
    ];
    for (const p of patterns) {
        if (p.rx.test(text)) {
            return {
                prompt: p.prompt,
                snippet: p.blank.split('\n').slice(0, 3).join('\n'),
                answer: p.answer,
                tip: `Check case sensitivity in ${lesson.title}!`
            };
        }
    }
    return {
        prompt: `Type the core keyword or answer concept from "${lesson.title}":`,
        snippet: String(lesson.question || '').slice(0, 90),
        answer: String((lesson.options && lesson.options[lesson.answer]) || '').trim(),
        tip: lesson.hint || "Check the Core Example above!"
    };
}

/**
 * Merges extra Basic/Intermediate/Advanced modules and multi-technique pedagogical metadata
 * into ACADEMY_DATA without breaking existing lesson IDs or completion progress.
 */
export function buildFullAcademyData(baseData) {
    const merged = {};
    Object.keys(baseData).forEach(langKey => {
        const baseTrack = baseData[langKey];
        const extras = ACADEMY_EXTRA_MODULES[langKey] || [];
        const combinedLessons = [...baseTrack.lessons, ...extras]
            .map((lesson, idx) => {
                const extra = ACADEMY_LESSON_ENRICHMENT[lesson.id] || {};
                const mergedLesson = { ...lesson, ...extra };
                const fallbackOutput = mergedLesson.output || '// Expected execution output verified by ByteTutor';
                const examples = (mergedLesson.examples && mergedLesson.examples.length > 0)
                    ? mergedLesson.examples
                    : [
                        {
                            label: "Example 1: Core Syntax",
                            code: mergedLesson.example,
                            output: fallbackOutput
                        },
                        {
                            label: "Example 2: Annotated Step Trace",
                            code: `// Step-by-step practice (${baseTrack.name} - Lv.${mergedLesson.level})\n${mergedLesson.example}`,
                            output: fallbackOutput
                        }
                    ];
                const keyPoints = (mergedLesson.keyPoints && mergedLesson.keyPoints.length > 0)
                    ? mergedLesson.keyPoints
                    : [
                        `Master the core ${baseTrack.name} pattern behind "${mergedLesson.title}".`,
                        mergedLesson.hint || `Apply "${mergedLesson.title}" cleanly inside real projects.`
                    ];
                const pitfall = mergedLesson.pitfall || `Watch out for subtle syntax or edge-case mistakes when practicing ${mergedLesson.title}—always trace your inputs step by step.`;
                const firstSentence = String(mergedLesson.concept || '').split(/(?<=[.!])\s+/)[0] || mergedLesson.title;
                const tldr = mergedLesson.tldr || firstSentence;
                const visualSteps = mergedLesson.visualSteps || [
                    { step: "1. Setup Input", detail: `Prepare the clean values/structure needed for ${mergedLesson.title}.` },
                    { step: "2. Core Rule", detail: mergedLesson.hint || `Apply ${baseTrack.name} rules carefully line by line.` },
                    { step: "3. Verify Result", detail: `Confirm the output matches expectations and handles edge cases.` }
                ];
                const lineWalkthrough = mergedLesson.lineWalkthrough || buildLineWalkthrough(examples[0].code, baseTrack.name);
                const activeRecall = buildActiveRecall(mergedLesson, examples[0].code);
                const feynmanSummary = mergedLesson.feynmanSummary || `${mergedLesson.analogy} Put simply: ${tldr}`;
                const whyItMatters = mergedLesson.whyItMatters || `Used daily in ${baseTrack.name} apps to write cleaner, safer, bug-free features.`;
                const doDont = mergedLesson.doDont || {
                    doText: `Trace ${mergedLesson.title} step-by-step on small test inputs first.`,
                    dontText: `Skip indentation, brackets, or assume edge cases without checking.`
                };

                return {
                    ...mergedLesson,
                    duration: mergedLesson.duration || `${4 + mergedLesson.level} min`,
                    tags: mergedLesson.tags || [baseTrack.name, mergedLesson.level === 1 ? 'Foundations' : (mergedLesson.level === 2 ? 'Logic' : 'Engineering')],
                    examples,
                    keyPoints,
                    pitfall,
                    tldr,
                    visualSteps,
                    lineWalkthrough,
                    activeRecall,
                    feynmanSummary,
                    whyItMatters,
                    doDont,
                    orderIndex: idx
                };
            })
            .sort((a, b) => a.level - b.level);

        merged[langKey] = {
            ...baseTrack,
            category: (langKey === 'html' || langKey === 'css' || langKey === 'javascript')
                ? 'web'
                : (langKey === 'sql' || langKey === 'python' ? 'data' : 'systems'),
            lessons: combinedLessons
        };
    });
    return merged;
}

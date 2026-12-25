/* ==========================================================================
   ByteBuddy - Expanded Arena Question Bank, Dynamic Problem Generator & Modes
   Featuring 70+ curated multi-language questions, Output Prediction, Bug Spotting,
   Fisher-Yates Question + Choice Shuffle, 4 Battle Types & Arena Modifiers.
   ========================================================================== */

export const BATTLE_MODES = [
    {
        id: 'duel',
        title: 'Classic Boss Duel',
        icon: '⚔️',
        tag: 'Balanced',
        color: '#2563eb',
        timeLimit: 65,
        desc: 'Standard tactical 1v1 showdown. Build combos, charge your Ultimate, and purge the Boss!'
    },
    {
        id: 'blitz',
        title: 'Lightning Blitz',
        icon: '⚡',
        tag: '35s Rush',
        color: '#f59e0b',
        timeLimit: 35,
        desc: 'Fast-paced 35s sprint! Quick hits (<5s) deal 1.5x Speed Crit and extend the timer +3s!'
    },
    {
        id: 'survival',
        title: 'Endless Survival',
        icon: '♾️',
        tag: 'Escalating',
        color: '#10b981',
        timeLimit: 75,
        desc: 'Face endless waves of escalating Bug Bosses! Defeating each wave heals +15 HP & banks bonus XP.'
    },
    {
        id: 'chaos',
        title: 'Chaos Scramble',
        icon: '🌪️',
        tag: 'All-Star Mix',
        color: '#8b5cf6',
        timeLimit: 65,
        desc: 'Cross-language shuffle across ALL 8 tracks with wild per-wave Arena Modifiers!'
    }
];

export const CHAOS_MODIFIERS = [
    { id: 'overcharge', label: '⚡ Overcharge Node', desc: 'Your next correct hit deals +15 bonus DMG!', color: '#f59e0b', bonusDmg: 15, bonusRisk: 0, bonusTime: 0 },
    { id: 'aegis', label: '🛡️ Cyber Aegis Surge', desc: 'Restores +8 HP immediately on strike!', color: '#10b981', bonusDmg: 0, bonusRisk: 0, healOnHit: 8 },
    { id: 'glass', label: '🔥 High-Voltage Risk', desc: '+20 Strike DMG, but Boss counter hits +6 harder!', color: '#ef4444', bonusDmg: 20, bonusRisk: 6 },
    { id: 'chrono', label: '⏳ Chrono Rift', desc: 'Answering right grants +5s extra timer!', color: '#0ea5e9', bonusDmg: 5, bonusRisk: 0, bonusTime: 5 }
];

const STATIC_ARENA_BANK = {
    python: [
        { q: 'Which keyword defines a reusable function in Python?', opts: ['function', 'def', 'func', 'define'], ans: 1, hint: 'Python defines functions with `def`.', concept: 'Functions', qType: 'mcq' },
        { q: 'What is the output of this Python slice?', code: 'word = "ByteBuddy"\nprint(word[0:4])', opts: ['Byte', 'Byt', 'ByteB', 'Error'], ans: 0, hint: 'Slicing `[0:4]` stops right before index 4.', concept: 'String Slicing', qType: 'output' },
        { q: 'How do you insert a single-line comment in Python?', opts: ['// comment', '/* comment */', '# comment', '-- comment'], ans: 2, hint: 'Python comments begin with `#`.', concept: 'Comments', qType: 'mcq' },
        { q: 'What is printed by this Python list comprehension?', code: 'nums = [1, 2, 3]\nprint([x * 2 for x in nums])', opts: ['[2, 4, 6]', '[1, 2, 3, 1, 2, 3]', '[2, 3, 4]', '12'], ans: 0, hint: 'Each item `x` is doubled in order.', concept: 'Comprehensions', qType: 'output' },
        { q: 'Which dictionary method returns a default fallback instead of raising KeyError?', opts: ['dict.find()', 'dict.get()', 'dict.pick()', 'dict.fetch()'], ans: 1, hint: '`d.get(k, fallback)` safely returns the fallback.', concept: 'Dictionaries', qType: 'mcq' },
        { q: 'Spot the bug in this Python loop:', code: 'def sum_to(n):\n    total = 0\n    for i in range(1, n):\n        total += i\n    return total', opts: ['Needs i++', 'range(1, n) excludes n; use n + 1', 'total should start at 1', 'Missing semicolon'], ans: 1, hint: '`range(start, stop)` stops one before `stop`.', concept: 'Loop Bounds', qType: 'bugfix' },
        { q: 'What does `len({"a": 10, "b": 20})` evaluate to?', opts: ['4', '2', '30', '1'], ans: 1, hint: '`len()` on a dictionary counts its keys.', concept: 'Collections', qType: 'mcq' },
        { q: 'Which data structure stores ONLY unique elements with O(1) membership checks?', opts: ['list', 'tuple', 'set', 'string'], ans: 2, hint: 'A Python `set` eliminates duplicates automatically.', concept: 'Sets', qType: 'mcq' },
        { q: 'What will this `try / except` block print?', code: 'try:\n    print(10 // 2)\nexcept ZeroDivisionError:\n    print("Err")', opts: ['5', '5.0', 'Err', 'Nothing'], ans: 0, hint: '`//` is integer floor division: `10 // 2 == 5`.', concept: 'Exceptions', qType: 'output' },
        { q: 'Why does indentation matter in Python?', opts: ['Only for readability', 'It defines code blocks like if/def/for', 'Only inside strings', 'Makes files smaller'], ans: 1, hint: 'Python uses indentation instead of `{ }` braces.', concept: 'Syntax', qType: 'mcq' }
    ],
    javascript: [
        { q: 'Which keyword declares a constant block-scoped binding in JavaScript?', opts: ['var', 'let', 'const', 'static'], ans: 2, hint: '`const` prevents reassignment.', concept: 'Variables', qType: 'mcq' },
        { q: 'What does this JS array pipeline output?', code: 'const a = [2, 5, 8];\nconsole.log(a.filter(n => n > 4));', opts: ['[5, 8]', '[2]', '[true, true]', '13'], ans: 0, hint: '`.filter()` keeps items passing `n > 4`.', concept: 'Array Filter', qType: 'output' },
        { q: 'Which operator compares BOTH value AND strict type without coercion?', opts: ['==', '===', '=', '~='], ans: 1, hint: 'Always prefer `===` over `==`.', concept: 'Strict Equality', qType: 'mcq' },
        { q: 'Spot the bug causing TypeError or unexpected mutation:', code: 'const limit = 10;\nlimit = 20;', opts: ['Missing parentheses', 'Cannot reassign a const variable', '20 must be a string', 'No console.log'], ans: 1, hint: 'Use `let` when a binding must change.', concept: 'Const Rules', qType: 'bugfix' },
        { q: 'What is `typeof null` in JavaScript (famous quirk)?', opts: ['"null"', '"undefined"', '"object"', '"boolean"'], ans: 2, hint: 'For historical reasons, `typeof null === "object"`.', concept: 'Types', qType: 'mcq' },
        { q: 'What does `JSON.parse(\'{"xp":50}\').xp` return?', opts: ['"50"', '50', 'undefined', 'Error'], ans: 1, hint: '`JSON.parse` restores the number `50`.', concept: 'JSON', qType: 'output' },
        { q: 'Which method transforms every array element into a new array of equal length?', opts: ['.forEach()', '.map()', '.find()', '.some()'], ans: 1, hint: '`.map()` returns a transformed new array.', concept: 'Array Map', qType: 'mcq' },
        { q: 'What is logged by `[..."HI"]` in ES6?', opts: ['["HI"]', '["H", "I"]', 'Error', '2'], ans: 1, hint: 'Spread `...` iterates strings character by character.', concept: 'Spread Syntax', qType: 'output' },
        { q: 'What does `Promise.all([p1, p2])` wait for?', opts: ['Only p1', 'All promises to settle/fulfill together', 'Only the slower one fails', 'Converts async to sync'], ans: 1, hint: 'It resolves once every input promise resolves.', concept: 'Async JS', qType: 'mcq' },
        { q: 'Which DOM method safely attaches multiple click handlers without overwriting old ones?', opts: ['el.onclick = fn', 'el.addEventListener("click", fn)', 'el.bindClick(fn)', 'el.pushEvent(fn)'], ans: 1, hint: '`addEventListener` composes handlers cleanly.', concept: 'DOM Events', qType: 'mcq' }
    ],
    java: [
        { q: 'Which class stores immutable text sequences in Java?', opts: ['char', 'text', 'String', 'Str'], ans: 2, hint: '`String` is capitalized in Java.', concept: 'Strings', qType: 'mcq' },
        { q: 'Which keyword creates a subclass inheriting from a parent class?', opts: ['implements', 'extends', 'inherits', 'superclass'], ans: 1, hint: '`class Dragon extends Pet` uses `extends`.', concept: 'Inheritance', qType: 'mcq' },
        { q: 'What is the output of Java integer division?', code: 'int x = 7 / 2;\nSystem.out.println(x);', opts: ['3.5', '3', '4', 'Error'], ans: 1, hint: 'Dividing two `int` values truncates the decimal.', concept: 'Data Types', qType: 'output' },
        { q: 'Which method signature is Java\'s standard program entry point?', opts: ['public void start()', 'public static void main(String[] args)', 'main() -> void', 'def main():'], ans: 1, hint: 'JVM invokes `public static void main(String[] args)`.', concept: 'Entry Point', qType: 'mcq' },
        { q: 'What does the `final` keyword do on a Java variable?', opts: ['Deletes it', 'Makes it assignable only once', 'Exports it to JSON', 'Runs on GPU'], ans: 1, hint: '`final` works like `const` for bindings.', concept: 'Modifiers', qType: 'mcq' },
        { q: 'How should two Java `String` values be compared by content?', opts: ['a == b', 'a.equals(b)', 'a === b', 'a.same(b)'], ans: 1, hint: 'Always use `.equals()` for String value equality.', concept: 'Equality', qType: 'bugfix' },
        { q: 'Which collection implements a resizable array in `java.util`?', opts: ['LinkedMap', 'ArrayList', 'FixedVec', 'StaticQueue'], ans: 1, hint: '`ArrayList<T>` dynamically resizes as you `.add()`.', concept: 'Collections', qType: 'mcq' },
        { q: 'What is the default value of an uninitialized `boolean` field in a Java class?', opts: ['true', 'false', 'null', '1'], ans: 1, hint: 'Instance `boolean` fields default to `false`.', concept: 'Defaults', qType: 'mcq' }
    ],
    html: [
        { q: 'Which HTML element creates a clickable hyperlink?', opts: ['<link>', '<a>', '<href>', '<nav>'], ans: 1, hint: 'Anchor tags `<a>` take an `href` URL.', concept: 'Links', qType: 'mcq' },
        { q: 'Which attribute makes an `<img>` accessible to screen readers and shows fallback text?', opts: ['title', 'alt', 'desc', 'caption'], ans: 1, hint: 'Always supply descriptive `alt="..."` text.', concept: 'Accessibility', qType: 'mcq' },
        { q: 'What tag correctly creates a numbered ordered list?', opts: ['<ul>', '<ol>', '<dl>', '<list>'], ans: 1, hint: '`<ol>` stands for Ordered List.', concept: 'Lists', qType: 'mcq' },
        { q: 'Which `<form>` attribute stops an email field from submitting when blank?', opts: ['mandatory', 'required', 'nonempty', 'validate'], ans: 1, hint: 'Add the boolean `required` attribute.', concept: 'Forms', qType: 'mcq' },
        { q: 'Spot the semantic HTML bug:', code: '<button onclick="go()"><div>Submit</div></button>', opts: ['onclick cannot take ()', 'Button shouldn\'t wrap block <div>; use text or <span>', 'button needs href', 'Submit must be uppercase'], ans: 1, hint: 'Keep phrasing content inside `<button>`.', concept: 'Semantics', qType: 'bugfix' },
        { q: 'Which tag identifies the main navigation block of a page?', opts: ['<header>', '<nav>', '<section>', '<aside>'], ans: 1, hint: '`<nav>` wraps major site links.', concept: 'Semantic HTML', qType: 'mcq' },
        { q: 'Which input type masks typed password characters automatically?', opts: ['type="secret"', 'type="hidden"', 'type="password"', 'type="mask"'], ans: 2, hint: '`type="password"` conceals input characters.', concept: 'Inputs', qType: 'mcq' },
        { q: 'Which `<head>` tag sets responsive viewport width on mobile screens?', opts: ['<meta name="viewport" ...>', '<link rel="mobile">', '<style responsive>', '<script view>'], ans: 0, hint: 'The viewport `<meta>` tag enables mobile scaling.', concept: 'Responsive Meta', qType: 'mcq' }
    ],
    css: [
        { q: 'How do you select the element with `id="arena"` in CSS?', opts: ['.arena', '#arena', 'arena', '@arena'], ans: 1, hint: 'Hash `#` targets unique IDs.', concept: 'Selectors', qType: 'mcq' },
        { q: 'Which property creates breathing room INSIDE an element\'s border?', opts: ['margin', 'padding', 'gap', 'border-spacing'], ans: 1, hint: '`padding` is inside; `margin` is outside.', concept: 'Box Model', qType: 'mcq' },
        { q: 'Which Flexbox property aligns items vertically along the cross axis (default row)?', opts: ['justify-content', 'align-items', 'flex-flow', 'text-align'], ans: 1, hint: '`align-items: center;` centers vertically in a flex row.', concept: 'Flexbox', qType: 'mcq' },
        { q: 'What does `box-sizing: border-box;` ensure?', opts: ['Adds thick border', 'Padding & border count inside declared width', 'Centers the box', 'Turns div into grid'], ans: 1, hint: '`border-box` stops padding from expanding width.', concept: 'Layout', qType: 'mcq' },
        { q: 'Which CSS Grid rule creates responsive auto-fitting columns min 200px?', opts: ['grid-template-columns: repeat(auto-fit, minmax(200px, 1fr))', 'flex-wrap: grid', 'columns: auto 200px', 'display: table-grid'], ans: 0, hint: '`repeat(auto-fit, minmax(200px, 1fr))` adapts without media queries.', concept: 'CSS Grid', qType: 'mcq' },
        { q: 'Higher CSS specificity wins: which selector overrides the other?', opts: ['div.card', '#hero-card', '.card.active', '*'], ans: 1, hint: 'An ID selector (`#hero-card`) outranks class selectors.', concept: 'Specificity', qType: 'mcq' },
        { q: 'Which CSS property smooths state changes between hover colors/positions?', opts: ['transition: all 0.2s ease;', 'animate: smooth;', 'delay: 200ms;', 'shift: linear;'], ans: 0, hint: '`transition` animates property state changes cleanly.', concept: 'Animations', qType: 'mcq' },
        { q: 'What does `position: sticky; top: 0;` do?', opts: ['Hides on scroll', 'Sticks at top inside its scrolling parent once scrolled past', 'Locks forever over modals', 'Floats left'], ans: 1, hint: '`sticky` toggles between relative and fixed at `top: 0`.', concept: 'Positioning', qType: 'mcq' }
    ],
    cpp: [
        { q: 'Which header provides `std::cout` and `std::cin`?', opts: ['<stdio.h>', '<iostream>', '<vector>', '<sstream>'], ans: 1, hint: 'Include `<iostream>` for console streams.', concept: 'Headers', qType: 'mcq' },
        { q: 'What does this C++ vector snippet print?', code: 'std::vector<int> v = {4, 7, 9};\nstd::cout << v.size();', opts: ['4', '3', '20', '0'], ans: 1, hint: '`.size()` returns the element count `3`.', concept: 'Vectors', qType: 'output' },
        { q: 'Which operator accesses members through a pointer `ptr`?', opts: ['.', '->', '::', '&'], ans: 1, hint: '`ptr->hp` dereferences and accesses `.hp`.', concept: 'Pointers', qType: 'mcq' },
        { q: 'Why pass a large `std::vector` as `const std::vector<int>& v`?', opts: ['Mutates caller data', 'Avoids expensive deep copy safely', 'Slower runtime', 'Required by C'], ans: 1, hint: 'Const reference reads directly with zero copy.', concept: 'References', qType: 'mcq' },
        { q: 'Which smart pointer expresses sole unique ownership (RAII)?', opts: ['std::shared_ptr', 'std::unique_ptr', 'void*', 'raw new'], ans: 1, hint: '`std::unique_ptr` frees memory automatically when out of scope.', concept: 'Memory', qType: 'mcq' },
        { q: 'What happens when accessing `vec[10]` on a 3-element `std::vector`?', opts: ['Returns 0 safely', 'Undefined behavior (unlike `.at(10)`)', 'Resizes vector', 'Returns -1'], ans: 1, hint: '`operator[]` skips bounds checks; `.at()` throws `out_of_range`.', concept: 'Bounds Safety', qType: 'bugfix' },
        { q: 'Which C++ STL algorithm sorts `[begin, end)` in O(n log n)?', opts: ['std::order()', 'std::sort()', 'std::arrange()', 'std::qsort_vec()'], ans: 1, hint: '`std::sort(v.begin(), v.end())` lives in `<algorithm>`.', concept: 'Algorithms', qType: 'mcq' },
        { q: 'Which keyword enables runtime polymorphism on a base class method?', opts: ['static', 'virtual', 'inline', 'friend'], ans: 1, hint: 'Mark base methods `virtual` so derived overrides dispatch dynamically.', concept: 'OOP', qType: 'mcq' }
    ],
    sql: [
        { q: 'Which clause filters rows matching a condition in SELECT?', opts: ['ORDER BY', 'GROUP BY', 'WHERE', 'HAVING'], ans: 2, hint: '`WHERE` filters individual rows before grouping.', concept: 'Filtering', qType: 'mcq' },
        { q: 'Which keyword eliminates duplicate values from SELECT results?', opts: ['UNIQUE', 'DISTINCT', 'SINGLE', 'NODUP'], ans: 1, hint: '`SELECT DISTINCT track FROM learners;`', concept: 'DISTINCT', qType: 'mcq' },
        { q: 'When filtering results of an aggregate like `COUNT(*) > 5`, which clause must you use?', opts: ['WHERE', 'HAVING', 'ORDER BY', 'LIMIT'], ans: 1, hint: '`HAVING` filters grouped aggregates after `GROUP BY`.', concept: 'Grouping', qType: 'bugfix' },
        { q: 'Which JOIN returns all rows from the left table even if no right match exists?', opts: ['INNER JOIN', 'LEFT JOIN', 'CROSS JOIN', 'STRICT JOIN'], ans: 1, hint: '`LEFT JOIN` preserves unmatched left rows with `NULL`s.', concept: 'Joins', qType: 'mcq' },
        { q: 'What does `ORDER BY score DESC LIMIT 3` return?', opts: ['Bottom 3 scores', 'Top 3 highest scores', '3 random rows', 'Sum of top 3'], ans: 1, hint: '`DESC` puts highest first; `LIMIT 3` takes the top 3.', concept: 'Sorting', qType: 'output' },
        { q: 'Which constraint guarantees every row has a unique non-null identifier?', opts: ['FOREIGN KEY', 'PRIMARY KEY', 'INDEX', 'CHECK'], ans: 1, hint: '`PRIMARY KEY` enforces uniqueness and NOT NULL.', concept: 'Keys', qType: 'mcq' },
        { q: 'What does `COUNT(*)` return if zero rows match your WHERE condition?', opts: ['NULL', '0', 'Error', '-1'], ans: 1, hint: '`COUNT(*)` returns `0` cleanly when no rows match.', concept: 'Aggregates', qType: 'mcq' },
        { q: 'Which index benefit speeds up `WHERE username = ...` queries?', opts: ['Compresses PNGs', 'O(log n) B-Tree lookup instead of full table scan', 'Deletes old logs', 'Turns SQL into NoSQL'], ans: 1, hint: 'Indexes let the DB jump directly to matching keys.', concept: 'Indexes', qType: 'mcq' }
    ],
    go: [
        { q: 'Which keyword starts a concurrent goroutine?', opts: ['async', 'go', 'spawn', 'thread'], ans: 1, hint: 'Prefix calls with `go myFunc()`.', concept: 'Goroutines', qType: 'mcq' },
        { q: 'Which operator sends or receives values on a Go channel?', opts: ['<-', '->', '=>', '::'], ans: 0, hint: 'Channels always use `<-`.', concept: 'Channels', qType: 'mcq' },
        { q: 'How do you declare and infer a variable concisely inside a Go function?', opts: ['var x := 5', 'x := 5', 'let x = 5', 'auto x = 5'], ans: 1, hint: '`:=` declares and assigns inside functions.', concept: 'Variables', qType: 'mcq' },
        { q: 'What is Go\'s ONLY looping keyword?', opts: ['while', 'loop', 'for', 'foreach'], ans: 2, hint: 'Go handles standard, while-style, and range loops with `for`.', concept: 'Loops', qType: 'mcq' },
        { q: 'What does `defer file.Close()` guarantee in Go?', opts: ['Runs on background CPU', 'Runs just before the surrounding function returns', 'Skips errors', 'Deletes the file'], ans: 1, hint: '`defer` schedules cleanup right before function exit.', concept: 'Defer', qType: 'mcq' },
        { q: 'What happens if a Go identifier starts with a lowercase letter inside a package?', opts: ['Faster execution', 'Unexported (package-private)', 'Global constant', 'Compile error'], ans: 1, hint: 'Capitalized names are exported; lowercase stays private.', concept: 'Visibility', qType: 'mcq' },
        { q: 'What does a Go function commonly return as its last value to report failure?', opts: ['exception', 'error', 'null', 'raise'], ans: 1, hint: 'Idiomatic Go returns `(result, error)`.', concept: 'Error Handling', qType: 'mcq' },
        { q: 'How do you inspect multiple ready Go channels simultaneously?', opts: ['switch', 'select', 'wait', 'poll'], ans: 1, hint: '`select { case msg := <-ch1: ... }` multiplexes channels.', concept: 'Select', qType: 'mcq' }
    ]
};

/**
 * Generates fresh randomized coding math/logic questions each fight so battles stay unpredictable.
 */
function createDynamicQuestion(lang) {
    const a = 3 + Math.floor(Math.random() * 7);
    const b = 2 + Math.floor(Math.random() * 5);
    const mult = a * b;
    const sum = a + b;
    const isPy = lang === 'python';

    const variants = [
        {
            q: `Trace this randomized ${lang.toUpperCase()} expression — what prints?`,
            code: isPy
                ? `power = ${a}\nboost = ${b}\nprint(power * boost + ${sum})`
                : `const power = ${a}, boost = ${b};\nconsole.log(power * boost + ${sum});`,
            opts: [String(mult + sum), String(mult), String(sum * b), String(mult - a)],
            ans: 0,
            hint: `Compute ${a} * ${b} = ${mult}, then add ${sum}!`,
            concept: 'Live Expression Trace',
            qType: 'output'
        },
        {
            q: `What is the final value of \`total\` after this randomized loop?`,
            code: isPy
                ? `total = 0\nfor i in range(1, ${b + 1}):\n    total += ${a}\nprint(total)`
                : `let total = 0;\nfor (let i = 1; i <= ${b}; i++) {\n    total += ${a};\n}\nconsole.log(total);`,
            opts: [String(mult), String(mult + a), String(sum), String(Math.max(1, mult - a))],
            ans: 0,
            hint: `It adds ${a} cleanly ${b} times (${a} x ${b} = ${mult}).`,
            concept: 'Dynamic Loop Trace',
            qType: 'output'
        }
    ];
    return variants[Math.floor(Math.random() * variants.length)];
}

/**
 * Fisher-Yates shuffle returning a new array copy.
 */
function shuffleArray(arr) {
    const copy = [...arr];
    for (let i = copy.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
}

/**
 * Shuffles option order per question and updates `ans` index accurately
 * so players cannot rely on memorized answer positions.
 */
function randomizeQuestionChoices(item) {
    const indexed = item.opts.map((text, idx) => ({ text, isCorrect: idx === item.ans }));
    const shuffledOpts = shuffleArray(indexed);
    return {
        ...item,
        opts: shuffledOpts.map(o => o.text),
        ans: shuffledOpts.findIndex(o => o.isCorrect)
    };
}

/**
 * Builds a randomized deck of Arena questions (shuffling both question order
 * and answer choices, plus injecting dynamic generated problems).
 */
export function buildRandomizedBattleDeck(selectedLang, modeId, desiredCount = 8) {
    let pool = [];
    if (modeId === 'chaos' || selectedLang === 'mixed') {
        Object.entries(STATIC_ARENA_BANK).forEach(([langKey, qs]) => {
            qs.forEach(q => pool.push({ ...q, langBadge: langKey.toUpperCase() }));
        });
    } else {
        const base = STATIC_ARENA_BANK[selectedLang] || STATIC_ARENA_BANK.python;
        pool = base.map(q => ({ ...q, langBadge: selectedLang.toUpperCase() }));
    }

    // Inject 2 freshly generated randomized trace problems
    const dynLang = (modeId === 'chaos' || selectedLang === 'mixed')
        ? (Math.random() > 0.5 ? 'python' : 'javascript')
        : selectedLang;
    pool.push({ ...createDynamicQuestion(dynLang), langBadge: dynLang.toUpperCase() });
    pool.push({ ...createDynamicQuestion(dynLang === 'python' ? 'javascript' : 'python'), langBadge: (dynLang === 'python' ? 'JAVASCRIPT' : 'PYTHON') });

    const shuffled = shuffleArray(pool).slice(0, desiredCount);
    return shuffled.map(randomizeQuestionChoices);
}

/* ==========================================================================
   ByteBuddy - Academy Component (Structured Lesson Pathways)
   ========================================================================== */

import { getPetSVG } from '../companion/PetSVG.js';
import { getPetAbility, invokeQuizAbility } from '../companion/PetAbilities.js';
import { renderFlashcardDrills } from './FlashcardDrills.js';
import { buildFullAcademyData } from './AcademyCurriculum.js';

// Curriculum data for Python, Java, HTML, CSS, C++, JavaScript, SQL, Go
const ACADEMY_DATA = {
    python: {
        name: "Python",
        icon: "fa-brands fa-python",
        color: "var(--accent-cyan)",
        colorGlow: "var(--accent-cyan-glow)",
        desc: "Master Python – the ultimate language for AI, automation, and clean scripting.",
        lessons: [
            {
                id: "py_1_1",
                level: 1,
                levelName: "Basic Foundations",
                title: "Intro & Environment Setup",
                icon: "fa-solid fa-play",
                concept: "Welcome to Python! Python is a high-level, interpreted language designed for maximum readability. Unlike languages that require compilation first, Python runs line-by-line via the interpreter. To get started, download Python from python.org and install it, checking 'Add Python to PATH'. You can write scripts using text editors or integrated development environments (IDEs) like VS Code.",
                analogy: "Think of Python as writing instructions in plain English. Other languages require complex boilerplate syntax, but Python lets you say exactly what you mean.",
                example: "print('Hello, ByteBuddy!')\n# Output: Hello, ByteBuddy!",
                question: "Which built-in Python function is used to output text to the screen?",
                options: ["print()", "echo()", "System.out.println()", "console.log()"],
                answer: 0,
                hint: "It starts with 'p' and is a simple English verb meaning to write text on paper or screen."
            },
            {
                id: "py_1_2",
                level: 1,
                levelName: "Basic Foundations",
                title: "Variables & Dynamic Types",
                icon: "fa-solid fa-box-open",
                concept: "Variables are containers for storing data values. In Python, variables are created the moment you assign a value to them. Python is dynamically typed, meaning you don't declare the data type (like string or integer) explicitly; the interpreter infers it on runtime.",
                analogy: "Variables are like labeled storage boxes. You can label a box 'points', put a toy number inside, and swap it with a string label later without having to rebuild the box.",
                example: "pet_name = 'Robo'\npet_xp = 80\nis_sleeping = False\nprint(pet_name) # Outputs: Robo",
                question: "How do you correctly assign the value 150 to a variable named 'score' in Python?",
                options: ["int score = 150;", "let score = 150", "score = 150", "score := 150"],
                answer: 2,
                hint: "Python requires no prefixes (like 'int' or 'let') and no trailing semicolons. Just write the name, equal sign, and the value."
            },
            {
                id: "py_1_3",
                level: 1,
                levelName: "Basic Foundations",
                title: "Conditionals & Logic Gates",
                icon: "fa-solid fa-code-branch",
                concept: "Conditionals let you execute different code blocks based on conditions. Python uses `if`, `elif` (else if), and `else`. Crucially, Python uses indentation (whitespace) to define the boundaries of code blocks instead of curly braces.",
                analogy: "Conditionals are like decision forks in a forest path. IF you have a key, you take the locked cave path. ELIF you have climbing gear, you take the mountain route. ELSE, you stick to the walking trail.",
                example: "energy = 15\nif energy < 20:\n    print('Companion needs sleep!')\nelif energy > 80:\n    print('Companion is energetic!')\nelse:\n    print('Companion is ready to train.')",
                question: "What syntax feature does Python use to group statements inside an 'if' block?",
                options: ["Curly braces {}", "Indentation (whitespace)", "Parentheses ()", "Semicolons ;"],
                answer: 1,
                hint: "Python doesn't rely on symbols like { } for code blocks; it uses consistent spacing (usually 4 spaces) at the start of the line."
            },
            {
                id: "py_2_1",
                level: 2,
                levelName: "Intermediate Logic",
                title: "Loops & Repeated Action",
                icon: "fa-solid fa-arrows-spin",
                concept: "Loops execute a block of code repeatedly. A `for` loop iterates over a pre-determined sequence (like a list or a range of numbers). A `while` loop continues executing as long as a specified boolean condition remains true.",
                analogy: "A 'for' loop is like doing exactly 5 pushups. A 'while' loop is like washing dishes: you keep washing as long as there are dirty plates in the sink.",
                example: "# Run 3 times\nfor lap in range(3):\n    print('Lap completed:', lap)\n\n# While condition is true\nenergy = 3\nwhile energy > 0:\n    print('Working...')\n    energy -= 1",
                question: "Which of the following loops runs indefinitely if the exit condition is never met?",
                options: ["for loop", "while loop", "repeat loop", "do-while loop"],
                answer: 1,
                hint: "This loop checks a condition first and runs repeatedly. If the condition never changes to False, it runs forever."
            },
            {
                id: "py_2_2",
                level: 2,
                levelName: "Intermediate Logic",
                title: "Functions & Code Reuse",
                icon: "fa-solid fa-cubes",
                concept: "A function is a reusable block of code that only runs when called. You can pass inputs (arguments) into it, and it can return output data as a result. In Python, functions are defined using the `def` keyword.",
                analogy: "A function is like a kitchen blender. You put ingredients in (parameters), press the button (call the function), and it outputs a smoothie (return value). You can use it over and over.",
                example: "def greet_user(username):\n    return 'Welcome back, ' + username\n\nmessage = greet_user('Devang')\nprint(message) # Welcome back, Devang",
                question: "What keyword is used to declare a function in Python?",
                options: ["func", "function", "def", "define"],
                answer: 2,
                hint: "It is a three-letter abbreviation for the word 'define'."
            },
            {
                id: "py_2_3",
                level: 2,
                levelName: "Intermediate Logic",
                title: "Data Collections: Lists",
                icon: "fa-solid fa-list-ol",
                concept: "Lists are used to store multiple items in a single variable. Lists are ordered, changeable (mutable), and allow duplicate values. Items are indexed starting at 0, and you can modify them using methods like `.append()` and `.remove()`.",
                analogy: "A list is like a shopping cart. You can stack items in sequence, check what is at the bottom (index 0), append new items at the end, or delete items from the middle.",
                example: "inventory = ['Shield', 'Potion', 'Cyber Sword']\ninventory.append('Elixir')\nprint(inventory[0]) # Outputs: Shield\nprint(len(inventory)) # Outputs: 4",
                question: "How do you access the second item in a Python list named 'items'?",
                options: ["items[0]", "items[2]", "items[1]", "items.get(2)"],
                answer: 2,
                hint: "Computers start indexing lists at 0. So the first item is index 0, and the second item is index 1."
            },
            {
                id: "py_3_1",
                level: 3,
                levelName: "Advanced Engineering",
                title: "OOP: Classes & Objects",
                icon: "fa-solid fa-sitemap",
                concept: "Object-Oriented Programming (OOP) organizes code into Classes (blueprints) and Objects (instances). Classes define attributes (variables) and methods (functions). In Python, methods take `self` as their first parameter to reference the specific instance.",
                analogy: "A class is the manufacturing blueprint of a phone. The physical phone in your pocket, with its specific color and serial number, is the object instantiated from that blueprint.",
                example: "class Companion:\n    def __init__(self, name, pet_type):\n        self.name = name\n        self.type = pet_type\n\n    def speak(self):\n        return self.name + ' chirps happily!'\n\npet = Companion('Pixel', 'AI')\nprint(pet.speak()) # Pixel chirps happily!",
                question: "What is the name of the special method used as a constructor to initialize variables in a Python class?",
                options: ["__init__", "constructor", "new", "init"],
                answer: 0,
                hint: "It starts and ends with double underscores, followed by the word 'init'."
            },
            {
                id: "py_3_2",
                level: 3,
                levelName: "Advanced Engineering",
                title: "Error & Exception Handling",
                icon: "fa-solid fa-shield-virus",
                concept: "Exceptions are errors detected during execution that crash the program if unhandled. Python uses `try` and `except` blocks to handle these errors gracefully. You can catch specific exceptions like `ValueError` or `ZeroDivisionError` and take backup actions.",
                analogy: "Exception handling is like a safety net under a circus tightrope. If the acrobat slips (an error occurs), the net (except block) catches them, allowing the show to continue safely.",
                example: "try:\n    number = int('not_a_number')\nexcept ValueError:\n    print('Conversion failed! Setting default to 0.')\n    number = 0",
                question: "Which block of code executes in Python when an exception occurs inside a 'try' block?",
                options: ["except block", "catch block", "error block", "finally block"],
                answer: 0,
                hint: "Unlike Java or JavaScript which use 'catch', Python uses a keyword that means 'exception' shortened."
            },
            {
                id: "py_3_3",
                level: 3,
                levelName: "Advanced Engineering",
                title: "Algorithmic Complexity & Big O",
                icon: "fa-solid fa-gauge-high",
                concept: "Big O notation describes how an algorithm's running time or space requirement scales as the size of the input data (N) grows. Common complexities include O(1) constant time, O(N) linear time (loops), and O(N²) quadratic time (nested loops).",
                analogy: "Finding a word in a dictionary page-by-page takes O(N) linear time. Splitting the dictionary in half repeatedly (binary search) takes O(log N) logarithmic time.",
                example: "# O(1) complexity\ndef print_first(items):\n    print(items[0])\n\n# O(N) complexity\ndef print_all(items):\n    for item in items:\n        print(item)",
                question: "What is the time complexity of a function containing two nested loops, both running N times?",
                options: ["O(1)", "O(N)", "O(log N)", "O(N²)"],
                answer: 3,
                hint: "If a single loop runs N times, it is O(N). Nesting another loop inside it that also runs N times means the operations scale by N * N."
            }
        ]
    },
    java: {
        name: "Java",
        icon: "fa-brands fa-java",
        color: "var(--accent-purple)",
        colorGlow: "var(--accent-purple-glow)",
        desc: "Learn Java – the enterprise titan powering massive systems, backend APIs, and Android apps.",
        lessons: [
            {
                id: "jv_1_1",
                level: 1,
                levelName: "Basic Foundations",
                title: "Intro & Environment Setup",
                icon: "fa-solid fa-play",
                concept: "Java is a class-based, object-oriented language designed to let developers 'write once, run anywhere' (WORA). Java code compiles into intermediate Bytecode, which runs on the Java Virtual Machine (JVM). To compile Java code, you need the Java Development Kit (JDK) installed.",
                analogy: "Java is like building a skyscraper with modular pre-engineered parts. It has strict regulations (strict rules) to guarantee safety, but the structure remains solid anywhere in the world.",
                example: "public class Main {\n    public static void main(String[] args) {\n        System.out.println(\"Hello, Java!\");\n    }\n}",
                question: "What is the exact entry point method signature that the JVM searches for in a Java class?",
                options: ["void main()", "public static void main(String[] args)", "static void main(String args[])", "public void main()"],
                answer: 1,
                hint: "It must be public, static, return void, named main, and accept an array of String arguments."
            },
            {
                id: "jv_1_2",
                level: 1,
                levelName: "Basic Foundations",
                title: "Variables & Primitive Types",
                icon: "fa-solid fa-box-open",
                concept: "Java is statically typed, meaning variables must be declared with a specific data type before they can be used. Java has 8 primitive types (like int, double, char, boolean) which store raw data, and reference types (like String, Objects) which point to memory coordinates.",
                analogy: "Variables in Java are like custom shaped slots in a sorting tray. You can only drop round peg items (integers) in round slots, and square peg items (strings) in square slots.",
                example: "int points = 250;\ndouble accuracy = 94.5;\nchar tier = 'A';\nboolean isPetHappy = true;\nString buddy = \"Byte\";",
                question: "Which of the following data types would you use to store decimal values like 3.14159 in Java?",
                options: ["int", "double", "char", "boolean"],
                answer: 1,
                hint: "It stands for double-precision floating-point number, offering high accuracy for fractions."
            },
            {
                id: "jv_1_3",
                level: 1,
                levelName: "Basic Foundations",
                title: "Conditionals & Scopes",
                icon: "fa-solid fa-code-branch",
                concept: "Conditionals in Java run statements based on boolean evaluations. Uses `if`, `else if`, and `else`. Java wraps block boundaries using curly braces `{}`. Variables declared inside a block are restricted to that block's scope.",
                analogy: "Java's braces are like absolute guardrails. Inside the braces is a private office; workers outside cannot see or use documents (variables) generated inside the office.",
                example: "int petHealth = 30;\nif (petHealth < 40) {\n    System.out.println(\"Companion is hurt!\");\n} else {\n    System.out.println(\"Companion is healthy.\");\n}",
                question: "What symbols are used in Java to group multiple statements into a block under a condition?",
                options: ["Brackets [ ]", "Curly Braces { }", "Parentheses ( )", "Angle Brackets < >"],
                answer: 1,
                hint: "These curly characters are standard boundaries for classes, methods, and conditional code blocks."
            },
            {
                id: "jv_2_1",
                level: 2,
                levelName: "Intermediate Logic",
                title: "Loops & Iterations",
                icon: "fa-solid fa-arrows-spin",
                concept: "Loops repeat actions. Java offers `for` loops (best when count is known), `while` loops (best when executing until a condition flips), and `do-while` loops (guarantees running the body at least once).",
                analogy: "A do-while loop is like tasting a soup: you taste it first (run once), then you decide if you need to add more salt and stir (check condition and loop).",
                example: "// For loop\nfor(int i = 0; i < 3; i++) {\n    System.out.println(\"Counter: \" + i);\n}\n\n// While loop\nint energy = 5;\nwhile(energy > 0) {\n    energy--;\n}",
                question: "Which loop structure in Java guarantees that the loop body executes at least one time?",
                options: ["for loop", "while loop", "do-while loop", "foreach loop"],
                answer: 2,
                hint: "This loop places the condition check ('while') AFTER the statement body ('do')."
            },
            {
                id: "jv_2_2",
                level: 2,
                levelName: "Intermediate Logic",
                title: "Methods & Return Signals",
                icon: "fa-solid fa-cubes",
                concept: "Methods are functions defined inside classes. A method declaration specifies its access level (like public), return type (like int, String, or void for no return), method name, and parameter inputs.",
                analogy: "Methods are like vending machines. You drop coins in (parameters), the machine processes it (method body), and ejects a product (return value). If the return type is 'void', it just does an action (like playing a song) without ejecting a physical item.",
                example: "public class Calculator {\n    public int multiply(int a, int b) {\n        return a * b;\n    }\n    \n    public void displayMessage() {\n        System.out.println(\"Computing...\");\n    }\n}",
                question: "What keyword is placed in a Java method signature to indicate that the method does not return any value?",
                options: ["null", "void", "static", "empty"],
                answer: 1,
                hint: "The word literally means 'completely empty' or 'clear of contents'."
            },
            {
                id: "jv_2_3",
                level: 2,
                levelName: "Intermediate Logic",
                title: "Fixed Arrays & Collections",
                icon: "fa-solid fa-list-ol",
                concept: "Arrays in Java store multiple variables of the same type. Java arrays have a fixed size that must be declared at instantiation. Accessing elements is fast using 0-indexed integers. Array lengths are queried using `.length`.",
                analogy: "A Java array is like a physical storage cabinet with 5 locked drawers. You can never expand it to 6 drawers. If you need more storage, you must buy a brand new 10-drawer cabinet.",
                example: "int[] scores = new int[3];\nscores[0] = 95;\nscores[1] = 88;\nscores[2] = 100;\nSystem.out.println(scores.length); // Outputs: 3",
                question: "Which expression yields the total number of slots in a Java array named 'inventory'?",
                options: ["inventory.size()", "inventory.length()", "inventory.length", "inventory.count"],
                answer: 2,
                hint: "Unlike Strings which use a method length(), arrays expose a read-only variable field called length."
            },
            {
                id: "jv_3_1",
                level: 3,
                levelName: "Advanced Engineering",
                title: "OOP: Inherit & Extend",
                icon: "fa-solid fa-sitemap",
                concept: "OOP centers on inheritance, letting a subclass inherit variables and methods from a parent superclass. Java uses the `extends` keyword. It also introduces Interfaces that enforce class blueprints using `implements`.",
                analogy: "A general blueprint for a Car has wheels and an engine. A SportsCar class EXTENDS Car, inheriting wheels and engine, but adding turbo boosts and spoilers.",
                example: "class Companion {\n    public void sleep() { System.out.println(\"Zzz...\"); }\n}\n\nclass CyberOwl extends Companion {\n    public void hack() { System.out.println(\"Hacking systems...\"); }\n}",
                question: "Which keyword is used in Java to make a class inherit attributes and behaviors from a parent class?",
                options: ["implements", "inherits", "extends", "super"],
                answer: 2,
                hint: "The word means to lengthen or build upon. You are expanding the capabilities of the original class."
            },
            {
                id: "jv_3_2",
                level: 3,
                levelName: "Advanced Engineering",
                title: "Exception try-catch-finally",
                icon: "fa-solid fa-shield-virus",
                concept: "Java enforces robust error handling using Exceptions. Code that might fail (like reading a file or dividing by zero) is written inside a `try` block. If it fails, execution jumps to the `catch` block. The `finally` block executes no matter what.",
                analogy: "Exception handling is like ordering packages. You try to deliver it (try). If the customer is missing, you leave a note (catch). Regardless of whether it succeeds or fails, you lock the delivery truck at the end of the day (finally).",
                example: "try {\n    int division = 10 / 0;\n} catch (ArithmeticException e) {\n    System.out.println(\"Error occurred: \" + e.getMessage());\n} finally {\n    System.out.println(\"This always prints!\");\n}",
                question: "Which block in a Java exception handler is guaranteed to execute whether an exception is thrown or not?",
                options: ["catch block", "finally block", "try block", "throws block"],
                answer: 1,
                hint: "Its name implies closure. It executes 'lastly' or 'in conclusion' to clean up resources."
            },
            {
                id: "jv_3_3",
                level: 3,
                levelName: "Advanced Engineering",
                title: "Complexity: Data Structures",
                icon: "fa-solid fa-gauge-high",
                concept: "In Java, choosing data structures impacts complexity. Accessing items in an `ArrayList` is O(1) if index is known, but searching by value is O(N). Searching in a `HashMap` average complexity is O(1) constant time, making key-value pairs efficient.",
                analogy: "Searching an unsorted stack of papers takes O(N) linear time. Looking up a term in an organized alphabetical file folder cabinet takes O(1) time if you know the drawer index.",
                example: "HashMap<String, Integer> points = new HashMap<>();\npoints.put(\"Devang\", 500);\nint val = points.get(\"Devang\"); // O(1) Lookup",
                question: "What is the average time complexity of looking up a value by its key in a Java HashMap?",
                options: ["O(1)", "O(N)", "O(log N)", "O(N²)"],
                answer: 0,
                hint: "HashMap uses hash arithmetic to jump directly to the memory slot, making lookup independent of the list size."
            }
        ]
    },
    html: {
        name: "HTML",
        icon: "fa-solid fa-code",
        color: "var(--accent-pink)",
        colorGlow: "var(--accent-pink-glow)",
        desc: "Learn HTML – the skeletal blueprint structuring the web pages of the internet.",
        lessons: [
            {
                id: "ht_1_1",
                level: 1,
                levelName: "Basic Foundations",
                title: "Intro & File Document Structure",
                icon: "fa-solid fa-play",
                concept: "HTML (Hypertext Markup Language) defines the structure of web pages. An HTML document is built of elements represented by Tags. Tag names are enclosed in angle brackets `<tag>`. Most tags require a closing tag `</tag>`.",
                analogy: "HTML is the concrete structural frame and raw bricks of a house. It defines where the walls, doors, and window openings are located, but lacks paint or wiring.",
                example: "<!DOCTYPE html>\n<html>\n<head>\n    <title>ByteBuddy App</title>\n</head>\n<body>\n    <h1>Welcome to ByteBuddy!</h1>\n</body>\n</html>",
                question: "Which tag is the main wrapper containing all the displayable content of an HTML page?",
                options: ["<head>", "<html>", "<body>", "<main>"],
                answer: 2,
                hint: "This tag represents the 'flesh and bones' visible section of the page, directly under the head."
            },
            {
                id: "ht_1_2",
                level: 1,
                levelName: "Basic Foundations",
                title: "Elements & Attributes",
                icon: "fa-solid fa-box-open",
                concept: "HTML tags can contain Attributes, which provide additional configuration details about the element. Attributes are written inside the opening tag, in key-value pairs (like `name=\"value\"`). For example, anchors `<a>` use `href`, and images `<img>` use `src`.",
                analogy: "If a tag is a door, attributes are the door's parameters: its color, its key lock model, and where it opens to (destination link).",
                example: "<a href=\"https://bytebuddy.app\" target=\"_blank\">Play ByteBuddy</a>\n<img src=\"owl.png\" alt=\"Cyber Owl Mascot\" width=\"200\" />",
                question: "What attribute is used on an anchor (<a>) tag to define the target URL link destination?",
                options: ["src", "link", "href", "url"],
                answer: 2,
                hint: "It stands for 'hypertext reference' and holds the destination address."
            },
            {
                id: "ht_1_3",
                level: 1,
                levelName: "Basic Foundations",
                title: "Semantic HTML Layouts",
                icon: "fa-solid fa-code-branch",
                concept: "Semantic HTML elements clearly describe their meaning to both the browser and developers. Tags like `<header>`, `<nav>`, `<section>`, `<article>`, and `<footer>` replace generic `<div>` wrappers, improving readability, SEO, and accessibility.",
                analogy: "A generic container is a cardboard box (div). A semantic container is a labeled drawer: 'Socks drawer' (nav), 'Coat rack' (header). It tells you exactly what is inside.",
                example: "<header>\n    <h1>ByteBuddy Sanctuary</h1>\n    <nav>Home | Profile | Shop</nav>\n</header>\n<main>\n    <section>\n        <h2>Companion Care</h2>\n    </section>\n</main>",
                question: "Which of the following is a semantic HTML element rather than a generic layout wrapper?",
                options: ["<div>", "<span>", "<article>", "<font>"],
                answer: 2,
                hint: "This tag represents an independent, self-contained piece of writing or document node."
            },
            {
                id: "ht_2_1",
                level: 2,
                levelName: "Intermediate Logic",
                title: "Forms & User Input",
                icon: "fa-solid fa-arrows-spin",
                concept: "HTML uses forms to collect user inputs. The `<form>` tag wraps input fields like `<input>` (text, password, checkboxes), `<textarea>` (multi-line texts), and `<button>`. The `type` attribute changes the input model.",
                analogy: "An HTML form is like a physical paper application. It has empty blanks to fill in, checkboxes to select, and a signature line. Submitting it sends the sheet to the receptionist.",
                example: "<form id=\"login-form\">\n    <label>Username:</label>\n    <input type=\"text\" placeholder=\"Enter name\" required />\n    <input type=\"password\" />\n    <button type=\"submit\">Log In</button>\n</form>",
                question: "Which attribute on an <input> element specifies the input style, such as text, checkbox, or password?",
                options: ["name", "type", "placeholder", "id"],
                answer: 1,
                hint: "It determines if the browser displays a standard text box, password stars, or a clickable box."
            },
            {
                id: "ht_2_2",
                level: 2,
                levelName: "Intermediate Logic",
                title: "Lists & Table Layouts",
                icon: "fa-solid fa-cubes",
                concept: "Lists display sequential data. Bulleted lists use `<ul>` (unordered list), and numbered lists use `<ol>` (ordered list). Individual rows are list items `<li>`. Tables present data in rows `<tr>` and cells `<td>`.",
                analogy: "An unordered list is your daily todo list (dots). An ordered list is a cooking recipe (1. Preheat, 2. Mix, 3. Bake).",
                example: "<!-- Numbered List -->\n<ol>\n    <li>Adopt Companion</li>\n    <li>Earn 100 XP</li>\n    <li>Evolve Pet</li>\n</ol>",
                question: "Which HTML tag is used to create a bulleted (unordered) list?",
                options: ["<ol>", "<ul>", "<li>", "<list>"],
                answer: 1,
                hint: "It stands for 'unordered list'."
            },
            {
                id: "ht_2_3",
                level: 2,
                levelName: "Intermediate Logic",
                title: "Images & Media Embedding",
                icon: "fa-solid fa-list-ol",
                concept: "HTML supports multimedia embeds using self-closing `<img>` tags, `<audio>`, and `<video>` tags. For images, `src` specifies the file path and `alt` specifies text descriptions for screen readers and search engines.",
                analogy: "An image tag is like a picture frame on a gallery wall. The frame itself doesn't contain paint; the 'src' link points to the warehouse painting to slide inside.",
                example: "<video controls width=\"320\">\n    <source src=\"pet-training.mp4\" type=\"video/mp4\">\n    Video not supported.\n</video>",
                question: "Why is the 'alt' attribute critical on an <img> tag?",
                options: ["It changes image opacity", "It loads alternative images", "It provides accessibility for screen readers", "It speeds up browser caching"],
                answer: 2,
                hint: "If a user is visually impaired or the image fails to load, this text describes what the image depicts."
            },
            {
                id: "ht_3_1",
                level: 3,
                levelName: "Advanced Engineering",
                title: "Meta SEO & Head Attributes",
                icon: "fa-solid fa-sitemap",
                concept: "The `<head>` section stores metadata invisible to users but critical for browsers, crawlers, and SEO. Meta tags specify description abstracts, viewport responsive scaling, theme colors, and character sets.",
                analogy: "The head section is like the metadata info page at the beginning of a library book. It lists publication dates, catalog IDs, and search keywords, not the actual book chapters.",
                example: "<head>\n    <meta charset=\"UTF-8\">\n    <meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\">\n    <meta name=\"description\" content=\"Intelligent Gamified Coding App\">\n    <title>ByteBuddy</title>\n</head>",
                question: "Where are meta tags placed inside an HTML document?",
                options: ["Inside the <body> tag", "Inside the <head> tag", "Inside the <footer> tag", "Directly at the bottom"],
                answer: 1,
                hint: "They belong in the header meta block, which contains configurations rather than layout content."
            },
            {
                id: "ht_3_2",
                level: 3,
                levelName: "Advanced Engineering",
                title: "HTML5 API & Canvas Drawing",
                icon: "fa-solid fa-shield-virus",
                concept: "HTML5 introduced built-in APIs to draw rich graphics and store local profiles without cookies. The `<canvas>` element creates a scriptable rendering node, letting you draw game loops or charts in JavaScript.",
                analogy: "Canvas is a physical whiteboard hung on a wall. HTML places the board, but you need a dry-erase marker (JavaScript code) to draw sketches and move characters.",
                example: "<canvas id=\"sandbox\" width=\"200\" height=\"200\"></canvas>\n<script>\n    let c = document.getElementById('sandbox').getContext('2d');\n    c.fillStyle = '#58cc02';\n    c.fillRect(10, 10, 50, 50);\n</script>",
                question: "Which HTML5 element is used to render custom 2D/3D graphics and games on a web page?",
                options: ["<svg>", "<img>", "<canvas>", "<paint>"],
                answer: 2,
                hint: "Its name is a material artists paint on. You write code to draw pixels onto it."
            },
            {
                id: "ht_3_3",
                level: 3,
                levelName: "Advanced Engineering",
                title: "Accessibility (A11y) & ARIA",
                icon: "fa-solid fa-gauge-high",
                concept: "Accessibility ensures everyone can use your application, including people using screen readers. HTML uses semantic tags, proper keyboard focus, and ARIA (Accessible Rich Internet Applications) attributes like `aria-label` or `role`.",
                analogy: "Adding accessibility is like adding wheelchair ramps and Braille labels next to elevator buttons in a building. It doesn't disrupt others, but makes the space usable for all.",
                example: "<button aria-label=\"Mute battle music\" onclick=\"toggleAudio()\">\n    <i class=\"fa-solid fa-volume-xmark\"></i>\n</button>",
                question: "What is the primary function of the 'aria-label' attribute in HTML?",
                options: ["It styles text as bold", "It labels forms for search engine indexes", "It provides a clear text description for screen readers", "It saves text to local database storage"],
                answer: 2,
                hint: "It overrides visual text, giving a clear vocal translation of a symbol button to screen-reading software."
            }
        ]
    },
    css: {
        name: "CSS",
        icon: "fa-brands fa-css3-alt",
        color: "var(--color-warning)",
        colorGlow: "rgba(255, 150, 0, 0.15)",
        desc: "Master CSS – the design language styling layout colors, layouts, and animations.",
        lessons: [
            {
                id: "cs_1_1",
                level: 1,
                levelName: "Basic Foundations",
                title: "Intro, Linkage & Selectors",
                icon: "fa-solid fa-play",
                concept: "CSS (Cascading Style Sheets) styles the structural layout of HTML. Styles are loaded via external stylesheets, internal style tags, or inline attributes. CSS uses Selectors to target HTML elements and apply styling properties.",
                analogy: "If HTML is the bare brick walls of a house, CSS is the colored wallpaper, the window curtains, the light bulbs, and the furniture styling.",
                example: "/* Target tag */\nh1 { color: #8a2be2; }\n\n/* Target class */\n.nav-btn { font-size: 14px; }\n\n/* Target ID */\n#root-app { display: block; }",
                question: "Which CSS selector targets all HTML elements that have class='btn'?",
                options: ["#btn", ".btn", "btn", "*btn"],
                answer: 1,
                hint: "Classes are targeted with a dot (period) prefix, while IDs are targeted with a hashtag."
            },
            {
                id: "cs_1_2",
                level: 1,
                levelName: "Basic Foundations",
                title: "The CSS Box Model",
                icon: "fa-solid fa-box-open",
                concept: "Every HTML element is rendered as a rectangular box. The Box Model dictates how spacing wraps elements. From the inside out, the layers are: Content (text/images), Padding (internal space), Border (edge frame), and Margin (external space).",
                analogy: "Think of shipping a fragile vase. The vase is the Content. The bubble wrap packaging is the Padding. The cardboard box itself is the Border. The empty safety gap between separate shipping boxes is the Margin.",
                example: ".card {\n    width: 300px;\n    padding: 20px; /* Space inside */\n    border: 2px solid #ddd; /* Card frame */\n    margin: 15px; /* Space outside card */\n}",
                question: "Which Box Model property adds empty space inside the element, between its content and its border?",
                options: ["margin", "padding", "border-width", "outline"],
                answer: 1,
                hint: "This property pads the inner content. It pushes the border outward away from the text."
            },
            {
                id: "cs_1_3",
                level: 1,
                levelName: "Basic Foundations",
                title: "Colors, HSL & Gradients",
                icon: "fa-solid fa-code-branch",
                concept: "CSS supports various color models including Hex codes, RGB/RGBA, and HSL (Hue, Saturation, Lightness). It also supports linear and radial gradients as backgrounds to create a sleek modern look.",
                analogy: "RGB is like mixing red, green, and blue paints. HSL is like dialing a color wheel: spin the wheel to pick a color (Hue), add white or black (Lightness), and adjust color richness (Saturation).",
                example: ".button-glow {\n    background: linear-gradient(135deg, #b87cf8, #ff4b4b);\n    color: hsl(0, 0%, 100%); /* Pure white */\n    background-color: rgba(28, 176, 246, 0.2);\n}",
                question: "What does the first parameter (Hue) represent in the HSL color model?",
                options: ["A percentage of brightness", "A value between 0 and 360 representing a color wheel angle", "The opacity transparency", "A value of saturation from 0 to 100%"],
                answer: 1,
                hint: "Hue represents the color itself, measured in degrees around a circular color dial."
            },
            {
                id: "cs_2_1",
                level: 2,
                levelName: "Intermediate Logic",
                title: "Flexbox: 1D Layouts",
                icon: "fa-solid fa-arrows-spin",
                concept: "Flexbox (Flexible Box Layout) is a 1-dimensional layout model used to align items in rows or columns. It automatically distributes space. Key properties include `display: flex`, `justify-content` (main axis alignment), and `align-items` (cross axis alignment).",
                analogy: "Flexbox is like a smart bookshelf. You can tell it to push all books to the left, space them out evenly across the shelf, or center them perfectly on the wood.",
                example: ".header-nav {\n    display: flex;\n    justify-content: space-between; /* Space items out */\n    align-items: center; /* Center items vertically */\n}",
                question: "Which Flexbox property is used to align children elements along the main horizontal axis (when flex-direction is row)?",
                options: ["align-items", "justify-content", "flex-wrap", "align-content"],
                answer: 1,
                hint: "This property justifies spacing along the layout's primary flow direction."
            },
            {
                id: "cs_2_2",
                level: 2,
                levelName: "Intermediate Logic",
                title: "Grid: 2D Complex Layouts",
                icon: "fa-solid fa-cubes",
                concept: "CSS Grid is a 2-dimensional layout system that manages columns AND rows simultaneously. You define grid templates, specify row/column dimensions, and place children into specific grid coordinates. Space is split using unit fractions `1fr`.",
                analogy: "CSS Grid is like a comic book page layout. You define how many columns and rows are on the page, and panels can stretch across multiple slots or align in clean grids.",
                example: ".dashboard-grid {\n    display: grid;\n    grid-template-columns: repeat(3, 1fr); /* 3 equal columns */\n    gap: 16px;\n}",
                question: "How do you declare a grid layout with three columns of equal, flexible width in CSS?",
                options: ["grid-columns: 3;", "grid-template-columns: 1fr 1fr 1fr;", "display: columns-3;", "flex-direction: row;"],
                answer: 1,
                hint: "Using 'fr' fractional units splits space into proportional shares."
            },
            {
                id: "cs_2_3",
                level: 2,
                levelName: "Intermediate Logic",
                title: "Typography & Web Fonts",
                icon: "fa-solid fa-list-ol",
                concept: "Typography determines text styling. You can import web fonts (like Google Fonts) using `@import` or `<link>`. CSS properties like `font-family`, `font-size`, `font-weight`, and `line-height` control style, scaling, thickness, and readability.",
                analogy: "Font family is the choice of voice (loud and blocky, or script and elegant). Line height is the vertical breathing room between sentences, preventing them from clashing.",
                example: "body {\n    font-family: 'Nunito', sans-serif;\n    font-size: 1rem;\n    font-weight: 600;\n    line-height: 1.5; /* Line spacing */\n}",
                question: "Which CSS property is used to change the weight or thickness of a text font?",
                options: ["font-style", "font-weight", "font-thickness", "font-size"],
                answer: 1,
                hint: "Its name includes a word meaning heaviness or load, such as bold or normal weights."
            },
            {
                id: "cs_3_1",
                level: 3,
                levelName: "Advanced Engineering",
                title: "Responsive Design & Queries",
                icon: "fa-solid fa-sitemap",
                concept: "Responsive Design ensures web apps look good on phones, tablets, and desktops. CSS uses `@media` queries to apply specific styling rules only when the screen size matches specified rules (e.g. mobile break points).",
                analogy: "Responsive design is like a folding table. On a large patio, it unfolds fully (3 columns). Inside a tiny kitchen, it folds down, stacking plates vertically (1 column).",
                example: "/* Default desktop styling */\n.sidebar { display: flex; }\n\n/* Mobile styling override */\n@media (max-width: 768px) {\n    .sidebar { display: none; } /* Hide sidebar on mobile */\n}",
                question: "What CSS block directive is used to write media queries for responsive layouts?",
                options: ["@media", "@screen", "@responsive", "@viewport"],
                answer: 0,
                hint: "It starts with an '@' symbol and checks the user's viewing 'medium'."
            },
            {
                id: "cs_3_2",
                level: 3,
                levelName: "Advanced Engineering",
                title: "Transitions & Keyframe Animations",
                icon: "fa-solid fa-shield-virus",
                concept: "CSS can animate elements without JavaScript. Transitions smooth out states (like hover effects). Keyframes (`@keyframes`) define custom paths, letting you change styles over time using `animation` configurations.",
                analogy: "Transition is like sliding a window smoothly. Keyframes are like a full cartoon flipbook where you define what happens at 0% (start), 50% (middle), and 100% (finish).",
                example: "/* Smooth hover transition */\n.btn {\n    transition: background-color 0.2s ease;\n}\n.btn:hover {\n    background-color: #58cc02;\n}\n\n/* Continuous animation loop */\n@keyframes float {\n    0%, 100% { transform: translateY(0); }\n    50% { transform: translateY(-5px); }\n}\n.companion-svg {\n    animation: float 2s infinite ease-in-out;\n}",
                question: "Which CSS property is used to smooth out hover color changes over a duration?",
                options: ["transition", "transform", "keyframe", "animation-delay"],
                answer: 0,
                hint: "The word means a passage or change from one state to another."
            },
            {
                id: "cs_3_3",
                level: 3,
                levelName: "Advanced Engineering",
                title: "CSS Variables & Design Tokens",
                icon: "fa-solid fa-gauge-high",
                concept: "CSS Custom Properties (Variables) store styling values. Declared inside a selector (usually `:root` for global scope) prefixing names with double dashes `--`. Variables are read using the `var()` function, enabling easy dark-mode styling.",
                analogy: "Variables are like central labels on a painter's mixing palette. If you name a paint pot '--primary', you can paint all buttons with it. To change color scheme, you only change that primary pot.",
                example: ":root {\n    --primary-color: #8a2be2;\n}\n.card-header {\n    color: var(--primary-color);\n}",
                question: "What prefix characters must be written at the start of a custom CSS variable name?",
                options: ["$primary", "--primary-color", "var-primary", "##primary"],
                answer: 1,
                hint: "It uses two consecutive dashes (hyphens) in front of the variable name."
            }
        ]
    },
    cpp: {
        name: "C++",
        icon: "fa-solid fa-microchip",
        color: "var(--accent-purple)",
        colorGlow: "var(--accent-purple-glow)",
        desc: "Learn C++ – the system powerhouse of game engines, operating systems, and high performance.",
        lessons: [
            {
                id: "cp_1_1",
                level: 1,
                levelName: "Basic Foundations",
                title: "Intro & Environment Setup",
                icon: "fa-solid fa-play",
                concept: "C++ is a compiled, statically typed language renowned for high performance and low-level system access. C++ code is written in `.cpp` files, compiled using compilers (like g++ or MSVC) directly into machine code. Libraries are linked using preprocessor `#include` directives.",
                analogy: "C++ is like driving a manual transmission Formula-1 racecar. It lacks safety bumpers and automatic helpers, giving you direct control of the engine (hardware) for maximum speed.",
                example: "#include <iostream>\n\nint main() {\n    std::cout << \"Hello, C++!\" << std::endl;\n    return 0;\n}",
                question: "What directive is written at the top of a C++ file to import standard input and output stream features?",
                options: ["#include <stdio.h>", "#include <iostream>", "import std.io;", "#include <ostream>"],
                answer: 1,
                hint: "It stands for 'input/output stream' and is wrapped in angle brackets."
            },
            {
                id: "cp_1_2",
                level: 1,
                levelName: "Basic Foundations",
                title: "Data Types & Operators",
                icon: "fa-solid fa-box-open",
                concept: "C++ requires defining data types for variables. Standard types are `int`, `double` (fractional decimals), `char` (single letters), and `bool`. You can declare constant variables that cannot change using the `const` keyword.",
                analogy: "Declaring variables in C++ is like renting specific locker sizes. An 'int' locker fits integers, a 'double' fits fractions. You must declare size upfront so the computer allocates correct memory slots.",
                example: "const double PI = 3.14159;\nint companionHealth = 100;\nbool isBattling = false;\nchar scoreGrade = 'A';",
                question: "Which keyword is prepended to a C++ variable declaration to make it read-only?",
                options: ["final", "const", "readonly", "static"],
                answer: 1,
                hint: "It is short for the word 'constant'."
            },
            {
                id: "cp_1_3",
                level: 1,
                levelName: "Basic Foundations",
                title: "Conditionals & Logic",
                icon: "fa-solid fa-code-branch",
                concept: "Conditionals control execution blocks. In C++, we use `if`, `else if`, and `else`. Conditions are wrapped in parentheses `( )`, and executing blocks are wrapped in curly braces `{ }`. Comparisons use operators like `==`, `!=`, and `&&` (AND).",
                analogy: "Conditionals are like security check gates. If your age is greater than 18, you pass the gate. Otherwise, you are routed to the waiting room.",
                example: "int petLevel = 5;\nif (petLevel >= 7) {\n    std::cout << \"Cyber God evolution unlocked!\" << std::endl;\n} else if (petLevel >= 3) {\n    std::cout << \"Teen evolution unlocked!\" << std::endl;\n} else {\n    std::cout << \"Baby stage.\" << std::endl;\n}",
                question: "What is the logical AND operator in C++ used to combine multiple conditions?",
                options: ["and", "&&", "&", "||"],
                answer: 1,
                hint: "It uses two consecutive ampersand symbols."
            },
            {
                id: "cp_2_1",
                level: 2,
                levelName: "Intermediate Logic",
                title: "Loops & Jump Actions",
                icon: "fa-solid fa-arrows-spin",
                concept: "Loops execute statements repeatedly. C++ supports `for` loops (loop count-based), `while` loops, and `do-while` loops (runs at least once). The `break` keyword exits a loop immediately; `continue` skips to the next iteration.",
                analogy: "A 'continue' statement is like skipping a chores list item because it's already done: you jump directly to the next task in the schedule.",
                example: "for (int i = 0; i < 3; ++i) {\n    if (i == 1) continue; // Skip print for i=1\n    std::cout << i << \" \"; \n}\n// Outputs: 0 2",
                question: "What statement is used inside a loop to immediately terminate it and jump to the next line of code?",
                options: ["continue", "exit", "break", "return"],
                answer: 2,
                hint: "Its name implies fracturing or halting, like step-braking a vehicle."
            },
            {
                id: "cp_2_2",
                level: 2,
                levelName: "Intermediate Logic",
                title: "Functions & Prototypes",
                icon: "fa-solid fa-cubes",
                concept: "Functions are modular blocks of reusable code. In C++, if you call a function before it is declared, you must write a Prototype at the top. Functions declare return type, parameter variables, and local variables.",
                analogy: "A prototype is like a restaurant menu listing. It guarantees the dish exists and what ingredients are inside, even if the chef hasn't cooked it yet.",
                example: "// Prototype declaration\nint addXP(int current, int reward);\n\nint main() {\n    int xp = addXP(90, 20); // Ok\n    return 0;\n}\n\n// Definition\nint addXP(int current, int reward) {\n    return current + reward;\n}",
                question: "What must be declared if a C++ function definition is located after the main() function but called inside main()?",
                options: ["An import header", "A prototype declaration", "A static class constructor", "A global pointer"],
                answer: 1,
                hint: "It is a forward declaration of the function signature, telling the compiler what returns and arguments to expect."
            },
            {
                id: "cp_2_3",
                level: 2,
                levelName: "Intermediate Logic",
                title: "Memory Addresses & Pointers",
                icon: "fa-solid fa-list-ol",
                concept: "Pointers store the memory addresses of other variables. Declared using `*`. The address-of operator `&` retrieves a variable's address. The dereference operator `*` reads the value stored at that address.",
                analogy: "A normal variable is like a chest holding money. A pointer is like a treasure map holding the exact coordinate (address) where the chest is buried. Dereferencing is digging up the chest at that coordinate.",
                example: "int health = 80;\nint* ptr = &health; // ptr holds address of health\n\nstd::cout << ptr;  // Prints address (e.g. 0x7ffd)\nstd::cout << *ptr; // Prints health value: 80",
                question: "Which operator is used to 'dereference' a pointer, fetching the value stored at the address it points to?",
                options: ["&", "*", "->", "ref"],
                answer: 1,
                hint: "It is the asterisk symbol, which is written in front of the pointer variable."
            },
            {
                id: "cp_3_1",
                level: 3,
                levelName: "Advanced Engineering",
                title: "OOP: Classes & Access Modifiers",
                icon: "fa-solid fa-sitemap",
                concept: "C++ classes group data and methods. Access modifiers restrict visibility. `public` members are visible outside the class. `private` members are visible only within the class. Classes use Constructors to setup variables during creation.",
                analogy: "A digital bank account class has a public debit card button to make purchases, but your actual bank vault cash reserves variable is private, protected from outside eyes.",
                example: "class Pet {\nprivate:\n    int health;\npublic:\n    Pet() { health = 100; } // Constructor\n    int getHealth() { return health; }\n};",
                question: "Which access modifier makes class members accessible ONLY within the class methods and hidden from external calls?",
                options: ["public", "protected", "private", "hidden"],
                answer: 2,
                hint: "It means confidential or not open to the general public."
            },
            {
                id: "cp_3_2",
                level: 3,
                levelName: "Advanced Engineering",
                title: "Manual Memory management",
                icon: "fa-solid fa-shield-virus",
                concept: "Unlike languages with garbage collectors, C++ requires manual memory management. Memory allocated on the heap using the `new` operator stays in memory until you explicitly free it using the `delete` operator, preventing memory leaks.",
                analogy: "Dynamic allocation is like renting a hotel room (new). If you check out but never return the keys (delete), the hotel can never rent the room to anyone else, resulting in wasted hotel space (memory leak).",
                example: "int* healthVal = new int(100); // Allocate on heap\nstd::cout << *healthVal;\ndelete healthVal; // Free memory! prevent leak",
                question: "What operator is used in C++ to free dynamically allocated heap memory created with 'new'?",
                options: ["free", "release", "delete", "clear"],
                answer: 2,
                hint: "It is a standard English command that means to erase or remove."
            },
            {
                id: "cp_3_3",
                level: 3,
                levelName: "Advanced Engineering",
                title: "STL Containers & Vectors",
                icon: "fa-solid fa-gauge-high",
                concept: "The Standard Template Library (STL) provides template classes for data structures. `std::vector` represents a dynamic array that automatically manages its size when items are added. Other headers include `<string>` and `<map>`.",
                analogy: "A C++ primitive array is like a concrete parking lot with 5 slots. A std::vector is an accordion parking structure that stretches, adding new parking spaces as more cars arrive.",
                example: "#include <vector>\n#include <iostream>\n\nstd::vector<int> levels = {1, 2, 3};\nlevels.push_back(4); // Dynamic expand\nstd::cout << levels.size(); // Prints: 4",
                question: "Which C++ STL container represents an array that automatically adjusts its memory size dynamically?",
                options: ["std::array", "std::list", "std::vector", "std::map"],
                answer: 2,
                hint: "Its name is a mathematical term representing direction and magnitude, or a carrier of data."
            }
        ]
    },
    javascript: {
        name: "JavaScript",
        icon: "fa-brands fa-js",
        color: "#f7df1e",
        colorGlow: "rgba(247, 223, 30, 0.15)",
        desc: "Learn JavaScript – the scripting language powering client-side interactions and dynamic web applications.",
        lessons: [
            {
                id: "js_1_1",
                level: 1,
                levelName: "Basic Foundations",
                title: "Intro & Web Context",
                icon: "fa-solid fa-play",
                concept: "JavaScript is a high-level, interpreted scripting language that enables interactive web pages. While HTML structures the page and CSS styles it, JavaScript provides the dynamic functionality. It runs inside the browser's engine (like V8 in Chrome).",
                analogy: "If a web page is a house, HTML is the walls (structure), CSS is the paint (styling), and JavaScript is the electrical wiring (lighting, switches, plumbing).",
                example: "console.log('Hello from JS!');\n// Outputs to browser developer console",
                question: "Which HTML tag is used to embed JavaScript code directly in a webpage?",
                options: ["<javascript>", "<js>", "<script>", "<code>"],
                answer: 2,
                hint: "It shares its name with the word for written plays, actors' scripts, or command scripts."
            },
            {
                id: "js_1_2",
                level: 1,
                levelName: "Basic Foundations",
                title: "Variables: let & const",
                icon: "fa-solid fa-box-open",
                concept: "JavaScript has three ways to declare variables: `var` (legacy, function-scoped), `let` (modern, block-scoped), and `const` (block-scoped constant that cannot be reassigned).",
                analogy: "let is like a whiteboard where you can write, erase, and write again. const is like a stone engraving: once set, you cannot change the label.",
                example: "let xp = 100;\nxp = 120;\nconst petType = 'Unicorn';\n// petType = 'Owl'; // Error!",
                question: "Which declaration keyword should you use for variables whose value is guaranteed not to change?",
                options: ["var", "let", "const", "def"],
                answer: 2,
                hint: "It is short for 'constant'."
            },
            {
                id: "js_1_3",
                level: 1,
                levelName: "Basic Foundations",
                title: "Functions & Arrow Syntax",
                icon: "fa-solid fa-code-branch",
                concept: "Functions are blocks of code designed to perform a task. ES6 introduced Arrow Functions `() => {}`, which offer a shorter syntax and bind the `this` context lexically.",
                analogy: "An arrow function is like a vending machine with a quick shortcut button: it accepts coins (arguments), processes them (function body), and dispenses soda (return value).",
                example: "const greet = (name) => 'Hey ' + name;\nconsole.log(greet('Pixel'));",
                question: "What is the correct syntax for a simple ES6 arrow function that takes variable 'x' and returns 'x * 2'?",
                options: ["x => x * 2", "function(x) { return x * 2; }", "arrow(x) => x * 2", "x => { x * 2 }"],
                answer: 0,
                hint: "With arrow functions, if there is only one parameter, parentheses can be omitted. If it is a one-line expression, the 'return' keyword and curly braces can be omitted too."
            },
            {
                id: "js_2_1",
                level: 2,
                levelName: "Intermediate Logic",
                title: "DOM Manipulation",
                icon: "fa-solid fa-arrows-spin",
                concept: "The Document Object Model (DOM) is a programming interface for HTML documents. It represents the page as a node tree. JS can select and modify elements using methods like `document.getElementById` or `document.querySelector`.",
                analogy: "The DOM is like a marionette puppet. JavaScript is the puppeteer pulling the strings (nodes) to make the puppet dance (update layout and text).",
                example: "const title = document.getElementById('main-title');\ntitle.textContent = 'Updated Title!';",
                question: "Which document method returns the first element that matches a specified CSS selector?",
                options: ["getElementById()", "querySelector()", "getElementsByClassName()", "querySelectorAll()"],
                answer: 1,
                hint: "It selects a single element using selector queries similar to CSS (e.g. '.class' or '#id')."
            },
            {
                id: "js_2_2",
                level: 2,
                levelName: "Intermediate Logic",
                title: "Event Listeners",
                icon: "fa-solid fa-cubes",
                concept: "Web pages are interactive because they listen for user actions (events) like clicks, keystrokes, and scroll offsets. You register listeners using `element.addEventListener(eventType, callbackFunction)`.",
                analogy: "An event listener is like a security guard waiting at a gate. They stand still until a specific trigger (e.g. fire alarm) goes off, then they run a specific procedure (callback).",
                example: "const btn = document.getElementById('click-btn');\nbtn.addEventListener('click', () => {\n    console.log('Button clicked!');\n});",
                question: "What is the first argument passed to the addEventListener method?",
                options: ["The callback function", "A boolean flag", "The name of the event type (string)", "The targeted element"],
                answer: 2,
                hint: "It specifies the trigger action name, such as 'click', 'keydown', or 'mouseover'."
            },
            {
                id: "js_2_3",
                level: 2,
                levelName: "Intermediate Logic",
                title: "Arrays & Higher-Order Methods",
                icon: "fa-solid fa-list-ol",
                concept: "JavaScript arrays are dynamically sized. Modern JS relies on higher-order methods like `.map()` (transforms every item), `.filter()` (keeps items matching a condition), and `.reduce()` (combines items into a single value).",
                analogy: "map() is like handing a box of raw potatoes to a machine that slices all of them into fries. filter() is like a sieve that only lets gold nuggets pass through, throwing away dirt.",
                example: "const nums = [1, 2, 3];\nconst doubled = nums.map(x => x * 2); // [2, 4, 6]",
                question: "Which array method creates a new array filtered down to only elements that pass the test implemented by the provided function?",
                options: ["map()", "filter()", "reduce()", "forEach()"],
                answer: 1,
                hint: "It extracts or filters elements based on a true/false condition check."
            },
            {
                id: "js_3_1",
                level: 3,
                levelName: "Advanced Engineering",
                title: "Asynchronous JS: Promises",
                icon: "fa-solid fa-sitemap",
                concept: "Asynchronous JavaScript allows tasks to run in the background (like fetching data) without blocking the main browser thread. A `Promise` represents the eventual completion (or failure) of an async task. We handle them using `.then()` or `async/await`.",
                analogy: "A Promise is like ordering food at a counter: you get a buzzer (the promise). You can go sit down (non-blocking). When the food is ready, the buzzer flashes (resolves) and you get your meal.",
                example: "const fetchData = () => new Promise(resolve => setTimeout(() => resolve('Data'), 1000));\nasync function run() {\n    const res = await fetchData();\n    console.log(res); // Data\n}",
                question: "Which keyword is placed before a function declaration to allow the use of the 'await' keyword inside it?",
                options: ["async", "defer", "promise", "await"],
                answer: 0,
                hint: "It stands for asynchronous."
            },
            {
                id: "js_3_2",
                level: 3,
                levelName: "Advanced Engineering",
                title: "Fetch API & Requests",
                icon: "fa-solid fa-shield-virus",
                concept: "The Fetch API is a built-in browser interface to make HTTP network requests. It is promise-based. By default, it performs a GET request, returning a Response stream which must be parsed (often as JSON).",
                analogy: "Fetch is like sending a courier to another city to pick up a package. The courier goes asynchronously, retrieves the crate, and returns it to your office.",
                example: "fetch('https://api.github.com/users')\n  .then(response => response.json())\n  .then(data => console.log(data));",
                question: "Which method on the response object returned by fetch() is used to parse response body stream as JSON?",
                options: ["response.parseJSON()", "response.json()", "response.text()", "JSON.stringify()"],
                answer: 1,
                hint: "It is a standard promise-returning method named 'json'."
            },
            {
                id: "js_3_3",
                level: 3,
                levelName: "Advanced Engineering",
                title: "JSON & Web Storage",
                icon: "fa-solid fa-gauge-high",
                concept: "JavaScript Object Notation (JSON) is a text format for storing data. Browsers provide `localStorage` to save key-value strings permanently in the user's browser, bypassing page refreshes.",
                analogy: "JSON is like translating your thoughts into code text to send in a letter. Web storage is like a tiny safe deposit box in the browser wall where you lock the letter.",
                example: "const user = { name: 'Devang' };\nlocalStorage.setItem('user', JSON.stringify(user));\nconst saved = JSON.parse(localStorage.getItem('user'));",
                question: "Which JSON method converts a JavaScript object or value into a JSON string?",
                options: ["JSON.parse()", "JSON.stringify()", "JSON.toString()", "JSON.convert()"],
                answer: 1,
                hint: "It turns the object values into a literal text string format."
            }
        ]
    },
    sql: {
        name: "SQL",
        icon: "fa-solid fa-database",
        color: "#00d2ff",
        colorGlow: "rgba(0, 210, 255, 0.15)",
        desc: "Learn SQL – the standard query language for relational database management and data manipulation.",
        lessons: [
            {
                id: "sq_1_1",
                level: 1,
                levelName: "Basic Foundations",
                title: "Intro & Relational Tables",
                icon: "fa-solid fa-play",
                concept: "SQL (Structured Query Language) is the standard language for relational database management systems. Databases store data in tables consisting of Rows (records) and Columns (attributes). Tables are linked via Primary and Foreign Keys.",
                analogy: "A database is like a spreadsheet workbook. Each sheet is a table, columns are labeled fields, and rows are separate data entries.",
                example: "CREATE TABLE users (\n    id INT PRIMARY KEY,\n    username VARCHAR(50),\n    xp INT\n);",
                question: "What does SQL stand for?",
                options: ["Structured Query Language", "Sequential Query List", "Simple Query Logic", "System Query Link"],
                answer: 0,
                hint: "It is a structured language for making query actions on data tables."
            },
            {
                id: "sq_1_2",
                level: 1,
                levelName: "Basic Foundations",
                title: "SELECT & WHERE Filters",
                icon: "fa-solid fa-box-open",
                concept: "The SELECT statement retrieves rows from tables. You specify columns to read, and filter results using the WHERE clause combined with comparison operators (like =, <, >, LIKE).",
                analogy: "SELECT is like pulling names from a directory book. WHERE is like saying: 'only show names of people living in New York'.",
                example: "SELECT username, xp FROM companions\nWHERE intellect > 80;",
                question: "Which SQL clause is used to filter records so only rows meeting a specific condition are returned?",
                options: ["FILTER", "WHERE", "HAVING", "GROUP BY"],
                answer: 1,
                hint: "It specifies location-style conditions: 'select users WHERE points > 100'."
            },
            {
                id: "sq_1_3",
                level: 1,
                levelName: "Basic Foundations",
                title: "Sorting & Limits",
                icon: "fa-solid fa-code-branch",
                concept: "You can sort table records using the `ORDER BY` clause (either ASC for ascending or DESC for descending). To restrict the output rows, databases support `LIMIT` (or TOP/ROWNUM depending on vendor).",
                analogy: "ORDER BY is like lining up students by height. LIMIT is like only choosing the top 3 tallest students for the basketball team.",
                example: "SELECT name, intellect FROM pets\nORDER BY intellect DESC\nLIMIT 3;",
                question: "Which SQL keywords sort the results in descending order?",
                options: ["ORDER BY DESC", "SORT DESC", "ALIGN DOWN", "GROUP BY DESC"],
                answer: 0,
                hint: "It uses a clause to set the sequence order, followed by the abbreviation of 'descending'."
            },
            {
                id: "sq_2_1",
                level: 2,
                levelName: "Intermediate Logic",
                title: "Aggregate Functions",
                icon: "fa-solid fa-arrows-spin",
                concept: "Aggregates perform mathematical operations across multiple rows, summarizing them into a single value. Standard aggregates are COUNT(), SUM(), AVG(), MIN(), and MAX().",
                analogy: "Aggregating is like calculating a class's average test grade instead of looking at each student's grade sheet individually.",
                example: "SELECT AVG(intellect) FROM companions;\nSELECT COUNT(*) FROM pets WHERE adopted = 1;",
                question: "Which aggregate function would you use to find the average value of a numeric database column?",
                options: ["COUNT()", "SUM()", "AVG()", "MEAN()"],
                answer: 2,
                hint: "It is the standard three-letter abbreviation of the word 'average'."
            },
            {
                id: "sq_2_2",
                level: 2,
                levelName: "Intermediate Logic",
                title: "GROUP BY & HAVING",
                icon: "fa-solid fa-cubes",
                concept: "The GROUP BY statement groups rows that have matching values. To filter the resulting groups, you must use the `HAVING` clause, because `WHERE` cannot be applied to aggregate summaries.",
                analogy: "GROUP BY is like sorting candies into piles by color. HAVING is like saying: 'only keep candy piles that have more than 10 pieces inside'.",
                example: "SELECT pet_type, COUNT(*)\nFROM pets\nGROUP BY pet_type\nHAVING COUNT(*) > 2;",
                question: "Which clause must you use instead of WHERE to filter results after grouping table rows?",
                options: ["WHERE", "FILTER", "HAVING", "LIMIT"],
                answer: 2,
                hint: "It is a present-participle English verb meaning to possess or hold."
            },
            {
                id: "sq_2_3",
                level: 2,
                levelName: "Intermediate Logic",
                title: "Table JOINS",
                icon: "fa-solid fa-list-ol",
                concept: "JOINS combine rows from multiple tables based on a related column. `INNER JOIN` returns records with matches in both tables. `LEFT JOIN` returns all records from the left table and matching records from the right.",
                analogy: "A JOIN is like matching a student roster table with a locker assignment table. Inner Join only lists students who actually have lockers.",
                example: "SELECT users.username, pets.name\nFROM users\nINNER JOIN pets ON users.pet_id = pets.id;",
                question: "Which type of JOIN returns rows only when there is a matching value in both the left and right tables?",
                options: ["LEFT JOIN", "RIGHT JOIN", "INNER JOIN", "FULL JOIN"],
                answer: 2,
                hint: "It searches for the intersecting match internally across both tables."
            },
            {
                id: "sq_3_1",
                level: 3,
                levelName: "Advanced Engineering",
                title: "Subqueries & Nested Selects",
                icon: "fa-solid fa-sitemap",
                concept: "A subquery is a query nested inside another SELECT, INSERT, UPDATE, or DELETE statement. The inner query runs first and feeds its output values to the outer query.",
                analogy: "A subquery is like a Russian nesting doll. You open the inner doll to retrieve a key, which you then use to unlock the outer box.",
                example: "SELECT username FROM users\nWHERE xp > (SELECT AVG(xp) FROM users);",
                question: "What is a subquery in database programming?",
                options: ["A query that runs in parallel", "A query nested inside another query", "A database index command", "A foreign key constraint check"],
                answer: 1,
                hint: "It is an inner query block wrapped in parentheses inside a WHERE or FROM clause."
            },
            {
                id: "sq_3_2",
                level: 3,
                levelName: "Advanced Engineering",
                title: "Indexes & Performance",
                icon: "fa-solid fa-shield-virus",
                concept: "Indexes are special lookup tables that search engines use to speed up data retrieval. While they accelerate queries, they slow down updates and inserts because the index must be rebuilt.",
                analogy: "An index is like the index at the back of a book. Instead of flipping page-by-page (table scan), you look up the word and jump directly to the page.",
                example: "CREATE INDEX idx_user_xp ON users(xp);",
                question: "What is the primary drawback of creating too many indexes on a database table?",
                options: ["Queries become slower", "Data occupies no storage space", "Insert and Update operations become slower", "SQL syntax becomes invalid"],
                answer: 2,
                hint: "Every time data is inserted or modified, the database has extra work rewriting and sorting the index indices."
            },
            {
                id: "sq_3_3",
                level: 3,
                levelName: "Advanced Engineering",
                title: "Transactions & ACID",
                icon: "fa-solid fa-gauge-high",
                concept: "A Transaction is a sequence of SQL queries executed as a single unit of work. Transactions follow ACID rules: Atomicity (all or nothing), Consistency, Isolation (isolated runs), and Durability (saved permanently).",
                analogy: "A transaction is like transferring bank funds. You deduct $50 from account A and add $50 to account B. Both steps must succeed. If step 2 fails, the $50 deduction must roll back.",
                example: "BEGIN TRANSACTION;\nUPDATE accounts SET bal = bal - 50 WHERE id = 1;\nUPDATE accounts SET bal = bal + 50 WHERE id = 2;\nCOMMIT;",
                question: "What property of ACID guarantees that a database transaction must either fully succeed or completely roll back, leaving no partial changes?",
                options: ["Atomicity", "Consistency", "Isolation", "Durability"],
                answer: 0,
                hint: "It comes from the word 'atom', referring to an indivisible unit that cannot be split."
            }
        ]
    },
    go: {
        name: "Go",
        icon: "fa-brands fa-golang",
        color: "#00acd7",
        colorGlow: "rgba(0, 172, 215, 0.15)",
        desc: "Learn Go (Golang) – Google's systems language engineered for high concurrency and cloud server APIs.",
        lessons: [
            {
                id: "go_1_1",
                level: 1,
                levelName: "Basic Foundations",
                title: "Intro & Compiled Packages",
                icon: "fa-solid fa-play",
                concept: "Go (or Golang) is a compiled, statically typed language developed by Google. It is designed for systems engineering, concurrency, and high readability. Every Go file begins with a package declaration.",
                analogy: "Go is like a high-speed sports car designed for race tracks. It strips away complicated gadgets (like class inheritance) to focus entirely on safety, build speed, and engine execution.",
                example: "package main\nimport \"fmt\"\nfunc main() {\n    fmt.Println(\"Hello, Go!\")\n}",
                question: "Which package declaration defines the entry point container for a compiled executable Go program?",
                options: ["package executable", "package entry", "package main", "package root"],
                answer: 2,
                hint: "It is the package named 'main'."
            },
            {
                id: "go_1_2",
                level: 1,
                levelName: "Basic Foundations",
                title: "Variables & Short Decs",
                icon: "fa-solid fa-box-open",
                concept: "Go supports standard variable declarations with `var` and types. It also provides the short declaration operator `:=` which infers types automatically inside functions.",
                analogy: "var name string = 'Sparky' is like labeling a box explicitly. name := 'Sparky' is like dropping a toy in a box and letting the box automatically take the toy's shape.",
                example: "var score int = 200\nlevel := 5 // Inferred as int\nfmt.Println(level)",
                question: "Which operator is Go's short variable declaration operator, combining declaration and assignment with type inference?",
                options: ["=", ":=", "var", "const"],
                answer: 1,
                hint: "It has a colon followed by an equal sign."
            },
            {
                id: "go_1_3",
                level: 1,
                levelName: "Basic Foundations",
                title: "Control Flow: If & Switch",
                icon: "fa-solid fa-code-branch",
                concept: "Go uses standard `if/else` conditionals without parentheses around conditions. Go's `switch` statement is cleaner than other languages: it breaks automatically, preventing fallthrough unless requested.",
                analogy: "Go's switch is like a modern automatic railway switch: once a train enters a track, it locks in, avoiding the risk of crashing into the next track by accident.",
                example: "switch day := \"Monday\"; day {\ncase \"Monday\":\n    fmt.Println(\"Start!\")\ndefault:\n    fmt.Println(\"Learn!\")\n}",
                question: "What is unique about the conditions in Go's 'if' statements compared to languages like Java or C++?",
                options: ["They require curly braces", "They do not use parentheses around the condition", "They must evaluate to integers", "They use semicolons to close"],
                answer: 1,
                hint: "You write: 'if x > 10 {' without enclosing 'x > 10' in brackets."
            },
            {
                id: "go_2_1",
                level: 2,
                levelName: "Intermediate Logic",
                title: "Loops (For-Only)",
                icon: "fa-solid fa-arrows-spin",
                concept: "Go has only ONE looping keyword: `for`. Go does not have `while` or `do-while` loops. You write standard loops, condition-only loops (acting as while), or infinite loops using `for`.",
                analogy: "Go is a minimal toolbox. Instead of three different hammer shapes, it gives you one adjustable hammer that does all three jobs.",
                example: "// Standard loop\nfor i := 0; i < 3; i++ {\n    fmt.Println(i)\n}\n// While-like loop\nx := 5\nfor x > 0 {\n    x--\n}",
                question: "How do you write an infinite loop in Go?",
                options: ["while true {}", "for true {}", "for {}", "loop {}"],
                answer: 2,
                hint: "Just use the 'for' keyword with empty braces and no condition."
            },
            {
                id: "go_2_2",
                level: 2,
                levelName: "Intermediate Logic",
                title: "Arrays & Slices",
                icon: "fa-solid fa-cubes",
                concept: "Go arrays have a fixed size declared at creation. Slices are built on top of arrays and represent dynamically sized, flexible views into elements. You append items using `append(slice, value)`.",
                analogy: "An array is like a physical shelf containing 5 cubby slots. A slice is like a magnifying glass showing slots 2 to 4, which can expand as you add more slots.",
                example: "arr := [3]int{1, 2, 3} // Array\nslice := []int{4, 5}   // Slice\nslice = append(slice, 6)\nfmt.Println(slice) // [4 5 6]",
                question: "What built-in Go function is used to add new elements to a dynamically sized slice?",
                options: ["push()", "add()", "append()", "insert()"],
                answer: 2,
                hint: "It means to attach or add to the end of a document or collection."
            },
            {
                id: "go_2_3",
                level: 2,
                levelName: "Intermediate Logic",
                title: "Structs & Receivers",
                icon: "fa-solid fa-list-ol",
                concept: "Go is not class-based. Instead, it groups variables in `structs`. You add behavior (methods) to structs by declaring functions with a Receiver parameter before the function name.",
                analogy: "A struct is a paper ID card. A receiver method is like pasting a sticker function onto the ID card so it can swipe open gates.",
                example: "type Pet struct {\n    Name string\n}\nfunc (p Pet) Speak() string {\n    return p.Name + \" says Hello!\"\n}\n// Usage:\nbud := Pet{Name: \"Aero\"}\nfmt.Println(bud.Speak())",
                question: "How does Go implement methods for custom structured types?",
                options: ["Inside a class block", "Using the 'method' keyword", "By declaring a function with a receiver parameter", "Using interface templates only"],
                answer: 2,
                hint: "The function binds to the struct by specifying a type variable receiver immediately after 'func'."
            },
            {
                id: "go_3_1",
                level: 3,
                levelName: "Advanced Engineering",
                title: "Pointers & Addresses",
                icon: "fa-solid fa-sitemap",
                concept: "Pointers in Go store the memory addresses of values. You retrieve addresses using `&` and read/write values via dereferencing `*`. Unlike C++, Go does not allow pointer arithmetic, making pointers safer.",
                analogy: "Passing a value is like photocopy-mailing a document to a colleague. Passing a pointer is like sending the colleague a link to a shared Google Doc: any changes they make are applied directly to the original.",
                example: "x := 100\nptr := &x\n*ptr = 200\nfmt.Println(x) // Prints: 200",
                question: "Which operator is used to obtain the memory address of a variable in Go?",
                options: ["*", "&", "addr", "->"],
                answer: 1,
                hint: "It is the ampersand symbol."
            },
            {
                id: "go_3_2",
                level: 3,
                levelName: "Advanced Engineering",
                title: "Goroutines & Concurrency",
                icon: "fa-solid fa-shield-virus",
                concept: "Concurrency is Go's superpower. A Goroutine is a lightweight thread of execution managed by the Go runtime. You launch a concurrent thread simply by placing the keyword `go` before a function call.",
                analogy: "Running a function normally is like writing a letter. Running a goroutine is like handing the letter to an assistant who mails it while you immediately start writing the next letter.",
                example: "go loadFiles() // Runs concurrently!\nfmt.Println(\"Loading started...\")",
                question: "What keyword is used to launch a function concurrently as a lightweight goroutine in Go?",
                options: ["thread", "async", "go", "concurrent"],
                answer: 2,
                hint: "It is a two-letter command matching the language's name."
            },
            {
                id: "go_3_3",
                level: 3,
                levelName: "Advanced Engineering",
                title: "Channels & Comm",
                icon: "fa-solid fa-gauge-high",
                concept: "Channels are the pipes that connect concurrent goroutines. You send data into a channel from one goroutine and receive it in another, allowing safe synchronization without shared memory lock hazards.",
                analogy: "Channels are like pneumatic messaging tubes in old offices. One worker slides a cartridge inside (sends data), and it pops out at another worker's desk (receives data) safely.",
                example: "ch := make(chan string)\ngo func() {\n    ch <- \"data\"\n}()\nmsg := <-ch\nfmt.Println(msg) // data",
                question: "Which arrow operator is used to send data into or receive data from a channel in Go?",
                options: ["<-", "->", "=>", "<="],
                answer: 0,
                hint: "It points left, directing data from a variable into the channel name, or out of the channel."
            }
        ]
    }
};

export function renderAcademy(container, stateManager) {
    // Merge base curriculum + expanded Basic/Intermediate/Advanced modules & deep metadata
    const FULL_DATA = buildFullAcademyData(ACADEMY_DATA);

    if (!stateManager.state.user.completedLessons) {
        stateManager.state.user.completedLessons = [];
    }
    if (!stateManager.state.ui) {
        stateManager.state.ui = {};
    }

    const esc = (str) => {
        if (typeof escapeHtml === 'function') return escapeHtml(String(str ?? ''));
        return String(str ?? '')
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;')
            .replace(/'/g, '&#039;');
    };

    // Active Academy sub-screen & learning state
    let academyMode = stateManager.state.ui.academyMode || 'paths'; // 'paths' or 'flashcards'
    let activeLang = stateManager.state.ui.academyActiveLang || null;
    let activeLessonId = stateManager.state.ui.academyActiveLessonId || null;
    let selectedOptionIdx = null;
    let quizResult = null; // null, 'correct', 'incorrect'
    let quizAbilityState = null;
    let catalogFilter = 'all'; // 'all', 'web', 'data', 'systems'
    let pathwayLevelFilter = 'all'; // 'all', 1, 2, 3
    let explorerUnlocked = Boolean(stateManager.state.ui.academyExplorerMode);
    let activeExampleIdx = 0;
    let showOutputDrawer = false;
    let activeTechnique = 'all'; // 'all', 'visual', 'trace', 'recall', 'feynman'
    let showLineWalkthrough = true;
    let recallAnswerDraft = '';
    let recallStatus = null; // null, 'correct', 'wrong'

    if (!stateManager.state.user.lessonConfidence || typeof stateManager.state.user.lessonConfidence !== 'object') {
        stateManager.state.user.lessonConfidence = {};
    }

    container.innerHTML = `
        <div class="academy-wrapper" style="width:100%; max-width:1200px; margin:0 auto; padding-bottom: 2.5rem;">
            <div id="academy-content"></div>
        </div>
    `;

    const contentDiv = container.querySelector('#academy-content');

    function openLesson(lessonId) {
        activeLessonId = lessonId;
        activeExampleIdx = 0;
        showOutputDrawer = false;
        activeTechnique = 'all';
        showLineWalkthrough = true;
        recallAnswerDraft = '';
        recallStatus = null;
        selectedOptionIdx = null;
        quizResult = null;
        quizAbilityState = null;
        refresh();
    }

    function getCompletedList() {
        return stateManager.state.user.completedLessons || [];
    }

    function getTrackCompleted(langKey) {
        const track = FULL_DATA[langKey];
        if (!track) return 0;
        const done = getCompletedList();
        return track.lessons.filter(l => done.includes(l.id)).length;
    }

    function getTierBreakdown(langKey) {
        const track = FULL_DATA[langKey];
        const done = getCompletedList();
        const stats = { 1: { done: 0, total: 0 }, 2: { done: 0, total: 0 }, 3: { done: 0, total: 0 } };
        if (!track) return stats;
        track.lessons.forEach(l => {
            const tier = stats[l.level];
            if (!tier) return;
            tier.total += 1;
            if (done.includes(l.id)) tier.done += 1;
        });
        return stats;
    }

    function getNextRecommended() {
        const done = getCompletedList();
        const preferredLang = activeLang && FULL_DATA[activeLang] ? activeLang : 'python';
        const trackOrder = [preferredLang, ...Object.keys(FULL_DATA).filter(k => k !== preferredLang)];
        for (const langKey of trackOrder) {
            const next = FULL_DATA[langKey].lessons.find(l => !done.includes(l.id));
            if (next) return { langKey, lesson: next };
        }
        return { langKey: 'python', lesson: FULL_DATA.python.lessons[0] };
    }

    function getReadableAccent(langKey, rawColor) {
        if (langKey === 'javascript') return '#d97706';
        return rawColor || 'var(--accent-purple)';
    }

    function refresh() {
        stateManager.state.ui.academyMode = academyMode;
        stateManager.state.ui.academyActiveLang = activeLang;
        stateManager.state.ui.academyActiveLessonId = activeLessonId;
        stateManager.state.ui.academyExplorerMode = explorerUnlocked;
        stateManager.saveState();

        if (academyMode === 'flashcards') {
            renderFlashcardDrills(contentDiv, stateManager, () => {
                academyMode = 'paths';
                refresh();
            });
        } else if (activeLessonId) {
            renderLessonView();
        } else if (activeLang) {
            renderPathwayView();
        } else {
            renderCatalogView();
        }
    }

    // SCREEN 1: Languages Catalog & Curriculum Hub
    function renderCatalogView() {
        const keys = Object.keys(FULL_DATA);
        const totalModulesAll = keys.reduce((sum, k) => sum + FULL_DATA[k].lessons.length, 0);
        const doneAllCount = keys.reduce((sum, k) => sum + getTrackCompleted(k), 0);
        const completedTracksCount = keys.filter(k => getTrackCompleted(k) === FULL_DATA[k].lessons.length).length;
        const overallPct = Math.round((doneAllCount / Math.max(1, totalModulesAll)) * 100);
        const rec = getNextRecommended();
        const recTrack = FULL_DATA[rec.langKey];

        const filteredKeys = keys.filter(k => catalogFilter === 'all' || FULL_DATA[k].category === catalogFilter);

        let cardsHtml = '';
        filteredKeys.forEach(key => {
            const lang = FULL_DATA[key];
            const accent = getReadableAccent(key, lang.color);
            const completedCount = getTrackCompleted(key);
            const totalCount = lang.lessons.length;
            const pct = Math.round((completedCount / totalCount) * 100);
            const tiers = getTierBreakdown(key);

            cardsHtml += `
                <div class="glass-panel language-catalog-card" data-lang="${key}" style="
                    background: var(--bg-card);
                    border: 2px solid var(--border-color);
                    border-bottom: 5px solid var(--border-color);
                    border-radius: var(--radius-lg);
                    padding: 1.4rem;
                    cursor: pointer;
                    display: flex;
                    flex-direction: column;
                    gap: 12px;
                    transition: all var(--transition-fast);
                    position: relative;
                    overflow: hidden;
                ">
                    <div style="display:flex; justify-content:space-between; align-items:center;">
                        <div style="
                            background: ${lang.colorGlow};
                            color: ${accent};
                            width: 52px; height: 52px;
                            border-radius: var(--radius-sm);
                            display:flex; align-items:center; justify-content:center;
                            font-size: 1.9rem;
                            border: 1px solid rgba(15, 23, 42, 0.06);
                        ">
                            <i class="${lang.icon}"></i>
                        </div>
                        <div style="display:flex; flex-direction:column; align-items:flex-end; gap:4px;">
                            <span style="font-size: 0.78rem; font-weight: 800; color: var(--text-main); background: var(--bg-surface-soft); border: 1px solid var(--border-color); padding: 3px 10px; border-radius: 20px;">
                                ${completedCount}/${totalCount} Modules
                            </span>
                            <span style="font-size: 0.68rem; font-weight: 700; color: ${accent};">
                                Basic &rarr; Advanced
                            </span>
                        </div>
                    </div>

                    <div>
                        <h3 style="font-size: 1.28rem; font-weight:800; color:var(--text-main); margin-bottom: 4px;">${lang.name}</h3>
                        <p style="font-size: 0.82rem; color: var(--text-dark); line-height: 1.45; min-height: 44px;">${lang.desc}</p>
                    </div>

                    <!-- Basic / Intermediate / Advanced Tier Breakdown -->
                    <div class="academy-tier-pills">
                        <span class="tier-mini-pill ${tiers[1].done === tiers[1].total ? 'done' : ''}">Basic ${tiers[1].done}/${tiers[1].total}</span>
                        <span class="tier-mini-pill ${tiers[2].done === tiers[2].total ? 'done' : ''}">Int ${tiers[2].done}/${tiers[2].total}</span>
                        <span class="tier-mini-pill ${tiers[3].done === tiers[3].total ? 'done' : ''}">Adv ${tiers[3].done}/${tiers[3].total}</span>
                    </div>

                    <!-- Progress bar -->
                    <div>
                        <div style="display:flex; justify-content:space-between; font-size:0.74rem; font-weight:700; color:var(--text-muted); margin-bottom: 4px;">
                            <span>Pathway Mastery</span>
                            <span>${pct}%</span>
                        </div>
                        <div style="width:100%; height:8px; background:var(--border-color); border-radius:4px; overflow:hidden;">
                            <div style="width: ${pct}%; height: 100%; background: ${accent}; transition: width 0.3s ease;"></div>
                        </div>
                    </div>

                    <button class="btn-primary" style="
                        width: 100%;
                        margin-top: 4px;
                        padding: 10px;
                        background: ${accent};
                        border-color: ${accent};
                        border-bottom-color: rgba(0,0,0,0.22);
                        font-weight: 700;
                        text-transform: uppercase;
                        font-size: 0.82rem;
                        color: #fff;
                        cursor: pointer;
                        border-radius: var(--radius-sm);
                    ">
                        ${pct === 100 ? 'Review Pathway' : (pct > 0 ? 'Resume Track' : 'Start Learning Path')}
                    </button>
                </div>
            `;
        });

        contentDiv.innerHTML = `
            <div class="academy-header" style="text-align: center; margin-bottom: 1.5rem; animation: fadeIn 0.4s ease;">
                <h1 style="font-size: 2.15rem; font-weight: 800; color: var(--text-main); display: inline-flex; align-items: center; gap: 10px;">
                    <i class="fa-solid fa-graduation-cap" style="color: var(--accent-purple);"></i> ByteBuddy Coding Academy
                </h1>
                <p style="color: var(--text-dark); font-size: 0.94rem; margin-top: 5px; max-width: 680px; margin-left: auto; margin-right: auto;">
                    Structured <strong>Basic &rarr; Intermediate &rarr; Advanced</strong> tracks across ${keys.length} real programming languages &bull; ${totalModulesAll} interactive modules with multi-example sandboxes, traced outputs, pitfalls &amp; checks.
                </p>
                <div class="academy-mode-switcher">
                    <button class="academy-mode-btn active" id="mode-paths-btn">
                        <i class="fa-solid fa-route"></i> Lesson Paths (${totalModulesAll} Modules)
                    </button>
                    <button class="academy-mode-btn" id="mode-flashcards-btn">
                        <i class="fa-solid fa-bolt"></i> Flashcard Drills
                    </button>
                </div>
            </div>

            <!-- Learning Telemetry & Quick Resume Strip -->
            <div class="academy-telemetry-strip">
                <div class="telemetry-stat">
                    <span class="telemetry-label">Curriculum Progress</span>
                    <strong class="telemetry-value">${doneAllCount} / ${totalModulesAll} Modules (${overallPct}%)</strong>
                </div>
                <div class="telemetry-stat">
                    <span class="telemetry-label">Tracks Completed</span>
                    <strong class="telemetry-value">${completedTracksCount} / ${keys.length} Languages</strong>
                </div>
                <div class="telemetry-resume-box">
                    <div>
                        <span class="telemetry-label">Recommended Next Lesson</span>
                        <div class="telemetry-next-title">${esc(recTrack.name)} &bull; ${esc(rec.lesson.title)}</div>
                    </div>
                    <button class="btn-primary" id="resume-recommended-btn" style="padding: 8px 14px; font-size: 0.82rem; white-space: nowrap;">
                        <i class="fa-solid fa-play"></i> Open Lesson
                    </button>
                </div>
            </div>

            <!-- Track Focus Filter Bar -->
            <div class="academy-filter-bar">
                <button class="academy-filter-pill ${catalogFilter === 'all' ? 'active' : ''}" data-filter="all">All Paths (${keys.length})</button>
                <button class="academy-filter-pill ${catalogFilter === 'web' ? 'active' : ''}" data-filter="web">Web Frontend (HTML, CSS, JS)</button>
                <button class="academy-filter-pill ${catalogFilter === 'data' ? 'active' : ''}" data-filter="data">Data &amp; AI (Python, SQL)</button>
                <button class="academy-filter-pill ${catalogFilter === 'systems' ? 'active' : ''}" data-filter="systems">Backend &amp; Systems (Java, C++, Go)</button>
            </div>

            <div class="academy-catalog-grid" style="
                display: grid;
                grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
                gap: 20px;
                animation: fadeInUp 0.4s ease;
            ">
                ${cardsHtml}
            </div>
        `;

        const flashBtn = contentDiv.querySelector('#mode-flashcards-btn');
        if (flashBtn) {
            flashBtn.addEventListener('click', () => {
                academyMode = 'flashcards';
                refresh();
            });
        }

        const resumeBtn = contentDiv.querySelector('#resume-recommended-btn');
        if (resumeBtn) {
            resumeBtn.addEventListener('click', () => {
                activeLang = rec.langKey;
                openLesson(rec.lesson.id);
            });
        }

        contentDiv.querySelectorAll('.academy-filter-pill').forEach(btn => {
            btn.addEventListener('click', () => {
                catalogFilter = btn.getAttribute('data-filter') || 'all';
                refresh();
            });
        });

        contentDiv.querySelectorAll('.language-catalog-card').forEach(card => {
            card.addEventListener('click', () => {
                activeLang = card.getAttribute('data-lang');
                pathwayLevelFilter = 'all';
                refresh();
            });
        });
    }

    // SCREEN 2: Structured Basic -> Intermediate -> Advanced Pathway
    function renderPathwayView() {
        const lang = FULL_DATA[activeLang];
        const accent = getReadableAccent(activeLang, lang.color);
        const lessons = lang.lessons;
        const tiers = getTierBreakdown(activeLang);
        const doneList = getCompletedList();

        const levels = {
            1: { name: "Stage 1: Basic Foundations", badge: "Beginner", desc: "Syntax fundamentals, data types, control flow & core idioms", color: "#10b981", lessons: [] },
            2: { name: "Stage 2: Intermediate Logic", badge: "Intermediate", desc: "Data collections, reusable functions, closures & real patterns", color: "#0ea5e9", lessons: [] },
            3: { name: "Stage 3: Advanced Engineering", badge: "Advanced", desc: "Architecture, concurrency, memory safety, optimization & APIs", color: "#8b5cf6", lessons: [] }
        };

        lessons.forEach(l => {
            if (levels[l.level]) levels[l.level].lessons.push(l);
        });

        const visibleKeys = pathwayLevelFilter === 'all' ? ['1', '2', '3'] : [String(pathwayLevelFilter)];
        let timelineHtml = '';

        visibleKeys.forEach(levelKey => {
            const lvl = levels[levelKey];
            let levelLessonsHtml = '';

            lvl.lessons.forEach((lesson, index) => {
                const isCompleted = doneList.includes(lesson.id);
                const currentIdx = lessons.findIndex(x => x.id === lesson.id);
                const prevLesson = currentIdx > 0 ? lessons[currentIdx - 1] : null;
                const sequentialUnlocked = currentIdx === 0 || (prevLesson && doneList.includes(prevLesson.id));
                const isUnlocked = explorerUnlocked || sequentialUnlocked || isCompleted;

                let nodeClass = 'locked';
                let iconHtml = '<i class="fa-solid fa-lock"></i>';
                let nodeStyle = `
                    width: 60px; height: 60px; border-radius: 50%;
                    background: #e2e8f0; border: 2px solid #cbd5e1; border-bottom: 5px solid #cbd5e1;
                    color: #94a3b8; display: flex; align-items: center; justify-content: center;
                    font-size: 1.2rem; cursor: not-allowed; transition: all var(--transition-fast); flex-shrink: 0;
                `;

                if (isCompleted) {
                    nodeClass = 'completed';
                    iconHtml = '<i class="fa-solid fa-check"></i>';
                    nodeStyle = `
                        width: 60px; height: 60px; border-radius: 50%;
                        background: #10b981; border: 2px solid #10b981; border-bottom: 5px solid #059669;
                        color: white; display: flex; align-items: center; justify-content: center;
                        font-size: 1.25rem; cursor: pointer; transition: all var(--transition-fast);
                        box-shadow: 0 4px 10px rgba(16,185,129,0.28); flex-shrink: 0;
                    `;
                } else if (isUnlocked) {
                    nodeClass = 'unlocked';
                    iconHtml = `<i class="${lesson.icon}"></i>`;
                    nodeStyle = `
                        width: 60px; height: 60px; border-radius: 50%;
                        background: ${accent}; border: 2px solid ${accent}; border-bottom: 5px solid rgba(0,0,0,0.22);
                        color: white; display: flex; align-items: center; justify-content: center;
                        font-size: 1.2rem; cursor: pointer; transition: all var(--transition-fast);
                        box-shadow: 0 4px 14px ${lang.colorGlow}; animation: pulse-glow 2.2s infinite; flex-shrink: 0;
                    `;
                }

                const tagsHtml = (lesson.tags || []).map(t => `<span class="lesson-meta-tag">${esc(t)}</span>`).join('');

                levelLessonsHtml += `
                    <div class="timeline-node-wrapper" style="display: flex; align-items: center; gap: 18px; margin-bottom: 18px;">
                        <div class="timeline-node ${nodeClass}" data-lesson-id="${lesson.id}" style="${nodeStyle}">
                            ${iconHtml}
                        </div>

                        <div class="glass-panel timeline-info-card ${isUnlocked ? 'clickable-card' : ''}" data-lesson-id="${lesson.id}" style="
                            flex: 1; padding: 1rem 1.15rem; border: 2px solid var(--border-color);
                            border-bottom: 4px solid var(--border-color); background: #ffffff;
                            opacity: ${isUnlocked ? '1' : '0.68'}; border-radius: var(--radius-md);
                            cursor: ${isUnlocked ? 'pointer' : 'default'};
                        ">
                            <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:6px; margin-bottom:4px;">
                                <span style="font-size:0.7rem; font-weight:800; text-transform:uppercase; color:${lvl.color};">
                                    Module ${levelKey}.${index + 1} &bull; ${esc(lesson.duration || '5 min')}
                                </span>
                                <div style="display:flex; gap:5px; align-items:center; flex-wrap:wrap;">
                                    ${tagsHtml}
                                </div>
                            </div>
                            <h4 style="font-size: 1.02rem; font-weight:800; color:var(--text-main); margin:0;">${esc(lesson.title)}</h4>
                            <p style="font-size: 0.78rem; color:var(--text-dark); margin:4px 0 0;">
                                ${isCompleted ? '⭐ Completed (Click to review examples & trace)' : (isUnlocked ? `⚡ ${lesson.examples.length} Code Examples + Trace + Mastery Quiz` : '🔒 Complete previous module or enable Explorer Mode')}
                            </p>
                        </div>
                    </div>
                `;
            });

            timelineHtml += `
                <div class="pathway-level-section" style="margin-bottom: 2.2rem;">
                    <div style="border-left: 4px solid ${lvl.color}; padding-left: 12px; margin-bottom: 1rem; display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px;">
                        <div>
                            <h3 style="font-size: 1.18rem; font-weight: 800; color: var(--text-main); margin:0;">${lvl.name}</h3>
                            <span style="font-size: 0.78rem; font-weight:600; color:var(--text-muted);">${lvl.desc}</span>
                        </div>
                        <span class="tier-count-badge" style="color:${lvl.color};">${tiers[levelKey].done}/${tiers[levelKey].total} Done</span>
                    </div>
                    <div class="level-nodes-container" style="position:relative; padding-left: 4px;">
                        ${levelLessonsHtml}
                    </div>
                </div>
            `;
        });

        const completedCount = getTrackCompleted(activeLang);
        const totalCount = lessons.length;
        const pct = Math.round((completedCount / totalCount) * 100);
        const nextModule = lessons.find(l => !doneList.includes(l.id)) || lessons[0];

        contentDiv.innerHTML = `
            <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:12px; margin-bottom: 1.2rem; animation: fadeIn 0.4s ease;">
                <button class="btn-secondary" id="back-to-catalog" style="padding: 8px 16px; font-size:0.88rem; font-weight:700;">
                    <i class="fa-solid fa-arrow-left"></i> All Academy Paths
                </button>
                <div style="display:flex; align-items:center; gap: 12px; flex-wrap:wrap;">
                    <button class="editor-btn-small ${explorerUnlocked ? 'active' : ''}" id="toggle-explorer-btn" title="Unlock all Basic, Intermediate & Advanced modules for open browsing" style="${explorerUnlocked ? 'background:var(--accent-purple); color:#fff; border-color:var(--accent-purple);' : ''}">
                        <i class="fa-solid ${explorerUnlocked ? 'fa-unlock' : 'fa-compass'}"></i>
                        ${explorerUnlocked ? 'Free Explorer: ON' : 'Unlock All (Explorer Mode)'}
                    </button>
                    <div style="text-align: right;">
                        <div style="font-size: 0.72rem; color: var(--text-muted); font-weight: 700;">Structured Track (${totalCount} Modules)</div>
                        <div style="font-weight: 800; font-size:1.1rem; color:${accent};">${lang.name} Mastery Path</div>
                    </div>
                </div>
            </div>

            <!-- 3-Tier Basic -> Intermediate -> Advanced Stepper & Filter -->
            <div class="pathway-tier-stepper">
                <button class="tier-step-btn ${pathwayLevelFilter === 'all' ? 'active' : ''}" data-tier="all">
                    <span class="step-tag">Overview</span>
                    <strong>All Modules (${completedCount}/${totalCount})</strong>
                </button>
                <button class="tier-step-btn ${String(pathwayLevelFilter) === '1' ? 'active' : ''}" data-tier="1">
                    <span class="step-tag" style="color:#10b981;">1. Basic</span>
                    <strong>Foundations (${tiers[1].done}/${tiers[1].total})</strong>
                </button>
                <button class="tier-step-btn ${String(pathwayLevelFilter) === '2' ? 'active' : ''}" data-tier="2">
                    <span class="step-tag" style="color:#0ea5e9;">2. Intermediate</span>
                    <strong>Real Logic (${tiers[2].done}/${tiers[2].total})</strong>
                </button>
                <button class="tier-step-btn ${String(pathwayLevelFilter) === '3' ? 'active' : ''}" data-tier="3">
                    <span class="step-tag" style="color:#8b5cf6;">3. Advanced</span>
                    <strong>Engineering (${tiers[3].done}/${tiers[3].total})</strong>
                </button>
            </div>

            <div class="pathway-layout-grid" style="display: grid; grid-template-columns: 1fr 320px; gap: 26px; animation: fadeInUp 0.4s ease;">
                <div>${timelineHtml}</div>

                <div>
                    <div class="glass-panel" style="padding:1.4rem; text-align:center; position:sticky; top: 96px;">
                        <h3 style="font-size: 1.15rem; font-weight:800; margin-bottom: 0.8rem;">Track Mastery</h3>

                        <div style="width: 112px; height: 112px; margin: 0 auto 1rem auto; animation: float-slow 3s infinite ease-in-out;">
                            ${getPetSVG(stateManager.state.pet.type, stateManager.state.pet.stage, 'happy')}
                        </div>

                        <p style="font-size: 0.83rem; color: var(--text-dark); margin-bottom: 1rem; line-height: 1.45;">
                            Master all <strong>3 tiers</strong> from Basic Foundations to Advanced Engineering. Each cleared module earns <strong>+15 XP</strong> &amp; <strong>+15 Care Pts</strong>!
                        </p>

                        <button class="btn-primary" id="jump-next-module-btn" style="width:100%; margin-bottom: 1rem; background:${accent}; border-color:${accent};">
                            <i class="fa-solid fa-play"></i> ${completedCount === totalCount ? 'Review First Module' : `Next: ${esc(nextModule.title)}`}
                        </button>

                        <div style="background: var(--bg-surface-soft); border-radius: var(--radius-md); padding:12px; text-align:left; border: 1px solid var(--border-color);">
                            <div style="display:flex; justify-content:space-between; font-size: 0.8rem; font-weight:700; color:var(--text-main); margin-bottom:5px;">
                                <span>${lang.name} Mastery</span>
                                <span>${completedCount}/${totalCount} (${pct}%)</span>
                            </div>
                            <div style="width:100%; height:8px; background:var(--border-color); border-radius:4px; overflow:hidden; margin-bottom: 6px;">
                                <div style="width:${pct}%; height:100%; background:${accent}; transition: width 0.3s ease;"></div>
                            </div>
                            <span style="font-size:0.72rem; color:var(--text-muted);">
                                Tier: ${pct === 100 ? '🏆 Track Mastered!' : (tiers[2].done === tiers[2].total ? '🔥 Ready for Advanced Tier!' : (tiers[1].done === tiers[1].total ? '⚡ Intermediate Active!' : '🌱 Building Foundations'))}
                            </span>
                        </div>
                    </div>
                </div>
            </div>

            <style>
                @keyframes pulse-glow {
                    0% { box-shadow: 0 0 0 0 ${lang.colorGlow}; }
                    70% { box-shadow: 0 0 0 10px rgba(0, 0, 0, 0); }
                    100% { box-shadow: 0 0 0 0 rgba(0, 0, 0, 0); }
                }
                @keyframes float-slow {
                    0%, 100% { transform: translateY(0); }
                    50% { transform: translateY(-8px); }
                }
            </style>
        `;

        contentDiv.querySelector('#back-to-catalog').addEventListener('click', () => {
            activeLang = null;
            refresh();
        });

        contentDiv.querySelector('#toggle-explorer-btn').addEventListener('click', () => {
            explorerUnlocked = !explorerUnlocked;
            stateManager.showToast(
                explorerUnlocked
                    ? 'Free Explorer ON! All Basic, Intermediate & Advanced modules unlocked to inspect.'
                    : 'Returned to Guided Sequential progression path.',
                'info'
            );
            refresh();
        });

        contentDiv.querySelector('#jump-next-module-btn').addEventListener('click', () => {
            openLesson(nextModule.id);
        });

        contentDiv.querySelectorAll('.tier-step-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                const t = btn.getAttribute('data-tier');
                pathwayLevelFilter = t === 'all' ? 'all' : Number(t);
                refresh();
            });
        });

        function openLessonByEl(el) {
            const lid = el.getAttribute('data-lesson-id');
            const node = contentDiv.querySelector(`.timeline-node[data-lesson-id="${lid}"]`);
            if (node && node.classList.contains('locked')) {
                stateManager.showToast("Complete the previous module or toggle 'Explorer Mode' to preview ahead!", "warning");
                return;
            }
            openLesson(lid);
        }

        contentDiv.querySelectorAll('.timeline-node').forEach(node => {
            node.addEventListener('click', () => openLessonByEl(node));
        });
        contentDiv.querySelectorAll('.timeline-info-card').forEach(card => {
            card.addEventListener('click', () => openLessonByEl(card));
        });
    }

    // SCREEN 3: Deep Interactive Lesson Studio & Mastery Check
    function renderLessonView() {
        const lang = FULL_DATA[activeLang];
        const accent = getReadableAccent(activeLang, lang.color);
        const lessonIdx = lang.lessons.findIndex(l => l.id === activeLessonId);
        const lesson = lang.lessons[lessonIdx] || lang.lessons[0];
        const nextLesson = lessonIdx >= 0 && lessonIdx + 1 < lang.lessons.length ? lang.lessons[lessonIdx + 1] : null;
        const prevLesson = lessonIdx > 0 ? lang.lessons[lessonIdx - 1] : null;
        const petObj = stateManager.state.pet;
        const petAbility = getPetAbility(petObj.type);
        const eliminatedSet = new Set((quizAbilityState && quizAbilityState.eliminatedIndices) || []);

        const examples = lesson.examples || [{ label: 'Example 1', code: lesson.example, output: lesson.output || '' }];
        const currentEx = examples[Math.min(activeExampleIdx, examples.length - 1)] || examples[0];

        let optionsHtml = '';
        lesson.options.forEach((opt, idx) => {
            const isEliminated = eliminatedSet.has(idx);
            let borderStyle = 'border: 2px solid var(--border-color); border-bottom: 5px solid var(--border-color);';
            let bgStyle = 'background: #fff;';
            let activeClass = isEliminated ? 'eliminated-opt' : '';

            if (isEliminated) {
                borderStyle = 'border: 2px dashed var(--border-color); border-bottom: 2px dashed var(--border-color);';
                bgStyle = 'background: #f8fafc; opacity: 0.45; text-decoration: line-through;';
            } else if (selectedOptionIdx === idx) {
                activeClass = 'selected';
                if (quizResult === 'correct') {
                    borderStyle = 'border: 2px solid var(--color-success); border-bottom: 5px solid #3fa200;';
                    bgStyle = 'background: rgba(88,204,2,0.08); color: var(--color-success);';
                } else if (quizResult === 'incorrect') {
                    borderStyle = 'border: 2px solid var(--color-danger); border-bottom: 5px solid #d93838;';
                    bgStyle = 'background: rgba(255,75,75,0.08); color: var(--color-danger);';
                } else {
                    borderStyle = 'border: 2px solid var(--accent-cyan); border-bottom: 5px solid #109cdb;';
                    bgStyle = 'background: var(--accent-cyan-glow);';
                }
            }

            optionsHtml += `
                <div class="quiz-option-card glass-panel ${activeClass}" data-idx="${idx}" style="
                    ${borderStyle} ${bgStyle}
                    padding: 13px 14px; border-radius: var(--radius-md); font-size: 0.88rem;
                    font-weight: 600; cursor: ${(quizResult || isEliminated) ? 'default' : 'pointer'};
                    transition: all var(--transition-fast); display: flex; align-items: center; gap: 12px;
                ">
                    <span style="
                        width: 24px; height: 24px; border-radius: 50%; border: 2px solid var(--border-color);
                        display:flex; align-items:center; justify-content:center; font-size: 0.75rem;
                        font-weight: 800; background: var(--bg-surface-soft); color: var(--text-main); flex-shrink:0;
                    ">${String.fromCharCode(65 + idx)}</span>
                    <div style="flex:1; font-family:var(--font-body);">${esc(opt)}</div>
                </div>
            `;
        });

        let bannerHtml = '';
        let btnText = 'Check Answer';
        let btnDisabled = selectedOptionIdx === null ? 'disabled' : '';
        let btnActionId = 'quiz-check-btn';

        if (quizResult === 'correct') {
            bannerHtml = `
                <div class="feedback-banner success-banner" style="background: #10b981; color: white; padding: 1.1rem; border-radius: var(--radius-md); margin-top: 1rem; display: flex; align-items: center; gap: 14px; animation: fadeInUp 0.25s ease;">
                    <div style="font-size: 2rem;"><i class="fa-solid fa-circle-check"></i></div>
                    <div style="flex:1;">
                        <h4 style="font-size: 1.05rem; font-weight:800; margin:0 0 2px;">Module Mastered!</h4>
                        <p style="font-size: 0.8rem; opacity: 0.96; margin:0;">Verified cleanly! Earned <strong>+15 XP</strong> &amp; <strong>+15 Care Pts</strong>.</p>
                    </div>
                </div>
            `;
            btnText = nextLesson ? `Next: ${esc(nextLesson.title)}` : 'Complete Pathway';
            btnDisabled = '';
            btnActionId = 'quiz-continue-btn';
        } else if (quizResult === 'incorrect') {
            bannerHtml = `
                <div class="feedback-banner error-banner" style="background: var(--color-danger); color: white; padding: 1.1rem; border-radius: var(--radius-md); margin-top: 1rem; display: flex; align-items: flex-start; gap: 14px; animation: shake-error 0.4s ease;">
                    <div style="font-size: 1.9rem; padding-top: 2px;"><i class="fa-solid fa-triangle-exclamation"></i></div>
                    <div style="flex:1;">
                        <h4 style="font-size: 1.02rem; font-weight:800; margin:0 0 2px;">Not quite right</h4>
                        <p style="font-size: 0.8rem; opacity: 0.96; line-height: 1.35; margin:0;">
                            <strong>ByteTutor Hint:</strong> ${esc(lesson.hint)}
                        </p>
                    </div>
                </div>
            `;
            btnText = 'Try Again';
            btnDisabled = '';
            btnActionId = 'quiz-retry-btn';
        } else {
            bannerHtml = `
                <div class="feedback-banner info-banner" style="background: var(--bg-surface-soft); border: 1px solid var(--border-color); color: var(--text-muted); padding: 0.85rem; border-radius: var(--radius-md); margin-top: 1rem; font-size: 0.82rem; text-align: center;">
                    Select the best answer above and press <strong>Check Answer</strong>.
                </div>
            `;
        }

        const exampleTabsHtml = examples.map((ex, idx) => `
            <button type="button" class="lesson-example-tab ${idx === activeExampleIdx ? 'active' : ''}" data-ex-idx="${idx}">
                ${esc(ex.label || `Example ${idx + 1}`)}
            </button>
        `).join('');

        const takeawaysHtml = (lesson.keyPoints || []).map(pt => `<li>${esc(pt)}</li>`).join('');
        const showVisual = activeTechnique === 'all' || activeTechnique === 'visual';
        const showTrace = activeTechnique === 'all' || activeTechnique === 'trace';
        const showRecall = activeTechnique === 'all' || activeTechnique === 'recall';
        const showFeynman = activeTechnique === 'all' || activeTechnique === 'feynman';
        const savedConf = stateManager.state.user.lessonConfidence[lesson.id] || '';
        const walkthroughRows = (lesson.lineWalkthrough || []).map(row => `
            <div class="walkthrough-row">
                <span class="wt-line-num">L${row.lineNum}</span>
                <code class="wt-code">${esc(row.code)}</code>
                <span class="wt-explain">${esc(row.explain)}</span>
            </div>
        `).join('');

        contentDiv.innerHTML = `
            <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:10px; margin-bottom: 1.25rem; animation: fadeIn 0.4s ease;">
                <div style="display:flex; gap:8px; align-items:center;">
                    <button class="btn-secondary" id="back-to-pathway" style="padding: 8px 15px; font-size:0.86rem; font-weight:700;">
                        <i class="fa-solid fa-arrow-left"></i> ${lang.name} Path
                    </button>
                    ${prevLesson ? `<button class="editor-btn-small" id="prev-lesson-btn" title="Previous: ${esc(prevLesson.title)}"><i class="fa-solid fa-chevron-left"></i> Prev</button>` : ''}
                </div>
                <div style="display:flex; gap:8px; align-items:center; flex-wrap:wrap;">
                    <span style="font-size: 0.78rem; font-weight:700; color:var(--text-main); background:#ffffff; border: 1px solid var(--border-color); padding: 5px 12px; border-radius: 20px;">
                        Module ${lessonIdx + 1} of ${lang.lessons.length} &bull; ${esc(lesson.levelName)}
                    </span>
                    <button class="editor-btn-small" id="practice-in-workspace-btn" style="font-weight:700; color: var(--accent-purple-dark); border-color: #ddd6fe; background: #faf5ff;">
                        <i class="fa-solid fa-terminal"></i> Practice in Workspace
                    </button>
                </div>
            </div>

            <div class="lesson-layout-grid" style="display: grid; grid-template-columns: 1.15fr 0.85fr; gap: 24px; animation: fadeInUp 0.4s ease;">
                <!-- Left Panel: Multi-Technique Structured Learning Guide -->
                <div class="glass-panel academy-lesson-guide" style="padding: 1.5rem; background: #ffffff; border: 2px solid var(--border-color); border-bottom: 5px solid var(--border-color); border-radius: var(--radius-lg); display: flex; flex-direction: column; gap: 15px; max-height: 82vh; overflow-y: auto;">
                    <div style="display:flex; justify-content:space-between; align-items:flex-start; gap:10px; flex-wrap:wrap;">
                        <div>
                            <span style="font-size:0.74rem; font-weight:800; color:${accent}; text-transform:uppercase; display:block; margin-bottom:2px;">
                                ${lang.name} &bull; ${esc(lesson.levelName)} &bull; ${esc(lesson.duration || '5 min')}
                            </span>
                            <h2 style="font-size: 1.48rem; font-weight: 800; color:var(--text-main); margin:0;">${esc(lesson.title)}</h2>
                        </div>
                        <div style="display:flex; gap:5px; flex-wrap:wrap;">
                            ${(lesson.tags || []).map(t => `<span class="lesson-meta-tag">${esc(t)}</span>`).join('')}
                        </div>
                    </div>

                    <!-- Multi-Technique Focus Mode Switcher -->
                    <div class="academy-technique-bar" id="academy-technique-bar">
                        <button type="button" class="tech-pill ${activeTechnique === 'all' ? 'active' : ''}" data-technique="all">✨ Full Guided Path</button>
                        <button type="button" class="tech-pill ${activeTechnique === 'visual' ? 'active' : ''}" data-technique="visual">🧭 Visual &amp; Story</button>
                        <button type="button" class="tech-pill ${activeTechnique === 'trace' ? 'active' : ''}" data-technique="trace">🔬 Line-by-Line Lab</button>
                        <button type="button" class="tech-pill ${activeTechnique === 'recall' ? 'active' : ''}" data-technique="recall">✏️ Active Recall</button>
                        <button type="button" class="tech-pill ${activeTechnique === 'feynman' ? 'active' : ''}" data-technique="feynman">🧠 Feynman &amp; Rules</button>
                    </div>

                    ${showVisual ? `
                        <div class="lesson-tldr-box" id="lesson-tldr-box">
                            <strong><i class="fa-solid fa-bolt"></i> Simple 1-Sentence Idea (TL;DR):</strong>
                            <span>${esc(lesson.tldr)}</span>
                        </div>

                        <div style="font-size: 0.9rem; color: var(--text-main); line-height: 1.6;">
                            ${esc(lesson.concept)}
                        </div>

                        <div class="lesson-why-line">
                            <i class="fa-solid fa-compass" style="color:var(--accent-purple);"></i>
                            <span><strong>Why It Matters:</strong> ${esc(lesson.whyItMatters)}</span>
                        </div>

                        <!-- Visual 3-Step Execution Pipeline -->
                        <div class="visual-flow-grid">
                            ${(lesson.visualSteps || []).map(vs => `
                                <div class="visual-flow-step">
                                    <strong>${esc(vs.step)}</strong>
                                    <p>${esc(vs.detail)}</p>
                                </div>
                            `).join('')}
                        </div>

                        <!-- Friendly Real-World Analogy -->
                        <div style="background: var(--accent-cyan-glow); border-left: 4px solid var(--accent-cyan); padding: 12px 14px; border-radius: 6px; font-size: 0.84rem; line-height: 1.5; color: var(--text-main);">
                            <strong style="color: var(--accent-cyan-dark); display:block; font-size:0.84rem; margin-bottom:3px;">
                                <i class="fa-solid fa-lightbulb"></i> Intuitive Mental Model
                            </strong>
                            ${esc(lesson.analogy)}
                        </div>
                    ` : ''}

                    ${showTrace ? `
                        <!-- Multi-Example Interactive Sandbox + Line-by-Line Dissection -->
                        <div class="lesson-examples-box">
                            <div class="lesson-example-tabs">
                                ${exampleTabsHtml}
                            </div>
                            <div style="display:flex; justify-content:space-between; align-items:center; background: #1e293b; padding: 7px 12px; border-bottom: 1px solid #334155; flex-wrap:wrap; gap:6px;">
                                <span style="font-size:0.72rem; font-weight:700; color:#94a3b8; text-transform:uppercase;">${lang.name} Example Sandbox</span>
                                <div style="display:flex; gap:8px; flex-wrap:wrap;">
                                    <button type="button" id="toggle-line-walkthrough-btn" class="sandbox-mini-btn">
                                        <i class="fa-solid fa-microscope"></i> ${showLineWalkthrough ? 'Hide Line Guide' : 'Explain Every Line'}
                                    </button>
                                    <button type="button" id="run-example-output-btn" class="sandbox-mini-btn">
                                        <i class="fa-solid fa-play"></i> ${showOutputDrawer ? 'Hide Output' : 'Trace Output'}
                                    </button>
                                    <button type="button" id="copy-code-btn" class="sandbox-mini-btn">
                                        <i class="fa-solid fa-copy"></i> Copy
                                    </button>
                                </div>
                            </div>
                            <pre style="background: #0f172a; color: #4ade80; padding: 13px; border-bottom-left-radius: ${showOutputDrawer ? '0' : '8px'}; border-bottom-right-radius: ${showOutputDrawer ? '0' : '8px'}; font-family: var(--font-code); font-size: 0.84rem; line-height: 1.5; overflow-x: auto; margin: 0;"><code>${esc(currentEx.code)}</code></pre>
                            ${showOutputDrawer ? `
                                <div class="lesson-output-drawer">
                                    <div class="output-drawer-label"><i class="fa-solid fa-terminal"></i> Traced Expected Output</div>
                                    <pre class="output-drawer-pre">${esc(currentEx.output || 'Execution completed cleanly.')}</pre>
                                </div>
                            ` : ''}
                        </div>
                        ${showLineWalkthrough && walkthroughRows ? `
                            <div class="line-walkthrough-box" id="line-walkthrough-box">
                                <div class="wt-head"><i class="fa-solid fa-list-ol" style="color:var(--accent-blue);"></i> Line-by-Line Code Dissection</div>
                                ${walkthroughRows}
                            </div>
                        ` : ''}
                    ` : ''}

                    ${showRecall ? `
                        <!-- Active Recall Micro-Drill -->
                        <div class="active-recall-card" id="active-recall-card">
                            <div class="ar-head">
                                <strong><i class="fa-solid fa-pen-to-square" style="color:var(--accent-purple);"></i> Active Recall Warmup</strong>
                                <span>Memory strengthens when you retrieve syntax!</span>
                            </div>
                            <p class="ar-prompt">${esc(lesson.activeRecall.prompt)}</p>
                            <pre class="ar-snippet"><code>${esc(lesson.activeRecall.snippet)}</code></pre>
                            <div class="ar-input-row">
                                <input type="text" id="recall-answer-input" class="ar-input" value="${esc(recallAnswerDraft)}" placeholder="Type missing syntax..." />
                                <button type="button" class="btn-primary" id="check-recall-btn" style="padding:7px 14px; font-size:0.8rem;">Check Recall (+5 XP)</button>
                            </div>
                            ${recallStatus === 'correct' ? `<div class="ar-feedback ok">✅ Spot on! Active recall locked <code>${esc(lesson.activeRecall.answer)}</code> into memory!</div>` : (recallStatus === 'wrong' ? `<div class="ar-feedback err">💡 Almost! Hint: ${esc(lesson.activeRecall.tip)} (Expected: <code>${esc(lesson.activeRecall.answer)}</code>)</div>` : '')}
                        </div>
                    ` : ''}

                    ${showFeynman ? `
                        <!-- Feynman Simple Explanation + Do vs Don't + Key Takeaways + Pitfall -->
                        <div class="feynman-card" id="feynman-card">
                            <strong><i class="fa-solid fa-brain" style="color:#ec4899;"></i> Feynman Method ("Teach It Simply")</strong>
                            <p>${esc(lesson.feynmanSummary)}</p>
                        </div>

                        <div class="do-dont-grid">
                            <div class="do-box">
                                <strong>✅ Do This</strong>
                                <p>${esc(lesson.doDont.doText)}</p>
                            </div>
                            <div class="dont-box">
                                <strong>❌ Avoid This</strong>
                                <p>${esc(lesson.doDont.dontText)}</p>
                            </div>
                        </div>

                        <div class="lesson-takeaways-card">
                            <strong><i class="fa-solid fa-list-check" style="color: var(--accent-green);"></i> Key Takeaways</strong>
                            <ul class="lesson-takeaways-list">${takeawaysHtml}</ul>
                        </div>

                        <div class="lesson-pitfall-box">
                            <strong><i class="fa-solid fa-triangle-exclamation"></i> Common Pitfall to Avoid</strong>
                            <p>${esc(lesson.pitfall)}</p>
                        </div>

                        <div class="confidence-check-bar">
                            <span>How confident do you feel?</span>
                            <div class="conf-btn-group">
                                <button type="button" class="conf-btn ${savedConf === 'fuzzy' ? 'active' : ''}" data-conf="fuzzy">🌱 Still Learning</button>
                                <button type="button" class="conf-btn ${savedConf === 'gotit' ? 'active' : ''}" data-conf="gotit">⚡ Got It!</button>
                                <button type="button" class="conf-btn ${savedConf === 'master' ? 'active' : ''}" data-conf="master">🏆 Can Teach It</button>
                            </div>
                        </div>
                    ` : ''}
                </div>

                <!-- Right Panel: Companion Tutor & Verify Quiz -->
                <div style="display:flex; flex-direction:column; gap: 18px;">
                    <div class="glass-panel" style="padding: 1rem; background: #ffffff; display: flex; align-items: center; gap: 14px; border-radius: var(--radius-md);">
                        <div style="width: 58px; height: 58px; flex-shrink: 0;">
                            ${getPetSVG(stateManager.state.pet.type, stateManager.state.pet.stage, quizResult === 'correct' ? 'ecstatic' : (quizResult === 'incorrect' ? 'curious' : 'happy'))}
                        </div>
                        <div style="flex:1;">
                            <div style="font-size:0.74rem; font-weight:800; color:var(--text-muted); text-transform:uppercase;">Companion Tutor</div>
                            <p style="font-size:0.82rem; color:var(--text-dark); line-height: 1.4; margin:3px 0 0;">
                                ${quizResult === 'correct' ? '&quot;Awesome mastery! Ready to unlock the next module!&quot;' : (quizResult === 'incorrect' ? '&quot;Check the hint below and trace the example output!&quot;' : '&quot;Review both examples &amp; takeaways, then pass the mastery check!&quot;')}
                            </p>
                        </div>
                    </div>

                    <div class="glass-panel" style="padding: 1.45rem; background: #ffffff; border: 2px solid var(--border-color); border-bottom: 5px solid var(--border-color); border-radius: var(--radius-lg); display: flex; flex-direction: column; gap: 12px;">
                        <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px;">
                            <div style="font-size:0.75rem; font-weight:800; color:var(--accent-purple); text-transform:uppercase;">Mastery Check Quiz</div>
                            <button type="button" class="editor-btn-small" id="academy-pet-power-btn" ${(quizAbilityState || (quizResult === 'correct')) ? 'disabled' : ''} title="${esc(petAbility.quizDesc)}" style="background:${petAbility.bgGlow}; color:${petAbility.color}; border-color:${petAbility.borderColor}; font-weight:800; font-size:0.76rem; padding:5px 10px;">
                                <i class="fa-solid ${petAbility.icon}"></i>
                                ${quizAbilityState ? `${esc(petAbility.shortTitle)} Active` : `Use ${esc(petObj.name)}: ${esc(petAbility.shortTitle)}`}
                            </button>
                        </div>

                        ${quizAbilityState ? `
                            <div class="quiz-ability-banner" style="background:${petAbility.bgGlow}; border:1px solid ${petAbility.borderColor}; color:var(--text-main); border-radius:8px; padding:9px 12px; font-size:0.8rem; font-weight:600; line-height:1.4;">
                                ${esc(quizAbilityState.bannerText)}
                            </div>
                        ` : ''}

                        <h3 style="font-size: 1.04rem; font-weight:700; color:var(--text-main); line-height: 1.45; margin:0;">
                            ${esc(lesson.question)}
                        </h3>

                        <div class="options-container" style="display:flex; flex-direction:column; gap:10px; margin-top:4px;">
                            ${optionsHtml}
                        </div>

                        ${bannerHtml}

                        <button class="btn-primary" id="${btnActionId}" ${btnDisabled} style="
                            width:100%; padding: 12px; font-size: 0.92rem; font-weight: 700;
                            text-transform: uppercase; margin-top: 6px; border: none; color: white;
                            border-radius: var(--radius-sm); cursor: pointer;
                            box-shadow: 0 4px 0 rgba(0,0,0,0.15);
                            background: ${quizResult === 'correct' ? '#10b981' : (quizResult === 'incorrect' ? 'var(--color-danger)' : 'var(--accent-cyan)')};
                        ">
                            ${btnText}
                        </button>
                    </div>
                </div>
            </div>

            <style>
                @keyframes shake-error {
                    0%, 100% { transform: translateX(0); }
                    20%, 60% { transform: translateX(-6px); }
                    40%, 80% { transform: translateX(6px); }
                }
            </style>
        `;

        contentDiv.querySelector('#back-to-pathway').addEventListener('click', () => {
            activeLessonId = null;
            quizAbilityState = null;
            refresh();
        });

        const prevBtn = contentDiv.querySelector('#prev-lesson-btn');
        if (prevBtn && prevLesson) {
            prevBtn.addEventListener('click', () => {
                openLesson(prevLesson.id);
            });
        }

        const powerBtn = contentDiv.querySelector('#academy-pet-power-btn');
        if (powerBtn) {
            powerBtn.addEventListener('click', () => {
                if (quizAbilityState || quizResult === 'correct') return;
                quizAbilityState = invokeQuizAbility({
                    pet: petObj,
                    lesson,
                    user: stateManager.state.user,
                    stateManager
                });
                if (quizAbilityState.allowRewind && quizResult === 'incorrect') {
                    quizResult = null;
                    selectedOptionIdx = null;
                }
                if (quizAbilityState.eliminatedIndices && quizAbilityState.eliminatedIndices.includes(selectedOptionIdx)) {
                    selectedOptionIdx = null;
                }
                stateManager.showToast(`✨ Unleashed ${petObj.name}'s ${petAbility.name}!`, 'success');
                refresh();
            });
        }

        const wsBtn = contentDiv.querySelector('#practice-in-workspace-btn');
        if (wsBtn) {
            wsBtn.addEventListener('click', () => {
                if (typeof stateManager.navigate === 'function') stateManager.navigate('workspace');
                else stateManager.startRoute('workspace');
            });
        }

        contentDiv.querySelectorAll('.tech-pill').forEach(btn => {
            btn.addEventListener('click', () => {
                activeTechnique = btn.getAttribute('data-technique') || 'all';
                refresh();
            });
        });

        const wtBtn = contentDiv.querySelector('#toggle-line-walkthrough-btn');
        if (wtBtn) {
            wtBtn.addEventListener('click', () => {
                showLineWalkthrough = !showLineWalkthrough;
                refresh();
            });
        }

        const recallIn = contentDiv.querySelector('#recall-answer-input');
        const checkRecallBtn = contentDiv.querySelector('#check-recall-btn');
        if (recallIn && checkRecallBtn) {
            recallIn.addEventListener('input', (e) => { recallAnswerDraft = e.target.value; });
            const verifyRecall = () => {
                recallAnswerDraft = (recallIn.value || '').trim();
                const expected = String(lesson.activeRecall.answer || '').trim().toLowerCase();
                if (recallAnswerDraft.toLowerCase() === expected) {
                    recallStatus = 'correct';
                    if (!stateManager.state.user.recallCleared) stateManager.state.user.recallCleared = [];
                    if (!stateManager.state.user.recallCleared.includes(lesson.id)) {
                        stateManager.state.user.recallCleared.push(lesson.id);
                        stateManager.addXP(5);
                        stateManager.showToast('Active Recall nailed! +5 Bonus XP 🧠', 'success');
                    }
                } else {
                    recallStatus = 'wrong';
                }
                refresh();
            };
            checkRecallBtn.addEventListener('click', verifyRecall);
            recallIn.addEventListener('keydown', (e) => { if (e.key === 'Enter') verifyRecall(); });
        }

        contentDiv.querySelectorAll('.conf-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                const val = btn.getAttribute('data-conf');
                stateManager.state.user.lessonConfidence[lesson.id] = val;
                stateManager.saveState();
                stateManager.showToast('Confidence saved! Keep building mastery.', 'info');
                refresh();
            });
        });

        contentDiv.querySelectorAll('.lesson-example-tab').forEach(tab => {
            tab.addEventListener('click', () => {
                activeExampleIdx = parseInt(tab.getAttribute('data-ex-idx'), 10) || 0;
                refresh();
            });
        });

        const runOutBtn = contentDiv.querySelector('#run-example-output-btn');
        if (runOutBtn) {
            runOutBtn.addEventListener('click', () => {
                showOutputDrawer = !showOutputDrawer;
                refresh();
            });
        }

        const copyBtn = contentDiv.querySelector('#copy-code-btn');
        if (copyBtn) {
            copyBtn.addEventListener('click', () => {
                if (typeof navigator !== 'undefined' && navigator.clipboard && navigator.clipboard.writeText) {
                    navigator.clipboard.writeText(currentEx.code).then(() => {
                        copyBtn.innerHTML = '<i class="fa-solid fa-check"></i> Copied!';
                        setTimeout(() => {
                            copyBtn.innerHTML = '<i class="fa-solid fa-copy"></i> Copy';
                        }, 1500);
                    });
                } else {
                    stateManager.showToast('Example copied!', 'success');
                }
            });
        }

        if (!quizResult) {
            contentDiv.querySelectorAll('.quiz-option-card').forEach(card => {
                card.addEventListener('click', () => {
                    if (card.classList.contains('eliminated-opt')) return;
                    selectedOptionIdx = parseInt(card.getAttribute('data-idx'), 10);
                    refresh();
                });
            });
        }

        const checkBtn = contentDiv.querySelector('#quiz-check-btn');
        if (checkBtn) {
            checkBtn.addEventListener('click', () => {
                if (selectedOptionIdx === lesson.answer) {
                    quizResult = 'correct';
                    if (!stateManager.state.user.completedLessons.includes(lesson.id)) {
                        stateManager.state.user.completedLessons.push(lesson.id);
                        const mult = (quizAbilityState && quizAbilityState.xpMultiplier) || 1;
                        const earnedXP = Math.round(15 * mult);
                        const earnedPts = Math.round(15 * mult);
                        stateManager.addXP(earnedXP);
                        stateManager.state.user.points = (stateManager.state.user.points || 0) + earnedPts;
                        if (quizAbilityState && quizAbilityState.bonusBond) {
                            petObj.bond = (petObj.bond || 0) + quizAbilityState.bonusBond;
                        }
                        stateManager.saveState();
                    }
                } else {
                    quizResult = 'incorrect';
                }
                refresh();
            });
        }

        const retryBtn = contentDiv.querySelector('#quiz-retry-btn');
        if (retryBtn) {
            retryBtn.addEventListener('click', () => {
                selectedOptionIdx = null;
                quizResult = null;
                refresh();
            });
        }

        const continueBtn = contentDiv.querySelector('#quiz-continue-btn');
        if (continueBtn) {
            continueBtn.addEventListener('click', () => {
                if (nextLesson) openLesson(nextLesson.id);
                else {
                    activeLessonId = null;
                    quizAbilityState = null;
                    refresh();
                }
            });
        }
    }

    refresh();
}


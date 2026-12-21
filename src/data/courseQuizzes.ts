export interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctAnswerIndex: number;
  explanation: string;
  codeSnippet?: string;
}

export interface EpisodeQuizData {
  episodeId: string;
  title: string;
  questions: QuizQuestion[];
}

export interface FinalExamData {
  trackId: string;
  trackTitle: string;
  passingScorePercentage: number; // e.g. 70
  questions: QuizQuestion[];
}

export interface EarnedCertificate {
  id: string;
  studentId: string;
  studentName: string;
  studentAge: number;
  studentField: string;
  studentUniversity: string;
  trackId: string;
  trackTitle: string;
  scorePercentage: number;
  grade: 'Distinction' | 'Honors' | 'Pass';
  issuedAt: string;
  verificationCode: string;
}

// 5-Question Quizzes mapped to episode IDs or dynamically generated per topic
export const EPISODE_QUIZZES: Record<string, EpisodeQuizData> = {
  // Python Episode 1
  'py-beg-ep1': {
    episodeId: 'py-beg-ep1',
    title: 'Python Syntax & Dynamic Typing Quiz',
    questions: [
      {
        id: 'q-py1-1',
        question: 'Which built-in Python function is used to determine the data type of an object?',
        options: ['typeof()', 'type()', 'isinstance()', 'datatype()'],
        correctAnswerIndex: 1,
        explanation: 'In Python, the `type()` function returns the class type of the argument passed.',
      },
      {
        id: 'q-py1-2',
        question: 'What is the output of `type(3.14)` in Python?',
        options: ["<class 'int'>", "<class 'float'>", "<class 'double'>", "<class 'number'>"],
        correctAnswerIndex: 1,
        explanation: 'Python classifies decimal numbers as `float`.',
      },
      {
        id: 'q-py1-3',
        question: 'Which of the following is an f-string formatting expression in Python 3.6+?',
        options: ['f"Hello {name}"', 'format("Hello %s", name)', '"Hello" + $name', '#{Hello name}'],
        correctAnswerIndex: 0,
        explanation: 'f-strings start with `f` or `F` followed by string quotes with expressions inside `{}` braces.',
      },
      {
        id: 'q-py1-4',
        question: 'What makes Python dynamically typed?',
        options: [
          'Variables can run in dynamic HTML browsers',
          'Variables do not require explicit type declaration and can change type at runtime',
          'Variables must be declared with `var` or `let`',
          'Python compiles directly into C++ machine code at build time',
        ],
        correctAnswerIndex: 1,
        explanation: 'In Python, variable types are inferred automatically at runtime based on the assigned value.',
      },
      {
        id: 'q-py1-5',
        question: 'How do you create a single-line comment in Python?',
        options: ['// this is a comment', '/* this is a comment */', '# this is a comment', '<!-- this is a comment -->'],
        correctAnswerIndex: 2,
        explanation: 'The `#` hash symbol is used to start single-line comments in Python.',
      },
    ],
  },
  // Python Episode 2 (Lists & Dictionaries)
  'py-beg-ep2': {
    episodeId: 'py-beg-ep2',
    title: 'Python Lists, Tuples & Dictionaries Quiz',
    questions: [
      {
        id: 'q-py2-1',
        question: 'What is the main difference between a Python list and a Python tuple?',
        options: [
          'Lists are ordered, tuples are unordered',
          'Lists are mutable, tuples are immutable',
          'Tuples can hold integers while lists can only hold strings',
          'Tuples use curly braces while lists use parentheses',
        ],
        correctAnswerIndex: 1,
        explanation: 'Lists are mutable (can be changed after creation), whereas tuples are immutable (read-only).',
      },
      {
        id: 'q-py2-2',
        question: 'Which dictionary method retrieves a value safely with an optional default if the key is missing?',
        options: ['dict.has_key()', 'dict.find()', 'dict.get(key, default)', 'dict.search()'],
        correctAnswerIndex: 2,
        explanation: '`dict.get(key, default)` returns the value for the key if found, or the default value without raising a KeyError.',
      },
      {
        id: 'q-py2-3',
        question: 'What is the time complexity of looking up a key in a standard Python dictionary on average?',
        options: ['O(n)', 'O(log n)', 'O(1)', 'O(n^2)'],
        correctAnswerIndex: 2,
        explanation: 'Python dictionaries are implemented via hash tables, giving average O(1) constant time lookups.',
      },
      {
        id: 'q-py2-4',
        question: 'What will `[x**2 for x in range(4)]` evaluate to?',
        options: ['[0, 1, 4, 9]', '[1, 4, 9, 16]', '[0, 2, 4, 6]', '[0, 1, 2, 3]'],
        correctAnswerIndex: 0,
        explanation: 'range(4) produces 0, 1, 2, 3. Squaring each yields [0, 1, 4, 9].',
      },
      {
        id: 'q-py2-5',
        question: 'How do you add an element to the end of a list `items` in Python?',
        options: ['items.push(val)', 'items.append(val)', 'items.add(val)', 'items.insert_end(val)'],
        correctAnswerIndex: 1,
        explanation: '`items.append(val)` appends the given item to the end of the list.',
      },
    ],
  },
  // Java Episode 1 (Java Foundations & JVM)
  'java-beg-ep1': {
    episodeId: 'java-beg-ep1',
    title: 'Java Architecture & OOP Fundamentals Quiz',
    questions: [
      {
        id: 'q-java1-1',
        question: 'What is the role of the Java Virtual Machine (JVM)?',
        options: [
          'It translates Java source code into C++ code',
          'It executes compiled Java bytecode (.class files) on any supported hardware platform',
          'It formats source code indentations',
          'It hosts web servers directly on Apache',
        ],
        correctAnswerIndex: 1,
        explanation: 'The JVM executes platform-independent bytecode, fulfilling the "Write Once, Run Anywhere" principle.',
      },
      {
        id: 'q-java1-2',
        question: 'Which method signature is the valid entry point for a standard Java standalone application?',
        options: [
          'public void main(String[] args)',
          'public static void main(String[] args)',
          'static public int main()',
          'public void start(String[] args)',
        ],
        correctAnswerIndex: 1,
        explanation: '`public static void main(String[] args)` is required by the JVM launcher as the application entry point.',
      },
      {
        id: 'q-java1-3',
        question: 'Which of the following is NOT a primitive data type in Java?',
        options: ['int', 'boolean', 'String', 'char'],
        correctAnswerIndex: 2,
        explanation: '`String` in Java is a reference object/class, not a primitive.',
      },
      {
        id: 'q-java1-4',
        question: 'What keyword in Java makes a class member accessible only within its own class?',
        options: ['protected', 'private', 'package-private', 'static'],
        correctAnswerIndex: 1,
        explanation: '`private` encapsulates state so it can only be accessed from within the declaring class.',
      },
      {
        id: 'q-java1-5',
        question: 'What does the `final` keyword indicate when applied to a Java variable?',
        options: [
          'The variable is deleted at the end of the method',
          'The variable cannot be reassigned once initialized (constant)',
          'The variable is stored in the cloud',
          'The variable is accessible from all threads without locking',
        ],
        correctAnswerIndex: 1,
        explanation: 'A `final` variable in Java can only be assigned once and cannot be modified afterwards.',
      },
    ],
  },
  // SQL Episode 1 (Queries & Joins)
  'sql-beg-ep1': {
    episodeId: 'sql-beg-ep1',
    title: 'SQL Relational Queries & Filtering Quiz',
    questions: [
      {
        id: 'q-sql1-1',
        question: 'Which SQL clause is used to filter records based on a specified condition?',
        options: ['GROUP BY', 'ORDER BY', 'WHERE', 'HAVING'],
        correctAnswerIndex: 2,
        explanation: 'The `WHERE` clause filters rows before aggregation.',
      },
      {
        id: 'q-sql1-2',
        question: 'What is the primary difference between `WHERE` and `HAVING` in SQL?',
        options: [
          'WHERE filters aggregate groups; HAVING filters individual rows',
          'WHERE filters individual rows; HAVING filters aggregated groups created by GROUP BY',
          'HAVING can only be used with SELECT * queries',
          'There is no difference; they are interchangeable aliases',
        ],
        correctAnswerIndex: 1,
        explanation: '`WHERE` filters rows before grouping, whereas `HAVING` filters group aggregations (like COUNT(), SUM()).',
      },
      {
        id: 'q-sql1-3',
        question: 'Which JOIN returns all rows from the left table and matched rows from the right table?',
        options: ['INNER JOIN', 'LEFT JOIN', 'RIGHT JOIN', 'CROSS JOIN'],
        correctAnswerIndex: 1,
        explanation: '`LEFT JOIN` (or LEFT OUTER JOIN) returns all records from the left table and matched values from the right.',
      },
      {
        id: 'q-sql1-4',
        question: 'How do you prevent duplicate values in a SQL `SELECT` statement?',
        options: ['SELECT UNIQUE column', 'SELECT DISTINCT column', 'SELECT DIFFERENT column', 'SELECT FILTER column'],
        correctAnswerIndex: 1,
        explanation: '`SELECT DISTINCT` removes duplicate rows from the query result set.',
      },
      {
        id: 'q-sql1-5',
        question: 'Which SQL command is used to add new rows into a database table?',
        options: ['ADD INTO', 'INSERT INTO', 'UPDATE INTO', 'CREATE ROW'],
        correctAnswerIndex: 1,
        explanation: '`INSERT INTO table_name (columns) VALUES (...)` inserts new records into a relational table.',
      },
    ],
  },
  // HTML Episode 1 (Semantic HTML)
  'html-beg-ep1': {
    episodeId: 'html-beg-ep1',
    title: 'Semantic HTML5 & Accessibility Quiz',
    questions: [
      {
        id: 'q-html1-1',
        question: 'Which HTML5 element represents the primary navigation links of a website?',
        options: ['<header>', '<nav>', '<section>', '<menu>'],
        correctAnswerIndex: 1,
        explanation: 'The `<nav>` element provides semantic meaning for major navigation blocks, assisting screen readers and SEO.',
      },
      {
        id: 'q-html1-2',
        question: 'Why should every `<img>` element have a descriptive `alt` attribute?',
        options: [
          'It makes the image load twice as fast',
          'It provides accessible text for screen readers and displays when the image fails to load',
          'It enables CSS animations',
          'It is required by JavaScript for click event listeners',
        ],
        correctAnswerIndex: 1,
        explanation: 'The `alt` attribute provides accessible alternative text for assistive technology and fallback display.',
      },
      {
        id: 'q-html1-3',
        question: 'What is the correct DOCTYPE declaration for modern HTML5 documents?',
        options: ['<!DOCTYPE html>', '<!DOCTYPE HTML5 PUBLIC>', '<!HTML SYSTEM>', '<DOCTYPE html5>'],
        correctAnswerIndex: 0,
        explanation: '`<!DOCTYPE html>` is the standard modern HTML5 doctype declaration.',
      },
      {
        id: 'q-html1-4',
        question: 'Which element is used to link an external CSS stylesheet into an HTML page?',
        options: ['<style src="...">', '<link rel="stylesheet" href="...">', '<script href="...">', '<css href="...">'],
        correctAnswerIndex: 1,
        explanation: '`<link rel="stylesheet" href="...">` in the `<head>` imports external CSS style files.',
      },
      {
        id: 'q-html1-5',
        question: 'Which tag represents independent, self-contained syndicated content (like a blog post or news card)?',
        options: ['<aside>', '<article>', '<main>', '<div>'],
        correctAnswerIndex: 1,
        explanation: 'The `<article>` semantic element is intended for self-contained, distributable composition units.',
      },
    ],
  },
  // Spoken English Episode 1
  'eng-beg-ep1': {
    episodeId: 'eng-beg-ep1',
    title: 'Spoken English: Professional Introduction & Articulation Quiz',
    questions: [
      {
        id: 'q-eng1-1',
        question: 'In a professional technical interview, what is the best opening structure for "Tell me about yourself"?',
        options: [
          'Listing your entire life story starting from elementary school',
          'Present role & passions -> Key relevant project achievements -> Future goals aligned with the opportunity',
          'Giving your salary requirements immediately',
          'Remaining silent until asked a direct technical question',
        ],
        correctAnswerIndex: 1,
        explanation: 'The Present-Past-Future framework gives a concise, professional 90-second executive summary.',
      },
      {
        id: 'q-eng1-2',
        question: 'What does "active listening" during a peer study swap session involve?',
        options: [
          'Interrupting immediately when you disagree',
          'Nodding, summarizing the speaker’s points in your own words, and asking clarifying questions',
          'Looking at your smartphone while listening',
          'Only speaking when the timer expires',
        ],
        correctAnswerIndex: 1,
        explanation: 'Active listening requires paraphrasing, validation, and asking constructive follow-up questions.',
      },
      {
        id: 'q-eng1-3',
        question: 'Which phrase is the most polite way to ask for clarification during a technical meeting?',
        options: [
          '"You make no sense."',
          '"Could you please elaborate on what you meant by asynchronous event handling?"',
          '"Speak louder and faster."',
          '"Wrong answer, try again."',
        ],
        correctAnswerIndex: 1,
        explanation: 'Framing clarification requests with "Could you please elaborate on..." is polite, clear, and professional.',
      },
      {
        id: 'q-eng1-4',
        question: 'What does vocal pacing and breathing technique help reduce in public presentations?',
        options: [
          'It reduces filler words (like "um", "uh", "like") and project clarity and confidence',
          'It eliminates the need for visual slides',
          'It makes the speech completely inaudible',
          'It changes your accent to British English instantly',
        ],
        correctAnswerIndex: 0,
        explanation: 'Controlled pacing and strategic pauses eliminate awkward fillers and improve listener comprehension.',
      },
      {
        id: 'q-eng1-5',
        question: 'What does the idiom "hit the ground running" mean in a project or internship context?',
        options: [
          'Falling during a sprint race',
          'Starting a project immediately with high energy, competence, and without delay',
          'Leaving a meeting without permission',
          'Refusing to write documentation',
        ],
        correctAnswerIndex: 1,
        explanation: '"Hit the ground running" means to start an activity or role immediately with full vigor and readiness.',
      },
    ],
  },
};

// Comprehensive 10-Question Track Final Exams for each Language Track
export const TRACK_FINAL_EXAMS: Record<string, FinalExamData> = {
  'track-py': {
    trackId: 'track-py',
    trackTitle: 'Python & AI Foundations Track',
    passingScorePercentage: 70,
    questions: [
      {
        id: 'py-fe-1',
        question: 'What is the correct syntax for defining a generator function in Python?',
        options: ['Using `return` with a list', 'Using the `yield` keyword to emit values lazily', 'Using `async return`', 'Using `def generator:`'],
        correctAnswerIndex: 1,
        explanation: 'Functions containing `yield` statements produce generator iterators on demand.',
      },
      {
        id: 'py-fe-2',
        question: 'How do list comprehensions differ from generator expressions in terms of memory?',
        options: [
          'List comprehensions allocate all items in RAM at once; generator expressions stream items lazily',
          'Generator expressions consume more RAM',
          'There is no difference in memory',
          'List comprehensions can only store strings',
        ],
        correctAnswerIndex: 0,
        explanation: 'List comprehensions construct complete lists in memory immediately, while generator expressions yield items one by one.',
      },
      {
        id: 'py-fe-3',
        question: 'What is the purpose of Python decorators `@decorator`?',
        options: [
          'To add color styling to terminal output',
          'To wrap and modify or extend the behavior of a function/method dynamically without altering its source code',
          'To translate Python into CSS',
          'To create multithreaded locks automatically',
        ],
        correctAnswerIndex: 1,
        explanation: 'Decorators are higher-order functions that take a function as an argument and return an enhanced function.',
      },
      {
        id: 'py-fe-4',
        question: 'What does `*args` and `**kwargs` allow in a Python function definition?',
        options: [
          'Passing arbitrary positional arguments and arbitrary keyword dictionary arguments',
          'Declaring pointers like in C',
          'Enforcing strict type checking',
          'Running the function on multi-GPU clusters',
        ],
        correctAnswerIndex: 0,
        explanation: '`*args` gathers excess positional parameters into a tuple, while `**kwargs` gathers excess keyword parameters into a dictionary.',
      },
      {
        id: 'py-fe-5',
        question: 'In object-oriented Python, what does the `__init__` method represent?',
        options: ['The destructor', 'The constructor initializer called upon object instantiation', 'The garbage collector hook', 'The class variable declaration'],
        correctAnswerIndex: 1,
        explanation: '`__init__` initializes instance attributes when a new class instance is created.',
      },
      {
        id: 'py-fe-6',
        question: 'Which Python standard library module is used for asynchronous I/O and coroutines?',
        options: ['threading', 'asyncio', 'multiprocessing', 'concurrent.futures'],
        correctAnswerIndex: 1,
        explanation: '`asyncio` provides the framework for writing concurrent code using async/await syntax.',
      },
      {
        id: 'py-fe-7',
        question: 'In Python data science, what is a Pandas DataFrame?',
        options: [
          'A single-dimensional integer array',
          'A two-dimensional labeled tabular data structure with columns of potentially different types',
          'A graphical window for Tkinter',
          'A database schema validator',
        ],
        correctAnswerIndex: 1,
        explanation: 'Pandas DataFrames are 2D mutable tabular data structures similar to SQL tables or spreadsheet sheets.',
      },
      {
        id: 'py-fe-8',
        question: 'What is the Global Interpreter Lock (GIL) in standard CPython?',
        options: [
          'A security password system for root users',
          'A mutex that allows only one native thread to execute Python bytecode at a time',
          'A firewall rule for Python web apps',
          'A compiler flag that optimizes vector operations',
        ],
        correctAnswerIndex: 1,
        explanation: 'The GIL prevents multiple native OS threads from executing CPython bytecode simultaneously in a single process.',
      },
      {
        id: 'py-fe-9',
        question: 'How do you handle exceptions properly in Python to ensure cleanup code runs regardless of errors?',
        options: ['try / except / finally', 'try / catch / throw', 'begin / rescue / ensure', 'try / onError / close'],
        correctAnswerIndex: 0,
        explanation: 'The `finally` block executes regardless of whether an exception was raised or handled.',
      },
      {
        id: 'py-fe-10',
        question: 'What is the time complexity of searching for a value in a Python `set` on average?',
        options: ['O(n)', 'O(log n)', 'O(1)', 'O(n log n)'],
        correctAnswerIndex: 2,
        explanation: 'Python `set` is backed by a hash table, providing O(1) average lookup time.',
      },
    ],
  },
  'track-java': {
    trackId: 'track-java',
    trackTitle: 'Java Enterprise & OOP Track',
    passingScorePercentage: 70,
    questions: [
      {
        id: 'java-fe-1',
        question: 'What is the core difference between an abstract class and an interface in modern Java (Java 8+)?',
        options: [
          'Abstract classes can hold state (instance variables) and constructors; interfaces define behavior contracts and can have default methods',
          'Interfaces can have state variables but abstract classes cannot',
          'Abstract classes cannot have any method implementations',
          'A class can inherit multiple abstract classes in Java',
        ],
        correctAnswerIndex: 0,
        explanation: 'Java supports single class inheritance with state, but multiple interface implementation.',
      },
      {
        id: 'java-fe-2',
        question: 'What happens when you invoke `Thread.start()` versus `Thread.run()` in Java?',
        options: [
          '`start()` creates a new OS thread and calls `run()`; calling `run()` directly executes in the current calling thread',
          '`run()` creates a new thread; `start()` does nothing',
          'Both behave identically',
          '`start()` is deprecated since Java 11',
        ],
        correctAnswerIndex: 0,
        explanation: '`start()` triggers OS thread allocation and invokes `run()` asynchronously.',
      },
      {
        id: 'java-fe-3',
        question: 'Which collection in Java guarantees uniqueness and maintains elements in sorted order?',
        options: ['HashSet', 'ArrayList', 'TreeSet', 'LinkedList'],
        correctAnswerIndex: 2,
        explanation: '`TreeSet` is backed by a Red-Black tree and maintains elements in natural or comparator-defined sorted order.',
      },
      {
        id: 'java-fe-4',
        question: 'What does the `volatile` keyword guarantee for a variable in multithreaded Java?',
        options: [
          'Atomic increment operations',
          'Visibility of changes across all threads (reads and writes go directly to main memory)',
          'Automatic serialization',
          'Immutable constants',
        ],
        correctAnswerIndex: 1,
        explanation: '`volatile` ensures thread visibility by preventing CPU caching of variables without requiring locks.',
      },
      {
        id: 'java-fe-5',
        question: 'What is the Spring Framework Dependency Injection (IoC) container primarily used for?',
        options: [
          'Compiling Java to JavaScript',
          'Managing bean lifecycles and injecting dependencies automatically to promote loose coupling',
          'Handling DNS routing',
          'Encrypting hard drives',
        ],
        correctAnswerIndex: 1,
        explanation: 'IoC and Dependency Injection allow loose coupling by having the Spring container wire dependencies.',
      },
      {
        id: 'java-fe-6',
        question: 'In Java Streams API, what distinguishes an intermediate operation from a terminal operation?',
        options: [
          'Intermediate operations return a new Stream and are lazy; terminal operations produce a result or side-effect and trigger execution',
          'Terminal operations can be chained indefinitely',
          'Intermediate operations immediately print to console',
          'Terminal operations are always executed in parallel threads',
        ],
        correctAnswerIndex: 0,
        explanation: 'Intermediate operations (like filter, map) are evaluated lazily only when a terminal operation (like collect, forEach) is called.',
      },
      {
        id: 'java-fe-7',
        question: 'What is the difference between `==` and `.equals()` when comparing two String objects in Java?',
        options: [
          '`==` compares memory reference addresses; `.equals()` compares actual character content',
          '`==` compares content; `.equals()` compares memory address',
          'They perform the exact same check',
          '`.equals()` is only for integers',
        ],
        correctAnswerIndex: 0,
        explanation: '`==` tests reference equality; `equals()` tests value/content equality for objects.',
      },
      {
        id: 'java-fe-8',
        question: 'What is Java Bytecode compiled into at runtime by the JIT compiler for peak performance?',
        options: ['Python scripts', 'Native machine code (x86/ARM)', 'HTML elements', 'Plain text logs'],
        correctAnswerIndex: 1,
        explanation: 'The Just-In-Time (JIT) compiler compiles hot bytecode into native machine instructions.',
      },
      {
        id: 'java-fe-9',
        question: 'How do Checked Exceptions differ from Unchecked (Runtime) Exceptions in Java?',
        options: [
          'Checked exceptions must be handled with try-catch or declared with `throws` at compile time; Runtime exceptions do not require mandatory compile-time handling',
          'Checked exceptions crash the computer; Runtime exceptions are ignored',
          'Runtime exceptions are checked by the compiler',
          'Checked exceptions only occur in web browsers',
        ],
        correctAnswerIndex: 0,
        explanation: 'Checked exceptions subclass `Exception` (not RuntimeException) and are enforced by the compiler.',
      },
      {
        id: 'java-fe-10',
        question: 'Which design pattern is implemented by `java.lang.Runtime.getRuntime()` in Java?',
        options: ['Factory Pattern', 'Singleton Pattern', 'Observer Pattern', 'Decorator Pattern'],
        correctAnswerIndex: 1,
        explanation: '`Runtime` enforces a single shared instance throughout the JVM lifecycle via the Singleton pattern.',
      },
    ],
  },
  'track-sql': {
    trackId: 'track-sql',
    trackTitle: 'SQL & Database Architecture Track',
    passingScorePercentage: 70,
    questions: [
      {
        id: 'sql-fe-1',
        question: 'What do the ACID properties in relational database management stand for?',
        options: [
          'Atomicity, Consistency, Isolation, Durability',
          'Accuracy, Completeness, Integrity, Distribution',
          'Asynchronous, Cached, Indexed, Distributed',
          'Access, Control, Identity, Data',
        ],
        correctAnswerIndex: 0,
        explanation: 'ACID guarantees reliable transaction processing in relational databases.',
      },
      {
        id: 'sql-fe-2',
        question: 'Which index type is best suited for range queries (`BETWEEN`, `>`, `<`) in standard SQL databases?',
        options: ['B-Tree Index', 'Hash Index', 'Full-Text Index', 'Spatial Index'],
        correctAnswerIndex: 0,
        explanation: 'B-Tree indexes maintain sorted order, making them optimal for both equality and range scans.',
      },
      {
        id: 'sql-fe-3',
        question: 'What is Database Normalization (3NF) designed to eliminate?',
        options: ['Table storage limits', 'Data redundancy and update/insert/delete anomalies', 'User authentication', 'Backup requirements'],
        correctAnswerIndex: 1,
        explanation: 'Normalization organizes schema attributes to minimize duplication and prevent data anomalies.',
      },
      {
        id: 'sql-fe-4',
        question: 'What is the result of a `CROSS JOIN` between a table with 5 rows and a table with 10 rows?',
        options: ['15 rows', '50 rows (Cartesian product)', '10 rows', '5 rows'],
        correctAnswerIndex: 1,
        explanation: 'A CROSS JOIN produces the Cartesian product: 5 * 10 = 50 rows.',
      },
      {
        id: 'sql-fe-5',
        question: 'How does an `EXPLAIN ANALYZE` statement assist database query optimization?',
        options: [
          'It automatically deletes slow queries',
          'It shows the query execution plan, index usage, node scans, and actual runtime metrics',
          'It fixes all syntax errors automatically',
          'It encrypts query text',
        ],
        correctAnswerIndex: 1,
        explanation: '`EXPLAIN ANALYZE` profiles the planner cost, sequential vs index scan choices, and real execution duration.',
      },
      {
        id: 'sql-fe-6',
        question: 'What is a SQL Window Function (e.g. `ROW_NUMBER() OVER (PARTITION BY ...)` ) used for?',
        options: [
          'Creating UI popup windows in desktop apps',
          'Performing calculations across a set of table rows related to the current row without collapsing them into a single row',
          'Closing database connections',
          'Setting maximum memory caches',
        ],
        correctAnswerIndex: 1,
        explanation: 'Window functions calculate running aggregates and rankings while retaining individual row identities.',
      },
      {
        id: 'sql-fe-7',
        question: 'What is the purpose of a Database Foreign Key constraint?',
        options: [
          'Enforcing referential integrity between columns in two tables',
          'Allowing international currency conversions',
          'Generating random passwords',
          'Speeding up DELETE statements by 10x',
        ],
        correctAnswerIndex: 0,
        explanation: 'Foreign keys ensure that relationships between tables remain consistent and prevent orphaned records.',
      },
      {
        id: 'sql-fe-8',
        question: 'What is the difference between `TRUNCATE` and `DELETE` without a WHERE clause?',
        options: [
          '`TRUNCATE` is a DDL operation that deallocates data pages rapidly and resets identity counters; `DELETE` is a row-by-row DML operation logged in transaction logs',
          '`DELETE` is faster than `TRUNCATE`',
          '`TRUNCATE` only removes table indexes',
          'There is no difference',
        ],
        correctAnswerIndex: 0,
        explanation: 'TRUNCATE deallocates pages quickly with minimal logging, while DELETE logs every individual row deletion.',
      },
      {
        id: 'sql-fe-9',
        question: 'Which transaction isolation level prevents Dirty Reads, Non-Repeatable Reads, and Phantom Reads completely?',
        options: ['Read Uncommitted', 'Read Committed', 'Repeatable Read', 'Serializable'],
        correctAnswerIndex: 3,
        explanation: '`Serializable` is the strictest isolation level, preventing all dirty reads, non-repeatable reads, and phantom reads.',
      },
      {
        id: 'sql-fe-10',
        question: 'What is the main advantage of a Database View?',
        options: [
          'Providing a simplified, secure virtual table abstraction over complex joins without storing duplicate physical data',
          'Doubling the RAM of the database server',
          'Eliminating the need for primary keys',
          'Allowing unlimited connections',
        ],
        correctAnswerIndex: 0,
        explanation: 'Views provide modular abstraction, security partitioning, and reuse of complex query logic.',
      },
    ],
  },
};

// Generic fallback quiz for any track without a dedicated final exam
export function getTrackFinalExam(trackId: string, trackTitle: string): FinalExamData {
  if (TRACK_FINAL_EXAMS[trackId]) {
    return TRACK_FINAL_EXAMS[trackId];
  }

  // Dynamic comprehensive exam generator for C, C++, PHP, HTML, CSS, JavaScript, C#, TypeScript, Spoken English
  return {
    trackId,
    trackTitle,
    passingScorePercentage: 70,
    questions: [
      {
        id: `${trackId}-q1`,
        question: `What is the primary architectural paradigm and best practice focus in modern ${trackTitle}?`,
        options: [
          'Modular code structure with clean separation of concerns and type/syntax validation',
          'Writing all application logic into a single unformatted global file',
          'Avoiding version control and code comments',
          'Relying solely on external hardware emulators',
        ],
        correctAnswerIndex: 0,
        explanation: `Professional development in ${trackTitle} centers on modularity, testability, and adherence to clean architecture principles.`,
      },
      {
        id: `${trackId}-q2`,
        question: `How should errors and edge cases be handled systematically in ${trackTitle}?`,
        options: [
          'Silently swallowing all errors without logging',
          'Structured error handling with try-catch / error returns and meaningful context logging',
          'Terminating the entire operating system on every warning',
          'Ignoring network timeout exceptions',
        ],
        correctAnswerIndex: 1,
        explanation: 'Defensive programming requires structured error interception and informative diagnostic logging.',
      },
      {
        id: `${trackId}-q3`,
        question: `What role does memory and resource lifecycle management play in ${trackTitle}?`,
        options: [
          'Ensuring resources (files, sockets, memory buffers) are properly closed/deallocated to prevent memory leaks',
          'Memory management is completely irrelevant in modern computing',
          'Allocating all system RAM immediately upon boot',
          'Disabling garbage collection permanently',
        ],
        correctAnswerIndex: 0,
        explanation: 'Proper resource deallocation prevents exhaustion, thread locks, and performance degradation.',
      },
      {
        id: `${trackId}-q4`,
        question: `Which approach is optimal for testing code written in ${trackTitle}?`,
        options: [
          'Automated unit testing with assertions alongside integration testing for critical user workflows',
          'Testing only in production after deployment',
          'Deleting all test suites before publishing',
          'Manual clicking on a single button once a year',
        ],
        correctAnswerIndex: 0,
        explanation: 'Automated unit and integration testing ensure regressions are detected before production deployment.',
      },
      {
        id: `${trackId}-q5`,
        question: `How does asynchronous and non-blocking execution benefit applications built with ${trackTitle}?`,
        options: [
          'It prevents I/O operations (network, disk, DB) from blocking the main execution thread, improving responsiveness and throughput',
          'It doubles the CPU clock frequency',
          'It replaces the need for data structures',
          'It encrypts the source code at compile time',
        ],
        correctAnswerIndex: 0,
        explanation: 'Asynchronous event models keep interfaces and servers responsive while awaiting external I/O.',
      },
      {
        id: `${trackId}-q6`,
        question: `What is the significance of peer code reviews and collaborative learning in ${trackTitle}?`,
        options: [
          'They catch bugs early, standardize coding conventions, and accelerate knowledge transfer among peers',
          'They are a waste of engineering time',
          'They prevent code from being committed to Git',
          'They only apply to junior interns',
        ],
        correctAnswerIndex: 0,
        explanation: 'Collaborative peer reviews drastically reduce production defect rates and elevate team engineering standards.',
      },
      {
        id: `${trackId}-q7`,
        question: `Which data structure provides O(1) average time complexity for key-based lookups in ${trackTitle}?`,
        options: ['Hash Map / Hash Table / Dictionary', 'Linked List', 'Binary Tree', 'Unsorted Array'],
        correctAnswerIndex: 0,
        explanation: 'Hash-based structures compute key hashes to achieve constant time average lookups.',
      },
      {
        id: `${trackId}-q8`,
        question: `What is the benefit of keeping functions small, focused, and pure where feasible?`,
        options: [
          'Higher testability, predictability, reusability, and easier cognitive reasoning',
          'It increases the file byte size unnecessarily',
          'It confuses compilers',
          'It prevents variables from changing',
        ],
        correctAnswerIndex: 0,
        explanation: 'Single-responsibility and pure functions reduce side-effects and make systems easier to debug and refactor.',
      },
      {
        id: `${trackId}-q9`,
        question: `What is the best way to secure sensitive user data and credentials in ${trackTitle} applications?`,
        options: [
          'Using environment variables and secret managers; never committing credentials to client code or Git repositories',
          'Hardcoding passwords directly in public HTML comments',
          'Transmitting credentials over unencrypted plain HTTP',
          'Printing API keys to browser console logs',
        ],
        correctAnswerIndex: 0,
        explanation: 'Secrets must always be stored in secure environment configurations and never checked into source control.',
      },
      {
        id: `${trackId}-q10`,
        question: `What marks mastery of ${trackTitle} in a real-world software engineering or academic setting?`,
        options: [
          'The ability to synthesize concepts, debug novel problems, communicate solutions clearly, and build practical projects',
          'Memorizing all keyword definitions without writing code',
          'Never asking for help or collaborating with mentors',
          'Copy-pasting solutions without understanding the underlying logic',
        ],
        correctAnswerIndex: 0,
        explanation: 'True mastery is demonstrated by problem-solving agility, clear peer communication, and building robust real-world systems.',
      },
    ],
  };
}

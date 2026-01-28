// Content for each programming type
const content = {
    intro: {
        title: "Introduction to Programming Paradigms",
        html: `
            <div class="section">
                <h2>Welcome to Types of Programming</h2>

                <p>Programming paradigms are fundamental styles of computer programming that shape how we think about and solve problems with code. Each paradigm offers a different approach to structuring and organizing programs.</p>

                <h3>Why Learn Different Paradigms?</h3>
                <ul>
                    <li><strong>Better Problem Solving:</strong> Different paradigms excel at different types of problems</li>
                    <li><strong>Language Flexibility:</strong> Modern languages often support multiple paradigms</li>
                    <li><strong>Career Growth:</strong> Understanding paradigms makes you a more versatile developer</li>
                    <li><strong>Code Quality:</strong> Choose the right paradigm for cleaner, more maintainable code</li>
                </ul>

                <div class="highlight-box">
                    <strong>Key Concept:</strong> A programming paradigm is a way to classify programming languages based on their features and the style of programming they encourage.
                </div>

                <h3>What You'll Learn</h3>
                <p>In this interactive guide, you'll explore:</p>
                <ul>
                    <li><strong>Procedural Programming:</strong> Step-by-step instructions and procedures</li>
                    <li><strong>Object-Oriented Programming:</strong> Organizing code around objects and classes</li>
                    <li><strong>Functional Programming:</strong> Pure functions and immutable data</li>
                    <li><strong>Declarative Programming:</strong> Describing what you want, not how to get it</li>
                    <li><strong>Imperative Programming:</strong> Explicit instructions on how to achieve results</li>
                    <li><strong>Event-Driven Programming:</strong> Responding to events and user interactions</li>
                    <li><strong>Logic Programming:</strong> Using logical rules and relationships</li>
                </ul>

                <p>Click on any topic in the sidebar to begin your journey!</p>
            </div>
        `
    },

    procedural: {
        title: "Procedural Programming",
        html: `
            <div class="section">
                <h2>Procedural Programming</h2>

                <p>Procedural programming is based on the concept of procedure calls, where you structure your program as a sequence of procedures (also called functions or subroutines) that operate on data.</p>

                <div class="highlight-box">
                    <strong>Key Principle:</strong> Break down a programming task into a collection of procedures that manipulate data.
                </div>

                <h3>Core Concepts</h3>
                <ul>
                    <li><strong>Procedures/Functions:</strong> Reusable blocks of code</li>
                    <li><strong>Sequential Execution:</strong> Code executes line by line</li>
                    <li><strong>Data Structures:</strong> Variables and data are separate from procedures</li>
                    <li><strong>Modularity:</strong> Programs divided into smaller, manageable parts</li>
                </ul>

                <h3>Example: Calculate Area of Shapes</h3>
                <div class="code-block">
                    <span class="code-label">JavaScript</span>
                    <pre>// Procedural approach to calculating areas

function calculateCircleArea(radius) {
    return Math.PI * radius * radius;
}

function calculateRectangleArea(width, height) {
    return width * height;
}

function calculateTriangleArea(base, height) {
    return (base * height) / 2;
}

// Using the procedures
let circleArea = calculateCircleArea(5);
let rectangleArea = calculateRectangleArea(4, 6);
let triangleArea = calculateTriangleArea(3, 8);

console.log("Circle Area: " + circleArea);
console.log("Rectangle Area: " + rectangleArea);
console.log("Triangle Area: " + triangleArea);</pre>
                </div>

                <div class="interactive-example">
                    <h4>Try It Yourself: Temperature Converter</h4>
                    <p>This example converts Celsius to Fahrenheit using procedural programming:</p>
                    <div class="code-block">
                        <pre>function celsiusToFahrenheit(celsius) {
    return (celsius * 9/5) + 32;
}

function displayTemperature(celsius) {
    let fahrenheit = celsiusToFahrenheit(celsius);
    return celsius + "°C = " + fahrenheit + "°F";
}</pre>
                    </div>
                    <button class="try-it-btn" onclick="runProceduralExample()">Run Example</button>
                    <div class="output" id="procedural-output"></div>
                </div>

                <h3>Advantages</h3>
                <ul>
                    <li>Easy to understand and learn</li>
                    <li>Clear program flow</li>
                    <li>Good for small to medium programs</li>
                    <li>Efficient execution</li>
                </ul>

                <h3>Common Languages</h3>
                <p>C, Pascal, Fortran, BASIC</p>
            </div>
        `
    },

    oop: {
        title: "Object-Oriented Programming (OOP)",
        html: `
            <div class="section">
                <h2>Object-Oriented Programming (OOP)</h2>

                <p>Object-Oriented Programming organizes code around objects that combine data (properties) and behavior (methods). It's based on the concept of "objects" which represent real-world entities.</p>

                <div class="highlight-box">
                    <strong>Key Principle:</strong> Bundle data and methods that operate on that data into objects, modeling real-world concepts.
                </div>

                <h3>Four Pillars of OOP</h3>
                <ul>
                    <li><strong>Encapsulation:</strong> Bundling data and methods together, hiding internal details</li>
                    <li><strong>Inheritance:</strong> Creating new classes based on existing ones</li>
                    <li><strong>Polymorphism:</strong> Objects can take many forms and respond differently</li>
                    <li><strong>Abstraction:</strong> Hiding complex implementation details</li>
                </ul>

                <h3>Example: Car Class</h3>
                <div class="code-block">
                    <span class="code-label">JavaScript</span>
                    <pre>// Class definition
class Car {
    constructor(brand, model, year) {
        this.brand = brand;
        this.model = model;
        this.year = year;
        this.speed = 0;
    }

    // Methods
    accelerate(amount) {
        this.speed += amount;
        return this.speed + " mph";
    }

    brake(amount) {
        this.speed -= amount;
        if (this.speed < 0) this.speed = 0;
        return this.speed + " mph";
    }

    getInfo() {
        return this.year + " " + this.brand + " " + this.model;
    }
}

// Creating objects (instances)
let myCar = new Car("Toyota", "Camry", 2022);
console.log(myCar.getInfo());
console.log("Accelerating: " + myCar.accelerate(30));
console.log("Braking: " + myCar.brake(10));</pre>
                </div>

                <div class="interactive-example">
                    <h4>Try It Yourself: Bank Account</h4>
                    <p>Create and interact with a bank account object:</p>
                    <div class="code-block">
                        <pre>class BankAccount {
    constructor(owner, balance) {
        this.owner = owner;
        this.balance = balance;
    }

    deposit(amount) {
        this.balance += amount;
        return "Deposited $" + amount + ". New balance: $" + this.balance;
    }

    withdraw(amount) {
        if (amount <= this.balance) {
            this.balance -= amount;
            return "Withdrew $" + amount + ". New balance: $" + this.balance;
        }
        return "Insufficient funds!";
    }
}</pre>
                    </div>
                    <button class="try-it-btn" onclick="runOOPExample()">Run Example</button>
                    <div class="output" id="oop-output"></div>
                </div>

                <h3>Advantages</h3>
                <ul>
                    <li>Models real-world concepts naturally</li>
                    <li>Code reusability through inheritance</li>
                    <li>Easier maintenance and debugging</li>
                    <li>Better organization for large projects</li>
                </ul>

                <h3>Common Languages</h3>
                <p>Java, C++, Python, C#, JavaScript, Ruby</p>
            </div>
        `
    },

    functional: {
        title: "Functional Programming",
        html: `
            <div class="section">
                <h2>Functional Programming</h2>

                <p>Functional programming treats computation as the evaluation of mathematical functions and avoids changing state and mutable data. Functions are first-class citizens.</p>

                <div class="highlight-box">
                    <strong>Key Principle:</strong> Write programs by composing pure functions, avoiding shared state and mutable data.
                </div>

                <h3>Core Concepts</h3>
                <ul>
                    <li><strong>Pure Functions:</strong> Same input always produces same output, no side effects</li>
                    <li><strong>Immutability:</strong> Data cannot be changed after creation</li>
                    <li><strong>First-Class Functions:</strong> Functions can be assigned to variables, passed as arguments</li>
                    <li><strong>Higher-Order Functions:</strong> Functions that take or return other functions</li>
                    <li><strong>Function Composition:</strong> Combining simple functions to build complex ones</li>
                </ul>

                <h3>Example: Array Operations</h3>
                <div class="code-block">
                    <span class="code-label">JavaScript</span>
                    <pre>// Functional approach with pure functions
const numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

// Map: Transform each element
const doubled = numbers.map(n => n * 2);
// [2, 4, 6, 8, 10, 12, 14, 16, 18, 20]

// Filter: Select elements that meet criteria
const evenNumbers = numbers.filter(n => n % 2 === 0);
// [2, 4, 6, 8, 10]

// Reduce: Combine elements into a single value
const sum = numbers.reduce((acc, n) => acc + n, 0);
// 55

// Function composition
const process = numbers
    .filter(n => n % 2 === 0)  // Get even numbers
    .map(n => n * n)            // Square them
    .reduce((acc, n) => acc + n, 0);  // Sum them
// Result: 220</pre>
                </div>

                <div class="interactive-example">
                    <h4>Try It Yourself: Shopping Cart</h4>
                    <p>Calculate total using functional programming:</p>
                    <div class="code-block">
                        <pre>const cart = [
    { name: "Laptop", price: 1000, quantity: 1 },
    { name: "Mouse", price: 25, quantity: 2 },
    { name: "Keyboard", price: 75, quantity: 1 }
];

// Pure functions
const calculateItemTotal = item => item.price * item.quantity;
const sum = (a, b) => a + b;

// Calculate total using functional approach
const total = cart
    .map(calculateItemTotal)
    .reduce(sum, 0);</pre>
                    </div>
                    <button class="try-it-btn" onclick="runFunctionalExample()">Run Example</button>
                    <div class="output" id="functional-output"></div>
                </div>

                <h3>Advantages</h3>
                <ul>
                    <li>Easier to test (pure functions)</li>
                    <li>Predictable code behavior</li>
                    <li>Better for parallel processing</li>
                    <li>Fewer bugs from side effects</li>
                </ul>

                <h3>Common Languages</h3>
                <p>Haskell, Lisp, Erlang, Scala, JavaScript (supports functional style)</p>
            </div>
        `
    },

    declarative: {
        title: "Declarative Programming",
        html: `
            <div class="section">
                <h2>Declarative Programming</h2>

                <p>Declarative programming focuses on describing WHAT you want to achieve, rather than HOW to achieve it. You declare the desired result and let the system figure out the implementation.</p>

                <div class="highlight-box">
                    <strong>Key Principle:</strong> Describe the desired outcome, not the steps to get there.
                </div>

                <h3>Characteristics</h3>
                <ul>
                    <li>Focus on the logic of computation</li>
                    <li>Hide implementation details</li>
                    <li>More readable and maintainable</li>
                    <li>Express constraints and relationships</li>
                </ul>

                <h3>Example: SQL vs Imperative</h3>
                <div class="code-block">
                    <span class="code-label">SQL (Declarative)</span>
                    <pre>-- Declarative: What we want
SELECT name, age
FROM users
WHERE age >= 18
ORDER BY name;</pre>
                </div>

                <div class="code-block">
                    <span class="code-label">JavaScript (Imperative)</span>
                    <pre>// Imperative: How to get it
let result = [];
for (let i = 0; i < users.length; i++) {
    if (users[i].age >= 18) {
        result.push({
            name: users[i].name,
            age: users[i].age
        });
    }
}
result.sort((a, b) => a.name.localeCompare(b.name));</pre>
                </div>

                <h3>HTML Example</h3>
                <div class="code-block">
                    <span class="code-label">HTML (Declarative)</span>
                    <pre>&lt;!-- Declarative: Describe the structure --&gt;
&lt;div class="card"&gt;
    &lt;h2&gt;Title&lt;/h2&gt;
    &lt;p&gt;Description text here&lt;/p&gt;
    &lt;button&gt;Click Me&lt;/button&gt;
&lt;/div&gt;</pre>
                </div>

                <div class="interactive-example">
                    <h4>Try It Yourself: Filter and Transform</h4>
                    <p>Declarative vs Imperative approach:</p>
                    <div class="code-block">
                        <pre>const products = [
    { name: "Apple", price: 1.50 },
    { name: "Banana", price: 0.75 },
    { name: "Cherry", price: 3.00 }
];

// Declarative approach
const expensiveProducts = products
    .filter(p => p.price > 1)
    .map(p => p.name);</pre>
                    </div>
                    <button class="try-it-btn" onclick="runDeclarativeExample()">Run Example</button>
                    <div class="output" id="declarative-output"></div>
                </div>

                <h3>Advantages</h3>
                <ul>
                    <li>More concise and readable</li>
                    <li>Less prone to errors</li>
                    <li>Easier to optimize by the system</li>
                    <li>Focus on business logic</li>
                </ul>

                <h3>Examples in Practice</h3>
                <p>SQL, HTML, CSS, Regular Expressions, React JSX</p>
            </div>
        `
    },

    imperative: {
        title: "Imperative Programming",
        html: `
            <div class="section">
                <h2>Imperative Programming</h2>

                <p>Imperative programming explicitly describes HOW to perform tasks through step-by-step instructions that change program state. It's like giving detailed directions.</p>

                <div class="highlight-box">
                    <strong>Key Principle:</strong> Specify explicit steps and control flow to achieve the desired result.
                </div>

                <h3>Core Concepts</h3>
                <ul>
                    <li><strong>State Management:</strong> Variables hold and modify state</li>
                    <li><strong>Control Flow:</strong> Explicit loops and conditionals</li>
                    <li><strong>Statements:</strong> Commands that change program state</li>
                    <li><strong>Sequence:</strong> Order of execution matters</li>
                </ul>

                <h3>Example: Finding Maximum Value</h3>
                <div class="code-block">
                    <span class="code-label">JavaScript (Imperative)</span>
                    <pre>// Imperative approach: Explicit steps
function findMax(numbers) {
    let max = numbers[0];

    for (let i = 1; i < numbers.length; i++) {
        if (numbers[i] > max) {
            max = numbers[i];
        }
    }

    return max;
}

const numbers = [3, 7, 2, 9, 1, 5];
const maximum = findMax(numbers);
console.log("Maximum: " + maximum);  // 9</pre>
                </div>

                <h3>Comparison with Declarative</h3>
                <table class="comparison-table">
                    <tr>
                        <th>Aspect</th>
                        <th>Imperative</th>
                        <th>Declarative</th>
                    </tr>
                    <tr>
                        <td>Focus</td>
                        <td>How to do it</td>
                        <td>What to achieve</td>
                    </tr>
                    <tr>
                        <td>Control Flow</td>
                        <td>Explicit (loops, if)</td>
                        <td>Implicit</td>
                    </tr>
                    <tr>
                        <td>State</td>
                        <td>Mutable</td>
                        <td>Often immutable</td>
                    </tr>
                    <tr>
                        <td>Example</td>
                        <td>for loops</td>
                        <td>map/filter</td>
                    </tr>
                </table>

                <div class="interactive-example">
                    <h4>Try It Yourself: Reverse Array</h4>
                    <p>Imperative approach to reversing an array:</p>
                    <div class="code-block">
                        <pre>function reverseArray(arr) {
    let reversed = [];

    // Explicit loop from end to start
    for (let i = arr.length - 1; i >= 0; i--) {
        reversed.push(arr[i]);
    }

    return reversed;
}

const original = [1, 2, 3, 4, 5];
const reversed = reverseArray(original);</pre>
                    </div>
                    <button class="try-it-btn" onclick="runImperativeExample()">Run Example</button>
                    <div class="output" id="imperative-output"></div>
                </div>

                <h3>Advantages</h3>
                <ul>
                    <li>Full control over execution</li>
                    <li>Easy to understand for beginners</li>
                    <li>Performance optimization possible</li>
                    <li>Direct mapping to hardware</li>
                </ul>

                <h3>Common Languages</h3>
                <p>C, Java, Python, JavaScript, Pascal</p>
            </div>
        `
    },

    "event-driven": {
        title: "Event-Driven Programming",
        html: `
            <div class="section">
                <h2>Event-Driven Programming</h2>

                <p>Event-driven programming is a paradigm where the flow of the program is determined by events such as user actions, sensor outputs, or messages from other programs.</p>

                <div class="highlight-box">
                    <strong>Key Principle:</strong> Program responds to events as they occur, rather than following a predetermined sequence.
                </div>

                <h3>Core Concepts</h3>
                <ul>
                    <li><strong>Events:</strong> Signals that something has happened (click, load, submit)</li>
                    <li><strong>Event Handlers:</strong> Functions that respond to specific events</li>
                    <li><strong>Event Loop:</strong> Continuously checks for and processes events</li>
                    <li><strong>Callbacks:</strong> Functions passed to be executed when event occurs</li>
                    <li><strong>Asynchronous:</strong> Non-blocking execution</li>
                </ul>

                <h3>Example: Button Click Handler</h3>
                <div class="code-block">
                    <span class="code-label">JavaScript</span>
                    <pre>// Event listener approach
const button = document.getElementById('myButton');

button.addEventListener('click', function(event) {
    console.log('Button was clicked!');
    event.target.style.backgroundColor = 'blue';
});

// Multiple events on same element
button.addEventListener('mouseenter', function() {
    console.log('Mouse entered button');
});

button.addEventListener('mouseleave', function() {
    console.log('Mouse left button');
});</pre>
                </div>

                <h3>Event Types</h3>
                <ul>
                    <li><strong>User Events:</strong> clicks, key presses, mouse movements</li>
                    <li><strong>System Events:</strong> page load, network responses</li>
                    <li><strong>Custom Events:</strong> Application-specific events</li>
                    <li><strong>Timer Events:</strong> setTimeout, setInterval</li>
                </ul>

                <div class="interactive-example">
                    <h4>Try It Yourself: Interactive Counter</h4>
                    <p>Click the button to see event-driven programming in action:</p>
                    <div style="margin: 20px 0;">
                        <button id="counter-btn" style="padding: 10px 20px; font-size: 16px; cursor: pointer; background: #667eea; color: white; border: none; border-radius: 5px;">
                            Click Count: <span id="click-count">0</span>
                        </button>
                    </div>
                    <div class="code-block">
                        <pre>let count = 0;
const button = document.getElementById('counter-btn');
const display = document.getElementById('click-count');

button.addEventListener('click', function() {
    count++;
    display.textContent = count;
});</pre>
                    </div>
                    <button class="try-it-btn" onclick="runEventDrivenExample()">Activate Event Handler</button>
                    <div class="output" id="event-driven-output"></div>
                </div>

                <h3>Advantages</h3>
                <ul>
                    <li>Highly interactive applications</li>
                    <li>Responsive user interfaces</li>
                    <li>Efficient resource usage</li>
                    <li>Natural for GUI programming</li>
                </ul>

                <h3>Common Use Cases</h3>
                <p>Web applications, GUI applications, Game development, Real-time systems</p>

                <h3>Popular Frameworks</h3>
                <p>Node.js, React, Vue.js, Angular, jQuery</p>
            </div>
        `
    },

    logic: {
        title: "Logic Programming",
        html: `
            <div class="section">
                <h2>Logic Programming</h2>

                <p>Logic programming is based on formal logic. Programs are written as sets of logical statements (facts and rules), and execution involves making logical inferences to answer queries.</p>

                <div class="highlight-box">
                    <strong>Key Principle:</strong> Define what is true (facts and rules), then query the system to derive conclusions.
                </div>

                <h3>Core Concepts</h3>
                <ul>
                    <li><strong>Facts:</strong> Basic truths about the domain</li>
                    <li><strong>Rules:</strong> Logical relationships and implications</li>
                    <li><strong>Queries:</strong> Questions asked to derive information</li>
                    <li><strong>Inference:</strong> Logical deduction from facts and rules</li>
                    <li><strong>Unification:</strong> Pattern matching and variable binding</li>
                </ul>

                <h3>Example: Family Relationships (Prolog-style)</h3>
                <div class="code-block">
                    <span class="code-label">Prolog-style Logic</span>
                    <pre>/* Facts */
parent(john, mary).
parent(john, tom).
parent(mary, ann).
parent(tom, bob).

/* Rules */
grandparent(X, Y) :- parent(X, Z), parent(Z, Y).
sibling(X, Y) :- parent(Z, X), parent(Z, Y), X != Y.

/* Queries */
?- grandparent(john, ann).  /* Is john a grandparent of ann? */
/* Answer: Yes */

?- grandparent(john, Who).  /* Who are john's grandchildren? */
/* Answer: ann, bob */</pre>
                </div>

                <h3>JavaScript Simulation</h3>
                <div class="code-block">
                    <span class="code-label">JavaScript</span>
                    <pre>// Simulating logic programming in JavaScript
const facts = {
    parents: [
        { parent: 'john', child: 'mary' },
        { parent: 'john', child: 'tom' },
        { parent: 'mary', child: 'ann' },
        { parent: 'tom', child: 'bob' }
    ]
};

// Rule: X is grandparent of Y if X is parent of Z and Z is parent of Y
function isGrandparent(x, y) {
    return facts.parents.some(p1 =>
        p1.parent === x &&
        facts.parents.some(p2 =>
            p2.parent === p1.child && p2.child === y
        )
    );
}

// Query
console.log(isGrandparent('john', 'ann'));  // true
console.log(isGrandparent('john', 'bob'));  // true</pre>
                </div>

                <div class="interactive-example">
                    <h4>Try It Yourself: Animal Classification</h4>
                    <p>Logic programming for classifying animals:</p>
                    <div class="code-block">
                        <pre>// Facts about animals
const facts = {
    hasFeathers: ['sparrow', 'eagle', 'penguin'],
    canFly: ['sparrow', 'eagle'],
    liveInWater: ['penguin', 'shark', 'dolphin'],
    hasFur: ['dog', 'cat', 'dolphin']
};

// Rule: If has feathers, it's a bird
function isBird(animal) {
    return facts.hasFeathers.includes(animal);
}

// Rule: If has fur and doesn't live in water, it's a mammal
function isMammal(animal) {
    return facts.hasFur.includes(animal) &&
           !facts.liveInWater.includes(animal);
}</pre>
                    </div>
                    <button class="try-it-btn" onclick="runLogicExample()">Run Classification</button>
                    <div class="output" id="logic-output"></div>
                </div>

                <h3>Advantages</h3>
                <ul>
                    <li>Natural for knowledge representation</li>
                    <li>Automatic inference and reasoning</li>
                    <li>Declarative problem solving</li>
                    <li>Good for AI and expert systems</li>
                </ul>

                <h3>Use Cases</h3>
                <ul>
                    <li>Artificial Intelligence</li>
                    <li>Expert Systems</li>
                    <li>Natural Language Processing</li>
                    <li>Database Query Systems</li>
                    <li>Symbolic Mathematics</li>
                </ul>

                <h3>Common Languages</h3>
                <p>Prolog, Datalog, Mercury, Answer Set Programming (ASP)</p>
            </div>
        `
    }
};

// Interactive example functions
function runProceduralExample() {
    function celsiusToFahrenheit(celsius) {
        return (celsius * 9/5) + 32;
    }

    function displayTemperature(celsius) {
        let fahrenheit = celsiusToFahrenheit(celsius);
        return celsius + "°C = " + fahrenheit.toFixed(1) + "°F";
    }

    const output = document.getElementById('procedural-output');
    output.innerHTML = `
        ${displayTemperature(0)}<br>
        ${displayTemperature(25)}<br>
        ${displayTemperature(100)}
    `;
}

function runOOPExample() {
    class BankAccount {
        constructor(owner, balance) {
            this.owner = owner;
            this.balance = balance;
        }

        deposit(amount) {
            this.balance += amount;
            return "Deposited $" + amount + ". New balance: $" + this.balance;
        }

        withdraw(amount) {
            if (amount <= this.balance) {
                this.balance -= amount;
                return "Withdrew $" + amount + ". New balance: $" + this.balance;
            }
            return "Insufficient funds!";
        }
    }

    const account = new BankAccount("Alice", 1000);
    const output = document.getElementById('oop-output');
    output.innerHTML = `
        Account Owner: ${account.owner}<br>
        Initial Balance: $${account.balance}<br>
        ${account.deposit(500)}<br>
        ${account.withdraw(300)}<br>
        ${account.withdraw(2000)}
    `;
}

function runFunctionalExample() {
    const cart = [
        { name: "Laptop", price: 1000, quantity: 1 },
        { name: "Mouse", price: 25, quantity: 2 },
        { name: "Keyboard", price: 75, quantity: 1 }
    ];

    const calculateItemTotal = item => item.price * item.quantity;
    const sum = (a, b) => a + b;

    const total = cart
        .map(calculateItemTotal)
        .reduce(sum, 0);

    const output = document.getElementById('functional-output');
    let details = cart.map(item =>
        `${item.name}: $${item.price} x ${item.quantity} = $${calculateItemTotal(item)}`
    ).join('<br>');

    output.innerHTML = `
        Cart Items:<br>
        ${details}<br>
        <strong>Total: $${total}</strong>
    `;
}

function runDeclarativeExample() {
    const products = [
        { name: "Apple", price: 1.50 },
        { name: "Banana", price: 0.75 },
        { name: "Cherry", price: 3.00 }
    ];

    const expensiveProducts = products
        .filter(p => p.price > 1)
        .map(p => p.name);

    const output = document.getElementById('declarative-output');
    output.innerHTML = `
        All products: ${products.map(p => p.name).join(', ')}<br>
        Products over $1: ${expensiveProducts.join(', ')}
    `;
}

function runImperativeExample() {
    function reverseArray(arr) {
        let reversed = [];
        for (let i = arr.length - 1; i >= 0; i--) {
            reversed.push(arr[i]);
        }
        return reversed;
    }

    const original = [1, 2, 3, 4, 5];
    const reversed = reverseArray(original);

    const output = document.getElementById('imperative-output');
    output.innerHTML = `
        Original array: [${original.join(', ')}]<br>
        Reversed array: [${reversed.join(', ')}]
    `;
}

function runEventDrivenExample() {
    let count = 0;
    const button = document.getElementById('counter-btn');
    const display = document.getElementById('click-count');

    // Remove old listener if exists
    const newButton = button.cloneNode(true);
    button.parentNode.replaceChild(newButton, button);

    newButton.addEventListener('click', function() {
        count++;
        document.getElementById('click-count').textContent = count;
    });

    const output = document.getElementById('event-driven-output');
    output.innerHTML = 'Event handler activated! Try clicking the button above.';
}

function runLogicExample() {
    const facts = {
        hasFeathers: ['sparrow', 'eagle', 'penguin'],
        canFly: ['sparrow', 'eagle'],
        liveInWater: ['penguin', 'shark', 'dolphin'],
        hasFur: ['dog', 'cat', 'dolphin']
    };

    function isBird(animal) {
        return facts.hasFeathers.includes(animal);
    }

    function isMammal(animal) {
        return facts.hasFur.includes(animal) && !facts.liveInWater.includes(animal);
    }

    const animals = ['sparrow', 'dog', 'penguin', 'cat'];
    let results = animals.map(animal => {
        let classification = '';
        if (isBird(animal)) classification = 'Bird';
        else if (isMammal(animal)) classification = 'Mammal';
        else classification = 'Unknown';
        return `${animal}: ${classification}`;
    });

    const output = document.getElementById('logic-output');
    output.innerHTML = results.join('<br>');
}

// Navigation and progress tracking
let visitedSections = new Set(['intro']);

function updateProgress() {
    const totalSections = Object.keys(content).length;
    const progress = (visitedSections.size / totalSections) * 100;
    document.getElementById('progress').style.width = progress + '%';
}

function loadContent(type) {
    const contentArea = document.getElementById('content-area');
    contentArea.innerHTML = content[type].html;

    // Update active nav button
    document.querySelectorAll('.nav-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    document.querySelector(`[data-type="${type}"]`).classList.add('active');

    // Track visited sections
    visitedSections.add(type);
    updateProgress();

    // Scroll to top of content
    contentArea.scrollTop = 0;
}

// Event listeners
document.addEventListener('DOMContentLoaded', function() {
    // Load initial content
    loadContent('intro');

    // Add click handlers to nav buttons
    document.querySelectorAll('.nav-btn').forEach(button => {
        button.addEventListener('click', function() {
            const type = this.getAttribute('data-type');
            loadContent(type);
        });
    });

    updateProgress();
});

// Java Programming Agent - Client Side Logic (UNIT-I Syllabus)

// --- SYLLABUS DATA ---
const syllabusTopics = [
  {
    id: "oop-intro",
    num: "1.1",
    title: "Introduction to OOP Principles",
    description: "Understand the core concepts of Object-Oriented Programming (OOP) that form the structural foundation of Java.",
    details: `
      <p>Object-Oriented Programming is a methodology to design programs using classes and objects. The 4 main pillars are:</p>
      <ul style="margin: 12px 0 12px 20px;">
        <li><strong>Abstraction:</strong> Hiding internal details and showing functionality. (e.g., calling a method without knowing its implementation).</li>
        <li><strong>Encapsulation:</strong> Binding code and data together into a single unit (class). Private variables accessed via public getter/setter methods.</li>
        <li><strong>Inheritance:</strong> Mechanism where one object acquires all properties and behaviors of a parent object (code reusability).</li>
        <li><strong>Polymorphism:</strong> Ability of an object to take many forms. Accomplished via method overloading (compile-time) and method overriding (runtime).</li>
      </ul>
      <p>Java is an object-oriented language, meaning everything is associated with classes and objects along with its attributes and methods.</p>
    `,
    code: `// Encapsulation Example
class Account {
    private double balance; // Hidden data

    public double getBalance() { // Public getter
        return this.balance;
    }
    public void deposit(double amount) { // Public setter
        if (amount > 0) this.balance += amount;
    }
}`,
    preset: "objectCreation"
  },
  {
    id: "jvm-arch",
    num: "1.2",
    title: "Java Features & JVM Architecture",
    description: "Explore the internal architecture of the Java Virtual Machine (JVM) and what makes Java platform independent.",
    details: `
      <p><strong>Key Features of Java:</strong> Simple, Secure, Robust, Platform Independent (Write Once, Run Anywhere), Multithreaded, and Garbage Collected.</p>
      <p><strong>The Execution Pipeline:</strong></p>
      <div style="background: rgba(0,0,0,0.2); padding: 12px; border-radius: 6px; font-family: monospace; margin: 12px 0;">
        Source Code (.java) -> [Compiler: javac] -> Bytecode (.class) -> [JVM Runtime] -> Machine Code
      </div>
      <p><strong>JVM Internal Subsystems:</strong></p>
      <ul style="margin: 12px 0 12px 20px;">
        <li><strong>Class Loader Subsystem:</strong> Loads, links, and initializes class files.</li>
        <li><strong>Runtime Data Areas:</strong> Memory allocations including the <em>Stack</em> (for frames & local variables) and <em>Heap</em> (for shared objects).</li>
        <li><strong>Execution Engine:</strong> Translates bytecode to machine instruction using an Interpreter and JIT (Just-In-Time) compiler to speed up performance.</li>
      </ul>
    `,
    code: `// Structure of a Basic Java Program
public class Main {
    // The entry point of execution
    public static void main(String[] args) {
        System.out.println("Hello from JVM!");
    }
}`,
    preset: "objectCreation"
  },
  {
    id: "variables-datatypes",
    num: "1.3",
    title: "Variables, Primitive Data Types & Operators",
    description: "Learn how Java stores data in memory using strict static typing and operates on it.",
    details: `
      <p>Java is statically typed. Variables must be declared before use. Data types fall into two categories:</p>
      <ul style="margin: 12px 0 12px 20px;">
        <li><strong>Primitive Types:</strong> byte (1 byte), short (2), int (4), long (8), float (4), double (8), char (2), boolean (1 bit).</li>
        <li><strong>Reference Types:</strong> Objects, arrays, interfaces. They point to heap memory.</li>
      </ul>
      <p><strong>Operators:</strong> Arithmetic (+, -, *, /), Relational (==, !=, <, >), Logical (&&, ||, !), Bitwise (&, |, ^), Assignment (=, +=), and Ternary (condition ? val1 : val2).</p>
    `,
    code: `public class DataOps {
    public static void main(String[] args) {
        int x = 10;
        double price = 99.95;
        boolean isJavaFun = true;
        
        double total = x * price; // Mixed mode arithmetic
        String status = (total > 500) ? "Premium" : "Normal";
        
        System.out.println("Status: " + status);
    }
}`,
    preset: "thisReference"
  },
  {
    id: "control-statements",
    num: "1.4",
    title: "Control Statements & Flow Logic",
    description: "Direct code execution path dynamically using branching and loops.",
    details: `
      <p>Java supports standard control structures:</p>
      <ul style="margin: 12px 0 12px 20px;">
        <li><strong>Branching:</strong> if-else conditional branches and <code>switch</code> multi-way branch selection.</li>
        <li><strong>Looping:</strong> <code>while</code> loop (pre-test), <code>do-while</code> loop (post-test), and <code>for</code> loop (counter-controlled).</li>
        <li><strong>Jump Statements:</strong> <code>break</code> (exits the loop) and <code>continue</code> (skips the remaining loop body iteration).</li>
      </ul>
    `,
    code: `public class FlowControl {
    public static void main(String[] args) {
        int score = 85;
        if (score >= 90) {
            System.out.println("Grade A");
        } else if (score >= 80) {
            System.out.println("Grade B");
        }
        
        for (int i = 1; i <= 3; i++) {
            if (i == 2) continue; // Skip iteration 2
            System.out.println("Count: " + i);
        }
    }
}`,
    preset: "arrayMemory"
  },
  {
    id: "arrays-java",
    num: "1.5",
    title: "Arrays in Java",
    description: "Create, initialize, and traverse homogeneous array structures in Java.",
    details: `
      <p>An array is an object containing a fixed number of elements of a single type. Array sizes are defined at instantiation and cannot be changed.</p>
      <p><strong>Memory Layout:</strong> The array variable reference is saved on the stack, while the contiguous block containing actual elements resides in the heap.</p>
      <p>Arrays are 0-indexed. Trying to access indices outside <code>0</code> to <code>length-1</code> throws an <code>ArrayIndexOutOfBoundsException</code>.</p>
    `,
    code: `public class ArrayDemo {
    public static void main(String[] args) {
        int[] scores = new int[3]; // Heap allocation
        scores[0] = 95;
        scores[1] = 88;
        scores[2] = 92;
        
        // Multi-dimensional Array (Array of Arrays)
        int[][] matrix = { {1, 2}, {3, 4} };
        System.out.println("Matrix entry: " + matrix[0][1]);
    }
}`,
    preset: "arrayMemory"
  },
  {
    id: "args-io",
    num: "1.6",
    title: "Command Line Arguments & I/O Handling",
    description: "Pass arguments from system command lines and receive dynamic console input.",
    details: `
      <p><strong>Command Line Arguments:</strong> Any input values passed during program execution command are stored as Strings inside the <code>String[] args</code> parameter of the <code>main</code> method.</p>
      <p><strong>Input-Output Handling:</strong></p>
      <ul style="margin: 12px 0 12px 20px;">
        <li><code>System.out.println()</code>: Output statement that prints to console with a trailing newline.</li>
        <li><code>System.in</code>: Standard byte stream representing keyboard input.</li>
        <li><code>java.util.Scanner</code>: Utility class to parse inputs like <code>nextInt()</code>, <code>nextDouble()</code>, and <code>nextLine()</code>.</li>
      </ul>
    `,
    code: `import java.util.Scanner;

public class ConsoleIO {
    public static void main(String[] args) {
        // Checking command line argument
        if (args.length > 0) {
            System.out.println("Arg 0: " + args[0]);
        }
        
        Scanner scanner = new Scanner(System.in);
        System.out.print("Enter name: ");
        String name = scanner.nextLine();
        System.out.println("Hello, " + name);
    }
}`,
    preset: "stringPool"
  },
  {
    id: "classes-objects",
    num: "1.7",
    title: "Classes, Objects & Constructors",
    description: "Define object schemas and construct dynamic instances of variables.",
    details: `
      <p>A <strong>Class</strong> is a template/blueprint that describes objects. An <strong>Object</strong> is a physical instance of a class.</p>
      <p><strong>Constructors:</strong> Special blocks of code used to initialize new objects. They share the class name and have no return type.</p>
      <ul style="margin: 12px 0 12px 20px;">
        <li><strong>Default Constructor:</strong> Created by compiler automatically if no constructor is written.</li>
        <li><strong>Parameterized Constructor:</strong> Takes parameters to customize field values.</li>
        <li><strong>Constructor Overloading:</strong> Creating multiple constructors with different parameters.</li>
      </ul>
    `,
    code: `class Box {
    int width, height;
    
    // Default constructor
    Box() {
        width = 1; height = 1;
    }
    
    // Parameterized constructor (Overloaded)
    Box(int w, int h) {
        width = w; height = h;
    }
}`,
    preset: "objectCreation"
  },
  {
    id: "methods-this",
    num: "1.8",
    title: "Method Overloading, Access Control & this Reference",
    description: "Design flexible method signatures, lock down variable modifications, and reference calling contexts.",
    details: `
      <p><strong>Method Overloading:</strong> Defining methods with the same name but different signatures (different argument counts, types, or sequences) in the same class.</p>
      <p><strong>Access Control:</strong> Modifiers dictating code visibility:
        <ul style="margin: 6px 0 6px 20px;">
          <li><code>private</code>: Visible only inside the declaring class.</li>
          <li><code>default (package-private)</code>: Visible inside the declaring package.</li>
          <li><code>protected</code>: Visible inside package and inherited subclasses.</li>
          <li><code>public</code>: Visible to all classes in the application.</li>
        </ul>
      </p>
      <p><strong>'this' reference:</strong> A pointer variable referring to the active object instance calling the method. Useful to resolve shadowing (i.e. local parameter sharing name with instance variable).</p>
    `,
    code: `class Calculator {
    private int val = 0;
    
    // Overloaded Add Methods
    int add(int a, int b) { return a + b; }
    double add(double a, double b) { return a + b; }
    
    void setVal(int val) {
        this.val = val; // Resolving ambiguity using 'this'
    }
}`,
    preset: "methodOverloading"
  },
  {
    id: "string-class",
    num: "1.9",
    title: "Exploring String Class",
    description: "Analyze the unique memory architecture of String classes and constant pooling.",
    details: `
      <p>Strings in Java are <strong>immutable objects</strong>. Once created, their characters cannot be modified.</p>
      <p><strong>String Constant Pool (SCP):</strong> To conserve heap space, identical string literals share a single memory address inside the String Pool. Creating strings via the <code>new</code> operator bypasses the pool reuse, allocating a unique location in the regular Heap.</p>
      <p><strong>Comparisons:</strong>
        <ul style="margin: 6px 0 6px 20px;">
          <li><code>==</code>: Compares reference address (where it points in memory).</li>
          <li><code>.equals()</code>: Compares character contents.</li>
        </ul>
      </p>
    `,
    code: `public class StringDemo {
    public static void main(String[] args) {
        String s1 = "Java"; // string pool
        String s2 = "Java"; // points to same pool address
        String s3 = new String("Java"); // allocated in regular heap
        
        System.out.println(s1 == s2);      // true
        System.out.println(s1 == s3);      // false (addresses differ)
        System.out.println(s1.equals(s3)); // true (contents match)
    }
}`,
    preset: "stringPool"
  }
];

// --- JVM SIMULATOR STATE PRESETS ---
const visualizerPresets = {
  objectCreation: {
    title: "Object Instantiation",
    code: [
      "public class Main {",
      "    public static void main(String[] args) {",
      "        Student s = new Student(\"Alex\", 101);",
      "    }",
      "}",
      "",
      "class Student {",
      "    String name;",
      "    int id;",
      "    Student(String n, int i) {",
      "        this.name = n;",
      "        this.id = i;",
      "    }",
      "}"
    ],
    steps: [
      {
        line: 2,
        status: "Starting main method. PC points to line 3.",
        stack: [{ name: "main()", vars: { args: "String[] (0 args)", s: "null" }, active: true }],
        heap: [],
        pool: []
      },
      {
        line: 2,
        status: "Evaluating new expression. Allocating raw Student memory block in Heap at address 0x4f12.",
        stack: [{ name: "main()", vars: { args: "String[] (0 args)", s: "null" }, active: true }],
        heap: [{ address: "0x4f12", className: "Student", fields: { name: "null", id: "0" } }],
        pool: []
      },
      {
        line: 10,
        status: "Pushing Student parameterized constructor frame onto Stack. 'this' reference points to heap object 0x4f12.",
        stack: [
          { name: "main()", vars: { args: "String[] (0 args)", s: "null" }, active: false },
          { name: "Student(String, int)", vars: { n: "\"Alex\"", i: "101", this: "0x4f12" }, active: true }
        ],
        heap: [{ address: "0x4f12", className: "Student", fields: { name: "null", id: "0" } }],
        pool: [{ address: "0x99aa", value: "\"Alex\"" }]
      },
      {
        line: 11,
        status: "Executing 'this.name = n'. Field 'name' of heap object at 0x4f12 is bound to pool literal address 0x99aa.",
        stack: [
          { name: "main()", vars: { args: "String[] (0 args)", s: "null" }, active: false },
          { name: "Student(String, int)", vars: { n: "0x99aa", i: "101", this: "0x4f12" }, active: true }
        ],
        heap: [{ address: "0x4f12", className: "Student", fields: { name: "0x99aa (\"Alex\")", id: "0" } }],
        pool: [{ address: "0x99aa", value: "\"Alex\"" }]
      },
      {
        line: 12,
        status: "Executing 'this.id = i'. Field 'id' of heap object at 0x4f12 is updated to primitive value 101.",
        stack: [
          { name: "main()", vars: { args: "String[] (0 args)", s: "null" }, active: false },
          { name: "Student(String, int)", vars: { n: "0x99aa", i: "101", this: "0x4f12" }, active: true }
        ],
        heap: [{ address: "0x4f12", className: "Student", fields: { name: "0x99aa (\"Alex\")", id: "101" } }],
        pool: [{ address: "0x99aa", value: "\"Alex\"" }]
      },
      {
        line: 3,
        status: "Constructor completes. Constructor stack frame is popped. Returning reference address 0x4f12 to 's' variable in main method.",
        stack: [{ name: "main()", vars: { args: "String[] (0 args)", s: "0x4f12" }, active: true }],
        heap: [{ address: "0x4f12", className: "Student", fields: { name: "0x99aa (\"Alex\")", id: "101" } }],
        pool: [{ address: "0x99aa", value: "\"Alex\"" }]
      }
    ]
  },
  arrayMemory: {
    title: "Array Allocation",
    code: [
      "public class Main {",
      "    public static void main(String[] args) {",
      "        int[] arr = new int[3];",
      "        arr[0] = 50;",
      "        arr[1] = 75;",
      "    }",
      "}"
    ],
    steps: [
      {
        line: 2,
        status: "Starting main method. Preparing to allocate integer array.",
        stack: [{ name: "main()", vars: { args: "String[] (0 args)", arr: "null" }, active: true }],
        heap: [],
        pool: []
      },
      {
        line: 2,
        status: "Allocating array object of size 3 on Heap (address 0x33b8). Index entries initialized to 0.",
        stack: [{ name: "main()", vars: { args: "String[] (0 args)", arr: "0x33b8" }, active: true }],
        heap: [{ address: "0x33b8", className: "int[] (size: 3)", fields: { "[0]": "0", "[1]": "0", "[2]": "0" } }],
        pool: []
      },
      {
        line: 3,
        status: "Executing 'arr[0] = 50'. Mutating first slot in heap array 0x33b8.",
        stack: [{ name: "main()", vars: { args: "String[] (0 args)", arr: "0x33b8" }, active: true }],
        heap: [{ address: "0x33b8", className: "int[] (size: 3)", fields: { "[0]": "50", "[1]": "0", "[2]": "0" } }],
        pool: []
      },
      {
        line: 4,
        status: "Executing 'arr[1] = 75'. Mutating second slot in heap array 0x33b8.",
        stack: [{ name: "main()", vars: { args: "String[] (0 args)", arr: "0x33b8" }, active: true }],
        heap: [{ address: "0x33b8", className: "int[] (size: 3)", fields: { "[0]": "50", "[1]": "75", "[2]": "0" } }],
        pool: []
      }
    ]
  },
  stringPool: {
    title: "String Pool Comparison",
    code: [
      "public class Main {",
      "    public static void main(String[] args) {",
      "        String s1 = \"Java\";",
      "        String s2 = \"Java\";",
      "        String s3 = new String(\"Java\");",
      "    }",
      "}"
    ],
    steps: [
      {
        line: 2,
        status: "Initializing main method.",
        stack: [{ name: "main()", vars: { args: "String[] (0 args)", s1: "null", s2: "null", s3: "null" }, active: true }],
        heap: [],
        pool: []
      },
      {
        line: 2,
        status: "Loading literal \"Java\". Pool is empty. Adding \"Java\" at address 0xaa01. Variable s1 references 0xaa01.",
        stack: [{ name: "main()", vars: { args: "String[] (0 args)", s1: "0xaa01", s2: "null", s3: "null" }, active: true }],
        heap: [],
        pool: [{ address: "0xaa01", value: "\"Java\"" }]
      },
      {
        line: 3,
        status: "Loading literal \"Java\". Literal already exists in pool at 0xaa01. Variable s2 assigned to same address 0xaa01. (s1 == s2 evaluates to true!)",
        stack: [{ name: "main()", vars: { args: "String[] (0 args)", s1: "0xaa01", s2: "0xaa01", s3: "null" }, active: true }],
        heap: [],
        pool: [{ address: "0xaa01", value: "\"Java\"" }]
      },
      {
        line: 4,
        status: "Instantiating 'new String()'. This forces creation of a new object block at Heap address 0x77bb. Object references pool address 0xaa01. Variable s3 references Heap block 0x77bb.",
        stack: [{ name: "main()", vars: { args: "String[] (0 args)", s1: "0xaa01", s2: "0xaa01", s3: "0x77bb" }, active: true }],
        heap: [{ address: "0x77bb", className: "String", fields: { value: "0xaa01 (\"Java\")" } }],
        pool: [{ address: "0xaa01", value: "\"Java\"" }]
      }
    ]
  },
  methodOverloading: {
    title: "Method Overloading Execution",
    code: [
      "public class Main {",
      "    public static void main(String[] args) {",
      "        Calculator calc = new Calculator();",
      "        calc.add(5, 10);",
      "    }",
      "}",
      "class Calculator {",
      "    int add(int a, int b) { return a + b; }",
      "    double add(double a, double b) { return a + b; }",
      "}"
    ],
    steps: [
      {
        line: 2,
        status: "Starting main method. Allocating Calculator object on Heap.",
        stack: [{ name: "main()", vars: { args: "String[] (0 args)", calc: "null" }, active: true }],
        heap: [],
        pool: []
      },
      {
        line: 2,
        status: "Calculator instantiated at Heap 0x5a21. calc reference variable set.",
        stack: [{ name: "main()", vars: { args: "String[] (0 args)", calc: "0x5a21" }, active: true }],
        heap: [{ address: "0x5a21", className: "Calculator", fields: {} }],
        pool: []
      },
      {
        line: 3,
        status: "Invoking calc.add(5, 10). Signature matches primitive int method add(int, int). Pushing new frame onto stack.",
        stack: [
          { name: "main()", vars: { args: "String[] (0 args)", calc: "0x5a21" }, active: false },
          { name: "add(int, int)", vars: { a: "5", b: "10", this: "0x5a21" }, active: true }
        ],
        heap: [{ address: "0x5a21", className: "Calculator", fields: {} }],
        pool: []
      },
      {
        line: 7,
        status: "Evaluating addition. Return sum: 15. Preparing to pop frame.",
        stack: [
          { name: "main()", vars: { args: "String[] (0 args)", calc: "0x5a21" }, active: false },
          { name: "add(int, int)", vars: { a: "5", b: "10", this: "0x5a21", "return": "15" }, active: true }
        ],
        heap: [{ address: "0x5a21", className: "Calculator", fields: {} }],
        pool: []
      },
      {
        line: 4,
        status: "Returned control to main thread. add(int, int) frame popped.",
        stack: [{ name: "main()", vars: { args: "String[] (0 args)", calc: "0x5a21" }, active: true }],
        heap: [{ address: "0x5a21", className: "Calculator", fields: {} }],
        pool: []
      }
    ]
  },
  thisReference: {
    title: "this Reference",
    code: [
      "public class Main {",
      "    public static void main(String[] args) {",
      "        Box b = new Box(15);",
      "    }",
      "}",
      "class Box {",
      "    int len;",
      "    Box(int len) {",
      "        this.len = len;",
      "        // 'this' distinguishes instance variable from arg",
      "    }",
      "}"
    ],
    steps: [
      {
        line: 2,
        status: "Initializing main method.",
        stack: [{ name: "main()", vars: { args: "String[] (0 args)", b: "null" }, active: true }],
        heap: [],
        pool: []
      },
      {
        line: 2,
        status: "Allocating Box block at Heap address 0x90c2. len initialized to 0.",
        stack: [{ name: "main()", vars: { args: "String[] (0 args)", b: "null" }, active: true }],
        heap: [{ address: "0x90c2", className: "Box", fields: { len: "0" } }],
        pool: []
      },
      {
        line: 7,
        status: "Pushing Constructor Box(int) onto Stack. local parameter 'len' = 15. 'this' reference = 0x90c2.",
        stack: [
          { name: "main()", vars: { args: "String[] (0 args)", b: "null" }, active: false },
          { name: "Box(int)", vars: { len: "15", this: "0x90c2" }, active: true }
        ],
        heap: [{ address: "0x90c2", className: "Box", fields: { len: "0" } }],
        pool: []
      },
      {
        line: 8,
        status: "Evaluating 'this.len = len'. Resolves 'this' reference to update field 'len' inside heap object 0x90c2 to 15.",
        stack: [
          { name: "main()", vars: { args: "String[] (0 args)", b: "null" }, active: false },
          { name: "Box(int)", vars: { len: "15", this: "0x90c2" }, active: true }
        ],
        heap: [{ address: "0x90c2", className: "Box", fields: { len: "15" } }],
        pool: []
      },
      {
        line: 3,
        status: "Constructor completes. Stack frame popped. local variable 'b' receives reference 0x90c2.",
        stack: [{ name: "main()", vars: { args: "String[] (0 args)", b: "0x90c2" }, active: true }],
        heap: [{ address: "0x90c2", className: "Box", fields: { len: "15" } }],
        pool: []
      }
    ]
  }
};

// --- CHAT SUGGESTIONS / RESPONSES DATA ---
const chatResponses = [
  {
    keywords: ["jvm", "architecture", "classloader", "compil", "bytecode"],
    reply: `
      <p>The <strong>Java Virtual Machine (JVM)</strong> is the engine that drives Java's platform independence. Its key areas include:</p>
      <ul>
        <li><strong>Class Loader:</strong> Reads the <code>.class</code> bytecode file and loads metadata into the Method Area.</li>
        <li><strong>JVM Memory Stack:</strong> Created for each thread. It allocates nested <strong>Stack Frames</strong> for every method execution containing local variables.</li>
        <li><strong>JVM Heap:</strong> Memory block shared by all threads where objects (instantiated via <code>new</code>) and instance fields are placed.</li>
        <li><strong>String Pool:</strong> A specialized sub-segment inside heap memory to cache string literal values and optimize speed.</li>
      </ul>
      <p>💡 <em>Tip: Open the <strong>JVM Memory Visualizer</strong> from the sidebar to inspect stack and heap interactions interactively!</em></p>
    `
  },
  {
    keywords: ["overload", "method signature", "overloaded"],
    reply: `
      <p><strong>Method Overloading</strong> occurs when multiple methods in the same class share a name but differ in parameter lists (different number of arguments, argument data types, or argument order).</p>
      <pre><code>class Printer {
    void print(String text) { System.out.println(text); }
    void print(int num) { System.out.println("Num: " + num); } // Overloaded
}</code></pre>
      <p>⚠️ <strong>Rule:</strong> Methods <em>cannot</em> be overloaded solely by changing their return type. Java resolved which method to call at compile time based on parameter signatures.</p>
    `
  },
  {
    keywords: ["string pool", "literal", "equals", "constant pool", "immutability"],
    reply: `
      <p>Java optimizes string operations via the <strong>String Constant Pool (SCP)</strong>:</p>
      <ul>
        <li>When you create a literal <code>String s = "hello"</code>, JVM checks if "hello" is in the pool. If yes, it reuse it. Otherwise it creates a pool entry.</li>
        <li>When you use <code>new String("hello")</code>, a brand new object is allocated in the general heap, disregarding pool reference reuse.</li>
      </ul>
      <p><strong>Comparison Operator vs equals():</strong></p>
      <ul>
        <li><code>s1 == s2</code> compares whether the variables point to the <strong>same address</strong>.</li>
        <li><code>s1.equals(s3)</code> compares whether variables share the <strong>same text content</strong>.</li>
      </ul>
    `
  },
  {
    keywords: ["oop", "principle", "abstraction", "encapsulation", "inheritance", "polymorphism"],
    reply: `
      <p>Java is built on 4 fundamental <strong>Object-Oriented Programming (OOP)</strong> pillars:</p>
      <ol>
        <li><strong>Encapsulation:</strong> Hiding variable attributes by making them <code>private</code> and offering access through <code>public</code> methods.</li>
        <li><strong>Abstraction:</strong> Exposing what an object does while hiding the complex execution details.</li>
        <li><strong>Inheritance:</strong> Allowing a class (child) to adopt properties of another class (parent) using the <code>extends</code> keyword.</li>
        <li><strong>Polymorphism:</strong> Allowing one name to perform multiple actions. Covered by overloading (static) and overriding (dynamic).</li>
      </ol>
    `
  },
  {
    keywords: ["array", "index", "multidimensional"],
    reply: `
      <p>An **array** is a container object holding elements of a uniform type. Declaring them creates a stack reference pointing to contiguous heap spaces:</p>
      <pre><code>int[] arr = new int[5]; // Allocates space for 5 values on Heap</code></pre>
      <p>Java supports multidimensional arrays, which are simply arrays containing references to other arrays (row/column structures).</p>
    `
  }
];

// --- QUIZ DATA ---
const quizQuestions = [
  {
    question: "Which memory region in the JVM is shared by all threads and holds instantiated objects?",
    options: ["Call Stack", "Java Heap", "Program Counter Register", "Local Variable Table"],
    correct: 1,
    explanation: "The Java Heap is a runtime data area from which memory for all class instances and arrays is allocated. It is shared by all threads."
  },
  {
    question: "What will be the output of comparing: String s1 = \"Hi\"; String s2 = new String(\"Hi\"); System.out.println(s1 == s2);",
    options: ["true", "false", "Compilation Error", "NullPointerException"],
    correct: 1,
    explanation: "s1 points to the String Constant Pool, while s2 points to a separate object in the regular heap. Therefore, they have different references, making '==' return false."
  },
  {
    question: "Which of the following is NOT a valid rule for Method Overloading?",
    options: [
      "Different number of parameters",
      "Different sequence of parameter types",
      "Different return type only, keeping parameters identical",
      "Different data types of parameters"
    ],
    correct: 2,
    explanation: "You cannot overload a method simply by changing its return type if the parameter list is identical. This causes a compiler ambiguity error."
  },
  {
    question: "What is the default value of local variables inside a method in Java?",
    options: ["0", "null", "No default value (must be initialized before use)", "dependant on compiler version"],
    correct: 2,
    explanation: "Local variables do not have default values in Java. They must be explicitly initialized before use, otherwise a compilation error occurs."
  },
  {
    question: "Which keyword is used to access the current object instance inside a method/constructor?",
    options: ["super", "this", "parent", "self"],
    correct: 1,
    explanation: "The 'this' keyword reference refers to the current object instance on which the method or constructor was called."
  }
];

// --- STATE MANAGER ---
let activePanel = "syllabus";
let currentSimPreset = "objectCreation";
let currentSimStep = 0;
let simIntervalId = null;
let currentQuizQuestion = 0;
let quizScore = 0;
let quizAnswered = false;

// --- INITIALIZER ---
document.addEventListener("DOMContentLoaded", () => {
  setupNavigation();
  renderSyllabus();
  loadSimPreset(currentSimPreset);
  setupPlayground();
  setupChat();
  loadQuizQuestion(0);
});

// --- ROUTER & NAVIGATION ---
function setupNavigation() {
  const navItems = document.querySelectorAll(".nav-item");
  navItems.forEach(item => {
    item.addEventListener("click", () => {
      // Toggle nav classes
      navItems.forEach(n => n.classList.remove("active"));
      item.classList.add("active");

      // Switch panels
      const targetPanel = item.getAttribute("data-panel");
      document.querySelectorAll(".panel").forEach(p => p.classList.remove("active"));
      document.getElementById(targetPanel).classList.add("active");
      
      activePanel = targetPanel;
      
      // Stop simulator autoplay if active tab changes
      if (activePanel !== "visualizer") {
        stopSimAutoplay();
      }
    });
  });
}

// --- SYLLABUS PANEL ENGINE ---
function renderSyllabus() {
  const listContainer = document.getElementById("syllabus-list");
  listContainer.innerHTML = "";

  syllabusTopics.forEach(topic => {
    const card = document.createElement("div");
    card.className = "glass-card syllabus-topic-card";
    card.id = `card-${topic.id}`;
    
    card.innerHTML = `
      <div class="topic-header" onclick="toggleTopicBody('${topic.id}')">
        <h3>
          <span class="topic-number">${topic.num}</span>
          ${topic.title}
        </h3>
        <svg id="arrow-${topic.id}" style="width:20px;height:20px;transform:rotate(0deg);transition:transform var(--transition-fast);" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7" />
        </svg>
      </div>
      <div class="topic-body" id="body-${topic.id}">
        <div class="topic-content-text">${topic.description}</div>
        <div>${topic.details}</div>
        
        <div class="code-snippet-container">
          <div class="code-header">
            <span class="code-lang">Java Snippet</span>
            <div class="code-actions">
              <button class="code-btn" onclick="sendCodeToPlayground(\`${topic.code.replace(/`/g, '\\`').replace(/\$/g, '\\$')}\`)">Load in Sandbox</button>
              <button class="code-btn" onclick="triggerVisualizerPreset('${topic.preset}')">Trace in JVM</button>
            </div>
          </div>
          <pre class="code-block">${escapeHtml(topic.code)}</pre>
        </div>
      </div>
    `;
    listContainer.appendChild(card);
  });
}

window.toggleTopicBody = function(id) {
  const body = document.getElementById(`body-${id}`);
  const arrow = document.getElementById(`arrow-${id}`);
  
  if (body.classList.contains("expanded")) {
    body.classList.remove("expanded");
    arrow.style.transform = "rotate(0deg)";
  } else {
    body.classList.add("expanded");
    arrow.style.transform = "rotate(180deg)";
  }
};

window.sendCodeToPlayground = function(code) {
  document.getElementById("code-editor").value = code;
  // Trigger navigation
  document.querySelector('[data-panel="playground"]').click();
  // Clear console output
  document.getElementById("console-screen").innerHTML = `<span class="console-info">Java snippet loaded successfully. Press 'Compile & Run' to execute.</span>`;
};

window.triggerVisualizerPreset = function(presetName) {
  loadSimPreset(presetName);
  document.querySelector('[data-panel="visualizer"]').click();
};

function escapeHtml(text) {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

// --- JVM SIMULATOR ENGINE ---
function loadSimPreset(presetName) {
  stopSimAutoplay();
  currentSimPreset = presetName;
  currentSimStep = 0;
  
  const presetData = visualizerPresets[presetName];
  
  // Highlight active preset button
  document.querySelectorAll(".preset-btn").forEach(btn => {
    if (btn.getAttribute("data-preset") === presetName) {
      btn.classList.add("active");
    } else {
      btn.classList.remove("active");
    }
  });
  
  // Load Code Editor overlay
  const codeOverlay = document.getElementById("visualizer-code-block");
  codeOverlay.innerHTML = "";
  presetData.code.forEach((lineText, idx) => {
    const lineDiv = document.createElement("div");
    lineDiv.className = "overlay-line";
    lineDiv.id = `sim-line-${idx}`;
    lineDiv.innerHTML = `
      <span class="line-num">${idx + 1}</span>
      <span class="line-text">${escapeHtml(lineText)}</span>
    `;
    codeOverlay.appendChild(lineDiv);
  });
  
  // Render step 0
  renderSimStep();
  
  // Setup event listeners
  document.getElementById("btn-sim-step").onclick = stepSimForward;
  document.getElementById("btn-sim-reset").onclick = () => loadSimPreset(presetName);
  document.getElementById("btn-sim-play").onclick = toggleSimAutoplay;
}

// Bind preset button events
document.querySelectorAll(".preset-btn").forEach(btn => {
  btn.addEventListener("click", () => {
    const preset = btn.getAttribute("data-preset");
    loadSimPreset(preset);
  });
});

function renderSimStep() {
  const presetData = visualizerPresets[currentSimPreset];
  const step = presetData.steps[currentSimStep];
  
  // Update badges
  document.getElementById("sim-status-badge").innerText = step.stack.length > 0 ? "RUNNING" : "TERMINATED";
  document.getElementById("sim-step-info").innerText = `Step ${currentSimStep + 1} of ${presetData.steps.length}`;
  
  // Highlight code line
  document.querySelectorAll(".overlay-line").forEach(line => line.classList.remove("current-line"));
  const lineToHighlight = document.getElementById(`sim-line-${step.line}`);
  if (lineToHighlight) {
    lineToHighlight.classList.add("current-line");
    lineToHighlight.scrollIntoView({ block: "nearest", behavior: "smooth" });
  }
  
  // Print execution step description
  const chatThread = document.getElementById("chat-thread"); // Check status updates in inspector
  
  // Render Stack Area
  const stackArea = document.getElementById("jvm-stack-area");
  stackArea.innerHTML = "";
  if (step.stack.length === 0) {
    stackArea.innerHTML = `<div class="console-info" style="text-align:center; padding: 20px;">Execution Terminated. Stack is empty.</div>`;
  } else {
    // Render top frame at top
    [...step.stack].reverse().forEach(frame => {
      const frameDiv = document.createElement("div");
      frameDiv.className = `jvm-frame ${frame.active ? 'active' : ''}`;
      
      let varsHtml = "";
      for (const [vName, vVal] of Object.entries(frame.vars)) {
        varsHtml += `
          <span class="var-name">${vName}:</span>
          <span class="var-value">${escapeHtml(vVal)}</span>
        `;
      }
      
      frameDiv.innerHTML = `
        <div class="frame-title">${frame.name} ${frame.active ? '(Active Frame)' : ''}</div>
        <div class="frame-vars">
          ${varsHtml}
        </div>
      `;
      stackArea.appendChild(frameDiv);
    });
  }
  
  // Render Heap Area
  const heapArea = document.getElementById("jvm-heap-area");
  heapArea.innerHTML = "";
  if (step.heap.length === 0) {
    heapArea.innerHTML = `<div class="console-info" style="text-align:center; padding: 20px;">Heap is empty. No objects allocated.</div>`;
  } else {
    step.heap.forEach(obj => {
      const objDiv = document.createElement("div");
      objDiv.className = "heap-object";
      
      let fieldsHtml = "";
      for (const [fName, fVal] of Object.entries(obj.fields)) {
        fieldsHtml += `
          <div style="display:flex; justify-content:space-between; font-size: 0.75rem; font-family: 'JetBrains Mono', monospace;">
            <span style="color:var(--accent-purple);">${fName}:</span>
            <span style="color:var(--text-primary);">${escapeHtml(fVal)}</span>
          </div>
        `;
      }
      
      objDiv.innerHTML = `
        <div class="object-header">
          <span class="object-class">${obj.className}</span>
          <span class="object-address">${obj.address}</span>
        </div>
        <div class="object-fields">
          ${fieldsHtml || '<span style="color:var(--text-muted); font-size:0.75rem;">(No fields)</span>'}
        </div>
      `;
      heapArea.appendChild(objDiv);
    });
  }
  
  // Render Pool Area
  const poolArea = document.getElementById("jvm-pool-area");
  poolArea.innerHTML = "";
  if (step.pool.length === 0) {
    poolArea.innerHTML = `<div class="console-info" style="text-align:center; padding: 12px;">String pool is empty.</div>`;
  } else {
    let poolHtml = "";
    step.pool.forEach(entry => {
      poolHtml += `
        <div class="pool-entry">
          <span class="pool-text">${escapeHtml(entry.value)}</span>
          <span class="pool-address">${entry.address}</span>
        </div>
      `;
    });
    poolArea.innerHTML = `
      <div class="string-pool-block">
        <div class="string-pool-title">String Constant Pool Table</div>
        <div class="pool-entries">
          ${poolHtml}
        </div>
      </div>
    `;
  }
  
  // Update simulator status text in the main card
  let statusBanner = document.getElementById("sim-status-banner");
  if (!statusBanner) {
    statusBanner = document.createElement("div");
    statusBanner.id = "sim-status-banner";
    statusBanner.style.padding = "10px 16px";
    statusBanner.style.background = "rgba(0, 242, 254, 0.05)";
    statusBanner.style.border = "1px solid var(--glass-border)";
    statusBanner.style.borderRadius = "8px";
    statusBanner.style.fontSize = "0.9rem";
    statusBanner.style.color = "var(--text-primary)";
    statusBanner.style.marginTop = "12px";
    document.querySelector(".sim-workspace").insertBefore(statusBanner, document.querySelector(".sim-visual-grid"));
  }
  statusBanner.innerHTML = `🏁 <strong>Execution Step Log:</strong> ${step.status}`;
}

function stepSimForward() {
  const presetData = visualizerPresets[currentSimPreset];
  if (currentSimStep < presetData.steps.length - 1) {
    currentSimStep++;
    renderSimStep();
  } else {
    stopSimAutoplay();
    alert("Preset program execution complete. Press Reset to run again.");
  }
}

function toggleSimAutoplay() {
  const playBtn = document.getElementById("btn-sim-play");
  if (simIntervalId) {
    stopSimAutoplay();
  } else {
    playBtn.innerHTML = `
      <svg style="width:16px;height:16px;" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 9v6m4-6v6m7-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
      Pause
    `;
    playBtn.classList.remove("btn-success");
    playBtn.style.background = "var(--accent-purple)";
    
    simIntervalId = setInterval(() => {
      const presetData = visualizerPresets[currentSimPreset];
      if (currentSimStep < presetData.steps.length - 1) {
        stepSimForward();
      } else {
        stopSimAutoplay();
      }
    }, 1800);
  }
}

function stopSimAutoplay() {
  if (simIntervalId) {
    clearInterval(simIntervalId);
    simIntervalId = null;
  }
  const playBtn = document.getElementById("btn-sim-play");
  if (playBtn) {
    playBtn.innerHTML = `
      <svg style="width:16px;height:16px;" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" /></svg>
      Play Auto
    `;
    playBtn.classList.add("btn-success");
    playBtn.style.background = "";
  }
}

// --- SANDBOX COMPILER/INTERPRETER SIMULATOR ---
function setupPlayground() {
  const runBtn = document.getElementById("btn-run-code");
  const clearBtn = document.getElementById("btn-clear-code");
  const clearConsoleBtn = document.getElementById("btn-clear-console");
  const consoleScreen = document.getElementById("console-screen");
  
  clearBtn.addEventListener("click", () => {
    document.getElementById("code-editor").value = "";
  });
  
  clearConsoleBtn.addEventListener("click", () => {
    consoleScreen.innerHTML = `<span class="console-info">Console cleared.</span>`;
  });
  
  runBtn.addEventListener("click", () => {
    const rawCode = document.getElementById("code-editor").value;
    consoleScreen.innerHTML = `<span class="console-info">Compiling Main.java...</span>\n`;
    
    setTimeout(() => {
      simulateCodeExecution(rawCode);
    }, 400);
  });
}

function simulateCodeExecution(code) {
  const consoleScreen = document.getElementById("console-screen");
  
  // Basic Syntax Verification (Simulating compiler checks)
  if (!code.includes("class ")) {
    consoleScreen.innerHTML += `<span class="console-error">Main.java:1: error: class, interface, or enum expected</span>`;
    return;
  }
  if (!code.includes("void main")) {
    consoleScreen.innerHTML += `<span class="console-error">Error: Main method not found in class, please define the main method as:\n   public static void main(String[] args)</span>`;
    return;
  }
  
  // Count unclosed braces/parentheses
  const openBraces = (code.match(/\{/g) || []).length;
  const closeBraces = (code.match(/\}/g) || []).length;
  if (openBraces !== closeBraces) {
    consoleScreen.innerHTML += `<span class="console-error">Main.java: error: reached end of file while parsing (unmatched curly braces)</span>`;
    return;
  }
  
  // Extract body of main method
  const mainRegex = /void\s+main\s*\(\s*String\s*\[\s*\]\s*args\s*\)\s*\{([\s\S]*)\}\s*\}/;
  const match = code.match(mainRegex);
  
  let mainBody = "";
  if (match && match[1]) {
    mainBody = match[1];
  } else {
    // Fallback if formatting differs slightly
    const braceIdx = code.indexOf("{", code.indexOf("void main"));
    if (braceIdx !== -1) {
      let depth = 1;
      let i = braceIdx + 1;
      while (i < code.length && depth > 0) {
        if (code[i] === "{") depth++;
        else if (code[i] === "}") depth--;
        if (depth > 0) mainBody += code[i];
        i++;
      }
    }
  }
  
  if (!mainBody || mainBody.trim() === "") {
    consoleScreen.innerHTML += `<span class="console-info">Compilation successful.\nExecution finished with exit code 0 (No statements inside main).</span>`;
    return;
  }
  
  // Clean statements
  const statements = mainBody.split(";").map(s => s.trim()).filter(s => s !== "");
  
  // State variables for dynamic evaluations
  const variables = {};
  let consoleBuffer = "";
  let compileError = false;
  
  // Simple parser loop
  for (let idx = 0; idx < statements.length; idx++) {
    const stmt = statements[idx];
    
    // Ignore comments
    if (stmt.startsWith("//") || stmt.startsWith("/*")) {
      continue;
    }
    
    // Print Matcher: System.out.println(...)
    const printMatch = stmt.match(/System\.out\.println\s*\(([\s\S]*)\)/);
    if (printMatch) {
      const expr = printMatch[1].trim();
      try {
        const evaluated = evaluateExpression(expr, variables);
        consoleBuffer += evaluated + "\n";
      } catch (err) {
        consoleScreen.innerHTML += `<span class="console-error">Main.java: error: cannot resolve symbol inside println (${escapeHtml(expr)})</span>`;
        compileError = true;
        break;
      }
      continue;
    }
    
    // Simple Loop Matcher: for (int i = 0; i < 3; i++) { body }
    const forLoopMatch = stmt.match(/for\s*\(\s*int\s+(\w+)\s*=\s*(\d+)\s*;\s*\1\s*<\s*(\d+)\s*;\s*\1\+\+\s*\)\s*\{([\s\S]*)\}/);
    if (forLoopMatch) {
      const loopVar = forLoopMatch[1];
      const startVal = parseInt(forLoopMatch[2]);
      const endVal = parseInt(forLoopMatch[3]);
      const loopBody = forLoopMatch[4];
      
      const innerStmts = loopBody.split(";").map(s => s.trim()).filter(s => s !== "");
      
      for (let lVal = startVal; lVal < endVal; lVal++) {
        variables[loopVar] = lVal;
        
        for (let innerS of innerStmts) {
          if (innerS.startsWith("System.out.println")) {
            const innerPrint = innerS.match(/System\.out\.println\s*\(([\s\S]*)\)/);
            if (innerPrint) {
              consoleBuffer += evaluateExpression(innerPrint[1], variables) + "\n";
            }
          } else {
            // Check variable reassignment inside loop
            parseAssignment(innerS, variables);
          }
        }
      }
      
      // Remove loop variable scope
      delete variables[loopVar];
      continue;
    }
    
    // Variable Declaration Matcher: int x = 10; double price = 9.9; String s = "abc"; boolean b = true;
    const varDeclMatch = stmt.match(/^(int|double|String|boolean)\s+(\w+)\s*=\s*([\s\S]*)$/);
    if (varDeclMatch) {
      const type = varDeclMatch[1];
      const name = varDeclMatch[2];
      const valExpr = varDeclMatch[3];
      
      try {
        const val = evaluateExpression(valExpr, variables);
        variables[name] = val;
      } catch (err) {
        consoleScreen.innerHTML += `<span class="console-error">Main.java: error: incompatible types or unresolvable expression for variable ${name}</span>`;
        compileError = true;
        break;
      }
      continue;
    }
    
    // Reassignment Matcher: x = x + 5;
    if (parseAssignment(stmt, variables)) {
      continue;
    }
    
    // Unrecognized instruction
    consoleScreen.innerHTML += `<span class="console-error">Main.java: error: not a statement: '${escapeHtml(stmt)}'</span>`;
    compileError = true;
    break;
  }
  
  if (!compileError) {
    consoleScreen.innerHTML += `<span style="color: #6ee7b7;">Compilation successful. Running...</span>\n\n`;
    consoleScreen.innerHTML += consoleBuffer;
    consoleScreen.innerHTML += `\n<span class="console-info">Execution finished with exit code 0</span>`;
  }
}

function parseAssignment(stmt, variables) {
  const reassignMatch = stmt.match(/^(\w+)\s*=\s*([\s\S]*)$/);
  if (reassignMatch) {
    const name = reassignMatch[1];
    const valExpr = reassignMatch[2];
    
    if (variables[name] !== undefined) {
      variables[name] = evaluateExpression(valExpr, variables);
      return true;
    }
  }
  return false;
}

function evaluateExpression(expr, variables) {
  // Strip quotes for direct string literal
  if (expr.startsWith('"') && expr.endsWith('"') && (expr.match(/"/g) || []).length === 2) {
    return expr.slice(1, -1);
  }
  
  // Strip single quotes for char literal
  if (expr.startsWith("'") && expr.endsWith("'") && expr.length === 3) {
    return expr.charAt(1);
  }
  
  // Check primitive boolean
  if (expr === "true") return true;
  if (expr === "false") return false;
  
  // If it's a number literal
  if (!isNaN(expr)) {
    return Number(expr);
  }
  
  // Resolve variable concatenation or arithmetic
  // e.g. "Value is: " + x
  if (expr.includes("+")) {
    const parts = expr.split("+").map(p => p.trim());
    let result = "";
    let isNumericSum = true;
    
    const evaluatedParts = parts.map(part => {
      if (part.startsWith('"') && part.endsWith('"')) {
        isNumericSum = false;
        return part.slice(1, -1);
      }
      if (variables[part] !== undefined) {
        if (typeof variables[part] === "string") {
          isNumericSum = false;
        }
        return variables[part];
      }
      if (!isNaN(part)) {
        return Number(part);
      }
      throw new Error("Cannot resolve variable: " + part);
    });
    
    if (isNumericSum && evaluatedParts.length > 0) {
      return evaluatedParts.reduce((a, b) => a + b, 0);
    } else {
      return evaluatedParts.join("");
    }
  }
  
  // Check if it's just a single variable reference
  if (variables[expr] !== undefined) {
    return variables[expr];
  }
  
  throw new Error("Unable to parse expression: " + expr);
}

// --- INTERACTIVE AI CHAT TUTOR ENGINE ---
function setupChat() {
  const sendBtn = document.getElementById("btn-send-chat");
  const chatInput = document.getElementById("chat-input-box");
  
  sendBtn.addEventListener("click", () => {
    handleChatSubmit();
  });
  
  chatInput.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
      handleChatSubmit();
    }
  });
  
  // Suggestion Cards binding
  document.querySelectorAll(".suggestion-card").forEach(card => {
    card.addEventListener("click", () => {
      const prompt = card.getAttribute("data-prompt");
      chatInput.value = prompt;
      handleChatSubmit();
    });
  });
}

function handleChatSubmit() {
  const chatInput = document.getElementById("chat-input-box");
  const promptText = chatInput.value.trim();
  if (promptText === "") return;
  
  // Render Student Message
  appendChatMessage(promptText, "student");
  chatInput.value = "";
  
  // Loading bubble
  const thread = document.getElementById("chat-thread");
  const loadingDiv = document.createElement("div");
  loadingDiv.className = "chat-msg tutor";
  loadingDiv.id = "chat-loading-bubble";
  loadingDiv.innerHTML = `
    <div class="avatar tutor-avatar">A</div>
    <div class="msg-bubble" style="opacity: 0.6;">Thinking...</div>
  `;
  thread.appendChild(loadingDiv);
  thread.scrollTop = thread.scrollHeight;
  
  // Delay simulated response for realism
  setTimeout(() => {
    const loadingBubble = document.getElementById("chat-loading-bubble");
    if (loadingBubble) {
      loadingBubble.remove();
    }
    
    const reply = searchTutorReply(promptText);
    appendChatMessage(reply, "tutor");
  }, 800);
}

function appendChatMessage(content, sender) {
  const thread = document.getElementById("chat-thread");
  const msgDiv = document.createElement("div");
  msgDiv.className = `chat-msg ${sender}`;
  
  const initials = sender === "tutor" ? "A" : "U";
  
  msgDiv.innerHTML = `
    <div class="avatar ${sender}-avatar">${initials}</div>
    <div class="msg-bubble">${content}</div>
  `;
  
  thread.appendChild(msgDiv);
  thread.scrollTop = thread.scrollHeight;
}

function searchTutorReply(prompt) {
  const cleaned = prompt.toLowerCase();
  
  // Find matching pre-programmed reply
  for (const resp of chatResponses) {
    const matched = resp.keywords.some(keyword => cleaned.includes(keyword));
    if (matched) {
      return resp.reply;
    }
  }
  
  // Generic fallback chatbot reply
  return `
    <p>That's an interesting question about Java UNIT-I!</p>
    <p>To help you, here are the topics you can ask me about:</p>
    <ul>
      <li><strong>JVM Architecture</strong> (Garbage collector, Class Loader, stack vs heap)</li>
      <li><strong>String Constant Pool</strong> (referencing strings, == vs equals)</li>
      <li><strong>OOP Principles</strong> (Abstraction, encapsulation, overloading)</li>
      <li><strong>Arrays & Loops</strong> (int arrays, for/while control logic)</li>
    </ul>
    <p>Or write code directly inside the <strong>Code Sandbox</strong> to see how statements compile!</p>
  `;
}

// --- ASSESSMENT QUIZ ENGINE ---
function loadQuizQuestion(index) {
  quizAnswered = false;
  const qData = quizQuestions[index];
  const container = document.getElementById("quiz-main-card");
  
  let optionsHtml = "";
  qData.options.forEach((opt, idx) => {
    optionsHtml += `
      <button class="option-btn" id="opt-btn-${idx}" onclick="selectQuizOption(${idx})">
        ${escapeHtml(opt)}
      </button>
    `;
  });
  
  container.innerHTML = `
    <div class="quiz-header">
      <span class="quiz-progress">Question ${index + 1} of ${quizQuestions.length}</span>
      <span class="quiz-score-badge">Score: ${quizScore}/${quizQuestions.length}</span>
    </div>
    <div class="quiz-question">${escapeHtml(qData.question)}</div>
    <div class="quiz-options" id="options-box">
      ${optionsHtml}
    </div>
    <div id="explanation-container"></div>
    <div class="quiz-actions">
      <button class="btn btn-primary" id="btn-next-question" style="display:none;" onclick="nextQuizQuestion()">Next Question</button>
    </div>
  `;
}

window.selectQuizOption = function(optionIndex) {
  if (quizAnswered) return;
  quizAnswered = true;
  
  const qData = quizQuestions[currentQuizQuestion];
  const optionsBox = document.getElementById("options-box");
  const selectedBtn = document.getElementById(`opt-btn-${optionIndex}`);
  const correctBtn = document.getElementById(`opt-btn-${qData.correct}`);
  
  if (optionIndex === qData.correct) {
    selectedBtn.classList.add("correct");
    quizScore++;
    // Update score badge in header
    document.querySelector(".quiz-score-badge").innerText = `Score: ${quizScore}/${quizQuestions.length}`;
  } else {
    selectedBtn.classList.add("incorrect");
    correctBtn.classList.add("correct");
  }
  
  // Render explanation block
  const explanationBox = document.getElementById("explanation-container");
  explanationBox.innerHTML = `
    <div class="quiz-explanation">
      <div class="explanation-title">${optionIndex === qData.correct ? '🎉 Correct Answer!' : '❌ Incorrect'}</div>
      <p style="color:var(--text-secondary);">${escapeHtml(qData.explanation)}</p>
    </div>
  `;
  
  // Show next button
  document.getElementById("btn-next-question").style.display = "block";
};

window.nextQuizQuestion = function() {
  if (currentQuizQuestion < quizQuestions.length - 1) {
    currentQuizQuestion++;
    loadQuizQuestion(currentQuizQuestion);
  } else {
    // Final score screen
    const container = document.getElementById("quiz-main-card");
    const percent = Math.round((quizScore / quizQuestions.length) * 100);
    container.innerHTML = `
      <div style="text-align:center; padding: 40px 20px;">
        <h3 style="font-size: 1.8rem; margin-bottom: 12px; color: var(--accent-cyan);">Quiz Completed!</h3>
        <p style="font-size:1.1rem; color: var(--text-secondary); margin-bottom: 24px;">Your final score is: <strong>${quizScore}</strong> out of <strong>${quizQuestions.length}</strong> (${percent}%)</p>
        
        <div style="width: 120px; height: 120px; border-radius: 50%; border: 6px solid ${percent >= 70 ? 'var(--success)' : 'var(--warning)'}; display:flex; align-items:center; justify-content:center; margin: 0 auto 32px auto; font-size: 1.5rem; font-weight:700;">
          ${percent}%
        </div>
        
        <button class="btn btn-primary" onclick="restartQuiz()" style="margin: 0 auto;">Restart Assessment</button>
      </div>
    `;
  }
};

window.restartQuiz = function() {
  currentQuizQuestion = 0;
  quizScore = 0;
  loadQuizQuestion(0);
};

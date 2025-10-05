// data/content.tsx - Lesson Content Data

import React from "react";

export interface Lesson {
  id: string;
  title: string;
  description: string;
  category: string;
  difficulty: "beginner" | "intermediate" | "advanced";
  preview: React.ReactNode;
  code: string;
  solution: string;
  explanation: string;
  color: string;
}

export interface Category {
  id: string;
  name: string;
  color: string;
}

export const categories: Category[] = [
  { id: "basics", name: "Basics", color: "blue" },
  { id: "intermediate", name: "Intermediate", color: "purple" },
  { id: "advanced", name: "Advanced", color: "pink" },
];

export const lessons: Lesson[] = [
  // Beginner Level
  {
    id: "types-basic",
    title: "Primitive Types",
    description: "Basic types like boolean, number, string",
    category: "basics",
    difficulty: "beginner",
    color: "from-blue-400 to-cyan-500",
    preview: (
      <div className="flex flex-col gap-2 text-xs text-white">
        <div className="bg-blue-500 px-2 py-1 rounded">string</div>
        <div className="bg-green-500 px-2 py-1 rounded">number</div>
        <div className="bg-purple-500 px-2 py-1 rounded">boolean</div>
      </div>
    ),
    code: `// Add type annotations to primitive types
const isReady = false;
const age = 25;
const fullName = "John Doe";

console.log(\`\${fullName} is \${age} years old\`);`,
    solution: `const isReady: boolean = false;
const age: number = 25;
const fullName: string = "John Doe";

console.log(\`\${fullName} is \${age} years old\`);`,
    explanation:
      "TypeScript's basic types include boolean, number, and string. You can explicitly specify types by adding `: type` after the variable name.",
  },
  {
    id: "type-alias",
    title: "Type Aliases",
    description: "Give a new name to existing types",
    category: "basics",
    difficulty: "beginner",
    color: "from-green-400 to-teal-500",
    preview: (
      <div className="text-white text-xs bg-gray-800 p-2 rounded">
        <div>type StringOrNumber =</div>
        <div className="ml-4">string | number</div>
      </div>
    ),
    code: `// Define a type alias
// type StringOrNumber = define type here

let value: StringOrNumber;
value = "hello";
value = 123;

console.log(value);`,
    solution: `type StringOrNumber = string | number;

let value: StringOrNumber;
value = "hello";
value = 123;

console.log(value);`,
    explanation:
      "Type aliases use the `type` keyword to give a new name to existing types. They help simplify complex types and improve code readability.",
  },
  {
    id: "array-types",
    title: "Array Types",
    description: "Array literals and type annotations",
    category: "basics",
    difficulty: "beginner",
    color: "from-purple-400 to-pink-500",
    preview: (
      <div className="flex flex-col gap-1">
        <div className="h-6 bg-purple-500 rounded flex items-center justify-center text-white text-xs">
          number[]
        </div>
        <div className="h-6 bg-pink-500 rounded flex items-center justify-center text-white text-xs">
          Array&lt;string&gt;
        </div>
      </div>
    ),
    code: `// Add type annotations to arrays
const numbers = [1, 2, 3];
const colors = ["red", "green", "blue"];

console.log(colors[0]);
colors[1] = "yellow";
console.log(colors);`,
    solution: `const numbers: number[] = [1, 2, 3];
const colors: Array<string> = ["red", "green", "blue"];

console.log(colors[0]);
colors[1] = "yellow";
console.log(colors);`,
    explanation:
      "Array type annotations are written as `type[]` or `Array<type>`. This ensures all elements in the array are of the same type.",
  },
  {
    id: "tuple-types",
    title: "Tuple Types",
    description: "Arrays with fixed length and element types",
    category: "basics",
    difficulty: "beginner",
    color: "from-orange-400 to-red-500",
    preview: (
      <div className="text-white text-xs bg-gray-800 p-2 rounded">
        <div>let tuple:</div>
        <div className="ml-4">[string, number]</div>
      </div>
    ),
    code: `// Define a tuple type
let tuple; // Add type here
tuple = ["hello", 10];

console.log(tuple[0]);
console.log(tuple[1]);`,
    solution: `let tuple: [string, number];
tuple = ["hello", 10];

console.log(tuple[0]);
console.log(tuple[1]);`,
    explanation:
      "Tuple types fix the length and type of each element in an array. They are defined as `[type1, type2, ...]`, with each index having a specific type.",
  },
  {
    id: "object-types",
    title: "Object Types",
    description: "Object literals and type annotations",
    category: "basics",
    difficulty: "beginner",
    color: "from-indigo-400 to-blue-500",
    preview: (
      <div className="text-white text-xs bg-gray-800 p-2 rounded">
        <div>&#123; name: string;</div>
        <div className="ml-2">age: number &#125;</div>
      </div>
    ),
    code: `// Add type annotation to the object
let person;
person = { 
  name: "John", 
  age: 20 
};

console.log(person.name);`,
    solution: `let person: { name: string; age: number };
person = { 
  name: "John", 
  age: 20 
};

console.log(person.name);`,
    explanation:
      "Object type annotations are written as `{ property1: type1, property2: type2, ... }`. This clearly defines the structure an object should have.",
  },
  {
    id: "optional-properties",
    title: "Optional Properties",
    description: "Define properties that can be omitted",
    category: "basics",
    difficulty: "beginner",
    color: "from-yellow-400 to-orange-500",
    preview: (
      <div className="text-white text-xs bg-gray-800 p-2 rounded">
        <div>&#123; name: string;</div>
        <div className="ml-2">age?: number &#125;</div>
      </div>
    ),
    code: `// Use optional properties
let obj: { name: string; age: number };
obj = { name: "John" };

console.log(obj.name);`,
    solution: `let obj: { name: string; age?: number };
obj = { name: "John" };

console.log(obj.name);`,
    explanation:
      "Adding `?` after a property name makes it optional. Optional properties are treated as a union type with `undefined`.",
  },
  {
    id: "readonly-properties",
    title: "Readonly Properties",
    description: "Read-only properties",
    category: "basics",
    difficulty: "beginner",
    color: "from-teal-400 to-cyan-500",
    preview: (
      <div className="text-white text-xs bg-gray-800 p-2 rounded">
        <div>&#123; readonly name: string;</div>
        <div className="ml-2">age: number &#125;</div>
      </div>
    ),
    code: `// Define a readonly property
let obj: { name: string; age: number };
obj = { name: "John", age: 20 };
obj.name = "Tom";

console.log(obj.name);`,
    solution: `let obj: { readonly name: string; age: number };
obj = { name: "John", age: 20 };
// obj.name = "Tom"; // Error: Cannot modify readonly property

console.log(obj.name);`,
    explanation:
      "Properties marked with `readonly` are read-only and cannot be changed once set. This is useful for ensuring immutability.",
  },

  // Intermediate Level
  {
    id: "union-types",
    title: "Union Types",
    description: "Express one of multiple types",
    category: "intermediate",
    difficulty: "intermediate",
    color: "from-pink-400 to-rose-500",
    preview: (
      <div className="text-white text-xs">
        <div className="flex items-center gap-2">
          <div className="bg-blue-500 px-2 py-1 rounded">string</div>
          <span>|</span>
          <div className="bg-green-500 px-2 py-1 rounded">number</div>
        </div>
      </div>
    ),
    code: `// Use union types
let value;
value = Math.random() < 0.5 ? "Hello" : 100;

if (typeof value === "string") {
  console.log(value.toUpperCase());
} else {
  console.log(value * 3);
}`,
    solution: `let value: string | number;
value = Math.random() < 0.5 ? "Hello" : 100;

if (typeof value === "string") {
  console.log(value.toUpperCase());
} else {
  console.log(value * 3);
}`,
    explanation:
      "Union types combine multiple types using `|` like `type1 | type2`. This allows you to create flexible functions that accept one of several types.",
  },
  {
    id: "intersection-types",
    title: "Intersection Types",
    description: "Combine multiple types into one",
    category: "intermediate",
    difficulty: "intermediate",
    color: "from-violet-400 to-purple-500",
    preview: (
      <div className="text-white text-xs">
        <div className="flex items-center gap-2">
          <div className="bg-blue-500 px-2 py-1 rounded">Type1</div>
          <span>&</span>
          <div className="bg-purple-500 px-2 py-1 rounded">Type2</div>
        </div>
      </div>
    ),
    code: `// Define an intersection type
type Octopus = { swims: boolean };
type Cat = { nightVision: boolean };
// type Octocat = define type here

const octocat: Octocat = { 
  swims: true, 
  nightVision: true 
};

console.log(octocat);`,
    solution: `type Octopus = { swims: boolean };
type Cat = { nightVision: boolean };
type Octocat = Octopus & Cat;

const octocat: Octocat = { 
  swims: true, 
  nightVision: true 
};

console.log(octocat);`,
    explanation:
      "Intersection types combine multiple types using `type1 & type2`. The resulting type has all properties and methods from all combined types.",
  },
  {
    id: "type-guards",
    title: "Type Guards and Narrowing",
    description: "Narrow types with conditional branching",
    category: "intermediate",
    difficulty: "intermediate",
    color: "from-emerald-400 to-green-500",
    preview: (
      <div className="text-white text-xs bg-gray-800 p-2 rounded">
        <div>if (typeof x === "string") &#123;</div>
        <div className="ml-4">// x is string</div>
        <div>&#125;</div>
      </div>
    ),
    code: `// Use type guards to narrow types
function printValue(value: string | number) {
  console.log(value);
}

printValue("hello");
printValue(123);`,
    solution: `function printValue(value: string | number) {
  if (typeof value === "string") {
    console.log("String: " + value.toUpperCase());
  } else {
    console.log("Number: " + value.toFixed(2));
  }
}

printValue("hello");
printValue(123);`,
    explanation:
      "Conditional branching with the `typeof` operator automatically narrows the type within that branch. This is called control flow analysis and type narrowing with type guards.",
  },
  {
    id: "function-types",
    title: "Function Type Annotations",
    description: "Define parameter and return types",
    category: "intermediate",
    difficulty: "intermediate",
    color: "from-cyan-400 to-blue-500",
    preview: (
      <div className="text-white text-xs bg-gray-800 p-2 rounded">
        <div>const greet =</div>
        <div className="ml-4">(name: string): string =&gt; &#123;...&#125;</div>
      </div>
    ),
    code: `// Add type annotations to the function
const greet = (name) => {
  return \`Hello \${name}\`;
};

console.log(greet("John"));`,
    solution: `const greet = (name: string): string => {
  return \`Hello \${name}\`;
};

console.log(greet("John"));`,
    explanation:
      "Function parameters use `: type` and return values use `: return_type` to specify types. This clarifies how the function should be used.",
  },

  // Advanced Level
  {
    id: "generics-basic",
    title: "Introduction to Generics",
    description: "Abstract types for better reusability",
    category: "advanced",
    difficulty: "advanced",
    color: "from-fuchsia-400 to-pink-500",
    preview: (
      <div className="text-white text-xs bg-gray-800 p-2 rounded">
        <div>function identity&lt;T&gt;(arg: T): T &#123;</div>
        <div className="ml-4">return arg;</div>
        <div>&#125;</div>
      </div>
    ),
    code: `// Use generics
function identity(arg) {
  return arg;
}

const num = identity(42);
const str = identity("hello");

console.log(num, str);`,
    solution: `function identity<T>(arg: T): T {
  return arg;
}

const num = identity(42);
const str = identity("hello");

console.log(num, str);`,
    explanation:
      "Generics use type parameters like `<T>` to abstract the types handled by functions or classes. This enables writing highly reusable code.",
  },
  {
    id: "utility-types-partial",
    title: "Partial Utility Type",
    description: "Make all properties optional",
    category: "advanced",
    difficulty: "advanced",
    color: "from-rose-400 to-red-500",
    preview: (
      <div className="text-white text-xs flex flex-col gap-1">
        <div className="bg-pink-500 px-2 py-1 rounded">Partial&lt;T&gt;</div>
      </div>
    ),
    code: `interface User {
  id: number;
  name: string;
  email: string;
}

// Use Partial
function updateUser(id: number, updates) {
  console.log(\`Updating user \${id}\`);
}

updateUser(1, { name: "Alice" });`,
    solution: `interface User {
  id: number;
  name: string;
  email: string;
}

function updateUser(id: number, updates: Partial<User>) {
  console.log(\`Updating user \${id}\`, updates);
}

updateUser(1, { name: "Alice" });`,
    explanation:
      "`Partial<T>` is a utility type that makes all properties of a type optional. It's useful for functions that update only part of an object.",
  },
  {
    id: "utility-types-pick",
    title: "Pick Utility Type",
    description: "Extract only specific properties",
    category: "advanced",
    difficulty: "advanced",
    color: "from-amber-400 to-orange-500",
    preview: (
      <div className="text-white text-xs flex flex-col gap-1">
        <div className="bg-orange-500 px-2 py-1 rounded">Pick&lt;T, K&gt;</div>
      </div>
    ),
    code: `type Person = {
  name: string;
  age: number;
  address: string;
};

// Use Pick to create a type with only name and age
type PersonNameAndAge = Person;

const person: PersonNameAndAge = {
  name: "John",
  age: 30
};

console.log(person);`,
    solution: `type Person = {
  name: string;
  age: number;
  address: string;
};

type PersonNameAndAge = Pick<Person, "name" | "age">;

const person: PersonNameAndAge = {
  name: "John",
  age: 30
};

console.log(person);`,
    explanation:
      "`Pick<T, K>` extracts only specific properties from an object type to create a new type. It allows you to concisely define types with only the properties you need.",
  },
  {
    id: "keyof-operator",
    title: "keyof Type Operator",
    description: "Get object keys as a type",
    category: "advanced",
    difficulty: "advanced",
    color: "from-lime-400 to-green-500",
    preview: (
      <div className="text-white text-xs bg-gray-800 p-2 rounded">
        <div>type Key = keyof Point</div>
        <div className="text-gray-400 text-xs mt-1">// "x" | "y"</div>
      </div>
    ),
    code: `type Point = {
  x: number;
  y: number;
};

// Use keyof to get the key type
type Key = Point;

const key1: Key = "x";
const key2: Key = "y";

console.log(key1, key2);`,
    solution: `type Point = {
  x: number;
  y: number;
};

type Key = keyof Point;

const key1: Key = "x";
const key2: Key = "y";

console.log(key1, key2);`,
    explanation:
      "The `keyof` operator gets all keys of an object type as a union of string literals. `keyof Point` becomes `'x' | 'y'`.",
  },
];

# JavaScript Beginner Notes for Programming Questions

## What is JavaScript?

JavaScript is a programming language used to:

* Build websites
* Create web applications
* Develop servers using Node.js
* Solve coding interview questions

JavaScript is:

* Interpreted
* Dynamically Typed
* Object-Oriented
* High-Level

---

# Important Definitions

## Variable

A variable is a container used to store data.

```javascript
let age = 20;
```

Here:

* `age` = variable name
* `20` = value stored

---

## Data Type

A data type tells JavaScript what kind of value is stored.

Examples:

```javascript
let age = 20;          // Number
let name = "Arun";     // String
let passed = true;     // Boolean
```

---

## Scope

Scope determines where a variable can be accessed.

Example:

```javascript
if(true){
    let age = 20;
}

console.log(age);
```

Output:

```text
ReferenceError
```

Because `age` only exists inside the block.

---

## Block

Anything inside curly braces is called a block.

```javascript
{
    console.log("Inside block");
}
```

Examples:

* if block
* for loop block
* function block

---

## Function

A reusable block of code.

```javascript
function greet(){
    console.log("Hello");
}
```

Call it:

```javascript
greet();
```

---

## Parameter

Input given to a function.

```javascript
function add(a,b){
    return a+b;
}
```

`a` and `b` are parameters.

---

## Argument

Actual values passed to a function.

```javascript
add(5,3);
```

`5` and `3` are arguments.

---

## Return

Sends a value back from a function.

```javascript
function square(n){
    return n*n;
}
```

---

## Hoisting

Hoisting is JavaScript's behavior of moving declarations to the top before execution.

Example:

```javascript
console.log(x);

var x = 10;
```

JavaScript internally treats it like:

```javascript
var x;

console.log(x);

x = 10;
```

Output:

```text
undefined
```

This is one reason `var` is avoided.

---

## Declaration

Creating a variable.

```javascript
let age;
```

---

## Initialization

Giving a value to a variable.

```javascript
age = 20;
```

---

## Declaration + Initialization

```javascript
let age = 20;
```

---

## Reassignment

Changing a value.

```javascript
let age = 20;

age = 25;
```

---

## Operator

A symbol that performs an operation.

Examples:

```javascript
+
-
*
/
%
```

Example:

```javascript
5 + 3
```

Output:

```text
8
```

---

## Operand

Values on which operators work.

```javascript
5 + 3
```

Operands:

* 5
* 3

Operator:

* +

---

## Expression

Anything that produces a value.

```javascript
5 + 3
```

Result:

```text
8
```

---

## Statement

A complete instruction.

```javascript
let age = 20;
```

This is a statement.

---

## Condition

An expression that evaluates to true or false.

```javascript
age > 18
```

Result:

```text
true
```

---

## Boolean

A value that can only be:

```javascript
true
false
```

---

## Iteration

Repeating a task multiple times.

Example:

```javascript
for(let i=1;i<=5;i++){
    console.log(i);
}
```

This is iteration.

---

## Loop

A structure used for iteration.

Examples:

```javascript
for
while
do while
```

---

## Nested Loop

A loop inside another loop.

```javascript
for(let i=1;i<=5;i++){

    for(let j=1;j<=5;j++){

    }
}
```

Used heavily in pattern questions.

---

## Array

Stores multiple values.

```javascript
let arr = [10,20,30];
```

Access:

```javascript
arr[0]
```

Output:

```text
10
```

---

## Index

Position of an element.

```javascript
let arr = [10,20,30];
```

| Value | Index |
| ----- | ----- |
| 10    | 0     |
| 20    | 1     |
| 30    | 2     |

Arrays start from 0.

---

## Object

Stores data as key-value pairs.

```javascript
let student = {
    name:"Arun",
    age:20
};
```

---

## Property

A key inside an object.

```javascript
student.name
```

Here:

* name = property

---

## Method

A function attached to an object.

```javascript
str.toUpperCase()
```

`toUpperCase()` is a method.

---

## String

A sequence of characters.

```javascript
let str = "hello";
```

---

## Character

A single letter inside a string.

```javascript
"h"
```

is a character.

---

## Concatenation

Joining strings.

```javascript
"Hello" + " World"
```

Output:

```text
Hello World
```

---

## Type Conversion

Changing one datatype into another.

```javascript
Number("10")
```

Output:

```javascript
10
```

---

## Truthy Value

A value treated as true.

Examples:

```javascript
1
"hello"
[]
{}
```

---

## Falsy Value

A value treated as false.

Examples:

```javascript
false
0
""
null
undefined
NaN
```

---

## Time Complexity

Measures how runtime grows as input grows.

### O(1)

Constant time.

```javascript
arr[0]
```

---

### O(n)

Single loop.

```javascript
for(...)
```

---

### O(n²)

Nested loops.

```javascript
for(...)
{
    for(...)
}
```

---

# Golden Rules for Beginners

1. Use `const` whenever possible.
2. Use `let` when value changes.
3. Avoid `var`.
4. Use `===` instead of `==`.
5. Arrays start at index `0`.
6. Use `Math.floor()` for number problems.
7. Pattern questions require nested loops.
8. Prime, Palindrome, Reverse and Frequency are must-know programs.
9. Read error messages carefully.
10. Practice writing code without copy-pasting.

If you understand every term in this file, you'll be able to follow most beginner JavaScript tutorials, solve common programming questions, and answer basic interview theory questions.

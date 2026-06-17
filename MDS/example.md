# Example JavaScript Program with Theory Comments

```javascript
// ==========================================
// PROGRAM: Check if a Number is Prime
// ==========================================

// Variable Declaration + Initialization
let num = 29;

// Boolean Data Type
let isPrime = true;

// Condition
if (num <= 1) {
    isPrime = false;
}

// Loop (Iteration)
// i is the loop variable
for (let i = 2; i <= Math.sqrt(num); i++) {

    // Expression
    // num % i

    // Condition
    if (num % i === 0) {

        // Reassignment
        isPrime = false;

        // break statement exits the loop
        break;
    }
}

// Ternary Operator
let result = isPrime ? "Prime" : "Not Prime";

// Output
console.log(result);
```

---

# Where Each Theory Term Appears

## Variable

```javascript
let num = 29;
```

`num` stores a value.

---

## Declaration

```javascript
let num;
```

Creating a variable.

---

## Initialization

```javascript
num = 29;
```

Giving a value.

---

## Declaration + Initialization

```javascript
let num = 29;
```

Done together.

---

## Data Type

```javascript
let num = 29;          // Number
let isPrime = true;    // Boolean
```

---

## Boolean

```javascript
let isPrime = true;
```

Can only be:

* true
* false

---

## Operator

```javascript
%
===
=
<=
```

Examples of operators.

---

## Operand

```javascript
num % i
```

Operands:

* num
* i

Operator:

* %

---

## Expression

```javascript
num % i === 0
```

Produces:

* true
* false

---

## Condition

```javascript
if (num % i === 0)
```

Condition checked by JavaScript.

---

## Scope

```javascript
for(let i = 2; i <= 10; i++)
```

`i` only exists inside the loop block.

---

## Block

```javascript
{
    isPrime = false;
}
```

Anything inside `{}`.

---

## Iteration

Every repetition of the loop:

```javascript
for(...)
```

is one iteration.

---

## Loop

```javascript
for(let i=2;i<=10;i++)
```

Repeats code.

---

## Reassignment

```javascript
isPrime = false;
```

Changing value.

---

## Method

```javascript
Math.sqrt(num)
```

Using a built-in method/function.

---

## Object

```javascript
Math.sqrt(num)
```

`Math` is a built-in object.

---

## Property Example

```javascript
student.name
```

`name` is a property.

(Not used in this program.)

---

## Function Example

```javascript
Math.sqrt(num)
```

`sqrt()` is a function.

---

## Hoisting Example

```javascript
console.log(x);

var x = 10;
```

JavaScript internally moves the declaration to the top.

---

## Time Complexity

```javascript
for(let i=2;i<=Math.sqrt(num);i++)
```

Complexity:

```text
O(√n)
```

Better than:

```javascript
for(let i=2;i<num;i++)
```

which is:

```text
O(n)
```

---

# Interview Explanation of This Program

1. A variable `num` stores the number.
2. A boolean variable `isPrime` assumes the number is prime.
3. A loop checks divisibility from `2` to `√num`.
4. If any divisor is found:

   * `isPrime` becomes false.
   * Loop stops using `break`.
5. A ternary operator decides the final output.
6. Result is printed using `console.log()`.

This single program demonstrates:

* Variables
* Data Types
* Declaration
* Initialization
* Reassignment
* Operators
* Expressions
* Conditions
* Loops
* Iteration
* Scope
* Blocks
* Boolean Values
* Methods
* Time Complexity
* Ternary Operators

```
```

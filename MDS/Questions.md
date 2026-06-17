# Top 30 Programming Questions with Interview Notes

## 1. Check if a Number is Prime

**Input:** `29`

**Output:** `Prime`

### Interview Note

Use:

```javascript
for(let i = 2; i <= Math.sqrt(num); i++)
```

instead of:

```javascript
for(let i = 2; i < num; i++)
```

**Why?**

Factors occur in pairs.

Complexity:

```text
O(√n)
```

---

## 2. Reverse a Number

**Input:** `12345`

**Output:** `54321`

### Interview Note

Prefer:

```javascript
digit = num % 10;
num = Math.floor(num / 10);
```

instead of converting to string.

**Why?**

Shows understanding of digit manipulation.

---

## 3. Check if a Number is Palindrome

**Input:** `121`

**Output:** `Palindrome`

### Interview Note

Reverse the number mathematically and compare.

Reuse:

```javascript
digit = num % 10;
num = Math.floor(num / 10);
```

---

## 4. Find the Factorial of a Number

**Input:** `5`

**Output:** `120`

---

## 5. Check if a Number is Armstrong

**Input:** `153`

**Output:** `Armstrong`

### Interview Note

Use digit extraction:

```javascript
digit = num % 10;
num = Math.floor(num / 10);
```

instead of string conversion.

---

## 6. Generate Fibonacci Series up to N Terms

**Input:** `7`

**Output:**

```text
0 1 1 2 3 5 8
```

### Interview Note

Prefer iteration:

```javascript
let a = 0;
let b = 1;
```

instead of recursion.

**Why?**

Recursion:

```text
O(2^n)
```

Iteration:

```text
O(n)
```

---

## 7. Find the Sum of Digits of a Number

**Input:** `1234`

**Output:** `10`

### Interview Note

Use:

```javascript
digit = num % 10;
num = Math.floor(num / 10);
```

---

## 8. Find the Largest Digit in a Number

**Input:** `58271`

**Output:** `8`

### Interview Note

Use digit extraction.

---

## 9. Find the GCD (HCF) of Two Numbers

**Input:** `12, 18`

**Output:** `6`

### Interview Note

Use Euclidean Algorithm:

```javascript
gcd(a,b) = gcd(b, a%b)
```

instead of checking all numbers.

Complexity:

```text
O(log n)
```

---

## 10. Check if a Number is Perfect

**Input:** `28`

**Output:** `Perfect Number`

### Interview Note

Check divisors only up to:

```javascript
Math.sqrt(num)
```

---

## 11. Reverse a String

**Input:** `"hello"`

**Output:** `"olleh"`

### Interview Note

Interviewers may ask for Two Pointers instead of:

```javascript
split("").reverse().join("")
```

---

## 12. Check if a String is Palindrome

**Input:** `"madam"`

**Output:** `Palindrome`

### Interview Note

Use Two Pointers:

```javascript
left++;
right--;
```

instead of reversing the whole string.

---

## 13. Count Vowels and Consonants

**Input:** `"programming"`

**Output:**

```text
Vowels = 3
Consonants = 8
```

---

## 14. Find Character Frequency

**Input:** `"banana"`

**Output:**

```text
b = 1
a = 3
n = 2
```

### Interview Note

Use Hash Map:

```javascript
freq[ch] = (freq[ch] || 0) + 1;
```

Complexity:

```text
O(n)
```

instead of nested loops:

```text
O(n²)
```

---

## 15. Check if Two Strings are Anagrams

**Input:**

```text
listen
silent
```

**Output:**

```text
Anagrams
```

### Interview Note

Sorting works.

Better approach:

Hash Map Frequency Count.

Complexity:

```text
O(n)
```

instead of:

```text
O(n log n)
```

---

## 16. Remove Duplicate Characters

**Input:** `"programming"`

**Output:**

```text
progamin
```

### Interview Note

Use:

```javascript
let seen = new Set();
```

---

## 17. Find First Non-Repeating Character

**Input:** `"swiss"`

**Output:**

```text
w
```

### Interview Note

Use:

Hash Map + Two Passes

Pass 1:

```text
Count frequencies
```

Pass 2:

```text
Find count = 1
```

---

## 18. Count Words in a String

**Input:** `"Python is easy"`

**Output:**

```text
3
```

---

## 19. Check if a String Contains Only Digits

**Input:** `"12345"`

**Output:**

```text
Contains Only Digits
```

---

## 20. Find Longest Word in a Sentence

**Input:** `"Python programming language"`

**Output:** `"programming"`

---

# Pattern Questions

## 21. Right-Angled Star Triangle

**Input:** `5`

### Interview Note

Think:

```text
Rows = Outer Loop
Columns = Inner Loop
```

---

## 22. Inverted Star Triangle

**Input:** `5`

### Interview Note

Think:

```text
Rows = Outer Loop
Columns = Inner Loop
```

---

## 23. Number Triangle

**Input:** `5`

### Interview Note

Think:

```text
Rows = Outer Loop
Columns = Inner Loop
```

---

## 24. Floyd's Triangle

**Input:** `5`

### Interview Note

Use a running counter variable.

---

## 25. Pyramid Star Pattern

**Input:** `5`

### Interview Note

Think:

```text
Spaces + Stars
```

using nested loops.

---

## 26. Inverted Pyramid Pattern

**Input:** `5`

### Interview Note

Reverse the pyramid logic.

---

## 27. Diamond Pattern

**Input:** `5`

### Interview Note

Combine:

```text
Pyramid
+
Inverted Pyramid
```

---

## 28. Hollow Square Pattern

**Input:** `5`

### Interview Note

Print star only when:

```text
First Row
Last Row
First Column
Last Column
```

---

## 29. Pascal's Triangle

**Input:** `5`

### Interview Note

Interviewers may ask about:

```text
nCr
```

relationship.

---

## 30. Alphabet Triangle

**Input:** `5`

### Interview Note

Convert loop counters into characters.

---

# Most Important Interview Patterns

| Pattern                  | Questions     |
| ------------------------ | ------------- |
| √n Optimization          | 1, 10         |
| Digit Extraction (`%10`) | 2, 3, 5, 7, 8 |
| Euclidean Algorithm      | 9             |
| Two Pointers             | 11, 12        |
| Hash Map                 | 14, 15, 17    |
| Set                      | 16            |
| Iterative Fibonacci      | 6             |
| Nested Loops             | 21-30         |

# Why Interviewers Expect Specific Algorithms

## 1. Prime Number → √n Optimization

### Why Beginners Write

```javascript
for(let i = 2; i < num; i++)
```

Because it is easy to understand.

### Why Interviewers Prefer

```javascript
for(let i = 2; i <= Math.sqrt(num); i++)
```

### Reason

Factors always come in pairs.

Example:

```text
36

1 × 36
2 × 18
3 × 12
4 × 9
6 × 6
```

After √36 = 6, the factors start repeating.

If no factor exists before √n, none exists after it.

### What Interviewers Learn

* Do you understand the mathematics?
* Can you optimize a brute-force solution?

---

## 2. GCD → Euclidean Algorithm

### Why Beginners Write

```javascript
for(let i = 1; i <= min(a,b); i++)
```

### Why Interviewers Prefer Euclidean Algorithm

```javascript
gcd(a,b) = gcd(b, a%b)
```

### Reason

It is dramatically faster.

Example:

```text
GCD(1000000, 500000)
```

Brute force checks thousands of numbers.

Euclidean algorithm solves it in a few operations.

### What Interviewers Learn

* Do you know classical algorithms?
* Can you choose a better approach than brute force?

---

## 3. Palindrome → Two Pointers

### Beginner

```javascript
str.split("").reverse().join("")
```

### Interviewer Preference

```javascript
left++;
right--;
```

### Reason

Reverse creates a new string.

Two pointers compare directly.

### Benefits

```text
Less memory
Same result
More scalable
```

### What Interviewers Learn

* Do you understand memory usage?
* Can you solve without built-in shortcuts?

---

## 4. Character Frequency → Hash Map

### Beginner

```javascript
Nested loops
```

### Example

For each character:

```javascript
for(...)
{
   for(...)
}
```

### Complexity

```text
O(n²)
```

### Interviewer Preference

Hash Map

```javascript
freq[ch] = (freq[ch] || 0) + 1;
```

### Complexity

```text
O(n)
```

### Reason

Hash maps provide near-instant lookups.

### What Interviewers Learn

* Do you recognize counting problems?
* Do you know the right data structure?

---

## 5. Anagram → Frequency Count

### Beginner

Sort both strings.

```javascript
sort()
```

### Complexity

```text
O(n log n)
```

### Interviewer Preference

Hash Map

```text
O(n)
```

### Reason

Sorting rearranges everything.

Frequency counting simply compares counts.

### What Interviewers Learn

Can you improve an already-working solution?

---

## 6. Remove Duplicates → Set

### Beginner

```javascript
Nested loops
```

### Interviewer Preference

```javascript
let seen = new Set();
```

### Reason

Set automatically stores unique values.

### What Interviewers Learn

Do you know built-in data structures?

---

## 7. Fibonacci → Iteration

### Beginner Recursive Version

```javascript
fib(n-1)+fib(n-2)
```

### Problem

Repeated calculations.

Example:

```text
fib(5)

fib(4)
fib(3)

fib(3)
fib(2)
```

Same work done multiple times.

### Interviewer Preference

Iteration

```javascript
let a = 0;
let b = 1;
```

### Reason

```text
Less memory
Faster execution
```

### What Interviewers Learn

Can you recognize inefficient recursion?

---

## 8. Search in Sorted Array → Binary Search

### Beginner

```javascript
for(...)
```

### Complexity

```text
O(n)
```

### Interviewer Preference

Binary Search

### Reason

Each step removes half the remaining elements.

Example:

```text
1000 elements

500
250
125
62
31
15
7
3
1
```

Only ~10 comparisons.

### What Interviewers Learn

Do you understand divide-and-conquer?

---

## 9. Pattern Questions → Nested Loops

### Why?

Patterns have:

```text
Rows
Columns
```

Example:

```text
*
**
***
```

Rows:

```text
1
2
3
```

Columns change for each row.

### What Interviewers Learn

Can you visualize and control nested iteration?

---

## 10. Reverse Number / Digit Problems

### Interviewer Preference

```javascript
digit = num % 10;

num = Math.floor(num/10);
```

### Reason

This shows understanding of number manipulation.

Instead of:

```javascript
num.toString()
```

### What Interviewers Learn

Can you solve mathematically instead of relying on conversion tricks?

---

# The Real Goal of Interviews

Most interviewers are not checking:

```text
Can you write JavaScript syntax?
```

They are checking:

```text
Can you recognize patterns?

Can you choose efficient solutions?

Can you explain your thinking?

Can you improve a brute-force approach?
```

---

# What Interviewers Usually Like to Hear

For Prime Number:

> "A brute-force solution checks every number up to n−1, which is O(n). Since factors occur in pairs, we only need to check up to √n, reducing complexity to O(√n)."

For Frequency Problems:

> "Since we need fast lookups and counting, a hash map is the most suitable data structure."

For Binary Search:

> "Because the array is sorted, we can eliminate half the search space each step."

For Palindrome:

> "Two pointers allow comparison from both ends without creating an extra string."

These explanations often matter more than the final code.

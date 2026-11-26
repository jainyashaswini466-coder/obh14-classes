

```javascript
let arr = [1, 2, 3, 4];
```

Which of the following are valid contiguous subarrays?

```text
A. [1, 2]
B. [1, 3]
C. [2, 3, 4]
D. [1, 2, 4]
E. [3]
F. []
```


**Teaching objective:** Understand contiguous elements and the empty subarray convention.

### Q2. Count Total Subarrays ⭐

```javascript
let arr = [10, 20, 30, 40];
```

**Tasks:**
1. Print all nonempty subarrays.
2. Count the total number of subarrays.
3. Predict the count for an array of length 5.
4. Identify the relationship between array length and subarray count.

**Expected count:** 10

### Q3. Generate All Subarrays ⭐⭐

```javascript
let arr = [1, 2, 3];
```

Expected output:

```javascript
[1]
[1, 2]
[1, 2, 3]
[2]
[2, 3]
[3]
```

**Constraint:** Use nested loops without `slice()`.

**Concept:** Start index, end index, and element collection.

---

## Part 2: Subarray Logic Building (35 minutes)

### Q4. Print Subarrays of Size K ⭐

```javascript
let arr = [1, 2, 3, 4, 5];
let k = 3;
```

Expected output:

```javascript
[1, 2, 3]
[2, 3, 4]
[3, 4, 5]
```

**Challenge:** Solve using loops without `slice()`.

### Q5. Sum of Every Subarray ⭐⭐

```javascript
let arr = [1, 2, 3];
```

Expected output:

```text
[1]       → 1
[1,2]     → 3
[1,2,3]   → 6
[2]       → 2
[2,3]     → 5
[3]       → 3
```

**Concept:** Nested loops and cumulative sum.

### Q6. Count Subarrays with Sum K ⭐⭐

```javascript
let arr = [1, 2, 1, 3, 2];
let k = 3;
```

**Task:** Count all contiguous subarrays whose sum equals `k`.

Expected output:

```text
3
```

Valid subarrays:

```javascript
[1, 2]
[2, 1]
[3]
```

### Q7. Find the Maximum Subarray Sum ⭐⭐

```javascript
let arr = [2, -1, 3, -2, 4];
```

**Task:** Find the maximum possible sum among all nonempty contiguous subarrays.

Expected output:

```text
6
```

**Constraint:** First solve using nested loops.

---

## Part 3: Intermediate Subarray Problems (35 minutes)

### Q8. Maximum Sum of K Consecutive Elements ⭐⭐

```javascript
let arr = [2, 1, 5, 1, 3, 2];
let k = 3;
```

Expected output:

```text
9
```

**Tasks:**
1. Generate all subarrays of size `k`.
2. Calculate their sums.
3. Return the maximum sum.

**Bonus:** Can you avoid recalculating the entire sum for every window?

### Q9. Find the Longest Subarray with Sum K ⭐⭐⭐

```javascript
let arr = [1, 2, 1, 1, 1, 3];
let k = 3;
```

Expected output:

```text
3
```

Explanation:

```javascript
[1, 1, 1]
```

**Task:** Return the maximum length, not the subarray itself.

### Q10. Count Subarrays Containing Only Even Numbers ⭐⭐

```javascript
let arr = [2, 4, 3, 6, 8];
```

Expected output:

```text
6
```

**Task:** Count all nonempty contiguous subarrays containing only even numbers.

### Q11. Find the First Subarray with Sum K ⭐⭐

```javascript
let arr = [1, 4, 2, 3, 5];
let k = 9;
```

Expected output:

```javascript
[4, 2, 3]
```

**Constraint:** Return the first matching subarray in increasing start index order.

---

## Part 4: Nested Arrays and Mixed Problems (20 minutes)

### Q12. Flatten a Nested Array ⭐

```javascript
let arr = [
  [1, 2],
  [3, 4, 5],
  [6]
];
```

Expected output:

```javascript
[1, 2, 3, 4, 5, 6]
```

**Constraint:** Without using `flat()`.

### Q13. Find the Longest Inner Array ⭐

```javascript
let arr = [
  [1, 2],
  [3, 4, 5, 6],
  [7],
  [8, 9, 10]
];
```

Expected output:

```javascript
[3, 4, 5, 6]
```

### Q14. Find the Inner Array with Maximum Sum ⭐⭐

```javascript
let arr = [
  [1, 2, 3],
  [4, 5],
  [10, -2],
  [2, 3, 4, 5]
];
```

Expected output:

```javascript
[2, 3, 4, 5]
```

**Explanation:** Maximum sum is 14.

---

## Part 5: Final Challenge (10 minutes)

### Q15. Count Subarrays with Equal Number of Zeroes and Ones ⭐⭐⭐

```javascript
let arr = [0, 1, 0, 1];
```

Expected output:

```text
4
```

Valid subarrays:

```javascript
[0, 1]
[0, 1, 0, 1]
[1, 0]
[0, 1]
```

**Challenge:** Solve using nested loops.

---

## Teaching Schedule

| Time | Questions | Focus |
|---|---|---|
| 0:00 to 0:20 | Q1 to Q3 | Subarray fundamentals |
| 0:20 to 0:55 | Q4 to Q7 | Generating and evaluating subarrays |
| 0:55 to 1:30 | Q8 to Q11 | Intermediate problem solving |
| 1:30 to 1:50 | Q12 to Q14 | Nested arrays |
| 1:50 to 2:00 | Q15 | Final challenge |

### Important Teaching Strategy

For **Q3, Q5, Q6 and Q7**, encourage students to use this progression:

```text
1. Identify starting index
           ↓
2. Identify ending index
           ↓
3. Traverse selected elements
           ↓
4. Perform required operation
           ↓
5. Update answer

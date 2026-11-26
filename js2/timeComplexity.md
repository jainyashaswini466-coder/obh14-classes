## Doubling Loop: Time Complexity O(log n)

```javascript
for (let i = 1; i < n; i *= 2) {
  console.log(i);
}
```

### Step 1: Dry Run for n = 20

| Iteration | i | Condition i < 20 | Action |
|---|---|---|---|
| 1 | 1 | True | Print 1 |
| 2 | 2 | True | Print 2 |
| 3 | 4 | True | Print 4 |
| 4 | 8 | True | Print 8 |
| 5 | 16 | True | Print 16 |
| 6 | 32 | False | Stop |

**Output:** `1 2 4 8 16`

Total iterations = **5**

### Step 2: Identify the Pattern

Notice how `i` changes:

```text
1 → 2 → 4 → 8 → 16 → 32
```

Each iteration multiplies `i` by 2.

We can express this mathematically:

| Iterations completed (k) | Value of i |
|---|---|
| 0 | 2⁰ = 1 |
| 1 | 2¹ = 2 |
| 2 | 2² = 4 |
| 3 | 2³ = 8 |
| 4 | 2⁴ = 16 |
| 5 | 2⁵ = 32 |

nth iteration, i = 2^n

### Step 3: Derive the Time Complexity

After `k` iterations:

\[
i = 2^k
\]

The loop stops when:

\[
2^k >= n
\]

Taking logarithm on both sides:

\[
k \geq \log_2 n
\]

Therefore, the number of iterations for integer \(n > 1\) is:

\[
\boxed{k = \lceil \log_2 n \rceil}
\]

For `n = 20`:

\[
\lceil \log_2 20 \rceil = \lceil 4.32 \rceil = 5
\]

### Final Answer

**Time Complexity: O(log n)**

**Space Complexity: O(1)**

The loop uses a constant amount of additional memory.

### How to Explain This to Students

Compare these two loops:

**Loop A: Linear Growth**

```javascript
for (let i = 1; i < n; i++) {
  console.log(i);
}
```

Time Complexity: **O(n)**

**Loop B: Exponential Growth of i**

```javascript
for (let i = 1; i < n; i *= 2) {
  console.log(i);
}
```

Time Complexity: **O(log n)**

Although `i` grows exponentially, the **number of iterations grows logarithmically**.

### Quick Classroom Question

Ask students:

**If n = 1000, approximately how many times will the doubling loop execute?**

Answer: **10 times**, because \(2^{10} = 1024\).

**Key takeaway:** When a loop variable is repeatedly multiplied or divided by a constant greater than 1, its time complexity is often **O(log n)**.
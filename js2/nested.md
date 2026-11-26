# Nested Loops and Star Patterns

JavaScript Beginners | 2 Hours | Live Class Teaching Plan

Class Goal: Students should understand how nested loops execute and independently build basic star patterns using `for` and `while` loops.

## Class Timeline

| Time           | Topic                                   |
| -------------- | --------------------------------------- |
| 0 to 15 min    | Revision of single loops                |
| 15 to 35 min   | Nested `for` loops and dry runs         |
| 35 to 50 min   | Nested `while` loops                    |
| 50 to 65 min   | Introduction to star patterns           |
| 65 to 90 min   | Square, rectangle and triangle patterns |
| 90 to 110 min  | Reverse triangle and number patterns    |
| 110 to 120 min | Practice and quick assessment           |

## 1. Revision of Loops (15 min)

Start by asking students to predict the output.

```
for (let i = 1; i <= 5; i++) {
  console.log(i);
}
```

Questions to ask:

1. How many times does this loop execute?
2. What happens if `i++` is removed?
3. Can we write a loop inside another loop?

Introduce the idea:

> A nested loop is a loop inside another loop. For every single iteration of the outer loop, the inner loop completes all its iterations.

## 2. Nested `for` Loops (20 min)

### Example 1: Basic nested loop

```
for (let i = 1; i <= 3; i++) {
  for (let j = 1; j <= 2; j++) {
    console.log(i, j);
  }
}
```

Expected output

```
1 1
1 2
2 1
2 2
3 1
3 2
```

### Dry run on board

| Outer `i` | Inner `j` | Output |
| --------- | --------- | ------ |
| 1         | 1         | 1 1    |
| 1         | 2         | 1 2    |
| 2         | 1         | 2 1    |
| 2         | 2         | 2 2    |
| 3         | 1         | 3 1    |
| 3         | 2         | 3 2    |

Visualize loop execution

Outer loop iteration

1 / 3

Outer loop: i = 1

Inner j = 1

## 1 1

Inner j = 2

## 1 2

Change the outer iteration to see how the inner loop starts again at j = 1.

### Example 2: Counting executions

```
for (let i = 1; i <= 4; i++) {
  for (let j = 1; j <= 3; j++) {
    console.log("Hello");
  }
}
```

Ask: How many times will `"Hello"` print?

Answer: `4 × 3 = 12`

Student practice: Modify the code to print `"JavaScript"` 20 times using nested loops.

## 3. Nested `while` Loops (15 min)

Convert the previous example into `while` loops.

```
let i = 1;

while (i <= 3) {
  let j = 1;

  while (j <= 2) {
    console.log(i, j);
    j++;
  }

  i++;
}
```

Explain these important points:

1. The outer loop controls the main repetition.
2. The inner loop completes before the outer loop moves ahead.
3. `j` must reset to `1` for each outer iteration.
4. Both loops need their own update statements.

Practice: Write nested `while` loops that print all combinations of `i` from 1 to 2 and `j` from 1 to 4.

## 4. Introduction to Star Patterns (15 min)

Start with a simple question:

How can we print five stars on the same line?

```
let row = "";

for (let j = 1; j <= 5; j++) {
  row += "* ";
}

console.log(row);
```

Output:

```
* * * * *
```

Now introduce the most important pattern rule:

Outer loop

Controls rows

Inner loop

Controls columns or stars

Each row is built using the inner loop and printed once using `console.log()`.

## 5. Basic Star Patterns (25 min)

### Pattern 1: Square

Expected output

```
* * * *
* * * *
* * * *
* * * *
```

Logic

Rows = 4

Stars in every row = 4

Inner loop condition: `j <= 4`

```
for (let i = 1; i <= 4; i++) {
  let row = "";

  for (let j = 1; j <= 4; j++) {
    row += "* ";
  }

  console.log(row);
}
```

Practice: Print a rectangle of 3 rows and 6 columns.

### Pattern 2: Increasing triangle

```
*
* *
* * *
* * * *
* * * * *
```

Ask students:

What is the relationship between the row number and the number of stars?

| Row `i` | Stars | Inner loop |
| ------- | ----- | ---------- |
| 1       | 1     | `j <= 1`   |
| 2       | 2     | `j <= 2`   |
| 3       | 3     | `j <= 3`   |
| 4       | 4     | `j <= 4`   |
| 5       | 5     | `j <= 5`   |

Solution:

```
for (let i = 1; i <= 5; i++) {
  let row = "";

  for (let j = 1; j <= i; j++) {
    row += "* ";
  }

  console.log(row);
}
```

Important: Here, the inner loop depends on `i`, rather than a fixed number.

### Pattern 3: Same triangle using `while`

```
let i = 1;

while (i <= 5) {
  let j = 1;
  let row = "";

  while (j <= i) {
    row += "* ";
    j++;
  }

  console.log(row);
  i++;
}
```

## 6. Reverse Triangle and Number Patterns (20 min)

### Pattern 4: Decreasing triangle

```
* * * * *
* * * *
* * *
* *
*
```

Before showing the solution, ask students to identify the star count in each row.

```
let n = 5;

for (let i = 1; i <= n; i++) {
  let row = "";

  for (let j = 1; j <= n - i + 1; j++) {
    row += "* ";
  }

  console.log(row);
}
```

### Pattern 5: Repeating row numbers

```
1
2 2
3 3 3
4 4 4 4
5 5 5 5 5
```

```
for (let i = 1; i <= 5; i++) {
  let row = "";

  for (let j = 1; j <= i; j++) {
    row += i + " ";
  }

  console.log(row);
}
```

### Pattern 6: Increasing numbers

```
1
1 2
1 2 3
1 2 3 4
1 2 3 4 5
```

```
for (let i = 1; i <= 5; i++) {
  let row = "";

  for (let j = 1; j <= i; j++) {
    row += j + " ";
  }

  console.log(row);
}
```

Ask: What changed between Pattern 5 and Pattern 6?

Answer: We printed `j` instead of `i`.

## 7. Final Assessment (10 min)

Predict or Write the Code

Question 1 of 3

Build this output using nested loops:

\* \* \* \* \* \* \* \* \* \* \* \* \* \* \*

Show hint

Next&#x20;

## Homework

Ask students to independently solve these four patterns using nested `for` loops.

A. Right triangle

\* 
\* \* 
\* \* \* 
\* \* \* \*

B. Reverse numbers

1 2 3 4 
1 2 3 
1 2 
1

C. Number square

1 2 3 
1 2 3 
1 2 3

D. Right aligned triangle


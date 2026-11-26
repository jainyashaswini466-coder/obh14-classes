# 2 Hour JavaScript Class: Binary Search, Map and Set

**Class objective:** Students should be able to solve binary search variations, use `Map` for frequency counting, use `Set` for uniqueness, and decide which data structure to use in a problem.

Since binary search implementation was covered in the previous class, we'll spend **30 minutes on its variations and 90 minutes on Map and Set**.

# Part 1: Binary Search Revision and Variations
⏱️ 0:00 to 0:30

## 1. Quick Revision (5 minutes)

Start by asking students:

1. Why must an array be sorted for binary search?
2. What happens when `target > arr[mid]`?
3. Why is binary search `O(log n)`?
4. What happens if the target doesn't exist?

### Basic Binary Search

```javascript
let arr = [2, 4, 6, 8, 10, 12, 14];
let target = 10;

let start = 0;
let end = arr.length - 1;

while (start <= end) {
  let mid = Math.floor((start + end) / 2);

  if (arr[mid] === target) {
    console.log("Found at:", mid);
    break;
  } else if (arr[mid] < target) {
    start = mid + 1;
  } else {
    end = mid - 1;
  }
}
```

**Ask:** What if the array contains duplicate elements?

```javascript
let arr = [1, 2, 2, 2, 3, 4, 5];
```

Can ordinary binary search guarantee the first occurrence of `2`?

**Answer:** No. It may return any matching index.

## 2. First Occurrence Using Binary Search (10 minutes)

**Problem:** Find the first occurrence of a target in a sorted array.

```javascript
let arr = [1, 2, 2, 2, 3, 4, 5];
let target = 2;
```

Expected output: `1`

### Logic

When we find the target, we don't stop immediately.

We save the index and continue searching toward the left.

```javascript
let start = 0;
let end = arr.length - 1;
let answer = -1;

while (start <= end) {
  let mid = Math.floor((start + end) / 2);

  if (arr[mid] === target) {
    answer = mid;
    end = mid - 1;
  } else if (arr[mid] < target) {
    start = mid + 1;
  } else {
    end = mid - 1;
  }
}

console.log(answer);
```

### Ask Students

Why do we write:

```javascript
end = mid - 1;
```

even after finding the target?

**Explanation:** Because an earlier occurrence might exist.

### Student Task

Modify the code to find the **last occurrence**.

Hint: Search toward the right after finding the target.

## 3. Search Insert Position (15 minutes)

**Problem:** Given a sorted array and a target, return the index where the target exists or should be inserted.

```javascript
let arr = [1, 3, 5, 6];
let target = 2;
```

Expected output: `1`

### Solution

```javascript
let start = 0;
let end = arr.length - 1;

while (start <= end) {
  let mid = Math.floor((start + end) / 2);

  if (arr[mid] === target) {
    start = mid;
    break;
  } else if (arr[mid] < target) {
    start = mid + 1;
  } else {
    end = mid - 1;
  }
}

console.log(start);
```

### Practice

Predict the output for:

```javascript
arr = [1, 3, 5, 6];

target = 5; // ?
target = 7; // ?
target = 0; // ?
```

Answers: `2`, `4`, `0`

**Key takeaway:** Binary search can identify boundaries and insertion positions, not just exact matches.

---

# Part 2: JavaScript Map
⏱️ 0:30 to 1:05

## 4. Introduction to Map (10 minutes)

Ask students:

**Suppose you want to store how many times each student has attended class. What data structure would you use?**

They might suggest an object.

```javascript
let attendance = {
  Rahul: 10,
  Priya: 8,
  Aman: 12
};
```

Now introduce `Map`.

A `Map` stores data as **key and value pairs**.

```javascript
let attendance = new Map();

attendance.set("Rahul", 10);
attendance.set("Priya", 8);
attendance.set("Aman", 12);

console.log(attendance);
```

### Important Map Methods

| Method | Purpose |
|---|---|
| `set(key, value)` | Add or update an entry |
| `get(key)` | Retrieve a value |
| `has(key)` | Check whether a key exists |
| `delete(key)` | Remove an entry |
| `clear()` | Remove all entries |
| `size` | Number of entries |

### Live Demonstration

```javascript
let students = new Map();

students.set("A", 90);
students.set("B", 85);
students.set("C", 95);

console.log(students.get("B"));

console.log(students.has("A"));

students.delete("C");

console.log(students.size);
```

**Ask students to predict each output before execution.**

### Map vs Object

The most important difference for today's class:

```javascript
let obj = {};
let map = new Map();

let key = { id: 1 };

obj[key] = "Student";
map.set(key, "Student");

console.log(obj);
console.log(map.get(key));
```

An ordinary object converts this object key into a string property name, while `Map` preserves the object as a key.

Other useful differences:

| Object | Map |
|---|---|
| Keys are strings or symbols | Keys can be any value |
| Access using `obj[key]` | Access using `map.get(key)` |
| Count keys using `Object.keys()` | Use `map.size` |
| Commonly used for structured records | Useful for dynamic key and value collections |

## 5. Frequency Counting Using Map (15 minutes)

**Problem:** Count how many times each number appears.

```javascript
let arr = [1, 2, 2, 3, 1, 2, 4];
```

Expected frequencies:

```text
1 → 2
2 → 3
3 → 1
4 → 1
```

### Step 1: Create a Map

```javascript
let freq = new Map();
```

### Step 2: Traverse the Array

```javascript
for (let num of arr) {
  if (freq.has(num)) {
    freq.set(num, freq.get(num) + 1);
  } else {
    freq.set(num, 1);
  }
}
```

### Step 3: Print the Result

```javascript
console.log(freq);
```

### Shorter Version

```javascript
let arr = [1, 2, 2, 3, 1, 2, 4];

let freq = new Map();

for (let num of arr) {
  freq.set(num, (freq.get(num) || 0) + 1);
}

console.log(freq);
```

### Explain This Line

```javascript
freq.set(num, (freq.get(num) || 0) + 1);
```

If the number already exists, get its previous count.

Otherwise, start with zero.

Then add one.

### Student Practice

**Q1. Character Frequency**

```javascript
let str = "javascript";
```

Count the frequency of each character using `Map`.

{'j'=>1, 'a'=>2, 'v'=>1, 's'=>1, 'c'=>1, 'r'=>1, 'i'=>1, 'p'=>1, 't'=>1}

**Q2. Most Frequent Element**

```javascript
let arr = [4, 2, 4, 3, 2, 4, 5];
```

Expected output: `4`

Find the number appearing most frequently.

## 6. First Nonrepeating Character (10 minutes)

```javascript
let str = "aabbcde";
```

Expected output: `"c"`

### Approach

First count the frequency of every character.

Then traverse the string again to find the first character with frequency `1`.

```javascript
let str = "aabbcde";
let freq = new Map();

for (let ch of str) {
  freq.set(ch, (freq.get(ch) || 0) + 1);
}

let answer = null;

for (let ch of str) {
  if (freq.get(ch) === 1) {
    answer = ch;
    break;
  }
}

console.log(answer);
```

**Ask:** Why do we need two loops?

Because the first loop builds frequency information, and the second identifies the first character occurring exactly once.

**Time complexity:** `O(n)`

---

# Part 3: JavaScript Set
⏱️ 1:05 to 1:35

## 7. Introduction to Set (10 minutes)

Start with this problem:

```javascript
let arr = [1, 2, 2, 3, 3, 4, 4, 4];
```

**Question:** How can we store only unique values?

Introduce `Set`.

A `Set` is a collection of unique values.

```javascript
let numbers = new Set();

numbers.add(10);
numbers.add(20);
numbers.add(10);
numbers.add(30);

console.log(numbers);
```

Output:

```javascript
Set(3) {10, 20, 30}
```

### Set Methods

| Method | Purpose |
|---|---|
| `add(value)` | Add a value |
| `has(value)` | Check existence |
| `delete(value)` | Remove a value |
| `clear()` | Remove all values |
| `size` | Count unique values |

### Live Example

```javascript
let fruits = new Set();

fruits.add("Apple");
fruits.add("Banana");
fruits.add("Apple");

console.log(fruits.size);

console.log(fruits.has("Apple"));

fruits.delete("Banana");

console.log(fruits);
```

**Ask:** Why is the size initially `2` rather than `3`?

## 8. Remove Duplicates Using Set (10 minutes)

```javascript
let arr = [1, 2, 2, 3, 4, 4, 5];
```

Expected output:

```javascript
[1, 2, 3, 4, 5]
```

### Solution

```javascript
let unique = new Set(arr);

console.log(unique);
```

To convert it back into an array:

```javascript
let result = [...unique];

console.log(result);
```

### Student Task

Remove duplicate characters from:

```javascript
let str = "programming";
```

Expected output:

```text
progamin
```

Hint:

```javascript
let unique = new Set(str);
```

Think about how to combine the characters into a string.

## 9. Detect Duplicates Using Set (10 minutes)

**Problem:** Return `true` if an array contains duplicate values.

```javascript
let arr = [3, 5, 2, 8, 5];
```

Expected output: `true`

### Solution

```javascript
let seen = new Set();
let hasDuplicate = false;

for (let num of arr) {
  if (seen.has(num)) {
    hasDuplicate = true;
    break;
  }

  seen.add(num);
}

console.log(hasDuplicate);
```

### Dry Run

| Number | Set Before Checking | Duplicate? |
|---|---|---|
| 3 | {} | No |
| 5 | {3} | No |
| 2 | {3, 5} | No |
| 8 | {3, 5, 2} | No |
| 5 | {3, 5, 2, 8} | Yes |

**Time complexity:** `O(n)` on average.

### Student Practice

Find common unique elements between two arrays.

```javascript
let arr1 = [1, 2, 3, 4, 5, 3];
let arr2 = [3, 4, 5, 6, 7];
```

Expected output:

```javascript
[3, 4, 5]
```

Hint: Convert one array into a `Set` and check elements from the other array.

---

# Part 4: Choosing Map, Set or Object
⏱️ 1:35 to 1:45

## 10. Decision Making

Explain these three use cases:

| Requirement | Recommended Structure |
|---|---|
| Store a student's name, age and marks | Object |
| Count how many times each number occurs | Map |
| Store unique student IDs | Set |
| Check whether an element has appeared before | Set |
| Store product IDs with their quantities | Map |
| Represent one employee's details | Object |

### Classroom Activity

Ask students to choose the appropriate data structure.

**Scenario 1:** A website needs to prevent duplicate registrations using the same email address.

Answer: `Set` for checking uniqueness within an in memory collection.

**Scenario 2:** Count how many times each word appears in a paragraph.

Answer: `Map`

**Scenario 3:** Store details of one product containing its name, price and category.

Answer: `Object`

**Important:** Map, Set and Object can sometimes solve the same problem. The choice depends on the operations required.

---

# Part 5: Final Practice
⏱️ 1:45 to 2:00

Give students these three questions independently.

### Q1. Two Sum Using Map

```javascript
let arr = [2, 7, 11, 15];
let target = 9;
```

Return the indices of two numbers whose sum equals the target.

Expected output:

```javascript
[0, 1]
```

**Hint:** For every number, calculate:

```javascript
let complement = target - arr[i];
```

Check whether the complement has already appeared.

### Q2. Find Unique Elements

```javascript
let arr = [1, 2, 2, 3, 4, 4, 5];
```

Return elements appearing exactly once.

Expected output:

```javascript
[1, 3, 5]
```

**Question:** Is `Set` alone sufficient to solve this?

Answer: No. A Set only tracks uniqueness of stored values, not their frequencies. Use `Map` to count occurrences.

### Q3. First and Last Occurrence

```javascript
let arr = [1, 2, 2, 2, 3, 4, 5];
let target = 2;
```

Expected output:

```javascript
[1, 3]
```

**Constraint:** Use binary search rather than linear traversal.

---

## Final 5 Minute Revision Questions

Ask students verbally:

1. What is the time complexity of binary search? **O(log n)**
2. Can a Set contain duplicate primitive values? **No**
3. Which method retrieves a value from a Map? **get()**
4. Which method checks existence in a Set? **has()**
5. Can Map use an object as a key? **Yes**
6. Which structure is better suited for frequency counting: Map or Set? **Map**
7. What is the average time complexity of `Set.has()`? **O(1)**

### Expected Learning Outcomes

By the end of today's class, students should be able to:

1. Apply binary search to first occurrence, last occurrence and insertion position problems.
2. Create and manipulate Maps and Sets.
3. Solve frequency counting problems using Map.
4. Solve duplicate detection and uniqueness problems using Set.
5. Choose between Object, Map and Set based on problem requirements.
6. Understand why Map and Set can improve the efficiency of common array problems.

**Teaching priority:** If time runs short, make sure students complete first occurrence in binary search, frequency counting using Map, and duplicate detection using Set. These three patterns are particularly valuable for upcoming DSA problems.
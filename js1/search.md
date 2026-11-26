For a **2 hour beginner class**, I would connect these topics instead of teaching them as completely separate concepts:

**Objects → objects inside objects → multiple objects in an array → extracting data → searching through those objects**

## 2 Hour Class Flow

| Time           | Topic                  |
| -------------- | ---------------------- |
| 0 to 10 min    | Quick object revision  |
| 10 to 30 min   | Nested objects         |
| 30 to 55 min   | Arrays of objects      |
| 55 to 75 min   | Object destructuring   |
| 75 to 85 min   | Linear search concept  |
| 85 to 115 min  | Linear search problems |
| 115 to 120 min | Quick recap            |

---

# 0 to 10 min: Object Revision

Start with something students already know:

```js
const student = {
    name: "Rahul",
    age: 21,
    city: "Delhi"
};
```

Ask:

```js
console.log(student.name);
console.log(student.age);
```

Then ask:

**What if one property itself needs multiple pieces of information?**

For example, instead of:

```js
const student = {
    name: "Rahul",
    city: "Delhi",
    pincode: 110001
};
```

we want:

```js
const student = {
    name: "Rahul",
    address: {
        city: "Delhi",
        pincode: 110001
    }
};
```

This naturally introduces nested objects.

---

# 10 to 30 min: Nested Objects

## 1. Basic idea

```js
const student = {
    name: "Rahul",
    age: 21,

    address: {
        city: "Delhi",
        pincode: 110001
    }
};
```

Explain:

> An object can contain another object as a property.

### Accessing nested properties

```js
console.log(student.name);

console.log(student.address);

console.log(student.address.city);

console.log(student.address.pincode);
```

Build the mental model:

```text
student
   ↓
address
   ↓
city
```

So:

```js
student.address.city
```

means:

> Go inside student → find address → go inside address → find city.

---

## 2. Nested object practice

Give them:

```js
const employee = {
    name: "Aman",
    department: {
        name: "Engineering",
        floor: 4
    },
    address: {
        city: "Hyderabad",
        pincode: 500032
    }
};
```

Ask them to write:

```text
1. Print employee name
2. Print department name
3. Print department floor
4. Print city
5. Print pincode
```

Then slightly harder:

```text
6. Change floor to 5
7. Change city to Bangalore
```

Expected:

```js
employee.department.floor = 5;
employee.address.city = "Bangalore";
```

---

# 30 to 55 min: Arrays of Objects

This is the important transition.

Ask:

> We know how to store information about ONE student. What if we have 100 students?

One object:

```js
const student = {
    name: "Rahul",
    age: 21
};
```

Multiple students:

```js
const students = [
    {
        name: "Rahul",
        age: 21
    },
    {
        name: "Priya",
        age: 22
    },
    {
        name: "Aman",
        age: 20
    }
];
```

Explain the structure:

```text
students
   ↓
Array
   ↓
Object
   ↓
properties
```

---

## Accessing array of objects

```js
console.log(students[0]);
```

Then:

```js
console.log(students[0].name);
```

Explain:

```js
students[0]
```

gives the first object.

Then:

```js
students[0].name
```

gets the `name` from that object.

---

## Practice 1

Give:

```js
const products = [
    {
        name: "Laptop",
        price: 50000
    },
    {
        name: "Phone",
        price: 30000
    },
    {
        name: "Tablet",
        price: 20000
    }
];
```

Ask:

```text
1. Print the first product
2. Print the first product's name
3. Print the second product's price
4. Change the third product's price to 25000
```

---

## Practice 2: Nested object + array of objects

```js
const students = [
    {
        name: "Rahul",
        marks: {
            maths: 80,
            science: 75
        }
    },
    {
        name: "Priya",
        marks: {
            maths: 90,
            science: 85
        }
    }
];
```

Ask:

```text
1. Print Rahul's maths marks
2. Print Priya's science marks
3. Change Rahul's science marks to 80
```

This reinforces both topics together.

---

# 55 to 75 min: Object Destructuring

First show the normal way:

```js
const student = {
    name: "Rahul",
    age: 21,
    city: "Delhi"
};

const name = student.name;
const age = student.age;
const city = student.city;
```

Then:

```js
const { name, age, city } = student;
```

Explain:

> Destructuring is simply a convenient way of taking values out of an object.

---

## Basic syntax

```js
const { propertyName } = object;
```

Example:

```js
const { name } = student;

console.log(name);
```

Multiple:

```js
const { name, age, city } = student;
```

---

## Renaming

This is useful but keep it simple:

```js
const student = {
    name: "Rahul",
    age: 21
};

const { name: studentName } = student;

console.log(studentName);
```

Explain:

```text
name → actual property
studentName → variable we create
```

---

## Nested destructuring

Only introduce the basic version:

```js
const student = {
    name: "Rahul",
    address: {
        city: "Delhi",
        pincode: 110001
    }
};
```

Normal:

```js
const city = student.address.city;
```

Destructuring:

```js
const { address: { city } } = student;

console.log(city);
```

Don't spend too much time here. The main goal is that students understand the pattern.

---

## Destructuring practice

```js
const product = {
    name: "Laptop",
    price: 50000,
    brand: "Dell"
};
```

Ask:

```text
1. Extract name
2. Extract price
3. Extract brand
4. Extract name and price together
```

Then:

```js
const student = {
    name: "Aman",
    address: {
        city: "Hyderabad"
    }
};
```

Ask:

```text
Extract city using destructuring.
```

---

# 75 to 85 min: Introduce Searching

Now connect it to arrays of objects.

Show:

```js
const students = [
    { name: "Rahul", age: 21 },
    { name: "Priya", age: 22 },
    { name: "Aman", age: 20 },
    { name: "Neha", age: 21 }
];
```

Ask:

> How would we find Aman?

Tell them:

> We have an array. We need to check each element until we find what we want.

This is **Linear Search**.

---

# 85 to 100 min: Linear Search

Start with a simple array first:

```js
const numbers = [10, 25, 30, 45, 50];

const target = 30;
```

Conceptually:

```text
10 == 30 ❌
25 == 30 ❌
30 == 30 ✅ FOUND
```

Basic code:

```js
let target = 30;
let found = false;

for (let i = 0; i < numbers.length; i++) {

    if (numbers[i] === target) {
        found = true;
        break;
    }
}

console.log(found);
```

Explain the key idea:

> Start from the beginning and check one element at a time.

---

# 100 to 115 min: Linear Search Problems

## Problem 1: Does the number exist?

```js
const numbers = [12, 45, 23, 67, 89, 34];

const target = 67;
```

Output:

```text
Found
```

If target is:

```js
100
```

Output:

```text
Not Found
```

Let students write it.

---

## Problem 2: Find the index

```js
const numbers = [12, 45, 23, 67, 89, 34];

const target = 67;
```

Expected:

```text
3
```

Hint:

```js
for (...)
```

and:

```js
if (numbers[i] === target)
```

Then:

```js
console.log(i);
```

---

# 105 to 120 min: Linear Search + Objects

This is the best final problem because it combines today's concepts.

```js
const students = [
    { name: "Rahul", age: 21 },
    { name: "Priya", age: 22 },
    { name: "Aman", age: 20 },
    { name: "Neha", age: 21 }
];
```

### Problem

Find the student whose name is `"Aman"`.

Don't give the code immediately.

Ask:

> What does `students[i]` represent?

They should answer:

```js
students[i]
```

is an object.

Then ask:

> How do we get the student's name?

```js
students[i].name
```

Then condition:

```js
if (students[i].name === "Aman")
```

Full solution:

```js
for (let i = 0; i < students.length; i++) {

    if (students[i].name === "Aman") {
        console.log(students[i]);
        break;
    }
}
```

---

## Final Challenge

Give them:

```js
const products = [
    { name: "Laptop", price: 50000 },
    { name: "Phone", price: 30000 },
    { name: "Tablet", price: 20000 },
    { name: "Monitor", price: 15000 }
];
```

Ask:

**Find the product whose price is `20000`.**

Expected thinking:

```js
for (let i = 0; i < products.length; i++) {

    if (products[i].price === 20000) {
        console.log(products[i]);
        break;
    }
}
```

Then an optional challenge:

**Find the product named `"Monitor"` and print only its price.**

```js
console.log(products[i].price);
```

### The main learning journey for the class

```text
Object
   ↓
Nested Object
   ↓
Array of Objects
   ↓
Access object inside array
   ↓
Destructuring
   ↓
Search an array
   ↓
Search inside objects
```

That progression will make the class feel like **one continuous concept** rather than six disconnected topics.

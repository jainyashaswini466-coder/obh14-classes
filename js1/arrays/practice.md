
## 1. Start with 5 minute warmup


### Q1

let fruits = ["apple", "banana", "mango", "orange"];

Print the third fruit.

### Q2

Change `"banana"` to `"grapes"`.

### Q3

Print how many fruits are there.

### Q4

Print the last fruit.

### Q5

Add `"kiwi"` to the end.

# 2. 10 minute array problem check

Give them these one by one.

### Problem 1

let numbers = [10, 20, 30, 40, 50];

Find the sum of all numbers.

Expected thinking:

loop through array
+
keep a sum

### Problem 2

let numbers = [12, 5, 8, 20, 3];

Print only numbers greater than `10`.

### Problem 3

let numbers = [2, 5, 8, 11, 14, 17];

Create a new array containing only even numbers.

### Problem 4

let names = ["Rahul", "Priya", "Aman", "Riya"];

Print every name whose length is greater than `4`.

# 3. 10 minute string check

### Problem 5

let str = "javascript";

Print the first character.

### Problem 6

Print the last character.

### Problem 7

Count how many characters are in the string.

### Problem 8

Convert:

```js
"hello world"
```

into:

```js
"HELLO WORLD"
```

### Problem 9

Check whether:

```js
let email = "student@gmail.com";
```

contains `"@"`.

### Problem 10

Count how many times `"a"` occurs in:

```js
let str = "javascript";
```


# 4. The important diagnostic: mixed problems


### Problem A

```js
let names = ["Aman", "Riya", "Raj", "Priyanka", "Sam"];
```

Create a new array containing names that have more than 3 characters.



### Problem B

```js
let names = ["aman", "riya", "rahul"];
```

Create:

```js
["AMAN", "RIYA", "RAHUL"]
```

They should identify:


### Problem C

```js
let numbers = [10, 20, 30, 40];
```

Find the first number greater than `25`.

They should recognize:


---

# 5. One final mini challenge

Give them this:

```js
let students = ["Rahul", "Aman", "Priya", "Riya", "Karan"];
```


> Create a new array containing the names that start with `"R"` and convert those names to uppercase.

Expected result:

```js
["RIYA", "RAHUL"]
```


## What I would observe while they solve

Don't just check whether the final answer is correct.

Watch for these:

| Skill           | What you want to see                       |
| --------------- | ------------------------------------------ |
| Array indexing  | `arr[i]`                                   |
| Traversal       | Can use a loop confidently                 |
| Conditions      | Can filter based on a requirement          |
| String indexing | Understands `str[i]`                       |
| String methods  | Can choose appropriate methods             |
| Mutation        | Understands changing an array              |
| New array       | Understands when a new result is required  |
| map             | Transformation                             |
| filter          | Selection                                  |
| find            | First matching element                     |
| Problem reading | Can choose the approach without being told |





1. Create an object

Create an object student with:

name → "Jahanvi"

age → 21

course → "JavaScript"


Then print the complete object.


---

2. Access using dot notation

Given:

let student = {
    name: "Jahanvi",
    age: 21,
    course: "JavaScript"
};

Print:

student's name

student's age

student's course


Use dot notation.


---

3. Update a value

Given:

let student = {
    name: "Jahanvi",
    age: 21
};

Change the age to 22.

Then print the object.


---

4. Add a new property

Given:

let student = {
    name: "Jahanvi",
    age: 21
};

Add a new property:

city: "Hyderabad"

Then print the object.


---

5. Dot vs bracket notation

Given:

let person = {
    name: "Rahul",
    age: 25
};

Print name and age using bracket notation.

person["name"]
person["age"]


---

6. Bracket notation with a variable

What will be the output?

let student = {
    name: "Jahanvi",
    age: 21
};

let key = "name";

console.log(student[key]);

Then change key to "age" and predict the output.


---

7. Keys are strings

Predict the output:

let obj = {
    1: "One",
    2: "Two"
};

console.log(obj[1]);
console.log(obj["1"]);

Ask students:

Are these two accessing different properties or the same property?


---

8. Number key behaviour

Predict the output:

let obj = {};

obj[10] = "Hello";

console.log(obj);
console.log(obj[10]);
console.log(obj["10"]);

Question: What does this tell you about object keys?


---

9. Add using bracket notation

Given:

let student = {
    name: "Jahanvi"
};

student["age"] = 21;
student["city"] = "Hyderabad";

console.log(student);

//Predict before running your code
---

10. Update using bracket notation

Given:

let student = {
    name: "Jahanvi",
    age: 21
};

student["age"] = 22;

console.log(student);

What happened to the age property?


---

11. Same property, two notations

Given:

let student = {
    name: "Jahanvi",
    age: 21
};

student.age = 22;
student["age"] = 23;

console.log(student);

What will age finally be?


---

12. Find the mistake

What's wrong here?

let student = {
    name: "Jahanvi",
    age: 21
};

let key = "name";

console.log(student.key);

How should you write it if you want the value of the property stored in key?


---

13. Property with a space

Create an object:

let student = {
    name: "Jahanvi",
    "course name": "JavaScript"
};

Try:

console.log(student.course name);

It doesn't work. How can you access "course name"?

Expected concept: bracket notation.


---

14. Small real-life practice

Create an object mobile containing:

brand
model
price
color

Then:

1. Print the model.


2. Change the price.


3. Add a storage property.


4. Change the color.


5. Print the final object.




---

15. Final mixed question

Start with:

let user = {
    name: "Jahanvi",
    age: 21
};

Perform these operations:

1. Print name using dot notation
2. Print age using bracket notation
3. Change age to 22
4. Add city = "Hyderabad"
5. Add phone = "9999999999" using bracket notation
6. Change name to "Jahnavi"
7. Print the final object



Object → key-value pairs → keys behave as strings → access with . or [] 
<!-- → existing key = update → new key = addition. -->
Yes. Then I would keep the class **very code driven**. No methods, no function inside objects. `this` can simply be taught as a separate concept through object access if it is in your syllabus.

Here is a **2 class flow**, where every concept is immediately followed by a small student task.

# Objects 1

## 1. Start with the problem

Write:

```js
let name = "Rahul";
let age = 21;
let city = "Delhi";
let course = "MERN";
```

Ask:

**Q:** All these variables describe one person. How can we keep them together?

Then:

```js
let student = {
    name: "Rahul",
    age: 21,
    city: "Delhi",
    course: "MERN"
};
```

Explain:

```text
student
   |
   |---- name → "Rahul"
   |---- age → 21
   |---- city → "Delhi"
   |---- course → "MERN"
```

### Practice 1

Create an object called `book` with:

```text
title
author
price
pages
```

let book = {
    title : "When I talk about when i talk about running",
    author : "MURAKAMI" ,
    price : 577,
    pages : 179
}














Then ask:

1. What are the keys?
2. What are the values?
3. How many properties does the object have?

---

# 2. Accessing properties

```js
let student = {
    name: "Rahul",
    age: 21,
    city: "Delhi"
};

console.log(student.name);
console.log(student.age);
```

Explain:

```text
object.key
```

### Practice 2

Given:

```js
let product = {
    name: "Laptop",
    price: 50000,
    brand: "HP",
    inStock: true
};
```

Ask students to print:

```text
product name
product price
product brand
product stock status
```

Then prediction:

```js
console.log(product.discount);
```

What happens?

---

# 3. Dot vs bracket notation

Start with:

```js
console.log(student.name);

console.log(student["name"]);
```

Both give the same result.

Then:

```js
let key = "age";

console.log(student[key]);
```

Ask:

```js
console.log(student.key);
```

Will this give `21`?

Explain the difference:

```text
student.key
      ↓
looks for a property literally called "key"

student[key]
      ↓
takes the value inside key
      ↓
"age"
      ↓
student["age"]
```

### Practice 3

Given:

```js
let movie = {
    title: "Inception",
    rating: 8.8,
    year: 2010
};

let property = "rating";
```

What will each print?

```js
console.log(movie.property);
console.log(movie[property]);
```

Then ask them to write code to access `title`, `rating` and `year` using a variable.

---

# 4. Dynamic keys

Now give them:

```js
let key = "city";

console.log(student[key]);
```

Then:

```js
let key = "name";

console.log(student[key]);
```

Explain:

> Bracket notation becomes useful when the property we want is decided dynamically.

### Practice 4

```js
let user = {
    name: "Aman",
    age: 22,
    city: "Mumbai"
};

let key = "city";
```

Print the value using `key`.

Then change `key` to `"age"` without changing the `console.log`.

---

# 5. Adding properties

Start with:

```js
let student = {
    name: "Rahul",
    age: 21
};
```

Add:

```js
student.city = "Delhi";
student.course = "MERN";
```

Then:

```js
console.log(student);
```

Explain that objects are mutable.

### Practice 5

Given:

```js
let user = {
    name: "Priya",
    age: 23
};
```

Add:

```text
city
email
isStudent
```

Then change `age` to `24`.

---

# 6. Dynamic property addition

Now connect it with bracket notation.

```js
let key = "course";

student[key] = "MERN";
```

Then:

```js
let property = "city";
let value = "Delhi";

student[property] = value;
```

### Practice 6

Given:

```js
let user = {};
```

Create these properties using variables:

```js
let key1 = "name";
let value1 = "Aman";

let key2 = "age";
let value2 = 22;
```

Students should produce:

```js
{
    name: "Aman",
    age: 22
}
```

---

# 7. Delete

```js
delete student.age;
```

Then:

```js
console.log(student);
```

### Practice 7

Given:

```js
let product = {
    name: "Phone",
    price: 30000,
    brand: "Samsung",
    color: "Black"
};
```

Tasks:

1. Delete `color`
2. Change `price`
3. Add `inStock`
4. Print the final object

---

# 8. for...in

First ask:

> What if I want to print every property but I don't know the property names beforehand?

```js
let student = {
    name: "Rahul",
    age: 21,
    city: "Delhi"
};

for (let key in student) {
    console.log(key);
}
```

Then:

```js
for (let key in student) {
    console.log(key, student[key]);
}
```

Spend time here because this reinforces dynamic property access.

### Practice 8

Given:

```js
let product = {
    name: "Laptop",
    price: 50000,
    brand: "HP",
    category: "Electronics"
};
```

Print:

```text
name : Laptop
price : 50000
brand : HP
category : Electronics
```

### Slightly harder

Print only the properties whose value is a number.

Hint:

```js
typeof product[key]
```

---

# 9. Object.keys()

```js
let student = {
    name: "Rahul",
    age: 21,
    city: "Delhi"
};

console.log(Object.keys(student));
```

Result:

```js
["name", "age", "city"]
```

Explain:

> `Object.keys()` gives us all the keys as an array.

Then connect it to what they already know:

```js
console.log(Object.keys(student).length);
```

### Practice 9

Given a product object:

1. Print all keys
2. Find how many properties it has
3. Check whether `"price"` is present

For the third one, let them think rather than immediately giving:

```js
Object.keys(product).includes("price")
```

---

# 10. Object.values()

```js
console.log(Object.values(student));
```

Result:

```js
["Rahul", 21, "Delhi"]
```

Explain:

```text
Object.keys()
      ↓
keys

Object.values()
      ↓
values
```

### Practice 10

Given:

```js
let marks = {
    maths: 85,
    science: 90,
    english: 78
};
```

Tasks:

1. Print all subjects
2. Print all marks
3. Find how many subjects are present

---

# 11. Quick mixed practice

Give them this without teaching anything new:

```js
let employee = {
    name: "Riya",
    age: 24,
    department: "Development",
    salary: 60000
};
```

Ask students to:

1. Print `name`
2. Print `salary` using bracket notation
3. Store `"department"` in a variable and access it
4. Add `city`
5. Change `salary`
6. Delete `age`
7. Print all keys
8. Print all values
9. Print every key and value using `for...in`

This can be your **end of class exercise**.

---

# Objects 2

Start with a 10 minute revision using the mixed practice above.

# 1. Nested objects

Start:

```js
let student = {
    name: "Rahul",
    age: 21,

    address: {
        city: "Delhi",
        pincode: 110001
    }
};
```

Access:

```js
console.log(student.address);
console.log(student.address.city);
console.log(student.address.pincode);
```

Then bracket notation:

```js
console.log(student["address"]["city"]);
```

### Practice 1

Create:

```js
let user = {
    name: "Aman",

    address: {
        city: "Mumbai",
        state: "Maharashtra"
    }
};
```

Ask:

```text
Print name
Print city
Print state
Change city
Add country inside address
```

---

# 2. Arrays inside objects

```js
let student = {
    name: "Rahul",
    skills: ["HTML", "CSS", "JavaScript"]
};
```

Access:

```js
console.log(student.skills);
console.log(student.skills[0]);
console.log(student.skills[2]);
```

Then:

```js
student.skills.push("React");
```

### Practice 2

Create:

```js
let user = {
    name: "Priya",
    hobbies: ["reading", "music", "travel"]
};
```

Ask them to:

1. Print the second hobby
2. Add `"dance"`
3. Print the number of hobbies

---

# 3. Arrays of objects

This deserves **a lot of practice**.

```js
let students = [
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

First:

```js
console.log(students[0]);
```

Then:

```js
console.log(students[0].name);
```

Then:

```js
console.log(students[1].age);
```

Give them this mental model:

```text
students
   |
   |--- 0 → object
   |        |
   |        |--- name
   |        |--- age
   |
   |--- 1 → object
            |
            |--- name
            |--- age
```

### Practice 3

Given the same array:

1. Print Rahul's age
2. Print Priya's name
3. Change Aman’s age
4. Add a `city` property to Priya
5. Print every student's name using a loop

Then connect with `map`:

```js
students.map(student => student.name);
```

Then `filter`:

```js
students.filter(student => student.age > 20);
```

Since they already know HOFs, this is a great integration exercise.

---

# 4. Object destructuring

First show the old approach:

```js
let student = {
    name: "Rahul",
    age: 21,
    city: "Delhi"
};

let name = student.name;
let age = student.age;
```

Then:

```js
let { name, age } = student;
```

Show:

```js
console.log(name);
console.log(age);
```

Explain visually:

```text
let { name, age } = student

          student
        /    |    \
      name  age   city
       ↓     ↓
      name  age
```

### Practice 4

Given:

```js
let product = {
    name: "Laptop",
    price: 50000,
    brand: "HP"
};
```

Extract:

```text
name
price
```

using destructuring.

Then:

```js
let { name, price, brand } = product;
```

Ask:

> What happens if I try to destructure a property that doesn't exist?

```js
let { discount } = product;
console.log(discount);
```

---

# 5. Spread operator

Start with:

```js
let user = {
    name: "Rahul",
    age: 21
};

let copy = {
    ...user
};
```

Then:

```js
let updatedUser = {
    ...user,
    age: 22
};
```

Explain:

> Spread copies the properties into a new object.

### Practice 5

Given:

```js
let user = {
    name: "Rahul",
    age: 21
};
```

Create a new object containing everything from `user` plus:

```text
city
course
```

Then create another object where age is changed to `22`.

---

# 6. Combining objects

```js
let personal = {
    name: "Rahul",
    age: 21
};

let academic = {
    course: "MERN",
    score: 85
};

let student = {
    ...personal,
    ...academic
};
```

### Practice 6

Combine:

```js
let address = {
    city: "Delhi",
    state: "Delhi"
};

let contact = {
    email: "abc@gmail.com",
    phone: "9999999999"
};
```

into one object.

---

# 7. Rest operator

Only now introduce:

```js
let student = {
    name: "Rahul",
    age: 21,
    city: "Delhi",
    course: "MERN"
};

let { name, ...otherDetails } = student;
```

Then:

```js
console.log(name);
console.log(otherDetails);
```

Explain:

```text
name
 ↓
gets name

...otherDetails
 ↓
gets everything remaining
```

Make the distinction very simple:

```text
... on RHS → spread → expands

... on LHS → rest → collects remaining
```

### Practice 7

Given:

```js
let product = {
    name: "Laptop",
    price: 50000,
    brand: "HP",
    category: "Electronics"
};
```

Extract `name` separately and put everything else inside `details`.

---

# 8. Shallow copy

Start with:

```js
let user = {
    name: "Rahul",
    age: 21
};

let copy = { ...user };

copy.name = "Aman";

console.log(user.name);
console.log(copy.name);
```

Ask:

> Did changing `copy` change `user`?

Then introduce nested object:

```js
let user = {
    name: "Rahul",

    address: {
        city: "Delhi"
    }
};

let copy = { ...user };

copy.address.city = "Mumbai";
```

Ask students to predict:

```js
console.log(user.address.city);
```

This is where you explain the important idea:

```text
Shallow copy

user.address ──────┐
                   ↓
             same object
                   ↑
copy.address ──────┘
```

---

# 9. Deep copy

Use:

```js
let user = {
    name: "Rahul",

    address: {
        city: "Delhi"
    }
};

let copy = structuredClone(user);

copy.address.city = "Mumbai";

console.log(user.address.city);
console.log(copy.address.city);
```

Ask them to predict the output.

Then explain:

```text
Shallow copy
→ top level copied
→ nested references can remain shared

Deep copy
→ nested objects are copied too
```

---

# Final 20 minute challenge

Give them this:

```js
let products = [
    {
        name: "Laptop",
        price: 50000,
        category: "Electronics",
        seller: {
            name: "ABC Store",
            city: "Delhi"
        }
    },
    {
        name: "Phone",
        price: 30000,
        category: "Electronics",
        seller: {
            name: "XYZ Store",
            city: "Mumbai"
        }
    }
];
```

Ask them to solve independently:

### Level 1

```text
1. Print the first product's name
2. Print the second product's price
3. Print the first seller's city
```

### Level 2

```text
4. Change the first product's price
5. Change the second seller's city
6. Add a rating property to the first product
```

### Level 3

```text
7. Create an array containing only product names
8. Create an array containing products costing more than 40000
9. Destructure the name and price of the first product
10. Create a copy of the first product using spread
```

### Final thinking question

Ask:

> If I do this:

```js
let copy = { ...products[0] };
```

and then change:

```js
copy.seller.city = "Hyderabad";
```

will the original seller's city also change?

That one question ties together **arrays of objects, nested objects, spread and shallow copy** very nicely.

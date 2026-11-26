let age = 22;
let hasID = true;

if (age >= 18 && hasID) {
    console.log("Entry allowed");
}


let isAdmin = true;
let isOwner = true;

if (isAdmin || isOwner) {
  console.log("Access granted");
}





let isLoggedIn = false;

if (!isLoggedIn) {
    console.log("Please login");
}


// short circuit

let username = "";

let displayName = username || "Guest";

console.log(displayName);

// also

let isLoggedIn = true;

isLoggedIn && console.log("Welcome back");


//multiple if
let number = 10;

if (number > 0) {
    console.log("Positive");
}

if (number % 2 === 0) {
    console.log("Even");
}

Both conditions are checked independently.


//if...else if...else
let marks = 75;

if (marks >= 90) {
    console.log("A");
} else if (marks >= 75) {
    console.log("B");
} else if (marks >= 50) {
    console.log("C");
} else {
    console.log("Fail");
}

Once one condition becomes true, JavaScript skips the remaining conditions.


# Ternary is a shorter way of writing a simple if-else.

condition ? valueIfTrue : valueIfFalse;

<!--  -->
let age = 20;

if (age >= 18) {
    console.log("Adult");
} else {
    console.log("Minor");
}
<!-- CONVERTS TO -->
let age = 20;

age >= 18
    ? console.log("Adult")
    : console.log("Minor");

 <!--  -->
let number = 15;

let result = number % 2 === 0 ? "Even" : "Odd";

console.log(result);

<!-- SWITCH CASES -->

let day = 3;

if (day === 1) {
    console.log("Monday");
} else if (day === 2) {
    console.log("Tuesday");
} else if (day === 3) {
    console.log("Wednesday");
}

# What if we have 20 possible values?

let day = 3;

switch (day) {
    case 1:
        console.log("Monday");

    case 2:
        console.log("Tuesday");

    case 3:
        console.log("Wednesday");

    default:
        console.log("Invalid day");
}


Switch is useful for exact values
if-else is better for ranges


# Questions

Question 1: Age check
let age = 16;

Print:

"Child" if below 13
"Teenager" if 13–19
"Adult" otherwise
Question 2: Login system
let isLoggedIn = true;
let isAdmin = false;

Print:

"Admin Dashboard" if logged in and admin
"User Dashboard" if logged in but not admin
"Please Login" otherwise
Question 3: Even or Odd using Ternary
let number = 25;

Expected:

Odd
Question 4: Movie ticket
let age = 17;
let hasStudentCard = true;

Rules:

Student under 18 → ₹100
Adult → ₹200
Otherwise → ₹150

This makes them think about condition order.

Question 5: Switch
let month = 2;

Print the month name.

Use switch.

Question 6: Restaurant menu
let food = "pizza";

Using switch:

pizza → ₹250
burger → ₹150
pasta → ₹200

Anything else:

Item not available


# ULTIMATUM

let username = "Yash";
let password = "1234";
let role = "admin";
Requirements:
Check if username and password are correct.
If incorrect → "Invalid credentials"
If correct:
Use switch based on role.
Admin → "Welcome Admin"
Editor → "Welcome Editor"
User → "Welcome User"
Otherwise → "Unknown role"
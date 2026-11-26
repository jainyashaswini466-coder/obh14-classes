// Conditions - Practice Questions

// Q1. Comparison Operators
// Predict the output of each statement.

console.log(10 == "10");
console.log(10 === "10");
console.log(10 != "10");
console.log(10 !== "10");
console.log(15 > 10);
console.log(15 <= 10);


// Q2. Age Check
// Take an age and print whether the person is eligible to vote.

let age = 20;

// Expected:
// "Eligible to vote"
// or
// "Not eligible to vote"


// Q3. Even or Odd
// Check whether a number is even or odd.

let number = 17;


// Q4. Positive, Negative or Zero
// Check whether a number is positive, negative or zero.

let value = -8;


// Q5. Login Check
// Check username and password.
// Print "Login successful" only when both are correct.

let username = "admin";
let password = "12345";


// Q6. AND Operator
// A student can enter the exam only if:
// attendance is 75 or more
// AND fees are paid.

let attendance = 82;
let feesPaid = true;


// Q7. OR Operator
// A person gets a discount if they are:
// a student OR a senior citizen.

let isStudent = false;
let isSeniorCitizen = true;

<!-- TRUE - "discount granted" -->
<!-- FALSE - "NO DISCOUNT FOR YOU" -->


// Q8. NOT Operator
// Print "Access denied" when the user is NOT logged in.

let isLoggedIn = false;


// Q9. Grade Calculator
// Print the grade based on marks.
//
// 90 or above  -> A
// 75 to 89     -> B
// 60 to 74     -> C
// 40 to 59     -> D
// below 40     -> F

let marks = 78;


// Q10. Temperature
// Print:
// "Hot" if temperature is above 35
// "Normal" if temperature is between 20 and 35
// "Cold" if temperature is below 20

let temperature = 28;


// Q11. Shopping Discount
// If purchase amount is 5000 or more, give 20% discount.
// If purchase amount is 3000 or more, give 10% discount.
// Otherwise, no discount.
//
// Print the final amount.

let amount = 4200;


// Q12. Driving Eligibility
// A person can drive only if:
// age is 18 or above
// AND they have a valid license.

let driverAge = 21;
let hasLicense = true;


// Q13. Password Validation
// Password is valid only if:
// password length is at least 8
// AND confirmPassword matches password.

let userPassword = "javascript123";
let confirmPassword = "javascript123";


// Q14. Short-Circuit
// Predict the output before running the code.

let loggedIn = false;

loggedIn && console.log("Welcome");


// Q15. Short-Circuit
// Predict the output before running the code.

let isAdmin = true;

isAdmin && console.log("Admin Dashboard");


// Q16. OR Short-Circuit
// Predict the output.

let name = "";

let displayName = name || "Guest";

console.log(displayName);


// Q17. Truthy and Falsy
// Predict the output of each.

console.log(Boolean(0));
console.log(Boolean(1));
console.log(Boolean(""));
console.log(Boolean("hello"));
console.log(Boolean(null));
console.log(Boolean(undefined));


// Q18. Nested Conditions
// A student can appear for the exam only if:
// attendance is 75 or more.
// If eligible, check whether fees are paid.
// Print the appropriate message.

let studentAttendance = 80;
let studentFeesPaid = false;


// Q19. Largest Number
// Find the largest among three numbers.

let a = 25;
let b = 42;
let c = 17;


// Q20. Electricity Bill
// Calculate the bill based on units.
//
// 0 - 100 units   -> ₹5 per unit
// 101 - 200       -> ₹7 per unit
// above 200       -> ₹10 per unit
//
// Print the total bill.

let units = 180;


// Q21. Exam Result
// A student passes only if:
// marks are 40 or above
// AND attendance is 75 or above.
//
// If marks are 90 or above, print "Excellent"
// Otherwise, print "Passed"
// If conditions are not met, print "Failed"

let examMarks = 85;
let examAttendance = 78;


// Q22. ATM Withdrawal
// Allow withdrawal only if:
// amount is less than or equal to balance
// AND amount is greater than 0.
//
// Otherwise print the appropriate message.

let balance = 10000;
let withdrawalAmount = 4500;


// Q23. Mini Login System
// Check:
// 1. If username is correct
// 2. If username is correct, check password
// 3. Print appropriate messages

let correctUsername = "user";
let correctPassword = "pass123";

let enteredUsername = "user";
let enteredPassword = "pass123";


// Q24. Final Challenge
// A person gets a loan if:
// age is between 21 and 60
// AND salary is at least 25000
// AND creditScore is 700 or above.
//
// Otherwise print "Loan not approved".

let applicantAge = 32;
let salary = 45000;
let creditScore = 720;
let age = 22;
let hasID = false;

// if (age >= 18 && hasID) {       //Both conditions required to be true - &&
//     console.log("Entry allowed");
// }

if (hasID || age >= 18) {
  // console.log("Id is for sure available, not sure about age")
} else {
}

// OR operator

//    cndn1   cndn2            true block execution        false block execution
//     T        -                    happens
//     F        F                                                 Execute
//     F        T                    Execute


// let isLoggedIn = false;


// if(!isLoggedIn){
// console.log("Please Login")
// }



// Let's take a varibale which asks for veterian status
// Print, discount granted/ You will have to pay full amount

// let isVeterian = false

// if(!isVeterian)

// console.log("You will have to pay full amount")

// else
// console.log("discount granted")



// let username = "";

// let displayName = username || "Guest";

// console.log(displayName);   //Yash


let isLoggedIn = false;

isLoggedIn && console.log("Welcome back");

// if(isLoggedIn) {
// work done -10lines
//     console.log("Welcome back")
// }
// else {
//     console.log("Please login");
    
// }



// Ternary operators

// CDN1 ? <> : <>

let total = 65

// 8>13 ? console.log("Condition is true") : console.log("false");

total>63 ? total += 10 : total-=10

// console.log(total);



let ages = 20;

// if (ages >= 18) {
//     console.log("Adult");
// } else {
//     console.log("Minor");
// }


let output = ""

age>=18 ? output = "Adult" : output = "Minor"

// console.log(output)



// console.log(65%2 == 0)

// if(num%2 == 0) console.log("Even number")

//     else console.log("odd number");
    


// num%5  ? console.log("Not divisible") : console.log("Divisible by 5");




//Take a no.
// Check if it's even and divisible by 20

// let num = 401

// num%2==0 && num%20==0 ? console.log("valid number") : console.log("either not even or not divisible by 20");


// if(num%2==0){

//     if(num%20==0) console.log("valid number")

//        else console.log("Not divisble by 20") 
// }
// else console.log("Not even")



// if(day == 1) console.log("Monday")

// if(day == 2) console.log("tuesday")

// skip other if statements instead build switch case

// Switch Cases

let month = 13

switch (month) {
    case 1 : console.log("January");
    break;

    case 2 : console.log("February");
    break;
    case 3 : console.log("March");
    break;

    case 4 : console.log("April");
    break;
    
    default : console.log("Not a listed month")
}
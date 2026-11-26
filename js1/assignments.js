//reverse

let number = 1234;
let reversed = 0;

while (number > 0) {
  let lastDigit = number % 10;

  reversed = reversed * 10 + lastDigit;

  number = Math.floor(number / 10);
}

console.log(reversed);


// palindrome

let num1 = 121;
let originalNum = num1;
let reverseNum = 0;

while (num1 > 0) {
  let digit = num1 % 10;

  reverseNum = reverseNum * 10 + digit;

  num1 = Math.floor(num1 / 10);
}

if (originalNum === reverseNum) {
  console.log("Palindrome");
} else {
  console.log("Not Palindrome");
}


//prime check 

let num2 = 7;
let isPrime = true;

for (let i = 2; i < num2; i++) {
  if (num2 % i === 0) {
    isPrime = false;
    break;
  }
}

if (num2 > 1 && isPrime) {
  console.log("Prime Number");
} else {
  console.log("Not a Prime Number");
}


// prime numbers in range - https://course.acciojob.com/idle?question=c77a4030-9552-4f23-b348-f2fdc22c330a

let i = 1;

while (i <= 10) {

  console.log("Checking person:", i);

  if (i === 4) {
    console.log("Person found!");
    break;
  }

  i++;
}





////////////////////////

for (let day = 1; day <= 7; day++) {

  if (day === 7) {
    console.log("Sunday! Skipping work 😎");
    continue;
  }

  console.log("Working on day:", day);
}



/////////////////////

break Vs continue

for (let i = 1; i <= 5; i++) {

  if (i === 3) {
    break;
  }

  console.log(i);
}



for (let i = 1; i <= 5; i++) {

  if (i === 3) {
    continue;
  }

  console.log(i);
}


///////////////////////

mistakes


let i = 1;

while (i <= 5) {

  if (i === 3) {
    continue;
  }

  console.log(i);

  i++;
}




FIX ///////////////

let i = 1;

while (i <= 5) {

  if (i === 3) {
    i++;
    continue;
  }

  console.log(i);

  i++;
}




////////////////
QUESTIONS


Question 1 — Print 1 to 10, but stop at 7


let i = 1;

while (i <= 10) {

  if (i === 7) {
    break;
  }

  console.log(i);

  i++;
}


Question 2 — Print 1 to 10 but skip 5

Question 3 — Countdown using while

let countdown = 5;

while (countdown >= 1) {
  console.log(countdown);

  countdown--;
}

console.log("GO!");


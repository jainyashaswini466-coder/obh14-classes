// x
// x x
// x x x
// x x x x
// x x x x x

let n = 5;
for (let lines = 1; lines <= n; lines++) {
  let str = "";
  for (let st = 1; st <= lines; st++) {
    if (lines < n) {
      if (st == 1 || st == lines) str += "x ";
      else str += "  ";
    } else if (lines == n) str += "x ";
  }
  console.log(str);
}

//xxx
// xx
//  x

// let n = 3

// for(let lines = 1; lines <=n; lines++){

//     let string = ""

//     for(let sp = 1; sp <= n-lines; sp++ ){
//         string += "  "
//     }

//     for(let char=1; char<=lines; char++){
//         string+="x "
//     }

//     console.log(string)
// }

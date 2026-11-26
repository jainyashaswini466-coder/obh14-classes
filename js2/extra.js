let mat = [[1,2,3],
           [4,0,6],
           [7,8,9]]

//Set Matrix Zero
// {
// let rows = new Set()
// let cols = new Set()
// for(let row = 0; row<mat.length; row++){
//     for(let col=0; col<mat[0].length; col++){
//         if(mat[row][col]==0) {
//             rows.add(row)
//             cols.add(col)
//         }
//     }
// }

// for(let row = 0; row<mat.length; row++){
//     for(let col=0; col<mat[0].length; col++){
//         if(rows.has(row) || cols.has(col))
//             mat[row][col] = 0
//     }
// }
// // console.log(mat)

// }


// Wave matrix - 1 4 7 8 0 2 3 6 9
// for(let col = 0; col<mat[0].length; col++){
//     if(col%2==0) {
//     for(let row = 0; row<mat.length; row++) console.log(mat[row][col])

//         }    else {
//         for(let i=mat.length-1; i>=0; i--){
//             console.log(mat[i][col])
//         }
//     }
//     }
//------------------------------------------------
//------------------------------------------------

// let Q3 = [1,2,2,3,4,3,5,2,4]

// let set = new Set(Q3)
// let map = new Map()

// for(let ele of Q3){
//     if(map.has(ele)) map.set(ele,map.get(ele)+1)
//         else map.set(ele,1)
// }
// console.log(set)
// console.log(map)
//------------------------------------------------
//------------------------------------------------

let binSearch = [3,7,11,15,20,25,31,40]
let target = 40
let start = 0
let end = binSearch.length-1

while(start<=end){

let mid = Math.floor((start+end)/2)

if(target==binSearch[mid]){
    console.log(mid)
    break;
}

else if(target<binSearch[mid]){
    end = mid-1
}

else if(target>binSearch[mid])
    start = mid+1
}

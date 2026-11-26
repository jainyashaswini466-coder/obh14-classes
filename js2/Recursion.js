

//bubble sort -> time complexity

// selection sort -> best/worst/avg -> O(N^2)
// insertion sort -> worst/avg -> O(N^2), best -> O(N)
// x n 
//inner loop which was responsible for putting one 
// element on its right position by making n iterations
// n comparisons

// Worst Time Complexity of Bubble -> O(N^2)
// Avg, Best -> O(N^2)

// let arr = [1,2,3,4,5]
// let count = 0
// for(let i = 0; i<arr.length; i++){
//     for(let j = 0; j<arr.length;j++){
//         if(arr[j]>arr[j+1]) [arr[j],arr[j+1]] = [arr[j+1],arr[j]]
//         count++
//     }
// }
// console.log(arr,count)

// backtracking -> recursion




function greet(){
    console.log("hello")

    greet()
}


greet()
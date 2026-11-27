

let obj = {a:10, b:20, x:20, y:30}  //2million length --> min complexity for search ->O(log n)
//extra space of O(n) --> includes(O(n)) , binary(O(log n))
obj.c = 30

// console.log(Object.keys(obj))
//search if key = c exists or not
// let map = new Map(Object.entries(obj))      //2 million length
// console.log(map)
let arr = Object.values(obj)
console.log(arr)

let set = new Set(arr)

console.log(set.has(50))

// console.log(typeof set)
// console.log(Array.isArray(set))
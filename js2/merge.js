

function divide(arr){
    if(arr.length <=1) return arr

    let mid = Math.floor(arr.length/2)
    
    let left = divide(arr.slice(0,mid))
    let right = divide(arr.slice(mid))

return merge(left,right)

}

function merge(left,right){
    let result = []
    let i=0, j=0;

    while(i<left.length && j<right.length){
        if(left[i]<right[j]){
            result.push(left[i])
            i++
        }
        else{
            result.push(right[j])
            j++
        }
    }

    return [...result,...left.slice(i), ...right.slice(j)]
}

console.log(divide([5,6,8,4,1,2]))
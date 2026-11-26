arr=[1,0,1,0]
let zeroes=0
let ones=0
for(let i=0;i<arr.length;i++){
    for(let j=i;j<arr.length;j++){
        if(arr[j]==0){
            zeroes++
        }else{
            ones++
        }
        if(zeroes==ones){
            console.log(arr.slice(i,j+1))

        }
    }
}
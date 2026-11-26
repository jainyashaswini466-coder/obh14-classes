let arr = [1,2,3]
//[1]
//[1,2]
//[1,2,3]
//[2]
//[2,3]
//[3]

function findSubArray(arr){

    function backtrack(start,end){

        if(start == arr.length) return

        if(end == arr.length){
            backtrack(start+1,start+1)
            return
        }

        console.log(arr.slice(start,end+1))

        backtrack(start,end+1)
    }

    backtrack(0,0)
}
findSubArray(arr)
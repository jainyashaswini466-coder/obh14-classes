let arr = [1,2,3]

//find all sub sequences in an array - [1], [1,2], [1,3]

function findSubArray(arr){

    function backtrack(start,end,path){
        if(end == arr.length) return

        //choose
        path.push(arr[end])
        console.log([...path])

        //explore
        backtrack(start,end+1,path)
        
        //undo
        path.pop()
    }

    for(let start = 0; start<arr.length; start++)
    backtrack(start,start,[])
}

findSubArray(arr)


//Write a function that returns the number of negative numbers in an array.

let arr = [10,-2,5,-10,-1,8,5,-5];

function negativeNumberFinder(arrays){

    let count = 0;

    for(let i=0;i<arr.length;i++){
        if(arr[i]<0){
            count = count+1;
        }
    }
    return "The Count is ",count;
    
}

console.log(negativeNumberFinder(arr));
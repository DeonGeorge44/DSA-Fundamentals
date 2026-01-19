// --write a function that searches for an element in an array and returns the index,if the element is not present then just return -1;------

let arr = [4, 6, 9, 18, 22, 15, 18];


function searchElement(array,num) {
    console.clear();

    for (let i = 0; i < 7; i++){
        if (arr[i] == num) {
            return console.log("Given Arrays Index is:" + i);
            
        }
        
    }   
            console.log("Since No Element Is Present," + " So I as a function returning 1")  
             
        
    
}


searchElement(arr,6)

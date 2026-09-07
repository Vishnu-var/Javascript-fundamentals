const elecheck = (num , arr) => {
    let isPresent = false;
    let count = 0;
    arr.forEach(element => {
        if(element === num){
            isPresent = true;
            count ++;
        }
    });
    console.log(count);
    return isPresent;
    
} 
let arr = [1,2,3,4,5,4,1,2,3,4];
let result = elecheck(4,arr);
console.log(result);
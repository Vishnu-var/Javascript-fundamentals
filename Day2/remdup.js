let arr = [1,2,4,5,2,3,15,8];

const remdup = (arr) => {
    let uniar = [];
    for(let i =0;i<arr.length;i++){
        let isDup = false;
        for(let j =i+1;j<arr.length;j++){
            if(arr[i]!== arr[j]){
                isDup = true;
                break;
            }   
        }
        if(isDup){
                uniar.push(arr[i]);
            } 
    }
    return uniar;
}

console.log(remdup(arr));


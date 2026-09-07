const printer=(Array) =>{
    let sum = 0;
    let big = 0;
    let small = Array[0];
    let ec = 0;
    let oc = 0;
    for(let i = 0; i<Array.length;i++){
        console.log(Array[i]);
        
        if(Array[i]%2 === 0){
            ec++;
        }else if(Array[i]%2!==0){
            oc++;
        }
        if(small>=Array[i]){
            small = Array[i];
        }
        if(big <= Array[i]){
            big = Array[i];
        }
        sum +=Array[i];
    }
    for(let i = 0;i<Array.length;i++){
        console.log(Array[Array.length-i-1]);
    }

    if(Array.includes(5)){
        console.log("yes present");
    }else{
        console.log("not present");
    }
    console.log(sum);
    console.log(big);
    console.log(small);
    console.log(ec);
    console.log(oc);
}

let ary = [1,2,3,4,5,6];
printer(ary);
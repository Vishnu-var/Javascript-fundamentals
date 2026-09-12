function greet(string){
    console.log("hi "+string)
}

greet("vishnu");

const sqr = (n) => {
    console.log(n*n);
}

sqr(10);

const arrySum = (arr) => {
    let ary1 = arr;
    let sum = 0;
    for(let i = 0;i<ary1.length;i++){
        sum = sum+ary1[i];
    }

    return sum;
}
let ar = [1,2,3,4];
console.log(arrySum(ar));

const maxi = (a) => {
    let max = 0;
    let ec = 0;
    for(let j = 0;j<a.length;j++){
        if(max<a[j]){
            max = a[j];
        }

        if(a[j]%2==0){
            ec++;
        }
    }

    return [max,ec];
    
}

let array = [4,6,2,12,2];

console.log(maxi(array));
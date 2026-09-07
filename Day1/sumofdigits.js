let number = 123121;

let s = 0;
let ec = 0 ;
let oc = 0;
let zc = 0;


while (number>0){
    digit = number %10;
    if(digit === 0){
        zc++;
    }
    else if (digit % 2 === 0){
        ec++;
    }else {
        oc++;
    }
    s+=digit;
    number = Math.floor(number/10);
}
console.log(s);
console.log(ec);
console.log(oc);
console.log(zc);
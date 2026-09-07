// no parameter arrow function
const welcome = () => {
    console.log("welcome");
}
welcome();

//single parameter

const printname = (name) => {
    console.log("hi "+name);
}

printname("vishnu");

//single parameter +return

const sq = (num) => {
    let sqt = num*num;
    return sqt;
}
let result = sq(5);
console.log(result);

//multiple paramters

const add = (a,b) => {
    console.log(a+b);
}
add(5,19);

const revstring = (string) => {
    let rev = "";
    for(let i =string.length - 1;i>=0;i--){
        rev = rev + string[i];
    }
    return rev;
}
let op = revstring("vishnu");
console.log(op);
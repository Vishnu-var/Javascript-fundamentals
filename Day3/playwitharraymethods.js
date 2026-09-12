let array = [23,2,4,5,6,19,17,4];

//Add 50 to the end.
array.push(89);

//Remove 10 from the beginning.
array.shift();

//Check whether 30 exists.
console.log(array.includes(5));

//Find the index of 40.
console.log(array.indexOf(6));

//Find the first occurrence
console.log(array.indexOf(4));

console.log(array);

//to print every element , used forEach method 
array.forEach((num) =>{
    console.log(num);
});

//to print only the even numbers

array.forEach((num)=>{
    if(num%2===0){
        console.log(num);
    }
});

//use map and print new array from other array.

let ar = [1,2,3,4,5,6];

let nar = ar.map((num) =>{
    return num*2;
});

let sar = ar.map((num)=>{
    return num*num;
});

let bar = ar.map((num)=> num+5);

console.log(nar);
console.log(sar);
console.log(bar);

//use filter and print only even numbers multiplied by 2

let a = [1,2,3,4,5,65,6];

let ear = a.filter((num) => {
    return num%2==0});

console.log(ear);

//Take only the even numbers, then multiply each of them by 10.
let a1 = [2, 5, 8, 11, 14, 17, 20];

let a2 = a1.filter((num)=>num%2===0).map((num) => num*10);

console.log(a2);

//Find numbers greater than 10 and then subtract 5 from each of them.

let a3 = [3, 10, 7, 20, 15, 30, 4];

let a4 = a3.filter((num)=>num>10).map((num) => num-5); //this way of combining both filter and map is called method chaining. 

console.log(a4);

//Keep numbers greater than 10 AND even, then multiply them by 2.

let a5 = [5, 12, 18, 3, 25, 30, 7, 40];

let a6 = a5.filter((num)=>num >10).filter((num)=>num%2===0).map((num)=>num*2);
console.log(a6);

//find number bigger than 20

let a7 = [4, 8, 15, 21, 30, 35];

let a8 = a7.find((num)=>num>20);
console.log(a8);

//find first number which is greater than 10 and then multiply with 2 .

let a9 = [5, 12, 7, 18, 25, 30, 9, 40];

let a10 = a9.find((num)=>num>10)*2;
console.log(a10);

//Filter numbers greater than 10 and Find the first number greater than 20

let a11 = [5, 12, 7, 18, 25, 30, 9, 40];

let a12 = a11.filter((num) => num>10).find((num)=>num>20);
console.log(a12);

//Filter numbers greater than 10 → find the first even number → multiply it by 2

let a13 = [5, 12, 7, 18, 25, 30, 9, 40];

let a14 = a13.filter((num)=>num>10).find((num)=>num%2===0)*2;
console.log(a14);

//Take all elements and reduce them into one final value

let a15 = [5, 10, 15, 20];

let a16 = a15.reduce((sum,num)=>sum+num,0);
console.log(a16);

//reduce to maximum number
let a17 = [5, 10, 15, 20];

let a18 = a17.reduce((max,num)=>max>num?max:num,0); // means if max is greater return it , or num is greater return it , intial value as 0
console.log(a18);

//Use reduce() to count how many even numbers are in the array.

let a19 = [5, 12, 8, 20, 7, 14];

let count = a19.filter((num)=>num%2===0).reduce((s,num)=>s+1,0);
console.log(count);

//Use reduce() to calculate the sum of only the numbers greater than 20.

let a20 = [10, 25, 8, 40, 15, 30];

let c = a20.filter((num)=>num>20).reduce((su,num)=>su+num,0);
console.log(c);
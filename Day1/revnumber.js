let number = 78921;
let revnum = 0;

while (number>0){
    digit = number %10; //returns remainder
    revnum = revnum*10+digit;
    number = Math.floor(number/10); //math.floor is used to remove the decimals. , / operator returns qoutient.
}
console.log(revnum);

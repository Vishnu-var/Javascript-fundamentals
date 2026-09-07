let number = 3243234212;
let target = 3;
let counter = 0;
while(number > 0){
    digit = number%10;
    if(target == digit){
        counter++;
    }
    number = Math.floor(number/10);
}
console.log(target+" is repeated for "+counter+" times");
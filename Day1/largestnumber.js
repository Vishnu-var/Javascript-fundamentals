let int = 578373;

let maxnum = 0;

while(int>0){
    digit = int%10;
    if(maxnum<digit){
        maxnum =digit;
    }
    int = Math.floor(int/10);
}

console.log(maxnum);
function greet(){
    console.log("hi this is function calling");
}

greet();

function printer(name){
    console.log(name+" printed");
}

printer("vishnu");
printer("sai");

function add(a,b){
    sum = a+b;
    console.log(sum);
}
add(1,2);

function evenodd(a){
    if(a==0){
        console.log("not even nor odd");
    }else if(a%2 !=0){
        console.log("odd");
    }else{
        console.log("even");
    }
}

evenodd(0);

function bignum(a,b){
    if(a>b){
        console.log(a+ " is big");
    }else{
        console.log(b+" is big");
    }
}

bignum(5,4);

function countdigits(number){
    let original = number;
    let count = 0;
    let rev = 0;
    let sumofdigits = 0;
    while (number >0){
        let rem = number % 10;
        rev = rev*10+rem;
        number = Math.floor(number/10);
        sumofdigits +=rem;
        count++;
    }
    console.log(count);
    console.log(rev);
    console.log("sum of digits are "+sumofdigits);
    if(rev === original){
        console.log("palindrome");
    }else{
        console.log("not palindrome");
    }
}

countdigits(12344);

function vowelcounter(string){
    let counter = 0;
    for(let i = 0;i<string.length;i++){
        let ch = string[i];
        switch(ch){
            case 'a':
                counter++;
                break;
            case 'e':
                counter++;
                break;
            case 'i':
                counter++;
                break;
            case 'o':
                counter++;
                break;
            case 'u':
                counter++;
                break;                
        }
    }
    console.log(counter);
}

vowelcounter("owl");

function findmaxdigit(num){
    let maxdig = 0;
    while(num>0){
        let rem = num %10;
        num = Math.floor(num/10);
        if(rem >= maxdig){
            maxdig = rem;
        }
    }
    return maxdig;
}

let result = findmaxdigit(2438241);
console.log(result);
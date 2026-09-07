let str = "madam";
let rev = "";

for(let i =0;i<str.length;i++){
    rev += str[str.length-1-i]
}

console.log(rev);

if(str===rev){
    console.log("palindrome");
}else{
    console.log("not palindrome");
}
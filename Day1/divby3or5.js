let num = 18;
if(num%5 === 0 && num%3 === 0){
    console.log("by both 3 and 5");
}else if (num%5 === 0){
    console.log("only by 5");
}else if (num%3 === 0){
    console.log("only by 3");
}else{
    console.log("NOT BY BOTH");
}
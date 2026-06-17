const prompt = require("prompt-sync")();
let value = prompt("Enter the 'N' term:" );
let a= 0;
let b=1;
let sum=0;
for(let i=0;i<value;i++){
    sum = a+b;
    console.log(a);
    b=a;
    a=sum;
    sum=b;
}

//No recursive because the wtime complexity is more there as it is 2^n in recursive and in iteration it is n
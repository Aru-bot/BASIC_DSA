const prompt= require("prompt-sync")();
let value= Number(prompt("Enter Value:-"));
let ans=0;
const val=value;
const len= String(val).length;
while(value>0){//stop when empty. but with for loop it would be run all times and when while(value!=null) it will run infinite times because value at kast digit will give 0 then it will continue infinitely.
    
   ans+= Math.pow(value%10,len);
   value=Math.floor(value/10);
}
if (val===ans){
    console.log("Armstrong Number");
}
else{
    console.log("Invalid");
}
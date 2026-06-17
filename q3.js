const prompt= require('prompt-sync')();
let value= Number(prompt("Enter value:"));
let len = String(value).length;
let ans= 0;
const val=value;
while(len!=0){
  
   ans= (value%10)*Math.pow(10,len-1) + ans;
   value= Math.floor(value/10);
   len--;
   
}
if(ans===val){
console.log("Yes it is palindrome");}
else{
    console.log("Invalid");
}

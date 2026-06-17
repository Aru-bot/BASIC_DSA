const prompt= require('prompt-sync')();
let value= Number(prompt("Enter value:"));
let len = String(value).length;
//let ans= 0;
let output="";
while(len!=0){
  
   output+= value%10;
   //ans= (value%10)*Math.pow(10,len-1) + ans;
   value= Math.floor(value/10);
   len--;
   
}
console.log(output);


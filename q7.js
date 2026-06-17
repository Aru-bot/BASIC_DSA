const prompt= require("prompt-sync")();
let n = Number(prompt("Enter value:-"));
let length = String(n).length;
let sum=0;
for( let i=0; i<length;i++ ){
   sum+= n%10;
   n=Math.floor(n/10);   
}
console.log(sum);
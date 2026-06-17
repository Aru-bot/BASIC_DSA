const prompt= require('prompt-sync')();
let val= Number(prompt("Enter Value:"));
//let count=0; //If no initialisation then value will always be NaN

let isPrime=true;
if(val <= 1){
    isPrime = false;
}
for(let i=2;i<=Math.sqrt(val);i++){
        if (val%i===0){
            isPrime= false;
            
        }
        
    }
    console.log(isPrime)
 
       
const prompt= require("prompt-sync")();
let val = Number(prompt("Enter Number-"));
let sum=0;
let a=0;
const number= val;
for(let i = 1; i<= Math.sqrt(val);i++){
    if (val%i===0){
        a= val/i;
        
            if(a==val || a==i ){
                sum+= i;
                continue;}
            else{
            sum+= a+i;
        }
    
      
    }
}
if(number==sum){
    console.log("Yes Perfect Number");
    console.log(sum," == ",number);
}
else{
    console.log("Invalid");
}
//For loop starts at 1 for factors but not for arrays start at 0.
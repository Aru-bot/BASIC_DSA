const prompt= require("prompt-sync")();
let num=prompt("Enter Value:-");
let ans=1;
for(let i=num;i>0;i--){
    ans*=i;
}
    
console.log(ans);
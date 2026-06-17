const p=require("prompt-sync")();
let str= p("Enter String:-");
let ans="";
let answer=[];
   ans= str.split("").reverse().join("");

console.log(ans);

for(let i=str.length;i>0;i--){
    answer[i]=str[i];
}
console.log(ans);
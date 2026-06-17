const p=require("prompt-sync")();
let str= p("Enter String:-");
let ans="";
const org=str;
   ans= str.split("").reverse().join("");
if(ans==org){
    console.log("Palindrome");
}
else{
    console.log("Invalid");
}

//USING POINTERS


for(let i=str.length;i>0;i--){
    for(let j=0;j < str.length;j++){
     if(str[i]==str[j]);
      count++;
}
}
if(count=str.length/2){
    console.log("Palindrome");
}
else{
    console.log("Invalid");
}
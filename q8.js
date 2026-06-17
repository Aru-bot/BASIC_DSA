const prompt = require("prompt-sync")();
let n = Number(prompt("Enter Value:-"));

let arr=[];
let len = String(n).length;

for(let i=0; i<len;i++){
    arr[i] = n%10;
    //console.log(arr[i]);
    n=Math.floor(n/10);
}
let max= arr[0];
 for(let i=0; i<len;i++){
    if(max<arr[i]){
        max= arr[i];
    }
    else{
        continue;
    }
}
console.log(max);

let min= arr[0];
 for(let i=0; i<len;i++){
    if(min>arr[i]){
        min= arr[i];
    }
    else{
        continue;
    }
}
console.log(min);
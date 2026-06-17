const prompt= require("prompt-sync")();
let str=prompt("Enter value:-");
let freq={};
for(let i=0;i<str.length;i++){
     if (freq[str[i]]) {
        freq[str[i]]++;
    } else {
        freq[str[i]] = 1;
    }
}
console.log(freq);
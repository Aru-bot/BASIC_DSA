const prompt = require("prompt-sync")();
let str = prompt("Enter Value:-").toLowerCase();
let vowel=0;
let consonant=0;
for(let i=0;i<str.length;i++){
    if("aeiou".includes(str[i])){
        vowel++;
    }
    else{
        consonant++;
    }  
}
console.log("vowel=",vowel,"consonant=",consonant);
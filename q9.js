const prompt = require("prompt-sync")();
let val1= Nummber(prompt("Enter value 1:-"));
let val2= Number(prompt("Enter value 2:-"));

function gcd(val1,val2){
   
        if( val1 == 0 || val2 == 0 ){
           return Math.max(val1,val2);
        }
        return gcd (val2, val1%val2)
    
}
console.log(gcd(val1,val2))

/*If one number becomes 0,
the other number is the answer.

Otherwise,
keep reducing the problem using:
gcd(a, b) → gcd(b, a % b)

This is exactly the Euclidean Algorithm.*/
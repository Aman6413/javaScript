//Create a variable called x that is a random number b/w
//1 and 100 along with a variable called y that is a 
//random number b/w 1 and 50.
//Create a variable for the sum, difference, product,
//quotient, remainder of x and y. Log the output in a
//string that allows the two numbers of x and y along
//with the operators and result . 


let x = Math.round(Math.random()*100+1);
let y = Math.round(Math.random()*50+1);

let sum=x+y;
let sumOutput = `${x} + ${y} = ${sum}`;
console.log(sumOutput);

let difference = x-y;
let differenceOutput = `${x} - ${y} = ${difference}`;
console.log(differenceOutput);

let product = x*y;
let productOutput = `${x} * ${y} = ${product}`;
console.log(productOutput);

let quotient = x/y;
let quotientOutput = `${x} / ${y} = ${quotient}`;
console.log(quotientOutput);

let remainder = x%y;
let remainderOutput = `${x} % ${y} = ${remainder}`;
console.log(remainderOutput);



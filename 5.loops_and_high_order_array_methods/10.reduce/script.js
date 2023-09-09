// reduce() method executes a reducer function for array elements.
// reduce() method returns a single value : the function's accumulated result.
// reduce() method does not change the original array. 


const numbers = [1,2,3,4,5,6];
const sum= numbers.reduce((previousValue,currentValue)=>
previousValue+currentValue, 0
);
console.log(sum);
// 0 is a initial value 

// using a for loop

let total=0;
for(let i=0; i<numbers.length; i++){
    total+=numbers[i];
}
console.log(total);


const cart = [
    {id:1, name:'product 1', price:130},
    {id:2, name:'product 2', price:150},
    {id:3, name:'product 3', price:175}
];

// sum of price

const sump = cart.reduce((prev, curr)=>
prev + curr.price
, 0);
console.log(sump);
//function add(a, b){
  //  return a+b;
//}

// arrow function

const add = (a, b) =>{
    return a+b;
};

// implicit return

const sub = (a,b)=>a-b;

// can leave off () with a single parameter

const double = a=>a*2;

// returning an abject

const obj = ()=>({
    name:'aman',
    gender:'male'
});

// arrow function in a callback

const numbers = [1,2,3,4,5];
numbers.forEach(function(num){
    console.log(num);
});
numbers.forEach(num => console.log(num));


console.log(add(1,2));
console.log(sub(1,2));
console.log(double(23));
console.log(obj());
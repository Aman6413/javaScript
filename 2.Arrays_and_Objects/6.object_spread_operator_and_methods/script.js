//spread operator
let x;
const obj1 = {a:1,b:2};
const obj2 = {c:3,d:4};
const obj3 = {...obj1,...obj2};

const obj4 = Object.assign({},obj1,obj2);

//array of abject
const arr = [
    {name:'aman',id:123},
    {name:'chirag',id:456},
    {name:'kohli',id:789}
];

//array of keys
x=Object.keys(obj3);

x=Object.keys(obj3).length;

//array of values
x=Object.values(obj3);

//array of key-value pair
x=Object.entries(obj3);

//to check whether object has that property or not
x=obj3.hasOwnProperty('d');


console.log(x);
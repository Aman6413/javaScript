let x;

//array literals
const number = [1,2,3,4,5];
const mixed = [1,'red',2,'blue',null,true];


//array constructor
const fruits = new Array('mango','orange','apple');


x=number[3];
x=number[2]+number[4];
x= `My favorite color is ${mixed[1]}`; // template literals

x=number.length;

mixed[3]=4;
x=mixed;

fruits.length=2;
x=fruits;

number[5]=6;
number[number.length]=7;// add the element at the last
x=number;


console.log(x);
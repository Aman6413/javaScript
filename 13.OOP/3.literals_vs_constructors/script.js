const strLit = 'hello';
const strObj = new String('hello');

console.log(strLit, typeof strLit);
console.log(strObj, typeof strObj);

//Boxing
console.log(strLit.toUpperCase()); //At back stage string literal is converted into string object.
console.log(strLit[0]);

//Unboxing
console.log(strObj.valueOf(), typeof strObj.valueOf());

console.log(strLit.constructor);
console.log(strObj.constructor);

console.log(strLit instanceof String);
console.log(strObj instanceof String);

//Other types
const numLit = 20;
const numObj = new Number(20);

console.log(numLit, typeof numLit);
console.log(numObj, typeof numObj);

const boolLit = true;
const boolObj = new Boolean(true);

console.log(boolLit, typeof boolLit);
console.log(boolObj, typeof boolObj);

const arrLit = [1, 2, 3, 4, 5];
const arrObj = new Array(1, 2, 3, 4, 5);

console.log(arrLit, typeof arrLit);
console.log(arrObj, typeof arrObj);

const funLit = function(x){
    return x * x;
};

console.log(funLit, typeof funLit);
console.log(funLit(3));

const funObj = new Function('x', 'return x * x');

console.log(funObj, typeof funObj);
console.log(funObj(3));

const obj1 = {};

const obj2 = new Object();

console.log(obj1, typeof obj1);
console.log(obj2, typeof obj2);
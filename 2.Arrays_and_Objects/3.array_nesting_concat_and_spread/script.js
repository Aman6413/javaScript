let x;

const cricketers = ['virat', 'dhoni', 'sachin'];
const footballers = ['messi', 'ronaldo', 'neymar'];

//nesting = storing one or more array into another array.
//cricketers.push(footballers);
//x=cricketers[3][2];

const allplayers = [cricketers, footballers];
x=allplayers[1][2];

//concat = storing elements of one array into other to form another array.
x = cricketers.concat(footballers);

//spread operator(...) = can be use as nesting and concat both
x=[...cricketers, ...footballers];// work as concat
x=[...cricketers, footballers];// work as nesting

//flatten arrays
const arr = [1,2,[3,4],5,5,[7,8]];
x=arr.flat();// nested is flatten

//static methods on array object

x = Array.isArray(cricketers);// check whether the array is there is not
x = Array.from('12345678');

const a=1;
const b=2;
const c=3;
x=Array.of(a,b,c);


console.log(x);
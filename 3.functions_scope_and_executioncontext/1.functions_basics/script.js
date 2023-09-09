function hello()  // declaration
{
 console.log('hello world');  // body
}
hello();  // calling or running a function


function sum(num1, num2)  // num1 and num2 are parameters
{
    console.log(num1 + num2);
}
sum(4, 6)  // 4 amd 6 are arguments

function subtract(num1, num2)
{
    return num1 - num2;
    console.log('hi'); // after returning we have exited the function
}
 const sub = subtract(12, 4);
 console.log(sub, subtract(13, 6));
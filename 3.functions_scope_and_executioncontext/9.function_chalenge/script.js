// chalenge 1

// Create a function called `getCelsius()` that takes a temperature in
//Fahrenheit as an argument and returns the temperature in celsius.
//For bonus points, write it as a one line arrow function


//using normal function
//function getCelcius(f){
  //  let c;
    //return c=(f-32)*5/9;
//}
//console.log( `the temp is ${getCelcius(32)} degree celcius`);

// using arrow function
const getCelcius = (f)=>{
    let c;
    return c=(f-32)*5/9;
};
console.log(getCelcius(32));

// chalenge 2

//Create an arrow function called `minMax()` that takes in an array of
// numbers and returns an object with the minimum and maximum numbers
// in the array.


const minMax = (arr)=>{
    const min = Math.min(...arr);
    const max = Math.max(...arr);

    return {
        min,
        max
    };
};
console.log(minMax([1,2,3,4,5,6]));

// chalenge 3

//Create an IIFE (Immediately Invoked Function Expression) that takes in the
// length and width of a rectangle outputs it to the console in a message as
// soon as the page loads.

(function(length, width){
    const area = length*width;
    const output = `the area of rectangle of length ${length} and width ${width} is ${area}`;
    console.log(output);
})(10,5);

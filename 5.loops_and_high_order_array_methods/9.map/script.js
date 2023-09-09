 // map() creates a new array from calling a function for every element.
 // map() does not change the original array.
 
 
 
 const numbers = [1,2,3,4,5];
// const double = numbers.map(num=>num*2);
// console.log(double);

// same as with for each

const double = [];
numbers.forEach(num=>
    double.push(num*2)
);
console.log(double);


const companies = [
    {name:'company one',category:'finance',start:'1981',end:'2004'},
    {name:'company two',category:'retail',start:'1992',end:'2008'},
    {name:'company three',category:'auto',start:'1999',end:'2007'},
    {name:'company four',category:'retail',start:'1989',end:'2010'},
    {name:'company five',category:'technology',start:'2009',end:'2014'},
    {name:'company six',category:'finance',start:'1987',end:'2010'},
    {name:'company seven',category:'auto',start:'1986',end:'1996'},
    {name:'company eight',category:'technology',start:'2011',end:'2016'},
    {name:'company nine',category:'retail',start:'1981',end:'1989'},
];

// create an array of company names

const cname = companies.map(company=>
    company.name    
);
console.log(cname);

// create an array with just company name and category

const x = companies.map(company=>
    `name:${company.name} & category:${company.category}`   
);
console.log(x);

// create an array of the length of each company in years

const cyears = companies.map(company=>
       `${company.name} is ${company.end-company.start} old `
);
console.log(cyears);


// chain map methods

const sqrtAndDouble = numbers
.map(num=>Math.sqrt(num))
.map(sqrt=>sqrt*2);
console.log(sqrtAndDouble);


// chaining different methods

const EvenDouble = numbers
.filter(num=>num%2===0)
.map(even=>even*2);
console.log(EvenDouble);
// the filter() method creates a new array filled with elements that passes a test provided by a function. 
// the filter() method does not change the original array.


// const numbers = [,1,2,3,4,5,6,7,8,9,10];
// const oddnumbers = numbers.filter(function(num){
//     return num%2!==0;
// });
// console.log(oddnumbers);

//  shorter method

// const evennumbers = numbers.filter(num=>num%2===0);
// console.log(evennumbers);

// same with for each

// even = [];
// numbers.forEach(num=>{
//     if(num%2===0){
//         even.push(num);
//     }
// });
// console.log(even);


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

// get only retail companies

const retailCompanies = companies.filter(company=>
   company.category==='retail'
);
console.log(retailCompanies);

// get companies that started in or after 1980 and ended in or before 2005

const x = companies.filter(company=>{
    return (company.start>=1980,
    company.end<=2005);
}
);
console.log(x);

// get companies that lasted 10 years or more

const y = companies.filter(company=>
    company.end-company.start>=10
);
console.log(y);
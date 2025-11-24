// Take the `people` array and create an array called
// `youngPeople` that stores objects with ONLY `name` 
// and `email` properties of all the people that are 25
// and under. The `name` property should have their 
// first and last name.


const people = [
    {
        firstName: 'Aman',
        lastName: 'Malhotra',
        email: 'amanmalhotra6413@gmail.com',
        phone: 8950067431,
        age: 18
    },
    {
        firstName: 'Chirag',
        lastName: 'Malhotra',
        email: 'malhotrachirag2838@gmail.com',
        phone: 9813935486,
        age: 25
    },
    {
        firstName: 'Usha',
        lastName: 'Malhotra',
        email: 'ushamalhotra1234@gmail.com',
        phone: 9255517627,
        age: 49
    },
    {
        firstName: 'Virat',
        lastName: 'Kohli',
        email: 'viratkohli@gmail.com',
        phone: 1234567898,
        age: 34
    }
];


const youngPeople = people.filter(person=>
     person.age<=25)
     .map((person)=>{
     return{
        name: person.firstName + ' ' + person.lastName,
        email: person.email
     }
    }
);
    console.log(youngPeople);


// Add all of the positive numbers in the array.
// **Expected Result:**
// ```JavaScript
// const numbers = [2, -30, 50, 20, -12, -9, 7];
// console.log(positiveSum); // 79


 const numbers = [2, -30, 50, 20, -12, -9, 7];
 let sum = 0;
 const positiveSum = numbers.forEach(num=>{
     if(num>0){
         sum+=num;
     }
  }       
 );// we can use filter and reduce also.
 console.log(sum);
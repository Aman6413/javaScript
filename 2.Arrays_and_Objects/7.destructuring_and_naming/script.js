// const name = 'aman';
// const age = 18;
// const gender = 'male';

// const obj1 = {
//     name,       // reduces over typing 
//     age,
//     gender
// };

// console.log(obj1);

// //destructuring
const obj2 = {
    fruit: 'mango',
    color: 'yellow',
    taste: 'sweet',
    place: {
      state: 'haryana'
    }
};

const {fruit: aaam, color, place:{state}}= obj2;

console.log(aaam);

// //destructure array
const arr = [1,2,3,4,5];
 const [a,b,...rest] = arr;// ...rest contains rest of the elements in a single array

 console.log(a,b,rest);
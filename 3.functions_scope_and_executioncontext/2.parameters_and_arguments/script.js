// // default parameter

// function registration(user){
//     if(!user){
//        user = 'Aman';
//     }

//     return user + ' is registered';
// } 
// console.log(registration());


// // rest parameter

// function sum(...number){
//     let total = 0;
//     for(const num of number){
//         total+=num;
//     }

//     return total;
// }
// console.log(sum(1,3,4,5,6));


// // object as parameter

// function logginUser(user){
//     return `the user ${user.name} is logged in with id ${user.id}`;
// }
// const user = {
//     name :'aman',
//     id : 123
// };
// console.log(logginUser(user));
// console.log(
//     logginUser({
//         name:'chirag',
//         id:456
//     }
//     )
// );


// // array as parameter

function getRandom(arr){
    const randomIndex = Math.floor(Math.random()*arr.length);
    const item = arr[randomIndex];
    console.log(item);
}
getRandom([1,3,2,4,6,7]);


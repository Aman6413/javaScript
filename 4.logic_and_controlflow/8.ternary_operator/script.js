const age = 20;

// using if statement
if(age>=18){
    console.log('adult');
}else{
    console.log('child');
}

// using ternary operator
age>=18 ? console.log('adult') : console.log('child');

// assigning conditional value to a variable
const adult = age>=18 ? true : false;
console.log(adult);

// multiple statements

const auth = true;
// let redirect;
 
// if(auth){
//     alert('welcome to dashoard');
//     redirect = '/dashboard';
// }else{
//     alert('access denied');
//     redirect = '/login';
// }

// const redirect = auth ? (alert('welcome to dashboard')
// , '/dashboard') : (alert('access denied')
// , '/login');
// console.log(redirect);


auth ? console.log('welcome to dashboard') : null // in ternary operator we have to use else
auth && console.log('welcome to dashboard'); 
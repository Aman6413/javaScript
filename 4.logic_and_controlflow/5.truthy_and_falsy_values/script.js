// falsy values:
// 1. false
// 2. 0
// 3. "" or '' (empty string)
// 4. null
// 5. undefined
// 6. NaN

// truthy values:
// 1. everything else that is not falsy
// 2. true
// 3. '0' (0 in a string)
// 4. ' ' (space in a string)
// 5. 'false' (false in a string)
// 6. [] (empty array)
// 7. {} (empty object)
// 8. function (){} (empty function)


const x = false;

if(x){
    console.log('this is truthy');
}else{
    console.log('this is falsy');
}


// truthy and falsy caveats

const children = 0;
if(!isNaN(children)){
    console.log(`you have ${children} children`);
}else{
    console.log('please enter the no of children');
}


// checking for empty arrays

const name = [];
if(name.length){
    console.log('aman');
}else{
    console.log('chirag');
}


// checking for empty object

const user = {};
if(Object.values(user).length){
    console.log('hi');
}else{
    console.log('hello');
}

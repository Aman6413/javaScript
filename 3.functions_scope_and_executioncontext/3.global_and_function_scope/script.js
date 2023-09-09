const x = 5;

console.log(x, 'in global');

function hello(){
    console.log(x, 'in function');
}
hello();

if(true){
    console.log(x, 'in block');
}

function hi(){
    y = 3
    console.log(y);
}
//console.log(y);  // because scope of y is in the function(body) only
hi();


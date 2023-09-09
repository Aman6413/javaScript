if(true){
    const a = 1;
    let b = 2;
    var c = 3;
}
//console.log(a);  // const has a block scope
//console.log(b);  // let also has a block scope
console.log(c);  // var has a global scope

function aman(){
    var d = 4;
    console.log(d);
}
aman();
//console.log(d);  // var is a function scope
// var is a global scope in any block but in function var is a function scope

// when we create a var then it get added to window object
// while const and let doesn't get added tp window object
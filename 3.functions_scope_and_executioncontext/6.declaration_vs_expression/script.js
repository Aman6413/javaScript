// function declaration

console.log(first(' malhotra'));  // in this we can call function before declaration

function first(sirname){
    return 'aman'+sirname;
} // no semicolon



// function expression 

//console.log(second('chirag'));  // in expression we can't call function before declaration
// because second is a name of variable which can not be defined before declaration

const second = function(name){
    return name+' malhotra';
}; // semicolon

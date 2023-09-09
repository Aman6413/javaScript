// the forEach() method calls a function for each element in an array.


const arr = [1,2,3,4,5];
arr.forEach(function(elements){
    console.log(elements);
});


arr.forEach((elements,index,arr)=>
console.log(elements,index,arr)
);


const arrOfObj = [
    {name:'aman'},
    {name:'chirag',gender:'male'},
    {name:'kohli',profession:'cricketer'}
];
arrOfObj.forEach((elements) => 
console.log(elements.name));
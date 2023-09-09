const obj1 = {
    a:1,
    b:2,
    c:3
};

//convert object to JSON
const str = JSON.stringify(obj1);

//convert back to object
const obj2 = JSON.parse(str);

console.log(obj2);

// array of objects can also be converted in similar way
// if want to access particular property of JSON then first we have to use parse method

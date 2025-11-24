//[[Configuration]] - If `true`, the property can be deleted and these attributes can be modified, otherwise not.
//[[Enumerable]] - If `true`, the property will be returned in a `for...in` loop, otherwise not.
//[[Writable]] - If `true`, the value of the property can be changed, otherwise not.
//[[Value]] - The value of the property.


let descriptor = Object.getOwnPropertyDescriptor(Math, 'PI');

const rectObj = {
    name: 'Rectangle 1',
    width: '10',
    height: '20'
};

Object.defineProperty(rectObj, 'name', {
    writable: false,
    configurable: false,
    enumerable: false
});

descriptor = Object.getOwnPropertyDescriptor(rectObj, 'name');
console.log(descriptor);

rectObj.name = 'New name'; // will not change
delete rectObj.name; // will not delete

console.log(rectObj);

for(let [key, value] of Object.entries(rectObj)){
    console.log(`${key}: ${value}`);
} // will not show name

console.log(Object.getOwnPropertyDescriptors(rectObj));
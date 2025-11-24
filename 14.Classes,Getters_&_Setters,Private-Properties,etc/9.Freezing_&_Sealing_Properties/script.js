// Sealing - Prevents properties from being added or removed. can still be changed.
// Freezing - Prevents properties from being added, removed or changed.


const rectObj = {
    name: 'Rectangle 1',
    width: 10,
    height: 20
};

Object.seal(rectObj);

let descriptors = Object.getOwnPropertyDescriptors(rectObj);
console.log(descriptors);

rectObj.color = 'red';
delete rectObj.name;
rectObj.width = 15;

console.log(rectObj);

const circleObj = {
    name: 'Circle 1',
    radius: 30
};

Object.freeze(circleObj);

descriptors = Object.getOwnPropertyDescriptors(circleObj);
console.log(descriptors);

circleObj.color = 'red';
delete circleObj.name;
circleObj.radius = 20;

console.log(circleObj);

console.log('rectObj is sealed?', Object.isSealed(rectObj));
console.log('rectObj is frozen?', Object.isFrozen(rectObj));
console.log('circleObj is sealed?', Object.isSealed(circleObj));
console.log('circleObj is frozen?', Object.isFrozen(circleObj));
const myMap = new Map();

myMap.set('Name', 'Aman');
myMap.set(1, 'Red');
myMap.set(2, 'Blue');

console.log(myMap.get('Name'));
console.log(myMap.get(1));
console.log(myMap.get(2));

console.log(myMap.size);

console.log(myMap.has(1));
console.log(myMap.has(3));

myMap.delete(2);

console.log(myMap);

const peopleMap = new Map();

peopleMap.set('Aman', {phone: '8950067431', email: 'amanmalhotra6413@gmail.com'});
peopleMap.set('Chirag', {phone: '9813935486', email: 'malhotrachirag2838@gmail.com'});
peopleMap.set('Usha', {phone: '9255517627', email: 'ushamalhotra2822@gmail.com'});

peopleMap.forEach(person => console.log(person.email));

console.log(peopleMap.keys());
console.log(peopleMap.values());
console.log(peopleMap.entries());

const iterator = peopleMap.values();

console.log(iterator.next());
console.log(iterator.next());
console.log(iterator.next());
console.log(iterator.next());

const peopleToArray = Array.from(peopleMap);
console.log(peopleToArray);
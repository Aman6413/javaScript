const set = new Set([1, 2, 3, 4, 1, 2, 3]);

set.add(5);

console.log(set.has(3));
console.log(set.has(6));

set.delete(2);

console.log(set);

const setToArray = Array.from(set);
console.log(setToArray);

for(let item of set){
    console.log(item);
}

const iterator = set.values();

console.log(iterator.next());
console.log(iterator.next());
console.log(iterator.next());
console.log(iterator.next());
console.log(iterator.next());

set.clear();
console.log(set);
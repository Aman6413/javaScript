// loop over arrays

const arr = [1,2,3,4,{name:'aman'}];
for(const elements of arr){
    console.log(elements);
}

// loop over string

const str = 'aman malhotra';
for(const letters of str){
    console.log(letters);
}

// loop over maps

const map = new Map();
map.set('name', 'aman');
map.set('gender', 'male');
for(const [key,value] of map){
    console.log(key, value);
}
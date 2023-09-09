// && - will return the first falsy value or last value
let a;
a = 1 && 2;
a = 1 && '' && 3;
a = 1 && 2 && 0;

console.log(a);

// || - will return the first truthy value or last value
let b;
b = 0 || '' || false;
b = 1 || 2 || 3;

console.log(b);

// ?? - returns the right side operand when the left is null or undefined
let c;
c = null ?? 2;
c = undefined ?? 3;
c = 0 ?? 4;

console.log(c);

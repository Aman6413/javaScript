let x;

const arr = [1,2,3,4];

// arr.push(5);//added at the last
// arr.pop();//removed last element
// arr.unshift(0);//added in the beginning
// arr.shift();//removed form the beginning
// arr.reverse();

x=arr.includes(4);// check the presence and absence of element
x=arr.indexOf(3);
x=arr.slice(1,3);// index[1] is involved but index[3] is not involved
//x=arr.splice(0,3);// starting point is [0] and 3 means no of elements to be displayed and it also change the original array
//x=arr.splice(1, 1);// to take any one element from array
x=arr.splice(1,3).reverse().toString().charAt(1);// charAt doesn't work on array


console.log(x);
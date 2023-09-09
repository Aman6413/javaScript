// 1. use some of any methods that we looked at to mutate the following array to = expected result below:
// const arr = [1,2,3,4,5];
// expected result:
// [6,5,4,3,2,1,0];


const arr = [1,2,3,4,5];
arr.push(6);
arr.unshift(0);
arr.reverse();
console.log(arr);


// 2. combine the arr1 and arr2 into a new arr3 with the following elements:
// const arr1 = [1,2,3,4,5];
// const arr2 = [5,6,7,8,9,10];
// notice that both arr1 and arr2 include number 5. you will have to find a way to get rid out of the extra 5
// expected result:
// [1,2,3,4,5,6,7,8,9,10];


const arr1 = [1,2,3,4,5];
const arr2 = [5,6,7,8,9,10];
arr1.pop();
const arr3 = arr1.concat(arr2);
console.log(arr3);
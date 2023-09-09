// ||= : assigns the right side value only if the left is a falsy value

let x = false;
 if(!x){
    x = 1;
 }

 x = x || 1;

 x ||= 1;
 console.log(x);

 // &&= : assigns right side value only if left is a truthy value

  let y = 2;
  if(y){
    y = 3;
  }

  y = y && 3;

  y &&= 3;
  console.log(y);

  // ??= : assigns right side value only if left is null or undefined

let z = null;
if(!z){
    z = 4;
}

z = z ?? 4;

z ??= 4;
console.log(z);


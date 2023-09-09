let x;

x=5+'5';//in addition number 5 is converted into string and has an output of 55 string
x=5+Number('5');
x=5*'5';// in multiplication string 5 is converted into number and has an output of 25 number 
x=5+null;
x=Number(null);
x=5+true;
x=5+false;
x=5+undefined;
console.log(x, typeof x);
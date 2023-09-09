let x;

let d= new Date();// object type

x=d.toString();

x=d.getTime();
x=d.valueOf();

x=d.getFullYear();
x=d.getMonth();
x=d.getMonth() + 1;
x=d.getDate();
x=d.getDay();
x=d.getHours();
x=d.getMinutes();
x=d.getSeconds();
x=d.getMilliseconds();

x= `${d.getDate()}-${d.getMonth()+1}-${d.getFullYear()}`;

x= Intl.DateTimeFormat('default', {month:'long'}).format(d);

x=d.toLocaleString('default', {month:'short'});

x=d.toLocaleString('default', {});


console.log(x);

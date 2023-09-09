let x;

const person = {
    name: 'aman' ,
    age: 18 ,
    address: {//nesting
        city:'ganaur',
        state: 'haryana'
    },
    marks:[33,34,22]
};

x=person.name;
x=person['age'];
x=person.address.city;
x=person.marks[2];

person.name='aman malhotra';
person['age']=19;

delete person.marks;

person.gender='male';

x=person;


console.log(x);
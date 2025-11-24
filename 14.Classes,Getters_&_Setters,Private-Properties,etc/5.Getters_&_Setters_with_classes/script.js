class Person{
    constructor(firstName, lastName){
        this._firstName = firstName;
        this._lastName = lastName;
    }

    get firstName(){
        return this.capitalizeFirst(this._firstName);
    }

    set firstName(value){
        this._firstName = this.capitalizeFirst(value);
    }

    get lastName(){
        return this.capitalizeFirst(this._lastName);
    }

    set lastName(value){
        this._lastName = this.capitalizeFirst(value);
    }

    get FullName(){
        return `${this.firstName} ${this.lastName}`;
    }

    capitalizeFirst(value){
        return value.charAt(0).toUpperCase() + value.slice(1);
    }
}

const person1 = new Person('aman', 'malhotra');

console.log(person1.firstName);

console.log(person1.lastName);

person1.firstName = 'aman';

person1.lastName = 'malhotra';

console.log(person1.FullName);

console.log(person1);
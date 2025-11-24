function Shape(name){
    this.name = name;
}

Shape.prototype.logName = function(){
    console.log(`Shape Name: ${this.name}`)
};

function Rectangle(name, width, height){
    Shape.call(this, name);

    this.width = width;
    this.height = height;
}

//Inherits shape prototypes
Rectangle.prototype = Object.create(Shape.prototype);

function Circle(name, radius){
    Shape.call(this, name);

    this.radius = radius;
}

//Inherits shape prototypes
Circle.prototype = Object.create(Shape.prototype);

//Set prototype constructors
Rectangle.prototype.constructor = Rectangle;
Circle.prototype.constructor = Circle;

const rect = new Rectangle('Rectangle 1', 10, 20);

const cir = new Circle('Circle 1', 30);

console.log(rect);
console.log(cir);

rect.logName();

console.log(rect.constructor);
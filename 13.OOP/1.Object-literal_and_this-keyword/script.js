const rectangle = {
    width: 10,
    height: 15,
    area: function(){
        return this.width * this.height;
    }
};

console.log(rectangle.area());

//The main disadvantage of object literal is that suppose we have to create 100 rectangles then we have to write the code for 100 object literals i.e very complex.
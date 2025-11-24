class Rectangle{
    constructor(name, width, height){
        this.name = name;
        this.width = width;
        this.height = height;
    }

    area(){
        return this.width * this.height;
    }

    static getClass(){
        return 'Rectangle';
    }
}

const rect = new Rectangle('Rect 1', 10, 20);
console.log(Rectangle.getClass());
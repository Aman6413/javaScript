const rectanglePrototypes = {
    area: () => this.width * this.innerHeight,
    perimeter: () => 2 * (this.width + this.height),
    isSquare: () => this.width === this.height
};

function createRectangle(width, height){
    return Object.create(rectanglePrototypes, {
        width: {
            value: width
        },
        height: {
            value: height
        }
    });
}

const rect = createRectangle(10, 20);

console.log(rect);
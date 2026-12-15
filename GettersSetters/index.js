class Rectangle {
  constructor(width, height) {
    this.width = width;
    this.height = height;
  }

  set width(newWidth) {
    if (newWidth < 0 || isNaN(newWidth)) {
      console.error("Width must be positive");
    } else {
      this._width = newWidth;
    }
  }

  set height(newHeight) {
    if (newHeight < 0 || isNaN(newHeight)) {
      console.error("Height must be positive");
    } else {
      this._height = newHeight;
    }
  }

  get width() {
    return this._width.toFixed(1);
  }

  get height() {
    return this._height.toFixed(1);
  }

  get area() {
    return (this._width * this._height).toFixed(1);
  }
}

const rectangle = new Rectangle(3, 4);

console.log(rectangle.width);
console.log(rectangle.height);
console.log(rectangle.area);

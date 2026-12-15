// Class - provides a more structured and cleaner way to work with objects

class Product {
  constructor(name, price) {
    this.name = name;
    this.price = price;
  }

  displayProduct() {
    console.log(`Product Name: ${this.name}`);
    console.log(`Product Price: ${this.price.toFixed(2)}`);
  }

  calculateTotal(salesTax) {
    return this.price + this.price * salesTax;
  }
}

const product1 = new Product("Shirt", 19.99);
const product2 = new Product("Pants", 22.5);
const product3 = new Product("Underwear", 100.0);

let salesTax = 0.05;

product1.displayProduct();
product2.displayProduct();
product3.displayProduct();

console.log(
  `Total price including tax is ${product1.calculateTotal(salesTax)}`,
);

//Static =keyword that defines properties or methods that belons to the the class itself rather than objects(
// class owns anything static)

class MathUtil {
  static PI = 3.14159;

  static getDiameter(radius) {
    return radius * 2;
  }
}

console.log(MathUtil.PI);
console.log(MathUtil.getDiameter(2));

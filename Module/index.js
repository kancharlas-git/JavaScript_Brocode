import { pi, getCircumference, getArea, getVolume } from "./mathUtil.js";

console.log(pi);
const Circumference = getCircumference(10);
const area = getArea(15);
const volume = getVolume(10);

console.log(`${Circumference.toFixed(2)}cm`);
console.log(`${area.toFixed(2)}cm^2}`);
console.log(`${volume.toFixed(2)}cm^3}`);

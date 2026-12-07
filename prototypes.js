/* Originally JS didn't use classes. How to implement inheritance? => Prototypes
Existing objects connected in an appropriate way to newly created objects = Prototype object model.
ECMA6 standard introduced classes into JS as an alternative to prototypes and constructors = Classes => check my repo Classes - JSA#3 - Basic way to create and manage objects*/
let point1 = { x: 1, y: 2 };
let point2 = { color: "blue" };
point2.__proto__ = point1; // point1 object is d prototype of point2 object - absolutely don't use _proto_: obsolete, withdrawn from d standards and slow.

console.log(Object.getOwnPropertyNames(point1));
console.log(Object.getOwnPropertyNames(point2));
console.log(point1.color); // undefined
console.log(point2.color);
console.log(point2.x);
point2.x = 10;
/* New property - changing d value pf d property inherited from d prototype. 
If JS doesn't find a property directly in d object, it creates 1, and assign a new value to it. This way, among other things, d properties of d prototype are protected.*/ 
console.log(point2.x);
console.log(point1.x); // 1 - not following d chain of prototypes
console.log(Object.getOwnPropertyNames(point1));
console.log(Object.getOwnPropertyNames(point2));
// Test - changing d value of 1 of d properties in d point object (which is my prototype)
point1.x = 100;
console.log(point1.x); // 100
console.log(point2.x); // 10
// Change is visible both at d level of d 2 point objects => that's y __proto__ is not recommended
point1.y = 100;
console.log(point1.y); // 100
console.log(point2.y); // 100

// __proto__ unrecommended way: let's sort it out!!!
let figure = {
    getType: function () {
        return this.type ? this.type : "unknown";
    }
};
let circle = {
    type: "circle",
    center: { x: 1, y: 2 },
    radius: 100
};
circle.__proto__ = figure; // assigning a figure as d prototype of circle => unrecommended way
console.log(figure.getType()); // unknown
console.log(circle.getType()); // circle
// Valid alternatives:
// 1A - Object.setPrototypeOf() allow me to associate d target object with d prototype object
Object.setPrototypeOf(circle, figure);
let proto1 = Object.getPrototypeOf(circle); // 1B - Object.getPrototypeOf() returns d prototype of d indicated object
console.log(proto1);
console.log(circle.getType()); // circle
// let proto2 = Object.getPrototypeOf(figure);
// console.log(proto2); // TypeError: proto2.getType is not a function
// 2 - Object.create() an empty object on d basis of d selected prototype, completing it later with d necessary fields
let circle1 = Object.create(figure);
circle1.type = "circle";
circle1.center = { x: 0, y: 0 };
circle1.radius = 100;
console.log(circle1.getType());
// 3 - Constructor: 1st of all defining d Fig constructor (which will craete a fig object)
let Fig = function () {
    this.getType = function () {
        return this.type ? this.type : "unknown"
    }
};
/* Binding d fig object to it as a prototypes. Until now d prototype has been connected directly to d object.
This time I bind it to a function that will create objects.*/
let fig = new Fig;
// Defining d Circle constructor
let Circle = function (center, radius) {
    this.type = "circle";
    this.center = center;
    this.radius = radius;
};
Circle.prototype = fig;
let circle10 = new Circle({ x: 0, y: 0 }, 10);
let circle20 = new Circle({ x:100, y:100 }, 100);
// For d sake of variety, let me define another constructor
let Triangle = function (v1, v2, v3) {
    this.type = "triangle";
    this.vertices = [v1, v2, v3] // (v1, v2, v3) works as well
};
Triangle.prototype = fig;
let triangle1 = new Triangle({ x: 0, y: 0 }, { x: 50, y: 50 }, { x: 10, Y: 100 })
console.log(circle10.getType());
console.log(circle20.getType());
console.log(triangle1.getType());
/* If using prototypes, it's definitely best to use a method based on a constructor or Object.create()
1 more test: a very useful feature of prototypes. D prototype is an object, so I can modify it by adding new methods.*/
Circle.prototype.hi = function () { console.log("Gig in Berlin was amazing!!!") };
/* Just modified d fig object, which is a prototype of d circle10, circle20 and triangle1 objects. 
What's important is that d hi method will be available not only for objects newly created with d Circle or Triangle constructor, but for all existing objects, whose prototype is fig.*/
circle10.hi();
triangle1.hi();
fig.hi();
// D feature of prototypes presented here allows for modifications to existing objects (e.g. predefined object).
// Using d String constructor as an example
let testString = new String("Forza Magica Roma!!!");
console.log(testString.length);
// Like every designer, String also has d prototype property.
String.prototype.hi = function () { console.log("Daje Maggica Roma!!!"); };
console.log(testString);
testString.hi();
// Autoboxing - "abc" is a primitive value, but with d dot notation is treated as an object
"abc".hi();



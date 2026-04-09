const person1 = {
  firstName: "Nur ",
  lastName: "Mohammad",
  age: 24,
  isEmployed: false,
  sayHello: function () {
    console.log("Hi I'm Nur Mohammad");
  },
};
const person2 = {
  firstName: "abc ",
  lastName: "def",
  age: 100,
  isEmployed: true,
  sayHello: () => console.log("Hi I'm abc"),
};

console.log(person1.firstName);
console.log(person1.lastName);
console.log(person1.age);
console.log(person1.isEmployed);

console.log(person2.firstName);
console.log(person2.lastName);
console.log(person2.age);
console.log(person2.isEmployed);

person1.sayHello();
person2.sayHello();

//this
const person3 = {
  Name: "Nur Mohammad ",
  favFood: "burger",
  sayHello() {
    console.log(`HIIIIII I am ${this.Name}`);
  },
  eat() {
    console.log(`I am eating ${this.favFood}`);
  },
};

person3.sayHello();
person3.eat();

//constructor

function car(make, mdoel, year, color) {
  ((this.make = make),
    (this.mdoel = mdoel),
    (this.year = year),
        (this.color = color)),
      this.drive = function(){console.log(`You drive the ${this.mdoel}`)}
}

const car1 = new car("Ford", "Mustang", 2024, "red");
const car2 = new car("chevrolet", "camero", 2025, "blue");
const car3 = new car("Dodge", "charger", 2026, "yellow");

console.log(car1.make);
console.log(car1.mdoel);
console.log(car1.year);
console.log(car1.color);

console.log(car2.make);
console.log(car2.mdoel);
console.log(car2.year);
console.log(car2.color);

console.log(car3.make);
console.log(car3.mdoel);
console.log(car3.year);
console.log(car3.color);

car1.drive();
car2.drive();
car3.drive();


// const person = {
//     fullName: "Nur Mohammad",
//     age: 24,
//     isStudent: true,
//     hobbies: ["playing", "cooking"],
//     address: {
//         street: "abc",
//         city: "def",
//         country:"bangladesh"
//     }
// }

// console.log(person.fullName);
// console.log(person.age);
// console.log(person.isStudent);
// console.log(person.hobbies[1]);
// console.log(person.address.city);

// for (const property in person.address) {
//     console.log(person.address[property]);

// }

// class Person {
//   constructor(name, age, ...address) {
//     this.name = name;
//     this.age = age;
//     this.address = new Address(...address);
//   }
// }

// class Address {
//   constructor(street, city, country) {
//     this.city = city;
//     this.street = street;
//     this.country = country;
//   }
// }

// const person1 = new Person("Nur Mohammad", 24, "savar", "abc", "Bangladesh");

// const person2 = new Person("Modon", 25, "mirpur", "def", "India");

// console.log(person1.address);

const fruits = [
  { name: "apple", color: "red", calories: 95 },
  { name: "orange", color: "yellow", calories: 98 },
  { name: "banana", color: "yellow", calories: 85 },
  { name: "coconut", color: "green", calories: 195 },
];
// console.log(fruits[3].calories);

// console.log(fruits);

// fruits.push({ name: "grape", color: "purple", calories: 200 });
// console.log(fruits);

// fruits.pop();
// console.log(fruits);
// fruits.splice(1, 2);
// console.log(fruits);

// fruits.forEach((fruit) => console.log(fruit.color));

// //map
// const fruitNames = fruits.map((fruit) => fruit.name);
// console.log(fruitNames);

//filter
const yellowfruits = fruits.filter((fruit) => fruit.color === "yellow");
console.log(yellowfruits);

//reduce
const maxfruit = fruits.reduce((max, fruit) =>
  fruit.calories > max.calories ? fruit : max,
);

console.log(maxfruit);


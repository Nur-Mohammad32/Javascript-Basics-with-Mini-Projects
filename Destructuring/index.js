let a = 1;
let b = 2;

[a,b]=[b,a];

console.log(a);
console.log(b);


const colors = ["red", "green", "blue", "black", "white"];


[colors[0], colors[4]] = [colors[4],colors[0]];


const [firstColor, secondColor, thirdColor,...extraColors] = colors;


console.log(firstColor);
console.log(secondColor);
console.log(thirdColor);
console.log(extraColors);











function displayPerson({firstName,lastName,age,job="unemployed" }) {
    console.log(`name:${firstName} ${lastName}`);
    console.log(`age:${age}`);
    console.log(`job:${job}`);
}


const person1 = {
    firstName: "Nur",
    lastName: "Mohammad",
    age: 24,
    job:"Pilot",
}
const person2 = {
    firstName: "abc",
    lastName: "def",
    age: 25,
}

const { firstName, lastName, age, job = "Unemployed" } = person2;

console.log(firstName);
console.log(lastName);
console.log(age);
console.log(job);


displayPerson(person2);
displayPerson(person1);



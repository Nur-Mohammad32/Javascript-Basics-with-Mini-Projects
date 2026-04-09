//function declaration = define a reusable block of code that perform a specific task

// function hello() {
//     console.log("Hello!!");
    
// }

//function expression = a way to define functions as values or variables

//1.callbacks in asynchronous operations
//2.higher order functions
//3.closures
//event listeners

// const hello = function () {
//     console.log("HELLO");
// }

// hello();
// setTimeout(hello, 3000);

// setTimeout(function () {
//     console.log("Hello");
    
// }, 7000);



                            //ARROW FUNCTION


//arrow functions = a concise way to write functions
// expressions good for simple functions that you use only once
//(parameters) => code



//method-1


// function Hello() {
//     console.log("Hello!!!!!!!");
    
// }
// Hello();



//method-2


// const greet = function () {
//     console.log("HEEEELLLLLLOOOO!!!!!!!!");
// }
// greet();


//method 3
// const HELLO = () => {
//     console.log("HI!!!!!!!!!");
// }

// HELLO();


// const greetings = (name,age) => {
//     console.log(`Hello  ${name}`);
//     console.log(`You are  ${age} years old`);
    
// }

// greetings("Nur Mohammad",24);


// setTimeout(useCallback, 3000);

// function hello() {
//     console.log("HEllo");
    
// }

// setTimeout(function hello() {
//     console.log("HEllo");
    
// },3000)


setTimeout(() => {
    console.log("Hello!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!!");
    
})

const numbers = [1, 2, 3, 4, 5, 6];

const squares = numbers.map((element) => Math.pow(element, 2));
const cubes = numbers.map((element) => Math.pow(element, 3));
const evenNumbers = numbers.filter((element) => element % 2 === 0);
const total = numbers.reduce((accumulator, element) => accumulator + element);

console.log(squares);
console.log(cubes);
console.log(evenNumbers);
console.log(total);

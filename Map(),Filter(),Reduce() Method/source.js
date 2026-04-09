//.map() = accepts a callback and applies that function
// to each element of an array,then return a new array

const num = [1, 2, 3, 4, 5];
const squares = num.map(square);

console.log(squares);


function square(element) {
    return Math.pow(element, 2);
}



const students = ["abc", "def", "ghi"];
const studentUpper = students.map(upperCase);

console.log(studentUpper);


function upperCase(element) {
    return element.toUpperCase();
}

const dates = ["2024-01-10", "2025-27-11", "2026-18-01"];
const formattedDates = dates.map(formatDates);

console.log(formattedDates);

function formatDates(element) {
    const parts = element.split("-");
    return`${parts[2]}/${parts[1]}/${parts[0]}`
}


//.filter() = creates a new array by filtering out elements

let numbers = [1, 2, 3, 4, 5];
let evenNumbers = numbers.filter(isEven);

console.log(evenNumbers);


function isEven(element) {
    return element % 2 === 0;
}

//.reduce() = reduce the elements of an array to a single value

const prices = [100, 434, 848, 1000];

const total = prices.reduce(sum);
console.log(`$${total}`);


function sum(previousElement, nexElement) {
    return previousElement + nexElement;
}

const grades = [75, 50, 90, 80, 97];

const maximum = grades.reduce(getMax);
console.log(`MAximum = ${maximum}`);


function getMax(accumulator, element) {
    return Math.max(accumulator, element);
}
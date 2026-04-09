
let numbers = [1, 2, 3, 4, 5]
let maximum = Math.max(...numbers);
let minimum = Math.min(...numbers);

console.log(maximum);
console.log(minimum);

let username = "Nur Mohammad";
let letters = [...username];
let letters1 = [...username].join("");

console.log(letters);
console.log(letters1);


function openfridge(...foods) {
    console.log(...foods);
    
}

function getFood(...foods) {
    return foods;
}

const food1 = "pizza";
const food2 = "burger";
const food3 = "hotdog";
const food4 = "sushi";
const food5 = "ramen";

openfridge(food1, food2, food3, food4, food5)

const foods = getFood(food1, food2, food3, food4, food5)
console.log(foods);

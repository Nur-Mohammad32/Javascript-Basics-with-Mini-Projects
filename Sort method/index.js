let numbers = [1, 6, 2, 9, 4, 10, 20, 5];
numbers.sort((a, b) => a - b);

console.log(numbers);

const People = [
  { name: "nur", age: 24, gpa: 3.45 },
  { name: "mohammad", age: 25, gpa: 3.35 },
  { name: "abc", age: 22, gpa: 3.49 },
  { name: "def", age: 27, gpa: 3.5 },
];

People.sort((a, b) => a.age - b.age);
console.log(People);
People.sort((a, b) => b.age - a.age);
console.log(People);



People.sort((a, b) => a.gpa - b.gpa);
console.log(People);
People.sort((a, b) => b.gpa - a.gpa);
console.log(People);

People.sort((a, b) => a.name.localeCompare(b.name));
console.log(People);
People.sort((a, b) => b.name.localeCompare(a.name));
console.log(People);


const cards = ['A', 2, 3, 4, 5, 6, 7, 8, 9, 10, 'J', 'K', 'Q'];

// cards.sort(() => Math.random() - 0.5);

shuffle(cards);

console.log(cards);

function shuffle(array) {
    for (let i = array.length - 1; i > 0; i--){
        const random = Math.floor(Math.random() * (i + 1));
     
        [array[i], array[random]] = [array[random], array[i]];
    }
}

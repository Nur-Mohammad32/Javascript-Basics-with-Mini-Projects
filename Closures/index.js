// function outer() {
//     let message = "hello";

//     function inner() {
//         console.log(message);

//     }
//     inner();
// }

// outer();

// function createCounter() {
//   let count = 0;

//   function increment() {
//     count++;
//     console.log(`Count increased to ${count}`);
//     }

//     function getcount() {
//         return count;
//     }

//     return { increment,getcount };
// }

// const counter = createCounter();
// counter.increment();
// counter.increment();
// counter.increment();
// counter.increment();
// counter.increment();

// console.log(`Your current count is ${counter.getcount()}`);



function creategame() {
  let score = 0;
  function increaseScore(points) {
    score += points;
    console.log(`+${points}pts`);
  }

  function decreaseScore(points) {
    score += points;
    console.log(`-${points}pts`);
  }

  function getScore() {
    return score;
    }
    
    return { increaseScore, decreaseScore, getScore };
}

const game = creategame();

game.increaseScore(5);
game.decreaseScore(2);
game.decreaseScore(1);
console.log(`the final score is ${game.getScore()}pts`);

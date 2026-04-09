function func1(callback) {
  setTimeout(() => {
    console.log("Task 1");
    callback();
  }, 3000);
}

function func2() {
  console.log("task 2");
  console.log("task 3");
  console.log("task 4");
}

func1(func2);

// try {
//   console.log("hello");
// } catch (error) {
//     console.error(error);
    
// }
// finally {
//     console.log("This always executes");
    
// }

// console.log("You reached the end");

try {
    const divident = window.prompt("Enter a divident");
    const divisor = window.prompt("Enter a divisor");
    
    if (divisor == 0) {
        throw new error("You cant divided by 0");
    }

const result = divident / divisor;
console.log(result);
} catch (error) {
    console.error(error)
}

console.log("You have reached the end");





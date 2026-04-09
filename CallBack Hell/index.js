//callback hell = situation in javascript where callbacks are nested within other
// callbacks to the degree where the code is difficult to read.Old pattern to handle
// asynchronous function.use promises + async/await to avoid callback hell

function task1(callback) {
  setTimeout(() => {
    console.log("task 1 complete");
    callback();
  }, 2000);
}
function task2(callback) {
  setTimeout(() => {
    console.log("task 2 complete");
    callback();
  }, 1000);
}
function task3(callback) {
  setTimeout(() => {
    console.log("task 3 complete");
    callback();
  }, 3000);
}
function task4(callback) {
  setTimeout(() => {
    console.log("task 4 complete");
    callback();
  }, 1500);
}
function task5(callback) {
  setTimeout(() => {
    console.log("task 5 complete");
    callback();
  }, 2500);
}

task1(() => {
  task2(() => {
    task3(() => {
      task4(() => {
        task5(() => {
          console.log("All tasks are complete");
        });
      });
    });
  });
});

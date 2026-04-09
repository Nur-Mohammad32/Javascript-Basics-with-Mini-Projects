// callback = a function that is passed as an arguement to another function

// used to handle asynchronous operation
//1.reading a file
//2.network requests
//3.Interacting with databases



//example 1
hello(wait);

function hello(callback) {
    console.log("Hello!!");
    callback();
}

function wait() {
    console.log("Wait!!");
}

function leave() {
    console.log("Leave!!");
}


//example 2

sum(displayPage, 1, 2);

function sum(callback, x, y) {
    let res = x + y;
    callback(res);
}

function displayConsole(res) {
    console.log(res);
}

function displayPage(res) {
    document.getElementById("myh1").textContent = res;
}
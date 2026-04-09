

// function sayHello() {
//     window.alert("hello");
// }

// setTimeout(sayHello, 3000);

// setTimeout(function () { window.alert("Hello") }, 3000);

// const timeOutId = setTimeout(() => window.alert("Hello"), 3000);

// clearTimeout(timeOutId);


let  timeOutId;
function startTimer() {
    timeOutId = setTimeout(() => window.alert("Hello"), 3000);
    console.log("STARTER");
    
}

function clearTimer() {
    clearTimeout(timeOutId);
    console.log("CLEARED");
    
}
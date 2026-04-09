

let buttons = document.querySelectorAll(".myButton");

// console.log(buttons);

// buttons.forEach(button => {
//     button.style.backgroundColor = "Gray";
//     button.textContent += "😒";
// })

// buttons.forEach(button => {
//     button.addEventListener("click", event => {
//         event.target.style.backgroundColor = "skyblue";
//     });
// });

// buttons.forEach(button => {
//     button.addEventListener("mouseover", event => {
//         event.target.style.backgroundColor = "Yellow";
//     })
// })

// buttons.forEach(button => {
//     button.addEventListener("mouseout", event => {
//         event.target.style.backgroundColor = "#0990c1";
//     })
// })



// const newButton = document.createElement("button");
// newButton.textContent = "Button 5";
// newButton.classList = "myButton";

// document.body.appendChild(newButton);


// buttons = document.querySelectorAll(".myButton");
// console.log(buttons);


buttons.forEach(button => {
    button.addEventListener("click", event => {
        event.target.remove();
        buttons = document.querySelectorAll(".myButton");
        console.log(buttons);
        
    })
})
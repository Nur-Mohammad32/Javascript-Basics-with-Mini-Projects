//eventListener = listen for specific events to create interactive web pages
// events:keydown,keyup
//.addEventListener(event,callback);

const myBox = document.getElementById("myBox");
const moveAmount = 100;
let x = 0;
let y = 0;

document.addEventListener("keydown", event => {
    // console.log(event.key);
    if (event.key.startsWith("Arrow")) {

       // event.preventDefault();
        switch (event.key) {
            case "ArrowUp":
                y -= moveAmount;
                break;
            case "ArrowDown":
                y += moveAmount;
                break;
            case "ArrowLeft":
                x -= moveAmount;
                break;
            case "ArrowRight":
                x += moveAmount;
                break;
        }

        myBox.style.top = `${y}px`;
        myBox.style.left = `${x}px`;
    }
    
})

// document.addEventListener("keydown", event => {
//     myBox.textContent = "😍";
//     myBox.style.backgroundColor = "gray";
    
// })
// document.addEventListener("keyup", event => {
//     myBox.textContent = "❤️";
//     myBox.style.backgroundColor = "green";
    
// })

// document.addEventListener("keydown", event => {
//     console.log(`key down = ${event.key}`);
    
// })
// document.addEventListener("keyup", event => {
//     console.log(`key up = ${event.key}`);
    
// })

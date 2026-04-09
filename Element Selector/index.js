document.addEventListener("DOMContentLoaded", function () {
    // element selectors = Methods used to target and manipulate HTML elements
// They allow you to select one or multiple HTML elements from the DOM (Document Object Model)

// 1. document.getElementById()   // ELEMENT OR NULL
// 2. document.getElementsClassName()   // HTML COLLECTION
// 3. document.getElementsByTagName()   // HTML COLLECTION
// 4. document.querySelector()   // ELEMENT OR NULL
// 5. document.querySelectorAll()   // NODELIST

// const myHeading = document.getElementById("my-heading");
// console.log(myHeading);

// const fruits = document.getElementsByClassName("fruits");
// console.log(fruits);

// fruits[1].style.backgroundColor = "yellow";

// for (let fruit of fruits) {
//     fruit.style.backgroundColor = "Orange";
// }

// Array.from(fruits).forEach(fruit => {
//     fruit.style.backgroundColor = "Blue";
// })

// const h4elements = document.getElementsByTagName("h4");
// // console.log(h4elements);

// // h4elements[0].style.backgroundColor = "Green";

// for (let h4elmnt of h4elements) {
//     h4elmnt.style.backgroundColor = "Blue";
// }

//     const h4elements = document.getElementsByTagName("h4");
//     const liElements = document.getElementsByTagName("li");

// // Loop through each h4 element and apply the style
// for (let h4elmnt of h4elements) {
//     h4elmnt.style.backgroundColor = "Blue"; // Apply the background color to each h4 element
//     }
    

//     for (let liElement of liElements) {
//     liElement.style.backgroundColor = "lightgreen";
//     }
    
//     Array.from(h4elements).forEach(h4element => {
//         h4element.style.backgroundColor = "yellow";
//     })


//     Array.from(liElements).forEach(liElementt => {
//         liElementt.style.backgroundColor = "gray";
//     })

    
    // const element = document.querySelector(".fruits");

    // element.style.backgroundColor = "yellow";

    const fruits = document.querySelectorAll("li");

    fruits.forEach(fruits => {
        fruits.style.backgroundColor = "orange";
    })






})

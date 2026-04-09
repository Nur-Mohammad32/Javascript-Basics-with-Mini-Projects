// DOM Navigation = The process of navigating through the structure
// of an HTML document using JavaScript

// .firstElementChild
// .lastElementChild
// .nextElementSibling
// .previousElementSibling
// .parentElement
// .children

//--------first-element-child-------------

document.addEventListener("DOMContentLoaded", function () {
    // const element = document.getElementById("vegetables");
    // const firstChild = element.firstElementChild;
    // firstChild.style.backgroundColor = "yellow";
    
    // //--------first-element-child-------------
    // const ulElements = document.querySelectorAll("ul");

    // ulElements.forEach(ulElement => {
    //     const firstChild = ulElement.firstElementChild;
    //     firstChild.style.backgroundColor = "seagreen"
    // })

    //--------last-element-child-------------

    // const element = document.getElementById("vegetables");
    // const lastChild = element.lastElementChild;
    // lastChild.style.backgroundColor = "orange";

    // const ulElements = document.querySelectorAll("ul");

    // ulElements.forEach(ulElement => {
    //     const lastChild = ulElement.lastElementChild;
    //     lastChild.style.backgroundColor = "green";
    // })


        //--------next-element-child-------------

    // const element = document.getElementById("carrots");
    // const nextSibling = element.nextElementSibling;
    // nextSibling.style.backgroundColor = "blue";

        //--------previous-element-child-------------

    // const element = document.getElementById("Orange");
    // const prevSibling = element.previousElementSibling;
    // prevSibling.style.backgroundColor = "orange";

        //--------parent-element-------------
    // const element = document.getElementById("Apple");
    // const parent = element.parentElement;
    // parent.style.backgroundColor = "orange";


    //--------children--------------
    const element = document.getElementById("fruits");
    const children = element.children;
//    console.log(children);
   
    Array.from(children).forEach(child => {
        child.style.backgroundColor = "gray";
    })
});




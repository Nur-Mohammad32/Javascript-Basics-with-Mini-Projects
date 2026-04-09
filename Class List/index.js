//classList = Element property in Javascript used to interact with an element's
// list of classes(CSS classes).Allows you to make reusable classes for many elements
//accross your webpage.

//add()
//remove()
//toggle(remove if present,add if not)
//replace(oldClass,newClass)
//contains()


const myh1 = document.getElementById("myh1");
const myButton = document.getElementById("myButton");

// myButton.classList.add("enabled");
// myButton.classList.remove("enabled");

// myButton.classList.add("hover");

// myButton.addEventListener("mouseover", event => {
//     event.target.classList.add("hover");
// })

// myButton.addEventListener("mouseout", event => {
//     event.target.classList.remove("hover");
// })

// myButton.addEventListener("mouseover", event => {
//     event.target.classList.toggle("hover");
// })

// myButton.addEventListener("mouseout", event => {
//     event.target.classList.toggle("hover");
// })
myh1.classList.add("enabled");
myButton.classList.add("enabled");

myh1.addEventListener("click", (event) => {

  if (event.target.classList.contains("disabled")) {
    event.target.textContent += "🤦‍♂️";
  } else {
    event.target.classList.replace("enabled", "disabled");
  }
});


myButton.addEventListener("click", (event) => {

  if (event.target.classList.contains("disabled")) {
    event.target.textContent += "🤦‍♂️";
  } else {
    event.target.classList.replace("enabled", "disabled");
  }
});

// let userName;

// userName = window.prompt("Enter User Name")
// console.log(userName);


//professional way

document.getElementById("userButton").onclick = function () {
    userName = document.getElementById("userInp").value;
    document.getElementById("myh1").textContent = `hello ${userName}`
}
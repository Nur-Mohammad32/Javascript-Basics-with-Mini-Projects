const PI = 3.1416
let radius;
let circumference

document.getElementById("InpSub").onclick = function () {
    radius = document.getElementById("radInp").value;
    radius = Number(radius);
    circumference = 2 * PI * radius;
    document.getElementById("myh2").textContent = circumference + "cm"
}
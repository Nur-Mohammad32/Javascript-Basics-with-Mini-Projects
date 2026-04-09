//forEach() = method used to iterate over the elements
// of an array and apply a specific function (callback) to each element

//array.forEach(callback)
//element,index,array are provided

let numbers = [1, 2, 3, 4, 5];


numbers.forEach(square);
numbers.forEach(display);

function double(element, index, array) {
    array[index] = element * 2;
}

function triple(element, index, array) {
    array[index] = element * 3;
}

function square(i, j, k) {
    k[j] = i * i * i;
}

function display(element) {
    console.log(element);
    
}

let fruits = ["apple", "orange", "banana", "coconut"];

fruits.forEach(upperCase);
fruits.forEach(display);

function upperCase(val, idx, arr) {
    arr[idx] = val.toUpperCase();
}

function display(i) {
    console.log(i);
    
}
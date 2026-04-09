//JSON = (Javascript Object Notation) data-inter change format used for
// exchanging data between a server  and a web  application JSON files
// {key:value} or [value1,value2,value3]

// JSON.stringify()= converts a JS object to a JSON string
//JSON.parse() = converts  a JSON string  to a JS object

// const names = ["Nur", "Mohammad", "Shihab"];
// const jsonString = JSON.stringify(names);

// console.log(jsonString);

// const person = {
//     "name": "Nur Mohammad",
//     "age": 24,
//     "isEmployed": false,
//     "hobbies": ["fishing", "cooking"]

// };

// const jsonStringg = JSON.stringify(person);
// console.log(jsonStringg);

fetch("poeople.json")
  .then((response) => response.json())
  .then((values) => values.forEach((value) => console.log(value.isEmployed)))
  //.catch((error = console.log(error)));

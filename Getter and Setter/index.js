//getter = a special method that makes a property readable
//setter = a special method that makes a property writable

// class rectangle{
//     constructor(width, height) {
//         this.width = width;
//         this.height = height;
//     }

//     set width(newWidth) {
//         if (newWidth > 0) {
//             this._width = newWidth;
//         } else {
//             console.error("Width must be a positive number")

//         }
//     }
//     set height(newheight) {
//         if (newheight > 0) {
//             this._height = newheight;
//         } else {
//             console.error("Height must be a positive number")

//         }
//     }

//     get width(){
//         return this._width;
//     }
//     get height(){
//         return this._height;
//     }
//     get area() {
//         return this._height * this._width;
//     }
// }

// const rec1 = new rectangle(3, 4);

// console.log(rec1.width);
// console.log(rec1.height);
// console.log(rec1.area);

class Person {
  constructor(firstName, lastName, age) {
    this.firstName = firstName;
    this.lastName = lastName;
    this.age = age;
  }

  set firstName(newFirstName) {
    if (typeof newFirstName === "string" && newFirstName.length > 0) {
      this._firstName = newFirstName;
    } else {
      console.error("First name must be a non empty string");
    }
  }

  set lastName(newLastName) {
    if (typeof newLastName === "string" && newLastName.length > 0) {
      this._lastName = newLastName;
    } else {
      console.error("Last name must be a non empty string");
    }
  }

  set age(newAge) {
    if (typeof newAge === "number" && newAge >= 0) {
      this._age = newAge;
    } else {
      console.error("Age must be a non negative integer");
    }
    }
    
    get firstName() {
        return this._firstName;
    }
    get lastName() {
        return this._lastName;
    }

    get fullName() {
        return this._firstName + this._lastName;
    }

    get age() {
        return this._age;
    }
}

const person = new Person("Nur", "Mohammad", 24);

console.log(person.firstName);
console.log(person.lastName);
console.log(person.fullName);
console.log(person.age);

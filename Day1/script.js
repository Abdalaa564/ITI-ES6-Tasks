


const person = {fname:"Abdalaa", lname:"Khaleel", age:25}; //for in statement loops through the properties of an Object
const numbers = [45, 4, 9, 16, 25]; //can also loop over the properties of an Array

// let text = "";
// for (let x in numbers) {
//   text += numbers[x]+ "<br>"; //numbers
// }


const cars = ["BMW", "Volvo", "Mini"]; // statement loops through the values of an iterable object
let text = "";
for (let x of cars) {
    text += x + "<br>";
}

document.getElementById("demo").innerHTML = text;

cars.forEach((value, index) => {  //calls a function for each element in an array
    console.log(index, value); // method is not executed for empty elements
});


let Std_name = "Abdalaa";
let fac_name = "Engineering and Technology";
let Uni_name = "October High Institute For Engineerin";
let grad = "Excellent";
console.log(`${Std_name} is a student in faculty of ${fac_name} in university ${Uni_name} and his final grad is ${grad}.`);


let a = "hello";
console.log(a.includes("e"))

let obj = {Std_name: "Abdalaa", fac_name: undefined, Uni_name: "Abdalaa", grad: null}
console.log(obj.fac_name ?? "aaaa");






let this_array = [1,5,3,4,2,4,6,8,5];

console.log(this_array.filter((n) => n % 2 == 1));
this_array.forEach(n => n % 2 == 0 && console.log(n));
console.log(this_array.map((n) => n * 2 ));


// alert(function myFunction(a, b) {
//   return a * b;
// }(10,2));
console.log(((a, b) => a * b)(10, 2));


var fruits = ["apple", "strawberry", "banana", "orange" ,"mango"];

console.log(fruits.every((f) => typeof f ==="string" ));
console.log(fruits.some((f) => f.startsWith("a") ));
console.log(fruits.filter((f) => f.startsWith("s") || f.startsWith("b") ));
fruits.filter((f) => f.startsWith("s") || f.startsWith("b") ).forEach((f) => console.log(f));





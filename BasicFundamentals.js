console.log(a);
var a = 10;

var name = "raghavendra"
var name = "raghav"
console.log(name)

// function scope
function demo() {

    var x = 10;
    console.log(x);

}

demo();

// will throw error because x is not defined in this scope
//console.log(x);

function anotherExample() {

    if (true) {
        var fir = "Iron Man"
        let seconond = "capital america"
        const third = "Thor"
    }
    console.log(fir)
   // console.log(seconnd)
  //  console.log(third)


}
anotherExample()
// var within function scope is accessible outside the block but let and const are not 
// accessible outside the block // getting error because let and const are block scoped



// Hoisting //hoisting is a JavaScript mechanism where variables and function declaration 
// are moved to the top of their containing scope during the compilation phase. 
// This means that you can use variables and functions before they are declared 
// in the code.

///function  declaration hoisting //

sayHello()
function sayHello(){
    console.log("Hello, World hoisting!")
}


// next -> Arrow function hoisting // Arrow functions are not hoisted in the same way as 
// traditional function declarations.
//hello();=> ReferenceError: Cannot access 'hello' before initialization

const hello = () => {
    console.log("Hello");
};

let namee = "Alice";       // String
let age = 25;             // Number
let salary = 9007199254740992n; // BigInt
let isStudent = true;     // Boolean
let city;                 // Undefined
let address = null;       // Null
let id = Symbol("id");    // Symbol


// object //

let person = {
    name:"Raghu",
    age:34,
    city:"Bangalore"
} 

//array 
let array = ["first","second","third"]

console.log(typeof "Hello");
console.log(typeof true);

 /// operator 

 let x = 10;

x += 5
console.log(x); //15

x -= 3;
console.log(x); //12

x *= 2
console.log(x); //24

x /= 4;
console.log(x); //


// interview question:

console.log(null == undefined);   // true
console.log(null === undefined);  // false

 ///Loops  
const fruits  =  ["apple", "banana", "orange"]

for(const fruit of fruits){

    console.log(fruit)
}

// for in loop //

const persion  = {

    name:"Raghu",
    age:35

}


for (const key in person) ////Used to iterate over the properties (keys) of an object.
{ 
    console.log(key + ": " + person[key]);
}
// and traditonal for loop
for (let i = 0; i < fruits.length; i++) {
    console.log(fruits[i]);
}

// spread and rest operatpor

// without using 
const arr1 = [1,2,3]
const arr2 = arr1

arr2.push(4)
console.log(arr1)


//what is spread operator:
// The spread operator (...) 
// allows an iterable (like an array) to be expanded into individual elements.
//(array,string,object)

//use of spread :
// copying an array 
// merging arrays
// passing elements of an array as arguments to a function 
const arr3 = [...arr1]
arr3.push(5)
console.log(arr1)
console.log(arr3)

// merging arrays
const ara1 = [10,20,30]
const arrr2 = [40,50,60]
const mergedArray = [...ara1,...arrr2]

console.log(mergedArray)


//rest //
//Rest operator is useed to collect remaining elements into an array. 
// It is used in function parameters to handle variable number of arguments.

display(1,2,3,4,5)

function display(first,second,...rest){
    console.log("First:",first)
    console.log("second",second)
    console.log("Rest:",rest)
}
IIFE //(Immediately Invoked Function Expression) 
//is a JavaScript function that runs as soon as it is defined.

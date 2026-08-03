// practice.js
const greeting = "Hello, world!";
console.log(greeting);

const numbers = [1, 2, 3, 4, 5];
const doubled = numbers.map(num => num * 2);
console.log("Doubled numbers:", doubled);


// recursion example
let givenArrayofRecursiion = [1, [1, 2], [3, 4, 5], [5, 6]];

function getRecursion(array) {
    let result = [];

    for (let element of array) {
        if (Array.isArray(element)) {
            result.push(...getRecursion(element));
        } else {
            result.push(element);
        }
    }

    return result;
}

console.log(getRecursion(givenArrayofRecursiion));

function isAnagram(str1, str2) {

    if (str1.length !== str2.length) {
        return false
    }

    return str1.split("").sort().join("") === str2.split("").sort().join("")

}
console.log(isAnagram("listen", "silent")); // true
console.log(isAnagram("race", "care"));     // true
console.log(isAnagram("hello", "world"));   // false


// Promises Explaination  promise.all/// :-
const promise1 = new Promise((resolve, reject) => {

    let succcesss = true
    if (succcesss) {
        resolve("successfully completed")
    }
})

const promise2 = new Promise((resolve, reject) => {

    setTimeout(() => {

        resolve("timer started")
    }, 1000)
})

Promise.all([promise1, promise2]).then((results) => {
    console.log(results)

}).catch((error) => {
    console.log(error)
})


let givenArray = [1, 2, 2, 3, 4, 4, 5];

function removeDulicaties(array) {

    return [...new Set(array)]
}
console.log(removeDulicaties(givenArray));


let givenString = "Hellooooo world welcome";

function largestCharacterInString(string) {

    let count = {};
    let maxChar = "";
    let maxCount = 0;

    for (let char of string.toLowerCase()) {

        // if (char === " ") continue; // Ignore spaces

        count[char] = (count[char] || 0) + 1;

        if (count[char] > maxCount) {
            maxCount = count[char];
            maxChar = char;
        }
    }

    console.log(count);
    console.log(`Most repeated character: ${maxChar}`);
    console.log(`Count: ${maxCount}`);
}

largestCharacterInString(givenString);

let result = reverseString("Hello world")
console.log("reverse string is", result)

function reverseString(str) {
    let output = ""

    for (let char of str) {

        output = char + output

    }
    return output
}


function getRepeativeChareceters(string) {

    let charCount = {}

    for (let i = 0; i < string.length; i++) {
        let char = string[i]

        charCount[char] = (charCount[char] || 0) + 1

    }
    return charCount
}

let givenStringToGetRepeativeString = "Hellooooo world welcome";
console.log(getRepeativeChareceters(givenStringToGetRepeativeString))


function largestNumbeInArray(array) {

    let largest = array[0]
    for (let i = 1; i < array.length; i++) {
        if (array[i] > largest) {
            largest = array[i]
        }
    }
    return largest
}


// Flipkart inteview asked below :-

function createRunners() {
    var runners = [];

    for (var i = 0; i < 3; i++) {
        runners.push(function () {
            console.log("Runner:", i);
        });
    }

    return runners;
}

const list = createRunners();
list[0]();
list[1]();
list[2](); 
// what is the output and why ?

//and one more question was in object how to remove null big object 

const nestedData = {
    name: "Alice",
    details: {
        age: 30,
        hobbies: null,
        address: {
            city: "Wonderland",
            zip: null
        }
    },
    preferences: null,
    scores: [10, null, 30]
};
console.log("Before cleaning", nestedData);

function deepClean(data) {

    if (Array.isArray(data)) {
        return data
            .filter(item => item !== null)
            .map(item => deepClean(item));
    }

    if (data !== null && typeof data === "object") {

        for (let key in data) {

            if (data[key] === null) {
                delete data[key];
            } else {
                data[key] = deepClean(data[key]);
            }

        }
    }

    return data;
}

console.log(deepClean(nestedData));

// two sum
function twoSum(number, target) {


    for (let i = 0; i < number.length; i++) {

        for (let j = i + 1; j < number.length; j++) {

            if (number[i] + number[j] == target) {
                return [i, j]
            }
        }

    }
}
console.log(twoSum([2, 7, 11, 15], 9));

//find missing number
function findMissingNumber(arr) {

    let expected = 1;

    for (let num of arr) {

        if (num !== expected) {
            return expected;
        }

        expected++;
    }

    return expected;
}

console.log(findMissingNumber([1, 2, 3, 5]));

//longest world

function findlongestWordinWord(string) {

    const allWords = string.split(" ")
    let longestWord = ""
    for (let word of allWords) {

        if (word.length > longestWord.length) {
            longestWord = word
        }
    }
    return longestWord

}
console.log(findlongestWordinWord("successfully completed"))


// palindromeor Not -- 
//Palindrome : - if reverse also the word should get same //
//EX: "racecar"
function checkgivenWordPalindrome(string) {

    const reverseString = string.split("").reverse().join("")

    return string === reverseString

}

console.log("PALINDROME:-", checkgivenWordPalindrome("hello"))

function removeDulicaties(array) {

    let result = []

    for (let element of array) {
        if (!result.includes(element)) {
            result.push(element)

        }

    }
    // return result
    //another way using set
    return [...new Set(array)]

}

let givenArrayofArrayElements = [1, 2, 1, 1, 5]
console.log("remove", removeDulicaties(givenArrayofArrayElements))

//return how many vowels from given string //
function countVolwels(string) {
    const vowels = ["a", "e", "i", "o", "u"]
    let count = 0

    for (let char of string) {

        if (vowels.includes(char)) {
            count++
        }
    }
    return count
}


console.log(countVolwels("hello world"))


// longest substring // without repeating charecters
function longestSubstring(str) {

    let longest = "";

    for (let i = 0; i < str.length; i++) {

        let current = "";
        let seen = {};

        for (let j = i; j < str.length; j++) {

            let char = str[j];

            if (seen[char]) {
                break;
            }

            seen[char] = true;
            current += char;

            if (current.length > longest.length) {
                longest = current;
            }
        }
    }

    return longest.length;
}

console.log(longestSubstring("abcabcbb"))
// the concept to check with all sliding window technique
//when get duplicate and stop there move to next charecter

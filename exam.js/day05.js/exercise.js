 //01 write function to get the lowest,hightest,avg , in value in array
// function getStats(arr) {
//     let lowest = arr[0];
//     let highest = arr[0];
//     let total = 0;
//     for (let i=0; i<arr.length; i++) {
//         if (arr[i] < lowest) {
//             lowest = arr[i];
//         }
//         if (arr[i] > highest) {
//             highest = arr[i];
//         }
//         total += arr[i];
//     }
//     let average = total / arr.length;
//     return {
//         lowest,
//         highest,
//         average
//     };
// }
//  console.log(getStats([12, 5, 23, 18, 4, 45, 32]));

//02 write function that takes an array of words and retrun of string by concat the word in array

function combineWords(arr) {
    let lastWord = arr.pop();
    return arr.join(", ") + " and " + lastWord;
}
console.log(
    combineWords(["apple", "banana", "cherry", "date"])
);


//03 write function from a given array of numbers and return the second smallest number

// function secondSmallest(numbers) {
//     numbers.sort((a, b) => a - b);

//     return numbers[1];
// }

// console.log(
//     secondSmallest([5, 3, 1, 7, 2, 6])
// );

// //04write a function calsulate each element in the same position from two array of integer. assume both from same array

// function sumArrays(arr1, arr2) {
//     let result = [];

//     for (let i = 0; i < arr1.length; i++) {
//         result.push(arr1[i] + arr2[i]);
//     }

//     return result;
// }

// console.log(
//     sumArrays([1,2,3], [3,2,1])
// );

// 05 Write a function that adds an element to the end of an array. However, the element should only be added if it is not already in the array.

function adding(arr, newElement) {
    if (!arr.includes(newElement)) {
        arr.push(newElement);
    }

    return arr;
}

console.log(
    adding([1,2,3,4], 7)
);


//-----------------------------------------------------------------------

//1 write a function from a given array of mixxed data type and return yhe sum of all the number
function sumNumbers(arr) {
    let total = 0;

    for (let i = 0; i < arr.length; i++) {
        if (typeof arr[i] === "number") {
            total += arr[i];
        }
    }

    return total;
}

console.log(
    sumNumbers(["3", 1, "string", null, false, undefined, 2])
);

//2 

// function splitArray(maxSize, ...numbers) {
//     let result = [];

//     for (let i = 0; i < numbers.length; i += maxSize) {
//         result.push(
//             numbers.slice(i, i + maxSize)
//         );
//     }

//     return result;
// }

// console.log(
//     splitArray(5, 5, 10, 24, 3, 6, 7, 8)
// );

//3



// const num = [1,2,3];
// const num2 =[4,5,6]; 
// const results = num.concat(num2);
// console.log(results)


//4

function findDuplicate(arr) {
    let duplicate = [];

    for (let i = 0; i < arr.length; i++) {

        if (
            arr.indexOf(arr[i]) !== i &&
            !duplicate.includes(arr[i])
        ) {
            duplicate.push(arr[i]);
        }

    }
    return duplicate;
}
    console.log(findDuplicate([1, 2, 2, 2, 3, 3, 4, 5, 5]));



//5

// function findDifference(arr1, arr2) {
//     let result = [];

//     for (let i = 0; i < arr1.length; i++) {
//         if (!arr2.includes(arr1[i])) {
//             result.push(arr1[i]);
//         }
//     }

//     for (let i = 0; i < arr2.length; i++) {
//         if (!arr1.includes(arr2[i])) {
//             result.push(arr2[i]);
//         }
//     }

//     return result;
// }

// console.log(
//     findDifference(
//         [1,2,3,4,5],
//         [3,4,5,6,7]
//     )
// );


////////////////////

// function primitive (arr) {
//     let result = []

//     for (let i = 0; i < arr.length; i++) {
//         if (
//             typeof arr[i] !== "object" ||
//             arr[i] === null
//         ) {
//             result.push(arr[i]);
//         }
//     }

//     return result;
// }

// console.log(
//     primitive([1, [], undefined, {}, "string", {}, []])
// );
// //
//
// function sumDuplicate(arr) {
//     let total = 0;
//
//     for (let i = 0; i < arr.length; i++) {
//         if (
//             arr.indexOf(arr[i]) !==
//             arr.lastIndexOf(arr[i])
//         ) {
//             total += arr[i];
//         }
//     }
//
//     return total;
// }
//
// console.log(
//     sumDuplicate([10,20,20,10,50,30,10,60,10])
// );



// function play(userChoice) {

//     const choices = [
//         "rock",
//         "paper",
//         "scissors"
//     ];

//     const computerChoice =
//         choices[Math.floor(Math.random() * 3)];

//     console.log("User:", userChoice);
//     console.log("Computer:", computerChoice);

//     if (userChoice === computerChoice) {
//         return "Draw";
//     }

//     if (
//         (userChoice === "rock" &&
//         computerChoice === "scissors") ||

//         (userChoice === "paper" &&
//         computerChoice === "rock") ||

//         (userChoice === "scissors" &&
//         computerChoice === "paper")
//     ) {
//         return "Win";
//     }

//     return "Lose";
// }

// console.log(
//     play("rock")
// );

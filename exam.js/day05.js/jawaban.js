// function findLowestHighest(numbers) {
//     if (!numbers || numbers.length === 0) {
//         return null;
//     }

//     let lowest = numbers[0];
//     let highest = numbers[0];
//     let totalNumbers = 0;

//     for (let i = 0; i < numbers.length; i++) {
//         if (numbers[i] < lowest) {
//             lowest = numbers[i];
//         }
//         if (numbers[i] > highest) {
//             highest = numbers[i];
//         }
//         totalNumbers += numbers[i];
//     }

//     return { lowest, highest, totalNumbers };
// }{
//     if(um)
// }
// function findLowestHighest(numbers) {
//   let lowest = numbers[0];
//   let highest = numbers[0];
//   let totalNumbers = 0;

//   for (let i = 0; i < numbers.length; i++) {
//     if (numbers[i] < lowest) lowest = numbers[i];
//     if (numbers[i] > highest) highest = numbers[i];
//     totalNumbers += numbers[i];
//   }
//   return `lowest number is ${lowest}, highest numbers is ${highest},and average is ${totalNumbers / numbers.length}`;
// }
// console.log(findLowestHighest([3, 5, 1, 7, 9]));

// 02

// function combineWords(arr) {
//   let lastWord = arr.pop();
//   return arr.join(", ") + " and " + lastWord;
// }
// console.log(combineWords(["apple", "banana", "cherry", "date"]));

// ----------------------

// function concateArrStringWithoutMethod(arrStr) {
//   let concateStr = " ";

//   arrStr.forEach((val, idx) => {
//     if (idx === arrStr.length - 1) {
//       concateStr += `and ${val}`;
//     } else {
//       concateStr += `${val}, `;
//     }
//   });

//   return concateStr;
// }
// console.log(
//   concateArrStringWithoutMethod([
//     "apple",
//     "banana",
//      "cherry",
//       "date"]),
// );

//04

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

//--------------------

// function sumtwoArray(arr1, arr2){
//     const sumArray = [];

//     for (let i=0; i<arr1.length; i++){
//         sumArray.push(arr1[i] + arr2[i]);

//     }
//     return sumArray;
// }
// console.log(sumtwoArray([1,2,3],[100,200,300]));

//05

// function adding(arr, newElement) {
//     if (!arr.includes(newElement)) {
//         arr.push(newElement);
//     }

//     return arr;
// }

// console.log(
//     adding([1,2,3,4], 7)
// );

// ---------------------
// function addItemArray(arrNumbers, newItems) {
//   if (arrNumbers.includes(newItems) === false)arrNumbers.push(newItems);

//   return arrNumbers;
// }

// console.log(addItemArray([1, 2, 3, 4], 7));



// 6
function sumItemofNumber(mixArray){
    let totalNumnber = 0;

    mixArray.forEach(valeu => {
        if (typeof valeu === 'number') totalNumnber+= valeu
    });
console.log




}
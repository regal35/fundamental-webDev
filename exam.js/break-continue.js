// Break    : menghintikan looping
// Continue : melanjutkan looping

// Break
// for (let i=5; i<=10; i++) {
//     console.log(i);
//     if (i === 7) 
// {

// continue; // akan melanjutkan looping
// for (let i=5; i<=10; i++) {
//     if(i === 7)continue;                     // akan melewatkan iterasi saat i sama dengan 7
//     console.log(i);
// }


// const randomStr = 'belajar webDev'
// for (let i=0; i<randomStr.length; i++){ 
//     console.log(randomStr[i]);
// }




// input 
// const randomStr = 'Belajar'
// const findchar = 'a'
// output = 3

const randomStr = 'Belajar'
const findChar = 'a'
let count = 0

for (let i=0; i<randomStr.length; i++){
    if(randomStr[i] === findChar) {
    console.log(i);
    break;

    }   
}


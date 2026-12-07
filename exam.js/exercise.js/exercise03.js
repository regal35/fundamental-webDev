// write a code to find the sum of the number 1 to N
// const N = 5;
// let sum = 0;
// for( let i=1; i<N; i++  ){
//     sum+=i;
// }
// console.log('sum for numbers one to' + N + '=' + sum);

const n = 3;
let result = 0;

for (let i=1; i<=n; i++) {
  result = result + i; // bisa juga ditulis: result += i
}

console.log(result); // Output: 15
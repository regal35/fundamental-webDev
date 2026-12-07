// logical operators
/*
AND && 
- apabila salh satu kondisi false, maka hasil nya false
- apabila ingin output nya true, maka semua nya harus true

OR (||)
- pabila salh satu kondisi true, hasil akhir akan true
- apabila ingin output nya false, semua kondisi harus false

NOT (!)
- Negasi/ kebalikan nya
*/
//--------------------------------------------*
// AND
// console.log(10 ===10 && 1 === '1');  // false
// console.log(String(123)) == '123' && 10 ==='10' && Number('1') ==='1'; //false
// console.log(1 === 1 && 2 === 2 & 'abc' === 'abc'); //true

// // OR 
// console.log('abc' == 'ABC' || 1 === 1); //true
// console.log(parseInt('123abc')=== Number('123abc') || 100 !== '100') //true
// console.log(NaN === NaN)
// const randomstr = 'z123abc1';
// console.log(parseInt(randomstr));
// console.log(Number(randomstr));
// console.log('abc' === 'ABC' || 1 === 1 && 10 === '10')

// // NOT 
// console.log(!(1 === 1 && 2 =='2'));


// const purwadhika = [
// 'JCWD',
// 'JCVI',
// 'JCCM'

// ];
// const text = 'ada ' + purwadhika.length + ' kelas di purwadhika' 
// console.log(text)


const purwadhika = [
'JCWD',
'JCVI',
'JCCM'
];

const data = 'JCCM';
const validData = purwadhika.includes(data); 

if (validData){
    console.log('kelas tersedia di purwadhika');
}else{
    console.log('kelas tidak tersedia di purwadhika');
}
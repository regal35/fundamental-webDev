//  Task unutk menampilkan kalimat 'Hello, World!'
// console.log('Hello, World!');
// console.log('Hello, World!');
// console.log('Hello, World!');
// console.log('Hello, World!');

//  for loop 
/*
syntax =
for (first condition ; condition ; exit way)
    blok of code / task
 */

// i=1; 1<10? true
// i=2; 2<10? true
// i=3; 3<10? true
// .....
//i=9; 1<10? true
// i=10; 1<10? false

for (let i=1; i<10; i++){
    console.log(i);
}; 

for (let i=0; i<=3; i++){
    console.log('i');           // 0 -->1 ---> 2 -->3
};
//  yang bawah ini jangan di play karena akan infinite loop
// for (let i=-10; i<10; i--){
//     console.log(i);           // -10 -->-11 ---> -12 -->-13
// };
// dont forget to add the exit way, otherwise it will be infinite loop


// while loop
let i=1;
while (i<5){
    console.log('Hello,JCWD');
    i++
};

// do while loop
let init = 0
do {
    console.log('init:');
    init++;
} while (init <= 5);



{
    let i=0;
    while(i<0) {
        console.log(i);
        i++
    }



}



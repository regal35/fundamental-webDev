// write a code to sheck is prime number or not
// 7 -> 7 is prime number
// 6 -> 6 is not prime number

// const num = 7
// let isPrime = true
//     for (let i=2; i<=Math.sqrt; i++)
//         if (num % i === 0)
// if (isPrime){
//     console.log('is prime number');
// } else{
//     console.log('is not prime');
// }
   
// for(let i=0; i>=10; i++ ){
//     console,log(i);
// }

// Menentukan apakah sebuah angka adalah bilangan prima (prime number) atau bukan
const num = 5; // Ubah angka ini sesuai kebutuhan (misal: 6 atau 7)
let isPrime = true;

// Langkah 1: Angka 1 atau kurang dari 1 bukan bilangan prima
if (num <= 1) {
  isPrime = false;
} else {
  // Langkah 2: Gunakan perulangan (for loop) mulai dari angka 2 hingga sebelum angka num
  for (let i = 2; i < num; i++) {
    // Jika num habis dibagi oleh i (sisa bagi === 0), berarti ada faktor pembagi lain
    if (num % i === 0) {
      isPrime = false; // Status diubah menjadi bukan prima
      break;           // Hentikan perulangan lebih cepat karena sudah terbukti bukan prima
    }
  }
}

// Langkah 3: Menampilkan hasil akhir berdasarkan nilai variabel isPrime
if (isPrime) {
  console.log(num + " is a prime number");
} else {
  console.log(num + " is not a prime number");
}

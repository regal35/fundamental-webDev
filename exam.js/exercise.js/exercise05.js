const nFib = 15;
let n1 = 0;
let n2 = 1;
let nextTerm;

for (let i = 2; i <= nFib; i++) {
  nextTerm = n1 + n2; // Menjumlahkan dua angka sebelumnya
  n1 = n2;            // Geser nilai n1
  n2 = nextTerm;      // Geser nilai n2
}

console.log("Fibonacci ke-" + nFib + " adalah " + n2); 

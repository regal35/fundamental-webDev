const totalDays = 400; 

const years = Math.floor(totalDays / 365);
const remainingDaysAfterYear = totalDays % 365;

/*
% = sisa dari dari dua buah angka
math.floor = pembulatan hasli akhir ke bawah ( 0.9 => 0 )
*/

const months = Math.floor(remainingDaysAfterYear / 30);
const days = remainingDaysAfterYear % 30;

console.log(`${years} year, ${months} month, ${days} days`);


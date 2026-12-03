const date1 = new Date('2022-01-20');
const date2 = new Date('2022-01-22');

const diffInMilliseconds = Math.abs(date2 - date1);
/*
Math.abs = mencegah hasil akhir menjadi minus ( -4 + math.Abs = => 4 )
hasil pengurang dalam bentuk hari, akan terbaca komputer dalam hitungan milidetik
ngubah milidetik ke hari (1000 ms * 60 detik * 60 menit * 24 jam) = 86.400.000
*/

const diffInDays = diffInMilliseconds / (1000 * 60 * 60 * 24);

console.log(diffInDays); 
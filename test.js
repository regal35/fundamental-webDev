
// step 1 deklarasi input
const phoneNumnber = 6287822114455;

// step 2 koncversi ke string
const phoneNumnberToString = phoneNumnber.toString();

// step 3 ambil digit phone number ayng ingin di tampilkan
const showPhoneNumber = phoneNumnberToString.slice(0, phoneNumnberToString.length-3);

console.log( `${showPhoneNumber}***`);


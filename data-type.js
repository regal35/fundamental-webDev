//primitive data type 
// - string 
// - number
// - boolean
// - undefid & Null

// string = tipe data yang nilai nya diapit dengan '...' , "...." , `....` 
let campusName = `purwadhika BSD`;
console.log(typeof campusName);
let randomString = '12345';
console.log(typeof randomString);

//Number 
let score = 100;
let discont = 10.5;
console.log (typeof score);
console.log (typeof discont);

//Boolean= tipe data yang berisikan 2 nilai yaitu true - false
const isGraduated = true;
const isPassed = false;

// undifind & Null
let startNumber;
let endNumber = null;

console.log(startNumber);
startNumber = 1000;






// string literals 
let fullName = 'boboy';
let adddres =  'BSD';
let age = 20;

// halo nama saya .... . rumah saya ada di ..... , dan umur saya ....

console.log ('Halo nama saya' + fullName + '.Rumah saya ada di' + adddres + ', dan umur saya' + age);
console.log (`halo nama saya adalah  ${fullName} . rumah saya ada di ${adddres} , umur saya yaitu ${age}`)

// kalau yang pertama dia mengguanakan '..' dan + yang berulang
// kalau yang ke dua dia mengguankan ${...} disetiap penginputan nya 
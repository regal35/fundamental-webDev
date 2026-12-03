// methods : code siap pakai, berfungsi untuk manipulasi data

//  string methods
//  slice
// .slice(startIndex, endIndex)
const descriptipon = 'Lorem ipsum dolor amet'
console.log(descriptipon.slice(0, 5));
console.log(descriptipon.slice(3, 6));
console.log(descriptipon.slice(8, 4));
console.log(descriptipon.slice(0, 1000));

//  substring
// .substring(startIndex, endIndex)
const title = 'Belajar Pemrogaman';
console.log(title.substring(0, 5));
console.log(title.substring(5, 0));
console.log(title.substring(1000, 0));

// replace 
// .replace(findText, newText)
const desc = 'Belajar pemrograman Javascript dan Javascript'
console.log(desc.replace('Javascript', 'belajar'));

// toUpperCase & toLowerCase
//  toUpperCase : unutk menjadi huruf besar
//  toLowerCase : unutk menjadi huruf
const alfabets = 'absDEF'
console.log(alfabets.toUpperCase());
console.log(alfabets.toLowerCase());

// indexOf & lastIndexOf
// .indexOf -> mencari suatu index
// lastIndexOf -> mencari index suatu data

const characters = 'Purwadhika Digital School'
console.log(characters.indexOf('a'));
console.log(characters.lastIndexOf('a'));

// search
//  .search(findText) = mencari suatu karakter, output nya berupa -1
const Description = 'Belajar Web Development';
console.log(Description.search('W'));
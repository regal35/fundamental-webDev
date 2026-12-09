// for in loop
const user = {
    userName: 'immanuel',
    email: 'imm@gmail.com'
};

for(let key in user){
    console.log(key); // hanya mengakses key nya saja(sebelah kiri)
    console.log(user[key]); // mengakses semua nya per line
}
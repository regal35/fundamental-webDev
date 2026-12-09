//const { use } = require("react");

// oboject
const user = {
  userName: "defryan",
  email: "defryan@gmail.com",
  password: "wasd123",
};

const user1 = {
  // ...
  //....
  ///....
};

const profile = new Object();
profile.fullname = "fabian ghanny";
profile.addres = "bsd";
profile.hobby = "programing";

console.log(user);
console.log(profile);

const student = {
  greeting() {
    console.log("Hello student");
  },
};
student.greeting;

const userProfile = {
  fisrtName: "muhammad",
  lastNmae: "defryan",
  password: "abc123",
  fullAddres: "...",
};

console.log(userProfile.fisrtName);
console.log(userProfile.lastNmae);
console.log(userProfile["password"]);
console.log(userProfile["fullAddres"]);


// optional chaning// mencegah error
// const userData = {
//   username: 'defryan',
// };
// // console.log(userData.addres,province);
// console.log(userData?.addres?.province);
// console.log(userData?.username);



// mutable vs Immutable
// immutable 
let fullname = 'ghanny W';
fullname[0] = 'S'  // tidak merubah fullName (immutable)
fullname =  'GHANNY w'  // harus di re-cerate
console.log(fullname);

// mutabel
const friuts = ['anggur'];
friuts.push('nanas');
console.log(friuts)


const vegetable = ['brokoli', 'sawi'];
const newVegetable = vegetable;
console.log(newVegetable);
console.log(vegetable);

//spreed Operator (untuk menghindari refrence data/type)
{
    const vegetables = ['brokoli', 'sawi'];
    const newVegetable = [...vegetable]; // disebeut degnan spreed operator
    newVegetable.push('wortel');
    console.log(vegetable);
    console.log(newVegetable);


    const user ={
        userName: 'defryan'
    };
    const newUser = {...user};
    newUser.password = 'abc12345';
    console.log(user);
    console.log(newUser);
}

//  destrctring assignment
const foods = ['ayam goreng', 'nasi uduk', 'nasi padang'];
const [food1, food2, food3] = foods;
console.log(food1)
console.log(food2)
console.log(food3)

{
    const studentPwd ={
        fullname: 'imanuel',
        addres: 'Bintaro',
        age:25
    };

    const{ age, addres, fullname} = studentPwd;
    console.log(fullname); 
    console.log(addres);
    console.log(age);
}
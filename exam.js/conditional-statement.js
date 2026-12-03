// conditional-statement  = umutk memberi keputusan

// if 
let age = 20;
if (age >= 17) {
 console.log('you can create an identitycard');
 console.log('>>>');
} 

if (age >=17) console.log('you can create an identitycard');

// if else 
/*
syntax = 
if (contdition){
    blok of code
}else{
    blok of code

}
*/
const totalprice = 100000
const payment = 50000
if (payment >= totalprice) {
console.log ('payment success');
}else{
console.log('ayment failed');
}
//nested if
/*
syntax =
if (condition){
    blok of code 
}else if (condition){
    blok of code 
}else if (condition){
    blok of code 
}else {
   blok iof code   
    }
*/




const examScore=50;

if (examScore >= 90) {
    console.log('you got A');
}else if (examScore >= 80){
    console.log('you got B')
}else if (examScore>=70){
    console.log('you got C')       
}else{
    console.log('you got D')
};


let lampu = "merah";


// switch case 

switch (grade) {
  case "A":
    console.log("exxelent");
break;	
  case "B":
    console.log("Good");
break;
  case "C":
    console.log("Average");
    break;
default:	//lline terakhir
    console.log("lowestt");
}




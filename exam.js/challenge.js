// buat program untuk hitung belanja
/*
total blanja >= 200.000 + ada member = diskon 5%
total blanja >= 200.000 + bukan memeber = disko 3%
        < 200.000 dan tidk member= tidak ada diskon

cosnt totalPrice = 210000;
const isMember = true;

output:
total belanja = 500.000 
diskon = 5%
deduction = 25.000
total bayar = 475.000



bikin command dulu viar gampang di kerjain nya
*/ 


const totalPrice = 500000;
const isMember = true;
const minimumPurchase = 300000;
let discount = 0;
let deduction = 0;
let totalPayment = 0;

if (totalPrice >= minimumPurchase && isMember === true) {
    discount = 0.05;
    deduction = totalPrice * discount;
    totalPayment = totalPrice - deduction;
    
} else if (totalPrice >= minimumPurchase && isMember === false) {
    discount = 0.03;
    deduction = totalPrice * discount;
    totalPayment = totalPrice - deduction;

} else {
    discount = 0;
    deduction = totalPrice * discount;
    totalPayment = totalPrice - deduction;

}
console.log(`
    totalPrice = ${totalPrice} \n
    discount = ${discount}% \n
    deduction = ${deduction} \n
    totalPayment = ${totalPayment}
    `);
    
    
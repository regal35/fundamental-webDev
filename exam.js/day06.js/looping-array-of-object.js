const porducts = [
  { name: "indomei", price: 3100 },
  { name: "pepsodent", price: 19000 },
];

porducts[0];
porducts[0].name;
porducts[0]["price"];

for (let i = 0; i < porducts.length; i++) {
  console.log(porducts[i].name);
  console.log(porducts[i].price);
}

for (let product of porducts) {
  console.log(product.name);
  console.log(product.price);
}

porducts.forEach((product) => {
  console.log(product.name);
  console.log(product.price);
});

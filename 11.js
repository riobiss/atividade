let valorCompra1 = 250;
let clientePremium1 = false;
let dentroDaAreaDeCobertura1 = true;
let temFreteGratis1 =
  (valorCompra1 >= 200 || clientePremium1) && dentroDaAreaDeCobertura1;

let valorCompra2 = 100;
let clientePremium2 = true;
let dentroDaAreaDeCobertura2 = true;
let temFreteGratis2 =
  (valorCompra2 >= 200 || clientePremium2) && dentroDaAreaDeCobertura2;

let valorCompra3 = 300;
let clientePremium3 = true;
let dentroDaAreaDeCobertura3 = false;
let temFreteGratis3 =
  (valorCompra3 >= 200 || clientePremium3) && dentroDaAreaDeCobertura3;

let valorCompra4 = 150;
let clientePremium4 = false;
let dentroDaAreaDeCobertura4 = true;
let temFreteGratis4 =
  (valorCompra4 >= 200 || clientePremium4) && dentroDaAreaDeCobertura4;

let valorCompra5 = 200;
let clientePremium5 = false;
let dentroDaAreaDeCobertura5 = true;
let temFreteGratis5 =
  (valorCompra5 >= 200 || clientePremium5) && dentroDaAreaDeCobertura5;

console.log("Compra de R$ 250, não premium e na área:", temFreteGratis1);
console.log("Compra de R$ 100, premium e na área:", temFreteGratis2);
console.log("Compra de R$ 300, premium e fora da área:", temFreteGratis3);
console.log("Compra de R$ 150, não premium e na área:", temFreteGratis4);
console.log("Compra de R$ 200, não premium e na área:", temFreteGratis5);

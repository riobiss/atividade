const valorCompra1 = 250;
const clientePremium1 = false;
const dentroDaAreaDeCobertura1 = true;
const temFreteGratis1 =
  (valorCompra1 >= 200 || clientePremium1) && dentroDaAreaDeCobertura1;

const valorCompra2 = 100;
const clientePremium2 = true;
const dentroDaAreaDeCobertura2 = true;
const temFreteGratis2 =
  (valorCompra2 >= 200 || clientePremium2) && dentroDaAreaDeCobertura2;

const valorCompra3 = 300;
const clientePremium3 = true;
const dentroDaAreaDeCobertura3 = false;
const temFreteGratis3 =
  (valorCompra3 >= 200 || clientePremium3) && dentroDaAreaDeCobertura3;

const valorCompra4 = 150;
const clientePremium4 = false;
const dentroDaAreaDeCobertura4 = true;
const temFreteGratis4 =
  (valorCompra4 >= 200 || clientePremium4) && dentroDaAreaDeCobertura4;

const valorCompra5 = 200;
const clientePremium5 = false;
const dentroDaAreaDeCobertura5 = true;
const temFreteGratis5 =
  (valorCompra5 >= 200 || clientePremium5) && dentroDaAreaDeCobertura5;

console.log("Compra de R$ 250, não premium e na área:", temFreteGratis1);
console.log("Compra de R$ 100, premium e na área:", temFreteGratis2);
console.log("Compra de R$ 300, premium e fora da área:", temFreteGratis3);
console.log("Compra de R$ 150, não premium e na área:", temFreteGratis4);
console.log("Compra de R$ 200, não premium e na área:", temFreteGratis5);

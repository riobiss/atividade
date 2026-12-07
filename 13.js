let cupomDisponivel = "FULLSTACK20";
let cupomInformado = "FULLSTACK20";
let valorDaCompra = 250;
let percentualDoCupom = 20;
let cupomEstaAtivo = true;
let cupomFoiUsadoAnteriormente = false;

let codigoEstaCorreto = cupomInformado === cupomDisponivel;
let compraAtingeValorMinimo = valorDaCompra >= 150;
let clientePodeUsarCupom =
  codigoEstaCorreto &&
  compraAtingeValorMinimo &&
  cupomEstaAtivo &&
  !cupomFoiUsadoAnteriormente;

let valorDoDesconto = valorDaCompra * (percentualDoCupom / 100);
let valorPromocional = valorDaCompra - valorDoDesconto;

console.log("Valor original: R$", valorDaCompra.toFixed(2));
console.log("Valor do desconto: R$", valorDoDesconto.toFixed(2));
console.log("Valor promocional: R$", valorPromocional.toFixed(2));
console.log("Cliente autorizado a usar o cupom:", clientePodeUsarCupom);

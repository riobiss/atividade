const cupomDisponivel = "FULLSTACK20";
const cupomInformado = "FULLSTACK20";
const valorDaCompra = 250;
const percentualDoCupom = 20;
const cupomEstaAtivo = true;
const cupomFoiUsadoAnteriormente = false;

const codigoEstaCorreto = cupomInformado === cupomDisponivel;
const compraAtingeValorMinimo = valorDaCompra >= 150;
const clientePodeUsarCupom =
  codigoEstaCorreto &&
  compraAtingeValorMinimo &&
  cupomEstaAtivo &&
  !cupomFoiUsadoAnteriormente;

const valorDoDesconto = valorDaCompra * (percentualDoCupom / 100);
const valorPromocional = valorDaCompra - valorDoDesconto;

console.log("Valor original: R$", valorDaCompra.toFixed(2));
console.log("Valor do desconto: R$", valorDoDesconto.toFixed(2));
console.log("Valor promocional: R$", valorPromocional.toFixed(2));
console.log("Cliente autorizado a usar o cupom:", clientePodeUsarCupom);

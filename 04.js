let valorOriginal = 350;
let percentualDesconto = 15;
let quantidadeParcelas = 3;

let valorDoDesconto = valorOriginal * (percentualDesconto / 100);
let precoFinal = valorOriginal - valorDoDesconto;
let valorDeCadaParcela = precoFinal / quantidadeParcelas;

console.log("Valor original: R$", valorOriginal.toFixed(2));
console.log("Desconto de", percentualDesconto + "%: R$", valorDoDesconto.toFixed(2));
console.log("Preço final: R$", precoFinal.toFixed(2));
console.log("Cada parcela: R$", valorDeCadaParcela.toFixed(2));

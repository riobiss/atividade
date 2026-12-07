let quantidadeEmEstoque = 25;
let quantidadeSolicitada = 8;

let existeProdutoEmEstoque = quantidadeEmEstoque > 0;
let quantidadeSolicitadaEhValida = quantidadeSolicitada > 0;
let estoqueEhSuficiente = quantidadeSolicitada <= quantidadeEmEstoque;
let compraConsomeTodoEstoque = quantidadeSolicitada === quantidadeEmEstoque;

console.log("Existe produto em estoque:", existeProdutoEmEstoque);
console.log("Quantidade solicitada é maior que zero:", quantidadeSolicitadaEhValida);
console.log("O estoque é suficiente:", estoqueEhSuficiente);
console.log("A compra consome todo o estoque:", compraConsomeTodoEstoque);

const quantidadeEmEstoque = 25;
const quantidadeSolicitada = 8;

const existeProdutoEmEstoque = quantidadeEmEstoque > 0;
const quantidadeSolicitadaEhValida = quantidadeSolicitada > 0;
const estoqueEhSuficiente = quantidadeSolicitada <= quantidadeEmEstoque;
const compraConsomeTodoEstoque = quantidadeSolicitada === quantidadeEmEstoque;

console.log("Existe produto em estoque:", existeProdutoEmEstoque);
console.log("Quantidade solicitada é maior que zero:", quantidadeSolicitadaEhValida);
console.log("O estoque é suficiente:", estoqueEhSuficiente);
console.log("A compra consome todo o estoque:", compraConsomeTodoEstoque);

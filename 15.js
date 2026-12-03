const precoUnitario = 120;
const quantidadeSolicitada = 3;
const quantidadeEmEstoque = 10;
const percentualDesconto = 10;
const valorFrete = 25;
const saldoDisponivel = 400;
const clienteAutenticado = true;
const contaBloqueada = false;
const clientePremium = false;
const enderecoValido = true;
const pagamentoAutorizado = true;

const subtotal = precoUnitario * quantidadeSolicitada;
const valorDoDesconto = subtotal * (percentualDesconto / 100);
const subtotalComDesconto = subtotal - valorDoDesconto;
const totalSemFrete = subtotalComDesconto;
const totalComFrete = subtotalComDesconto + valorFrete;

const temFreteGratis = subtotalComDesconto >= 300 || clientePremium;
const valorFreteAplicado = valorFrete * !temFreteGratis;
const totalDoPedido = subtotalComDesconto + valorFreteAplicado;

const quantidadeEhValida = quantidadeSolicitada > 0;
const estoqueEhSuficiente = quantidadeSolicitada <= quantidadeEmEstoque;
const saldoEhSuficiente = saldoDisponivel >= totalDoPedido;
const pedidoPodeSerFinalizado =
  clienteAutenticado &&
  !contaBloqueada &&
  quantidadeEhValida &&
  estoqueEhSuficiente &&
  enderecoValido &&
  pagamentoAutorizado &&
  saldoEhSuficiente;

console.log("Subtotal: R$", subtotal.toFixed(2));
console.log("Desconto: R$", valorDoDesconto.toFixed(2));
console.log("Subtotal com desconto: R$", subtotalComDesconto.toFixed(2));
console.log("Total sem frete: R$", totalSemFrete.toFixed(2));
console.log("Total com frete: R$", totalComFrete.toFixed(2));
console.log("Cliente tem frete grátis:", temFreteGratis);
console.log("Frete aplicado: R$", valorFreteAplicado.toFixed(2));
console.log("Total a pagar: R$", totalDoPedido.toFixed(2));
console.log("Pedido válido:", pedidoPodeSerFinalizado);

// Testes: uma condição de falha por cenário.
const pedidoComEstoqueInsuficiente =
  clienteAutenticado &&
  !contaBloqueada &&
  11 > 0 &&
  11 <= quantidadeEmEstoque &&
  enderecoValido &&
  pagamentoAutorizado &&
  saldoEhSuficiente;
const pedidoComClienteNaoAutenticado =
  false &&
  !contaBloqueada &&
  quantidadeEhValida &&
  estoqueEhSuficiente &&
  enderecoValido &&
  pagamentoAutorizado &&
  saldoEhSuficiente;
const pedidoComContaBloqueada =
  clienteAutenticado &&
  !true &&
  quantidadeEhValida &&
  estoqueEhSuficiente &&
  enderecoValido &&
  pagamentoAutorizado &&
  saldoEhSuficiente;
const pedidoComSaldoInsuficiente =
  clienteAutenticado &&
  !contaBloqueada &&
  quantidadeEhValida &&
  estoqueEhSuficiente &&
  enderecoValido &&
  pagamentoAutorizado &&
  300 >= totalDoPedido;
const pedidoComPagamentoNaoAutorizado =
  clienteAutenticado &&
  !contaBloqueada &&
  quantidadeEhValida &&
  estoqueEhSuficiente &&
  enderecoValido &&
  false &&
  saldoEhSuficiente;
const pedidoComEnderecoInvalido =
  clienteAutenticado &&
  !contaBloqueada &&
  quantidadeEhValida &&
  estoqueEhSuficiente &&
  false &&
  pagamentoAutorizado &&
  saldoEhSuficiente;

console.log("Teste - estoque insuficiente:", pedidoComEstoqueInsuficiente);
console.log("Teste - cliente não autenticado:", pedidoComClienteNaoAutenticado);
console.log("Teste - conta bloqueada:", pedidoComContaBloqueada);
console.log("Teste - saldo insuficiente:", pedidoComSaldoInsuficiente);
console.log("Teste - pagamento não autorizado:", pedidoComPagamentoNaoAutorizado);
console.log("Teste - endereço inválido:", pedidoComEnderecoInvalido);

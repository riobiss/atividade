let precoUnitario = 120;
let quantidadeSolicitada = 3;
let quantidadeEmEstoque = 10;
let percentualDesconto = 10;
let valorFrete = 25;
let saldoDisponivel = 400;
let clienteAutenticado = true;
let contaBloqueada = false;
let clientePremium = false;
let enderecoValido = true;
let pagamentoAutorizado = true;

let subtotal = precoUnitario * quantidadeSolicitada;
let valorDoDesconto = subtotal * (percentualDesconto / 100);
let subtotalComDesconto = subtotal - valorDoDesconto;
let totalSemFrete = subtotalComDesconto;
let totalComFrete = subtotalComDesconto + valorFrete;

let temFreteGratis = subtotalComDesconto >= 300 || clientePremium;
let valorFreteAplicado = valorFrete * !temFreteGratis;
let totalDoPedido = subtotalComDesconto + valorFreteAplicado;

let quantidadeEhValida = quantidadeSolicitada > 0;
let estoqueEhSuficiente = quantidadeSolicitada <= quantidadeEmEstoque;
let saldoEhSuficiente = saldoDisponivel >= totalDoPedido;
let pedidoPodeSerFinalizado =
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
let pedidoComEstoqueInsuficiente =
  clienteAutenticado &&
  !contaBloqueada &&
  11 > 0 &&
  11 <= quantidadeEmEstoque &&
  enderecoValido &&
  pagamentoAutorizado &&
  saldoEhSuficiente;
let pedidoComClienteNaoAutenticado =
  false &&
  !contaBloqueada &&
  quantidadeEhValida &&
  estoqueEhSuficiente &&
  enderecoValido &&
  pagamentoAutorizado &&
  saldoEhSuficiente;
let pedidoComContaBloqueada =
  clienteAutenticado &&
  !true &&
  quantidadeEhValida &&
  estoqueEhSuficiente &&
  enderecoValido &&
  pagamentoAutorizado &&
  saldoEhSuficiente;
let pedidoComSaldoInsuficiente =
  clienteAutenticado &&
  !contaBloqueada &&
  quantidadeEhValida &&
  estoqueEhSuficiente &&
  enderecoValido &&
  pagamentoAutorizado &&
  300 >= totalDoPedido;
let pedidoComPagamentoNaoAutorizado =
  clienteAutenticado &&
  !contaBloqueada &&
  quantidadeEhValida &&
  estoqueEhSuficiente &&
  enderecoValido &&
  false &&
  saldoEhSuficiente;
let pedidoComEnderecoInvalido =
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

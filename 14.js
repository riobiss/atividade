let idadeCliente = 28;
let rendaMensal = 3500;
let valorDoEmprestimo = 12000;
let quantidadeDeParcelas = 24;
let possuiRestricoesFinanceiras = false;
let possuiEmpregoFormal = true;
let possuiRendaComprovada = true;

let valorDaParcela = valorDoEmprestimo / quantidadeDeParcelas;
let percentualComprometimentoDaRenda = (valorDaParcela / rendaMensal) * 100;
let valorMaximoDaParcela = rendaMensal * 0.3;

let idadePermitida = idadeCliente >= 18 && idadeCliente <= 65;
let rendaSuficiente = rendaMensal >= 2000;
let parcelaPermitida = valorDaParcela <= valorMaximoDaParcela;
let naoPossuiRestricoes = !possuiRestricoesFinanceiras;
let possuiRendaOuEmprego = possuiEmpregoFormal || possuiRendaComprovada;
let emprestimoPodeSerAprovado =
  idadePermitida &&
  rendaSuficiente &&
  parcelaPermitida &&
  naoPossuiRestricoes &&
  possuiRendaOuEmprego;

console.log("Valor da parcela: R$", valorDaParcela.toFixed(2));
console.log("Comprometimento da renda:", percentualComprometimentoDaRenda.toFixed(2) + "%");
console.log("Valor máximo permitido para a parcela: R$", valorMaximoDaParcela.toFixed(2));
console.log("Empréstimo pode ser aprovado:", emprestimoPodeSerAprovado);

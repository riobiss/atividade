const idadeCliente = 28;
const rendaMensal = 3500;
const valorDoEmprestimo = 12000;
const quantidadeDeParcelas = 24;
const possuiRestricoesFinanceiras = false;
const possuiEmpregoFormal = true;
const possuiRendaComprovada = true;

const valorDaParcela = valorDoEmprestimo / quantidadeDeParcelas;
const percentualComprometimentoDaRenda = (valorDaParcela / rendaMensal) * 100;
const valorMaximoDaParcela = rendaMensal * 0.3;

const idadePermitida = idadeCliente >= 18 && idadeCliente <= 65;
const rendaSuficiente = rendaMensal >= 2000;
const parcelaPermitida = valorDaParcela <= valorMaximoDaParcela;
const naoPossuiRestricoes = !possuiRestricoesFinanceiras;
const possuiRendaOuEmprego = possuiEmpregoFormal || possuiRendaComprovada;
const emprestimoPodeSerAprovado =
  idadePermitida &&
  rendaSuficiente &&
  parcelaPermitida &&
  naoPossuiRestricoes &&
  possuiRendaOuEmprego;

console.log("Valor da parcela: R$", valorDaParcela.toFixed(2));
console.log("Comprometimento da renda:", percentualComprometimentoDaRenda.toFixed(2) + "%");
console.log("Valor máximo permitido para a parcela: R$", valorMaximoDaParcela.toFixed(2));
console.log("Empréstimo pode ser aprovado:", emprestimoPodeSerAprovado);

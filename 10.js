const emailCadastrado = "admin@sistema.com";
const senhaCadastrada = "123456";

const emailInformado = "admin@sistema.com";
const senhaInformada = "123456";
const contaAtiva = true;

const acessoAutorizado =
  emailInformado === emailCadastrado && senhaInformada === senhaCadastrada && contaAtiva;

const senhaInformadaIncorreta = "senha-incorreta";
const acessoComSenhaIncorreta =
  emailInformado === emailCadastrado && senhaInformadaIncorreta === senhaCadastrada && contaAtiva;

console.log("Acesso com credenciais corretas:", acessoAutorizado);
console.log("Acesso com senha incorreta:", acessoComSenhaIncorreta);

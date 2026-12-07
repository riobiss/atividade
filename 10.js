let emailCadastrado = "admin@sistema.com";
let senhaCadastrada = "123456";

let emailInformado = "admin@sistema.com";
let senhaInformada = "123456";
let contaAtiva = true;

let acessoAutorizado =
  emailInformado === emailCadastrado && senhaInformada === senhaCadastrada && contaAtiva;

let senhaInformadaIncorreta = "senha-incorreta";
let acessoComSenhaIncorreta =
  emailInformado === emailCadastrado && senhaInformadaIncorreta === senhaCadastrada && contaAtiva;

console.log("Acesso com credenciais corretas:", acessoAutorizado);
console.log("Acesso com senha incorreta:", acessoComSenhaIncorreta);

let perfil = "editor";
let usuarioAutenticado = true;
let usuarioBloqueado = false;

let podeVisualizar = usuarioAutenticado && !usuarioBloqueado;
let podeEditar =
  usuarioAutenticado &&
  !usuarioBloqueado &&
  (perfil === "administrador" || perfil === "editor");
let podeExcluir =
  usuarioAutenticado && !usuarioBloqueado && perfil === "administrador";

console.log("Perfil principal:", perfil);
console.log("Pode visualizar:", podeVisualizar);
console.log("Pode editar:", podeEditar);
console.log("Pode excluir:", podeExcluir);

let administradorAutenticado = true;
let administradorBloqueado = false;
let administradorPodeExcluir =
  administradorAutenticado && !administradorBloqueado && "administrador" === "administrador";

let visitanteAutenticado = true;
let visitanteBloqueado = false;
let visitantePodeEditar =
  visitanteAutenticado &&
  !visitanteBloqueado &&
  ("visitante" === "administrador" || "visitante" === "editor");

let editorBloqueadoAutenticado = true;
let editorBloqueado = true;
let editorBloqueadoPodeVisualizar = editorBloqueadoAutenticado && !editorBloqueado;

console.log("Administrador autenticado pode excluir:", administradorPodeExcluir);
console.log("Visitante autenticado pode editar:", visitantePodeEditar);
console.log("Editor bloqueado pode visualizar:", editorBloqueadoPodeVisualizar);

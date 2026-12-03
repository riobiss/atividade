const perfil = "editor";
const usuarioAutenticado = true;
const usuarioBloqueado = false;

const podeVisualizar = usuarioAutenticado && !usuarioBloqueado;
const podeEditar =
  usuarioAutenticado &&
  !usuarioBloqueado &&
  (perfil === "administrador" || perfil === "editor");
const podeExcluir =
  usuarioAutenticado && !usuarioBloqueado && perfil === "administrador";

console.log("Perfil principal:", perfil);
console.log("Pode visualizar:", podeVisualizar);
console.log("Pode editar:", podeEditar);
console.log("Pode excluir:", podeExcluir);

const administradorAutenticado = true;
const administradorBloqueado = false;
const administradorPodeExcluir =
  administradorAutenticado && !administradorBloqueado && "administrador" === "administrador";

const visitanteAutenticado = true;
const visitanteBloqueado = false;
const visitantePodeEditar =
  visitanteAutenticado &&
  !visitanteBloqueado &&
  ("visitante" === "administrador" || "visitante" === "editor");

const editorBloqueadoAutenticado = true;
const editorBloqueado = true;
const editorBloqueadoPodeVisualizar = editorBloqueadoAutenticado && !editorBloqueado;

console.log("Administrador autenticado pode excluir:", administradorPodeExcluir);
console.log("Visitante autenticado pode editar:", visitantePodeEditar);
console.log("Editor bloqueado pode visualizar:", editorBloqueadoPodeVisualizar);

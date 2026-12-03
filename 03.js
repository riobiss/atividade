let precoTeclado = 150;
let quantidadeTeclado = 2;
let precoMouse = 80;
let quantidadeMouse = 1;
let precoMonitor = 900;
let quantidadeMonitor = 1;

let subtotalTeclado = precoTeclado * quantidadeTeclado;
let subtotalMouse = precoMouse * quantidadeMouse;
let subtotalMonitor = precoMonitor * quantidadeMonitor;
let totalDaCompra = subtotalTeclado + subtotalMouse + subtotalMonitor;

console.log("Subtotal do teclado: R$", subtotalTeclado.toFixed(2));
console.log("Subtotal do mouse: R$", subtotalMouse.toFixed(2));
console.log("Subtotal do monitor: R$", subtotalMonitor.toFixed(2));
console.log("Total da compra: R$", totalDaCompra.toFixed(2));

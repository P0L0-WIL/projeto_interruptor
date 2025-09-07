const lampada = document.getElementById("lampada");
const interruptor = document.getElementById("interruptor");

let ligada = false;

interruptor.addEventListener("click", () => {
    ligada = !ligada;
    if (ligada) {
        lampada.src = "img/lampada-on.png"; 
        interruptor.textContent = "Lâmpada ON";
    } else {
        lampada.src = "img/lampada-off.png"; 
        interruptor.textContent = "Lâmpada OFF";
    }
});
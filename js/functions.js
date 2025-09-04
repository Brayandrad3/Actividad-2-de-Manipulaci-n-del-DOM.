const figure = document.getElementById('figure');
const title = document.getElementById('title');


function circle() {

    figure.style.borderRadius = '50%';
    figure.style.transform = 'rotate(-360deg)';
    figure.style.clipPath = 'none'

    title.innerText = 'Circulo';
    title.style.opacity = '1';
    title.style.transform = 'scale(1.07)';
}





//Conexion de eventos
document.addEventListener('DOMContentLoaded', function () {
    //Aqui agregamos los eventos para ejecutar la fincion correspondiente
    //Estilos (8)
    document.getElementById('btnCircle').addEventListener('click', circle);
    document.getElementById('btnStar').addEventListener('click', star);
    document.getElementById('btnGif').addEventListener('click', gif);

})
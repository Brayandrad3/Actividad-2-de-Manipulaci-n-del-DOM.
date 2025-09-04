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


function star() {

    figure.style.clipPath = 'polygon(50% 0%, 61% 35%, 98% 35%, 68% 57%, 79% 91%, 50% 70%, 21% 91%, 32% 57%, 2% 35%, 39% 35%)';
    figure.style.transform = 'rotate(360deg)';

    title.innerText = 'Estrella';
    title.style.transform = 'rotate(360deg)';
}

function gif() {

    title.innerText = 'GIF';
    title.style.transform = 'rotate(-360deg)'

    figure.style.backgroundSize = 'cover';
    figure.style.backgroundImage = 'url(img/gif.gif)';
    figure.style.backgroundColor = '#ffffff'

}






//Conexion de eventos
document.addEventListener('DOMContentLoaded', function () {
    //Aqui agregamos los eventos para ejecutar la fincion correspondiente
    //Estilos (8)
    document.getElementById('btnCircle').addEventListener('click', circle);
    document.getElementById('btnStar').addEventListener('click', star);
    document.getElementById('btnGif').addEventListener('click', gif);

})
const figure = document.getElementById('figure');
const title = document.getElementById('title');

//Manipulacion de Estilos

function circle() {
    title.innerText = 'Circulo';

    figure.style.borderRadius = '50%';
    figure.style.clipPath = 'none'
}

function star() {
    title.innerText = 'Estrella';

    figure.style.clipPath = 'polygon(50% 0%, 61% 35%, 98% 35%, 68% 57%, 79% 91%, 50% 70%, 21% 91%, 32% 57%, 2% 35%, 39% 35%)';
}

function gif() {
    title.innerText = 'GIF';

    figure.style.backgroundSize = 'cover';
    figure.style.backgroundImage = 'url(img/gif.gif)';
    figure.style.backgroundColor = '#ffffff';
    figure.style.clipPath = 'none'
}

function animation() {
    title.innerText = 'Animación';
    title.style.transform = 'rotate(360deg)';
    title.style.transition = 'transform 0.5s'

    figure.style.transform = 'rotate(360deg)';
    figure.style.transition = 'transform 0.5s'
    figure.style.clipPath = 'none'
}

function moveUp() {
    title.innerText = 'Mover arriba';

    figure.style.transform = 'translateY(-45px)';
}

function moveDown() {
    title.innerText = 'Mover abajo';

    figure.style.transform = 'translateY(45px)';
}

function moveLeft() {
    title.innerText = 'Mover izquierda';

    figure.style.transform = 'translateX(-100px)';
}

function moveRight() {
    title.innerText = 'Mover derecha';

    figure.style.transform = 'translateX(100px)';
}

//Manipulacion de contenidos

function changeTitle() {
    const mainTitle = document.getElementById('mainTitle');
    mainTitle.textContent = prompt('Escriba el nuevo título:');
}

function changeParagraph() {
    const mainParagraph = document.getElementById('mainParagraph');
    mainParagraph.textContent = prompt('Escriba el nuevo párrafo:');
}

function addParagraph() {
    const parrafo = document.createElement('p');
    parrafo.innerHTML = prompt('Escriba el texto para el nuevo párrafo:');
    document.getElementById('extraParagraphs').appendChild(parrafo);
}

function removeParagraph() {
    const p = document.getElementById('extraParagraphs');
    const ultimo = p.lastElementChild;
    p.removeChild(ultimo);
}

//Manipulacion de atributos

function hexColor() {
    let color = prompt('Ingrese el codigo de color HEX que desea para la figura, no olvide el colocar el:\n #');

    figure.style.backgroundColor = color;
}

function chooseFigure() {
    let f = prompt('Elija el número de la figura que desea: \n1.Círculo\n2.Estrella\n3.Cuadrado');

    switch (f) {
        case '1':
            title.innerText = 'Circulo';

            figure.style.borderRadius = '50%';
            figure.style.clipPath = 'none'
            break;
        case '2':
            title.innerText = 'Estrella';

            figure.style.clipPath = 'polygon(50% 0%, 61% 35%, 98% 35%, 68% 57%, 79% 91%, 50% 70%, 21% 91%, 32% 57%, 2% 35%, 39% 35%)';
            break;
        case '3':
            title.innerText = 'Cuadrado';

            figure.style.clipPath = 'none';
            figure.style.borderRadius = '0';

            break;

        default:
            alert('Seleccione 1,2 o 3, recuerde ingresar un numero valido')
            break;
    }
}


const arregloImagenes = ['img/imagen.jpg', 'img/imagen2.jpg', 'img/imagen3.jpg'];
let index = 0;
const imagen = document.getElementById('mainImage');

function changeImageNext() {
    index = (index + 1) % arregloImagenes.length;
    imagen.src = arregloImagenes[index];
}

function changeImagePrev() {
    index = (index - 1) % arregloImagenes.length;
    imagen.src = arregloImagenes[index];
}

function toggleImage() {
    if (imagen.style.display === 'none') {
        imagen.style.display = 'block';
        imagen.style.margin = '30px auto'; // mostrar
    } else {
        imagen.style.display = 'none'; // ocultar
    }
}

function changeAlt() {
    let nuevoAlt = prompt('Escriba el nuevo texto para el atributo ALT:');

    imagen.setAttribute('alt', nuevoAlt);
}

const url = document.getElementById('mainLink');

function changeLink() {
    let newUrl = prompt('Escriba la nueva URL:');
    url.setAttribute('href', newUrl);    
}

function openLink() {
    url.setAttribute('target','_blank');
}

function disableLink() {
    url.removeAttribute('href');
    url.style.color = 'gray';
}


//Conexion de eventos
document.addEventListener('DOMContentLoaded', function () {
    //Aqui agregamos los eventos para ejecutar la fincion correspondiente
    //Estilos (8)
    document.getElementById('btnCircle').addEventListener('click', circle);
    document.getElementById('btnStar').addEventListener('click', star);
    document.getElementById('btnGif').addEventListener('click', gif);
    document.getElementById('btnAnim').addEventListener('click', animation);
    document.getElementById('btnMoveUp').addEventListener('click', moveUp);
    document.getElementById('btnMoveDown').addEventListener('click', moveDown);
    document.getElementById('btnMoveLeft').addEventListener('click', moveLeft);
    document.getElementById('btnMoveRight').addEventListener('click', moveRight);
    //Contenidos (4)
    document.getElementById('btnChangeTitle').addEventListener('click', changeTitle);
    document.getElementById('btnChangeParagraph').addEventListener('click', changeParagraph);
    document.getElementById('btnAddParagraph').addEventListener('click', addParagraph);
    document.getElementById('btnRemoveParagraph').addEventListener('click', removeParagraph);
    //Atributos (8)
    document.getElementById('btnHexColor').addEventListener('click', hexColor);
    document.getElementById('btnChooseFigure').addEventListener('click', chooseFigure);
    document.getElementById('btnChangeImageNext').addEventListener('click', changeImageNext);
    document.getElementById('btnChangeImagePrev').addEventListener('click', changeImagePrev);
    document.getElementById('btnToggleImage').addEventListener('click', toggleImage);
    document.getElementById('btnChangeAlt').addEventListener('click', changeAlt);
    document.getElementById('btnChangeLink').addEventListener('click', changeLink);
    document.getElementById('btnOpenLink').addEventListener('click', openLink);
    document.getElementById('btnDisableLink').addEventListener('click', disableLink);

})
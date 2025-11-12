import { Cuadrado, Circulo, Estrella4, Linea, ImagenFigura } from "./figuras.js";

const canvas = document.querySelector("#canvas");
const ctx = canvas.getContext("2d");
let trazoIniciado = false;
let posicionCursor = {
    iniciales: { x: 0, y: 0 },
    finales: { x: 0, y: 0 }
};

const figurasDibujadas = [];

let figuraActual = 'cuadrado';

const btnCuadrado = document.querySelector("#btn-cuadrado");
const btnCirculo = document.querySelector("#btn-circulo");
const btnLinea = document.querySelector("#btn-linea");
const btnEstrella = document.querySelector("#btn-estrella");
const inputImagen = document.querySelector("#input-imagen");
const displayImagen = document.querySelector("#display-imagen");
const inputColorRelleno = document.querySelector("#color-relleno");
const inputColorLinea = document.querySelector("#color-linea");
const inputGrosorLinea = document.querySelector("#grosor-linea");
const checkConRelleno = document.querySelector("#con-relleno");
const checkConLinea = document.querySelector("#con-linea");
const btnBorrarTodo = document.querySelector("#btn-borrar");
const btnBorrador = document.querySelector("#btn-borrador");
const btnPincel = document.querySelector("#btn-pincel");
const btnDeshacer = document.querySelector("#btn-deshacer");
const btnDibujarImagen = document.querySelector("#btn-dibujar-imagen");

const imagenParaDibujar = document.querySelector("#imagen-para-dibujar");
let imagenCargadaObjeto = null;


let colorRelleno = inputColorRelleno.value;
let colorLinea = inputColorLinea.value;
let grosorLinea = parseInt(inputGrosorLinea.value);
let conRelleno = checkConRelleno.checked;
let conLinea = checkConLinea.checked;


inputColorRelleno.addEventListener("input", (e) => colorRelleno = e.target.value);
inputColorLinea.addEventListener("input", (e) => colorLinea = e.target.value);
inputGrosorLinea.addEventListener("input", (e) => grosorLinea = parseInt(e.target.value));
checkConRelleno.addEventListener("change", (e) => conRelleno = e.target.checked);
checkConLinea.addEventListener("change", (e) => conLinea = e.target.checked);

btnBorrarTodo.addEventListener("click", () => {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    figurasDibujadas.length = 0;
    inputImagen.value = null;
});

btnDeshacer.addEventListener("click", () => {
    figurasDibujadas.pop();
    redibujarTodo();
});

btnDibujarImagen.addEventListener("click", () => {
    if (imagenCargadaObjeto) {
        figuraActual = 'imagen';
        inputImagen.value = null;
    } else {
        alert("Primero carga una imagen");
    }
});


btnBorrador.addEventListener("click", () => figuraActual = 'borrador');
btnPincel.addEventListener("click", () => figuraActual = 'pincel');

btnCuadrado.addEventListener("click", () => figuraActual = 'cuadrado');
btnCirculo.addEventListener("click", () => figuraActual = 'circulo');
btnLinea.addEventListener("click", () => figuraActual = 'linea');
btnEstrella.addEventListener("click", () => figuraActual = 'estrella');

inputImagen.addEventListener("change", (e) => {
    const archivo = e.target.files[0];
    if (archivo) {
        const url = URL.createObjectURL(archivo);
        displayImagen.src = url;

        imagenCargadaObjeto = new Image();
        imagenCargadaObjeto.onload = () => {
            displayImagen.style.display = 'block';
            URL.revokeObjectURL(url);
        };
        imagenCargadaObjeto.onerror = () => {
            console.error("Error al cargar la imagen.");
            URL.revokeObjectURL(url);
            displayImagen.src = "";
            displayImagen.style.display = 'none';
            imagenCargadaObjeto = null;
        };
        imagenCargadaObjeto.src = url;
    }
});

function redibujarTodo() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    figurasDibujadas.forEach(fig => fig.dibujar(ctx));
}


canvas.addEventListener("mousedown", (event) => {
    posicionCursor.iniciales = registrarPosicionCursor(event);
    trazoIniciado = true;

    if (figuraActual === 'pincel' || figuraActual === 'borrador' || figuraActual === 'imagen') {
        posicionCursor.finales = { ...posicionCursor.iniciales };
    }
});

canvas.addEventListener("mousemove", (event) => {
    if (!trazoIniciado) return;

    const posicionAnterior = { ...posicionCursor.finales };
    posicionCursor.finales = registrarPosicionCursor(event);

    if (figuraActual === 'pincel' || figuraActual === 'borrador') {

        let colorDeTrazo;
        let grosorDeTrazo;

        if (figuraActual === 'borrador') {
            colorDeTrazo = '#FFFFFF';
            grosorDeTrazo = grosorLinea;
        } else {
            colorDeTrazo = conLinea ? colorLinea : null;
            grosorDeTrazo = conLinea ? grosorLinea : 0;
        }

        if (grosorDeTrazo > 0) {
            const trazoPincel = new Linea(
                posicionAnterior.x,
                posicionAnterior.y,
                posicionCursor.finales.x,
                posicionCursor.finales.y,
                colorDeTrazo,
                grosorDeTrazo
            );

            trazoPincel.dibujar(ctx);
            figurasDibujadas.push(trazoPincel);
            posicionCursor.iniciales = { ...posicionCursor.finales };
        }
        return;
    }

    redibujarTodo();

    const ancho = Math.abs(posicionCursor.finales.x - posicionCursor.iniciales.x);
    const alto = Math.abs(posicionCursor.finales.y - posicionCursor.iniciales.y);
    const centroX = (posicionCursor.iniciales.x + posicionCursor.finales.x) / 2;
    const centroY = (posicionCursor.iniciales.y + posicionCursor.finales.y) / 2;
    const radio = Math.sqrt(ancho * ancho + alto * alto) / 2;

    ctx.globalAlpha = 0.5;

    const colorDeRelleno = conRelleno ? colorRelleno : null;
    const colorDeLinea = conLinea ? colorLinea : null;
    const grosorDeLinea = conLinea ? grosorLinea : 0;

    let figura;

    switch (figuraActual) {
        case 'cuadrado':
            figura = new Cuadrado(centroX, centroY, ancho, alto, colorDeLinea, colorDeRelleno, grosorDeLinea);
            break;
        case 'circulo':
            figura = new Circulo(centroX, centroY, radio, colorDeLinea, colorDeRelleno, grosorDeLinea);
            break;
        case 'linea':
            figura = new Linea(posicionCursor.iniciales.x, posicionCursor.iniciales.y, posicionCursor.finales.x, posicionCursor.finales.y, colorDeLinea, grosorDeLinea);
            break;
        case 'estrella':
            const tamano = Math.max(ancho, alto) / 2;
            figura = new Estrella4(centroX, centroY, tamano, colorDeLinea, colorDeRelleno, grosorDeLinea);
            break;
        case 'imagen':
            if (imagenCargadaObjeto) {
                let imgAncho = imagenCargadaObjeto.naturalWidth;
                let imgAlto = imagenCargadaObjeto.naturalHeight;
                let ratio = Math.min(ancho / imgAncho, alto / imgAlto);
                if (ratio > 1) ratio = 1;

                const displayAncho = imgAncho * ratio;
                const displayAlto = imgAlto * ratio;

                figura = new ImagenFigura(centroX, centroY, displayAncho, displayAlto, imagenCargadaObjeto);
            } else {
                return;
            }
            break;
        default:
            return;
    }

    figura.dibujar(ctx);
    ctx.globalAlpha = 1.0;
});

canvas.addEventListener("mouseup", (event) => {
    if (!trazoIniciado) return;
    posicionCursor.finales = registrarPosicionCursor(event);
    trazoIniciado = false;

    if (figuraActual === 'borrador' || figuraActual === 'pincel') return;

    redibujarTodo();

    const ancho = Math.abs(posicionCursor.finales.x - posicionCursor.iniciales.x);
    const alto = Math.abs(posicionCursor.finales.y - posicionCursor.iniciales.y);
    const centroX = (posicionCursor.iniciales.x + posicionCursor.finales.x) / 2;
    const centroY = (posicionCursor.iniciales.y + posicionCursor.finales.y) / 2;
    const radio = Math.sqrt(ancho * ancho + alto * alto) / 2;

    const colorDeRelleno = conRelleno ? colorRelleno : null;
    const colorDeLinea = conLinea ? colorLinea : null;
    const grosorDeLinea = conLinea ? grosorLinea : 0;

    let figuraFinal;

    switch (figuraActual) {
        case 'cuadrado':
            figuraFinal = new Cuadrado(centroX, centroY, ancho, alto, colorDeLinea, colorDeRelleno, grosorDeLinea);
            break;
        case 'circulo':
            figuraFinal = new Circulo(centroX, centroY, radio, colorDeLinea, colorDeRelleno, grosorDeLinea);
            break;
        case 'linea':
            figuraFinal = new Linea(posicionCursor.iniciales.x, posicionCursor.iniciales.y, posicionCursor.finales.x, posicionCursor.finales.y, colorDeLinea, grosorDeLinea);
            break;
        case 'estrella':
            const tamano = Math.max(ancho, alto) / 2;
            figuraFinal = new Estrella4(centroX, centroY, tamano, colorDeLinea, colorDeRelleno, grosorDeLinea);
            break;
        case 'imagen':
            if (imagenCargadaObjeto) {
                let imgAncho = imagenCargadaObjeto.naturalWidth;
                let imgAlto = imagenCargadaObjeto.naturalHeight;
                let ratio = Math.min(ancho / imgAncho, alto / imgAlto);
                if (ratio > 1) ratio = 1;

                const finalAncho = imgAncho * ratio;
                const finalAlto = imgAlto * ratio;

                figuraFinal = new ImagenFigura(centroX, centroY, finalAncho, finalAlto, imagenCargadaObjeto);
            } else {
                return;
            }
            break;
        default:
            return;
    }

    figuraFinal.dibujar(ctx);
    figurasDibujadas.push(figuraFinal);
});

function registrarPosicionCursor(event) {
    const posicion = { x: event.offsetX, y: event.offsetY };
    return posicion;
}
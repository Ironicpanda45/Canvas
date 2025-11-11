import { Cuadrado, Circulo, Estrella4, Linea } from "./figuras.js";

const canvas = document.querySelector("#canvas");
const ctx = canvas.getContext("2d");
let trazoIniciado = false;
let posicionCursor = {
    iniciales: { x: 0, y: 0 },
    finales: { x: 0, y: 0 }
};

const figurasDibujadas = []; 

// Estado: Puede ser 'cuadrado', 'circulo', 'linea', 'estrella', 'borrador' o 'pincel'
let figuraActual = 'cuadrado'; 

// --- Controles de Figura ---
const btnCuadrado = document.querySelector("#btn-cuadrado");
const btnCirculo = document.querySelector("#btn-circulo");
const btnLinea = document.querySelector("#btn-linea");
const btnEstrella = document.querySelector("#btn-estrella");
// --- Controles de Imagen ---
const inputImagen = document.querySelector("#input-imagen");
const displayImagen = document.querySelector("#display-imagen");
// --- Controles de Propiedades ---
const inputColorRelleno = document.querySelector("#color-relleno");
const inputColorLinea = document.querySelector("#color-linea");
const inputGrosorLinea = document.querySelector("#grosor-linea");
const checkConRelleno = document.querySelector("#con-relleno");
const checkConLinea = document.querySelector("#con-linea");
const btnBorrarTodo = document.querySelector("#btn-borrar");
const btnBorrador = document.querySelector("#btn-borrador");
// **NUEVO: Botón del Pincel**
const btnPincel = document.querySelector("#btn-pincel"); 


// --- Variables de Estado Globales ---
let colorRelleno = inputColorRelleno.value;
let colorLinea = inputColorLinea.value;
let grosorLinea = parseInt(inputGrosorLinea.value);
let conRelleno = checkConRelleno.checked;
let conLinea = checkConLinea.checked;
let grosorBorrador = 20; 


// Escuchadores para actualizar las variables de estado
inputColorRelleno.addEventListener("input", (e) => colorRelleno = e.target.value);
inputColorLinea.addEventListener("input", (e) => colorLinea = e.target.value);
inputGrosorLinea.addEventListener("input", (e) => grosorLinea = parseInt(e.target.value));
checkConRelleno.addEventListener("change", (e) => conRelleno = e.target.checked);
checkConLinea.addEventListener("change", (e) => conLinea = e.target.checked);

// Escuchador para Borrar Todo
btnBorrarTodo.addEventListener("click", () => {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    figurasDibujadas.length = 0; 
    displayImagen.src = "";
    displayImagen.style.display = 'none';
    inputImagen.value = null; 
});

// Escuchadores para cambiar la herramienta
btnBorrador.addEventListener("click", () => figuraActual = 'borrador');
// **NUEVO: Activar modo Pincel**
btnPincel.addEventListener("click", () => figuraActual = 'pincel');

// Escuchadores para cambiar la figura
btnCuadrado.addEventListener("click", () => figuraActual = 'cuadrado');
btnCirculo.addEventListener("click", () => figuraActual = 'circulo');
btnLinea.addEventListener("click", () => figuraActual = 'linea');
btnEstrella.addEventListener("click", () => figuraActual = 'estrella');

// ... (Resto del código de inputImagen, registrarPosicionCursor, etc. sin cambios) ...

// Función para Redibujar todas las figuras
function redibujarTodo() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    figurasDibujadas.forEach(fig => fig.dibujar(ctx));
}


canvas.addEventListener("mousedown", (event) => {
    posicionCursor.iniciales = registrarPosicionCursor(event);
    trazoIniciado = true;
    
    // Si estamos en modo Pincel, comenzamos el trazo.
    if (figuraActual === 'pincel') {
        // Para el pincel, la posición final inicial es la misma que la inicial.
        posicionCursor.finales = {...posicionCursor.iniciales};
    }
});

canvas.addEventListener("mousemove", (event) => {
    if (!trazoIniciado) return;

    // Obtener la posición actual antes de actualizar las finales
    const posicionAnterior = {...posicionCursor.finales};
    posicionCursor.finales = registrarPosicionCursor(event);
    
    // **NUEVA LÓGICA: MODO PINCEL**
    if (figuraActual === 'pincel') {
        // El pincel es una línea continua que se guarda inmediatamente
        const colorDeLinea = conLinea ? colorLinea : null;
        const grosorDeLinea = conLinea ? grosorLinea : 0;
        
        if (grosorDeLinea > 0) {
            // Creamos una línea muy corta entre la posición anterior y la actual.
            const trazoPincel = new Linea(posicionAnterior.x, posicionAnterior.y, posicionCursor.finales.x, posicionCursor.finales.y, colorDeLinea, grosorDeLinea);
            
            trazoPincel.dibujar(ctx);
            figurasDibujadas.push(trazoPincel);
            // Actualizamos la posición inicial para que el siguiente trazo comience donde terminó este.
            posicionCursor.iniciales = {...posicionCursor.finales}; 
        }
        return;
    }
    
    // **LÓGICA DE BORRADOR (sin cambios)**
    if (figuraActual === 'borrador') {
        ctx.clearRect(
            posicionCursor.finales.x - grosorBorrador / 2, 
            posicionCursor.finales.y - grosorBorrador / 2, 
            grosorBorrador, 
            grosorBorrador
        );
        return; 
    }

    // **LÓGICA DE PREVISUALIZACIÓN DE FIGURAS (sin cambios)**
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

    // Si es pincel o borrador, ya se manejó la acción en mousemove, salimos.
    if (figuraActual === 'borrador' || figuraActual === 'pincel') return; 

    // Lógica para figuras geométricas (cuadrado, círculo, etc.)
    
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
        default:
            return;
    }

    figuraFinal.dibujar(ctx);
    figurasDibujadas.push(figuraFinal); 
});

function registrarPosicionCursor(event){
    const posicion = {x: event.offsetX, y:event.offsetY};
    return posicion;
}
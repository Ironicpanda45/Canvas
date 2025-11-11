class Figura {
    constructor(posicion_x, posicion_y, color_linea, color_relleno, grosor_linea) {
        this.posicion_x = posicion_x;
        this.posicion_y = posicion_y;
        this.strokeStyle = color_linea; // Será null si es "sin línea"
        this.fillStyle = color_relleno; // Será null si es "sin relleno"
        this.lineWidth = grosor_linea; // Será 0 si es "sin línea"
    }
}

export class Cuadrado extends Figura {
    constructor(posicion_x, posicion_y, ancho, alto, color_linea, color_relleno, grosor_linea) {
        super(posicion_x, posicion_y, color_linea, color_relleno, grosor_linea);
        this.ancho = ancho;
        this.alto = alto;
    }

    dibujar(ctx) {
        ctx.beginPath();
        
        const x = this.posicion_x - this.ancho / 2;
        const y = this.posicion_y - this.alto / 2;

        // **CORRECCIÓN: Aplicar relleno solo si fillStyle no es null**
        if (this.fillStyle !== null) {
            ctx.fillStyle = this.fillStyle;
            ctx.fillRect(x, y, this.ancho, this.alto);
        }
        
        // **CORRECCIÓN: Aplicar línea solo si strokeStyle no es null Y grosor > 0**
        if (this.strokeStyle !== null && this.lineWidth > 0) {
            ctx.strokeStyle = this.strokeStyle;
            ctx.lineWidth = this.lineWidth;
            ctx.strokeRect(x, y, this.ancho, this.alto);
        }
    }
}

export class Circulo extends Figura {
    constructor(posicion_x, posicion_y, radio, color_linea, color_relleno, grosor_linea) {
        super(posicion_x, posicion_y, color_linea, color_relleno, grosor_linea);
        this.radio = radio;
    }

    dibujar(ctx) {
        ctx.beginPath();
        // La definición de la ruta (arc) debe ir antes del fill/stroke
        ctx.arc(this.posicion_x, this.posicion_y, this.radio, 0, Math.PI * 2);

        // **CORRECCIÓN: Aplicar relleno solo si fillStyle no es null**
        if (this.fillStyle !== null) {
            ctx.fillStyle = this.fillStyle;
            ctx.fill();
        }

        // **CORRECCIÓN: Aplicar línea solo si strokeStyle no es null Y grosor > 0**
        if (this.strokeStyle !== null && this.lineWidth > 0) {
            ctx.strokeStyle = this.strokeStyle;
            ctx.lineWidth = this.lineWidth;
            ctx.stroke();
        }
    }
}

export class Linea extends Figura {
    constructor(posicion_x_inicio, posicion_y_inicio, posicion_x_fin, posicion_y_fin, color_linea, grosor_linea) {
        // Las líneas no necesitan relleno, se pasa null
        super(posicion_x_inicio, posicion_y_inicio, color_linea, null, grosor_linea); 
        this.x_fin = posicion_x_fin;
        this.y_fin = posicion_y_fin;
    }

    dibujar(ctx) {
        // **CORRECCIÓN: Dibujar la línea solo si strokeStyle no es null Y grosor > 0**
        if (this.strokeStyle !== null && this.lineWidth > 0) {
            ctx.beginPath();
            ctx.lineCap = "round";
            ctx.lineJoin = "round";
            ctx.strokeStyle = this.strokeStyle;
            ctx.lineWidth = this.lineWidth;

            ctx.moveTo(this.posicion_x, this.posicion_y);
            ctx.lineTo(this.x_fin, this.y_fin);
            ctx.stroke();
        }
    }
}

export class Estrella4 extends Figura {
    constructor(posicion_x, posicion_y, tamano, color_linea, color_relleno, grosor_linea) {
        super(posicion_x, posicion_y, color_linea, color_relleno, grosor_linea);
        this.tamano = tamano;
    }

    dibujar(ctx) {
        const x = this.posicion_x;
        const y = this.posicion_y;
        const s = this.tamano;
        const t = s / 3;

        ctx.beginPath();
        
        // Definición de la ruta
        ctx.moveTo(x, y - s);
        ctx.lineTo(x + t, y - t);
        ctx.lineTo(x + s, y);
        ctx.lineTo(x + t, y + t);
        ctx.lineTo(x, y + s);
        ctx.lineTo(x - t, y + t);
        ctx.lineTo(x - s, y);
        ctx.lineTo(x - t, y - t);
        ctx.closePath();

        // **CORRECCIÓN: Aplicar relleno solo si fillStyle no es null**
        if (this.fillStyle !== null) {
            ctx.fillStyle = this.fillStyle;
            ctx.fill();
        }

        // **CORRECCIÓN: Aplicar línea solo si strokeStyle no es null Y grosor > 0**
        if (this.strokeStyle !== null && this.lineWidth > 0) {
            ctx.strokeStyle = this.strokeStyle;
            ctx.lineWidth = this.lineWidth;
            ctx.stroke();
        }
    }
}
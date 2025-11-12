class Figura {
    constructor(posicion_x, posicion_y, color_linea, color_relleno, grosor_linea) {
        this.posicion_x = posicion_x;
        this.posicion_y = posicion_y;
        this.strokeStyle = color_linea;
        this.fillStyle = color_relleno;
        this.lineWidth = grosor_linea;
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
        if (this.fillStyle !== null) {
            ctx.fillStyle = this.fillStyle;
            ctx.fillRect(x, y, this.ancho, this.alto);
        }
        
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
        ctx.arc(this.posicion_x, this.posicion_y, this.radio, 0, Math.PI * 2);
        if (this.fillStyle !== null) {
            ctx.fillStyle = this.fillStyle;
            ctx.fill();
        }
        if (this.strokeStyle !== null && this.lineWidth > 0) {
            ctx.strokeStyle = this.strokeStyle;
            ctx.lineWidth = this.lineWidth;
            ctx.stroke();
        }
    }
}

export class Linea extends Figura {
    constructor(posicion_x_inicio, posicion_y_inicio, posicion_x_fin, posicion_y_fin, color_linea, grosor_linea) {
        super(posicion_x_inicio, posicion_y_inicio, color_linea, null, grosor_linea); 
        this.x_fin = posicion_x_fin;
        this.y_fin = posicion_y_fin;
    }

    dibujar(ctx) {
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
        
        ctx.moveTo(x, y - s);
        ctx.lineTo(x + t, y - t);
        ctx.lineTo(x + s, y);
        ctx.lineTo(x + t, y + t);
        ctx.lineTo(x, y + s);
        ctx.lineTo(x - t, y + t);
        ctx.lineTo(x - s, y);
        ctx.lineTo(x - t, y - t);
        ctx.closePath();
        if (this.fillStyle !== null) {
            ctx.fillStyle = this.fillStyle;
            ctx.fill();
        }

        if (this.strokeStyle !== null && this.lineWidth > 0) {
            ctx.strokeStyle = this.strokeStyle;
            ctx.lineWidth = this.lineWidth;
            ctx.stroke();
        }
    }
}
export class ImagenFigura {
    constructor(x, y, ancho, alto, imagenObjeto) {
        this.x = x;
        this.y = y;
        this.ancho = ancho;
        this.alto = alto;
        this.imagenObjeto = imagenObjeto;
    }

    dibujar(ctx) {
        if (this.imagenObjeto && this.imagenObjeto.complete) {
            ctx.drawImage(this.imagenObjeto, this.x - this.ancho / 2, this.y - this.alto / 2, this.ancho, this.alto);
        }
    }
}
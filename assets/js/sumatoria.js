class Sumatoria {
    constructor(base) {
        this.base = base; 
        this.totalAcumulado = base;
        this.siguienteIncremento = 1; 
        
        console.log(`[Constructor] Objeto creado con base = ${this.base}`);
    }


    sumar() {
        let anterior = this.totalAcumulado;
        this.totalAcumulado += this.siguienteIncremento;
        
        console.log(`[sumar()] Sumatoria: ${anterior} + ${this.siguienteIncremento} = ${this.totalAcumulado}`);
        
        this.siguienteIncremento++;
    }
}


const baseAleatoria = Math.floor(Math.random() * 10) + 1;
const miSumatoria = new Sumatoria(baseAleatoria);
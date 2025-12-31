class Cronometro {
    constructor() {
        this.inicio = new Date();
        this.display = document.getElementById('display-tiempo');
        
        console.log(`El objeto fue creado a las ${this.inicio.getHours()}:${this.inicio.getMinutes()}:${this.inicio.getSeconds()}`);
    }

    mostrarTiempo() {
        const ahora = new Date();
        const transcurridoSegundos = Math.floor((ahora - this.inicio) / 1000);
        
        const minutos = Math.floor(transcurridoSegundos / 60);
        const segundos = transcurridoSegundos % 60;

        const mm = minutos.toString().padStart(2, '0');
        const ss = segundos.toString().padStart(2, '0');
        const tiempoFormateado = `${mm}:${ss}`;

        
        if (this.display) {
            this.display.innerText = tiempoFormateado;
        }
        
        console.log(`Van ${transcurridoSegundos} segundos`);
        console.log(`Tiempo transcurrido: ${tiempoFormateado}`);
    }


    reiniciar() {
        this.inicio = new Date();
        if (this.display) {
            this.display.innerText = "00:00";
        }
        console.log("Reiniciando");
    }
}


const miCronometro = new Cronometro();
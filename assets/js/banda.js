class bandaMusical {
    constructor(nombre, genero, integrantes, discos) {
        this.nombre = nombre;
        this.genero = genero;
        this.integrantes = integrantes;
        this.discos = discos; 
    }

    mostrarInfo() {
        console.log(`Banda: ${this.nombre}, Género: ${this.genero}, Integrantes: ${this.integrantes}`);
    }

    listarDiscos() {
        console.log(`Discos: ${this.discos.join(", ")}`);
    }
}

const miBanda = new bandaMusical("Metallica", "Trash Metal", 4, ["Kill 'Em All", "Ride the Lightning", "Master of Puppets", "Metallica (The Black Album)"]);

miBanda.mostrarInfo();
miBanda.listarDiscos();
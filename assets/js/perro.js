class Perro {
    constructor(nombre, raza, edad) {
        this.nombre = nombre;
        this.raza = raza;
        this.edad = edad;
    }

    mostrarInfo() {
        console.log(`Nombre: ${this.nombre}, Raza: ${this.raza}, Edad: ${this.edad} años`);
    }

    ladrar() {
        console.log("¡Guau guau!");
    }
}


const miMascota = new Perro("Scar", "Quiltro", 22);
miMascota.mostrarInfo();
miMascota.ladrar();
class alumno {
    constructor(nombre, edad, carrera) {
        this.nombre = nombre;
        this.edad = edad;
        this.carrera = carrera;
    }

    mostrarInfo() {
        console.log(`Nombre: ${this.nombre}, Edad: ${this.edad}, Carrera: ${this.carrera}`);
    }
}


const alumno1 = new alumno("Daniela Villarroel", 28, "Desarrollo Web Fullstack JavaScript");
alumno1.mostrarInfo();
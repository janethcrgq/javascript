class Persona{
  constructor(nombre= "", edad= 0){
    this.nombre= nombre;
    this.edad= edad;
    this.id= this.#generarID();
  }

  saludar(){
    return `Hola soy ${this.nombre}`
  }

  #generarID(){
    return Math.floor(Math.random() * 1000);
  }
}

class Estudiante extends Persona{
  constructor(){
    super();
    this.carrera= ""
  }

  estudiar(){
    return `${this.nombre} esta estudiando ${this.carrera}`
  }

  #calcularPromedio(){
    return 70;
  }

  varPromedio(){
    console.log(`Promedio: ${this.#calcularPromedio()}`)
  }
}


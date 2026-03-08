//clases 

class Persona {
    constructor(nombre, edad, alias) {
        this.nombre = nombre
        this.edad = edad
        this.alias = alias
    }

}

//sintaxis 

let persona = new Persona("nicolas", 19, "rolo")
let persona2 = new Persona("maria", 25, "mari")

console.log(persona)
console.log(persona2)

console.log(typeof Persona)

//valores por defecto 
class DefaultPersona {
    constructor(nombre = "nombre por defecto", edad = 0, alias = "sin alias") {
        this.nombre = nombre
        this.edad = edad
        this.alias = alias
    }

}

let persona3 = new DefaultPersona("nicolas", 20)
console.log(persona3)

//acceso a propiedades
console.log(persona3.alias)

persona3.alias = "rolo"
console.log(persona3.alias)

//funciones en clases 

class PersonaconFunciones {
    constructor(nombre, edad, alias) {
        this.nombre = nombre
        this.edad = edad
        this.alias = alias
    }
    saludar() {
        console.log("hola, mi nombre es " + this.nombre + " y tengo " + this.edad + " años")

    }
}
let persona4 = new PersonaconFunciones("luis", 30, "lucho")
persona4.saludar()


//propiedades privadas
class PersonaconPrivadas {

    #banco

    constructor(nombre, edad, alias, banco) {
        this.nombre = nombre
        this.edad = edad
        this.alias = alias
        this.#banco = banco
    }

    pay() {
        this.#banco

    }
}
let persona5 = new PersonaconPrivadas("ana", 28, "anita", "banco de bogota")
console.log(persona5)

//getters y setters

class GetPersona {

    #nombre
    #edad
    #alias
    #banco

    constructor(nombre, edad, alias, banco) {
        this.#nombre = nombre
        this.#edad = edad
        this.#alias = alias
        this.#banco = banco
    }

    get nombre() {
        return this.#nombre
    }

    set banco(nuevoBanco) {
        this.#banco = nuevoBanco
    }
}

persona6 = new GetPersona("juan", 35, "juancito", "98567359532458banco")
console.log(persona6)
console.log(persona6.nombre)
persona6.banco = "banco de colombia"


//herencia 

class Animal {
    constructor(nombre) {
        this.nombre = nombre

    }

    sonido() {
        console.log("el animal hace un sonido")
    }
}

class pez extends Animal {

    constructor(nombre, size) {
        super(nombre)
        this.size = size
    }
    swim() {
        console.log("el pez nada")

    }
}

let miPez = new pez("nemo", 10)
miPez.swim()
miPez.sonido()

class perro extends Animal {

    sonido() {
        console.log("guau")
    }
    run() {
        console.log("el perro corre")



    }
}

let miPerro = new perro("firulais")
miPerro.run()
miPerro.sonido()


//metodos estaticos

class Matematica {

    static sumar(a, b) {
        return a + b
    }
}

console.log(Matematica.sumar(5, 10))    
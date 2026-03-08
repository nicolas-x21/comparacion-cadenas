//objetos 

//sintaxis

let persona = {
    nombre: "juan",
    edad: 30,
    ciudad: "madrid"
}

//acceso a propiedades

//notacion de punto
console.log(persona.nombre)

//notacion de corchetes
console.log(persona["nombre"])

//modificacion de propiedades
persona.nombre = "pedro"
console.log(persona.nombre)
persona.edad = "35"
console.log(persona.edad)

//eliminacion de propiedades
delete persona.ciudad
console.log(persona)

//agregar nuevas propiedades
persona.pais = "españa"
console.log(persona)

//metodos de objetos
persona2 = {
    nombre: "maria",
    edad: 25,
    ciudad: "barcelona",
    saludar: function () {
        console.log(`hola, mi nombre es ${this.nombre} y tengo ${this.edad} años`)
    }

    , nacionalidad: function () {
        console.log(`mi nacionalidad es ${this.pais}`)
    }
}

persona2.saludar()
persona2.nacionalidad()

//anidar objetos

let persona3 = {
    nombre: "luis",
    edad: 40,
    ciudad: "valencia",
    walk: function () {
        console.log("la persona camina")
    },
    trabajo: {
        empresa: "google",
        puesto: "desarrollador",
        work: function () {
            console.log("la persona de trabaja")
        }
    }
}
console.log(persona3.trabajo)
console.log(persona3.trabajo.empresa)

//igualdad de objetos
let persona4 = {
    nombre: "luis",
    edad: 40,
    ciudad: "valencia",
}

console.log(persona3)
console.log(persona4)
console.log(persona3 == persona4) //false

console.log(persona3.nombre === persona4.nombre) //true

//iteracion de objetos
for (let key in persona3) {
    console.log(key + ": " + persona3[key])
}

//funciones como objetos
function persona1(nombre, edad, ciudad) { //deberia ser una clase
    this.nombre = nombre
    this.edad = edad
    this.ciudad = ciudad

}
let persona5 = new persona1("ana", 28, "sevilla")
console.log(persona5)
console.log(typeof persona5) //object

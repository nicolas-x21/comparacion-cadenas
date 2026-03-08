//console 

//log 
console.log("hola mundo")

// error

console.error("esto es un error")

//warn
console.warn("esto es una advertencia")

//info
console.info("esto es una informacion")

//table
console.table([
    { nombre: "luis", edad: 30 },
    { nombre: "ana", edad: 28 }
])

//group
console.group("usuario")
console.log("nombre: luis")
console.log("edad: 30")
console.groupEnd()

//time
console.time("tiempo de ejecucion")
for (let i = 0; i < 1000000; i++) {
    //codigo a medir
}
console.timeEnd("tiempo de ejecucion")

//assert 

let age = 15;
console.assert(age >= 18, "el usuario debe ser mayor de edad")

//count
console.count("click")

//trace
function a() {
    b()
}
function b() {
    console.trace("seguimiento de la ejecucion")
}
a()

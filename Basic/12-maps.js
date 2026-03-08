//map

//declaracion
let myMap = new Map()
console.log(myMap)

//inicializacion
myMap = new Map([
    ["nombre", "nicolas"],
    ["apellido", "ortiz"],
    ["edad", 19],
    ["email", "nicolasortiztorres2006@gmail.com"]
])

console.log(myMap)

//metodos y propiedades 

//set 

myMap.set("alias", "rolo")
console.log(myMap)

//get
console.log(myMap.get("nombre"))

//has
console.log(myMap.has("nombre"))
console.log(myMap.has("direccion"))

//delete
myMap.delete("edad")
console.log(myMap)


//size
console.log(myMap.size)

//clear
myMap.clear()
console.log(myMap)



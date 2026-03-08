//desestructuracion 
myArray = [1, 2, 3, 4]

let persona = {
    nombre: "nicolas",
    edad: 19,
    pais: "colombia"
}

let myValue = myArray[1]
console.log(myValue)


let myName = persona.nombre
console.log(myName)



//sintaxis de arrays 

let [myValue0, myValue1, myValue2, myValue3] = myArray
console.log(myValue0)
console.log(myValue1)
console.log(myValue2)
console.log(myValue3)

//sintaxis de arrays con valores predeterminados 

LET[myValue5, myValue6, myValue7, myValue8, myValue9 = 0] = myArray
console.log(myValue5)
console.log(myValue6)
console.log(myValue7)
console.log(myValue8)
console.log(myValue9)  
//loops o bucles


//for

for (let i = 0; i < 5; i++) {
    console.log(`hola ${i}`)
}

const numbers = [1, 2, 3, 4, 5]

for (let i = 0; i < numbers.length; i++) {
    console.log("elemento:" + numbers[i])
}

//while
let i = 0
while (i < 5) {
    console.log(`hola ${i}`)
    i++
}

//bucle infinito
//while (true) {

//}

//do while

let j = 0
do {
    console.log(`hola ${j}`)
    j++
} while (j < 5)

//for of
myArray = [1, 2, 3, 4, 5]
mySet = new Set(["NICOLAS", "ortiz", "TORRES", 19, true, "colombia"])
myMap = new Map([
    ["nombre", "nicolas"],
    ["apellido", "ortiz"],
    ["edad", 19],
    ["pais", "colombia"]])

mystring = "hola mundo"


for (let valor of myArray) {
    console.log(valor)
}

for (let valor of mySet) {
    console.log(valor)
}

for (let [key, value] of myMap) {
    console.log(key, value)
}

for (let valor of mystring) {
    console.log(valor)
}

//buenas practicas

//break y continue

for (let i = 0; i < 10; i++) {
    if (i === 5) {
        continue
    } else if (i === 6) {
        break
        console.log(`hola ${i}`)
    }
}
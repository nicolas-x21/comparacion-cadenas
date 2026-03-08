//operadores aritmeticos 

console.log(5 + 10) //suma 
let a = 10
let b = 7

console.log(a + b)
console.log(a - b)
console.log(a * b)
console.log(a / b)

console.log(a % b) //modulo
console.log(a ** b) //exponente

a++ //incremento
console.log(a++)
b-- // decremento 
console.log(b--)

//operadores de asignacion 
let myvariable = 2
console.log(myvariable)
myvariable += 2
console.log(myvariable)

//operadores de comparacion 

console.log(a > b)
console.log(a < b)
console.log(a >= b)
console.log(a <= b)
console.log(a == b)
console.log(a != b)


//operadores logicos 


// and
console.log(5 > 10 && 15 > 20)
console.log(5 < 10 && 15 < 20)
console.log(5 < 10 && 15 > 20)

// or 
console.log(5 > 10 || 15 > 20)
console.log(5 < 10 || 15 < 20)
console.log(5 < 10 || 15 > 20)

// not (!)
console.log(!(5 > 10 && 15 > 20))
console.log(!(5 > 10 || 15 > 20))

//operadores ternarios 

const isRaining = false
const isRaining1 = true
isRaining ? console.log("esta lloviendo") : console.log("no esta lloviendo")
isRaining1 ? console.log("esta lloviendo") : console.log("no esta lloviendo")
//funciones 

//simple 
function myFunction() {
    console.log("Hola funcion");
}

for (let i = 0; i < 5; i++) {
    myFunction()
}

//con parametros
function myFunctionWithParams(name) {
    console.log(`Hola, ${name}`);
}


myFunctionWithParams("Nicolas")

myFunctionWithParams("Daniel")

//anonimas
const myAnonymousFunction = function () {
    console.log("Hola funcion anonima");
}

//arrow function

const myArrowFunction = () => {
    console.log("Hola funcion flecha");
}

//parametros 

function sum(a, b) {
    console.log(a + b)
}

sum(5, 10)

function defaultSum(a = 0, b = 0) {
    console.log(a + b)
}

defaultSum()
defaultSum(5, 10)
defaultSum(5)

//retorno de valores
function mult(a, b) {
    return a * b
}


console.log(mult(5, 10))

//funcionres anidadas

function extern() {
    console.log("Hola desde la funcion externa")

    function intern() {
        console.log("Hola desde la funcion interna")
    }
    intern()
}
extern()



//for each
myArray = [1, 2, 3, 4, 5]
myArray.forEach((element) => {
    console.log(element)
})

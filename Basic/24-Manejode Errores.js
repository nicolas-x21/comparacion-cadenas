//Excepcion 

// produce una excepcion
// let myObject 
//console.log(myObject.name) //error porque myObject es undefined

//tratamiento de errores

//try catch
try {
    //codigo que intenta ejecutar

    console.log(myObject.name) //error porque myObject es undefined

    console.log("finaliza la ejecucion sin errores")
} catch (error) {

    //bloqye de error 

    console.log("Se produjo un error")
}

//captura de error 
try {

    console.log(myObject.name)

} catch (error) {

    console.log("Se produjo un error, el error es: " + error.message)
}

// finally
try {

    console.log(myObject.name)

} catch (error) {

    console.log("Se produjo un error, el error es: " + error.message)
} finally {
    console.log("Este bloque se ejecuta siempre, haya o no error")
}


//lanzamiento de errores

function sum(a, b) {

    if (typeof a !== "number" || typeof b !== "number") {
        throw new Error("Ambos parametros deben ser numeros")
    }
    return a + b
}
//set


//declaracion
let mySet = new Set()


console.log(mySet)


//inicializacion


mySet = new Set(["NICOLAS", "ortiz", "TORRES", 19, true, "nicolasortiztorres2006@gmai.com"])
console.log(mySet)

//metodos comunes 

//add y delete 

mySet.add("juan")

mySet.delete("NICOLAS")

console.log(mySet)


//has
console.log(mySet.has("juan"))
console.log(mySet.has("NICOLAS"))

//size
console.log(mySet.size)

//convertir a array
let myArray = Array.from(mySet)
console.log(myArray)



//los sets no permiten elementos duplicados
mySet.add("juan")
mySet.add("juan")
mySet.add("juan")

console.log(mySet)

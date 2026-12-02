const lista = ["Primero", "Segundo", "Tercero", true, 25, {}]

const animales = ["Perro", "Gato", "Elefante", "Loro"];

// Longitud

console.log(animales.length)

// Posicion

console.log(animales[2])

//
animales[2] = "Leon"
console.log(animales)

// Para encontrar el ultimo elemento del array...

console.log(animales[animales.length - 1])

// Metodos Arrays
const alumnos = ["Paco", "Julián"]

alumnos.push("Maria") // añade un elemento al final de la lista
console.log(alumnos)

alumnos.pop() // elimina el ultimo elemento
console.log(alumnos)

alumnos.unshift("Maria") // añade al principio del array
console.log(alumnos)

alumnos.shift();
console.log(alumnos)

const movies = ["The Evil Dead", "Jurassic Park", "Dune", "The Thing"]

console.log(movies.slice(1, 3)) // sacar una porcion del array, no modifica el array -> NO es permanente
console.log(movies)

movies.splice(1, 2, "Spider-man", "Harry Potter")
console.log(movies);

movies.reverse(); // es permanente
console.log(movies)

movies.sort()
console.log(movies)

const numeros = [1, 2, 3, 6, 7, 91, 15, 98, 9, 30]
numeros.sort((a, b) => a - b);
console.log(numeros)

const movies2 = ["The Evil Dead", "Jurassic Park", "Dune", "The Thing"]
console.log(movies2.indexOf("Dune"))
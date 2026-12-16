function saludar() {
  console.log("Hola")
}

saludar()

console.log("-------------")

function saludarConNombre(nombre) {
  console.log("Hola " + nombre)
}

saludarConNombre("Pepe");
saludarConNombre("Carlos");

console.log("-------------")

function sumarDosNumeros(numA, numB) {
  const total = numA + numB;
  console.log(total)
}

sumarDosNumeros(5, 2);

console.log("-------------")

function calcularEdad(name, bornYear, actualYear = 2026) {
  const age = actualYear - bornYear
  console.log(name + " tiene " + age + " años.");
}

calcularEdad("Leyre", 1996);

const actualYear = new Date().getFullYear()
console.log(actualYear)

function calculoCuadrado(numero) {
  const total = numero * numero;
  return total;
}

const cincoPorCinto = calculoCuadrado(5)
console.log(cincoPorCinto)
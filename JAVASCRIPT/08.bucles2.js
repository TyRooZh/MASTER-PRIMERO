const animales = ["Gato", "Perro", "Loro", "Elefante"]

for (let i = 0; i < animales.length; i++) {
  const animal = animales[i];
  console.log(animal)
  for (let j = 0; j < animal.length; j++) {
    const letra = animal[j];
    console.log(letra)
  }
}

for (const animal of animales) {
  console.log(animal)
}

console.log("----------------------------")

const batman = {
  name: "Batman",
  realName: "Bruce",
  city: "Gotham",
  family: false,
};

for (const key in batman) {
  const value = batman[key]
  console.log("El valor de " + key + " es: " + value)
}

animales.forEach(animal, i); {
  console.log(animal, i);
};

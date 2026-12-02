const gtavi = {
    titulo: "GRAND THEFT AUTO: VI",
    desarrolladora: "Rockstar Games",
    pegi: 18,
    precio: 70,
    plataformas: ["Playstation5", "Xbox Series X"],

};
console.log(gtavi);

// CRUD -> create, read, update, delete
// Acceder
console.log(gtavi.desarrolladora); // read
console.log(gtavi["desarrolladora"])

// Modificar
gtavi.precio = 100;
console.log(gtavi)

// Crear
gtavi.stock = true
console.log(gtavi)

// ELiminar

delete gtavi.stock
console.log(gtavi)

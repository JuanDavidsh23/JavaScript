const productos = {
    p1: { id: 1, nombre: "Laptop", precio: 3500 },
    p2: { id: 2, nombre: "Mouse", precio: 80 },
    p3: { id: 3, nombre: "Teclado", precio: 150 }
};

for (const key in productos) {
    const producto = productos[key];
    if (
        typeof producto.id !== "number" ||
        typeof producto.nombre !== "string" ||
        typeof producto.precio !== "number"
    ) {
        console.error("Producto inválido:", producto);
    }
}

const numeros = new Set([1, 2, 3, 3, 4, 5, 5, 6]);
console.log(numeros);

numeros.add(7);
console.log(numeros.has(3));
numeros.delete(2);

for (const numero of numeros) {
    console.log(numero);
}

const categorias = new Map();
categorias.set("Tecnología", "Laptop");
categorias.set("Accesorios", "Mouse");
categorias.set("Periféricos", "Teclado");

categorias.forEach((valor, clave) => {
    console.log(clave, valor);
});

console.log(Object.keys(productos));
console.log(Object.values(productos));
console.log(Object.entries(productos));


// PARA QUE NO SE ME OLVIDE 

// Objeto {} → for...in

// Array [] → for...of o forEach()

// Set → for...of

// Map → forEach() o for...of
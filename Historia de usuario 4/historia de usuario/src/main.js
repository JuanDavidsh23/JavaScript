
// API CONFIGURATION
const API_URL = "http://localhost:3000/productos";


// DOM ELEMENT SELECTION
const form = document.getElementById("formProducto");
const nombreInput = document.getElementById("nombre");
const precioInput = document.getElementById("precio");
const listaProductos = document.getElementById("listaProductos");
const btnSync = document.getElementById("sync");


// GLOBAL STATE
let productos = [];


// RENDER PRODUCTS TO THE DOM
function renderProductos() {
  listaProductos.innerHTML = "";

  productos.forEach((producto, index) => {
    const li = document.createElement("li");
    li.textContent = `${producto.nombre} - $${producto.precio}`;

    const btnEliminar = document.createElement("button");
    btnEliminar.textContent = "Eliminar";

    btnEliminar.addEventListener("click", () => {
      eliminarProducto(producto.id, index);
    });

    li.appendChild(btnEliminar);
    listaProductos.appendChild(li);
  });
}

// LOAD PRODUCTS FROM API (READ)

async function cargarProductosAPI() {
  try {
    const response = await fetch(API_URL);
    const data = await response.json();

    productos = data;
    localStorage.setItem("productos", JSON.stringify(productos));

    renderProductos();
    console.log(`Products loaded from API: ${data.length}`);
  } catch (error) {
    console.error("Error loading products", error);
  }
}


// SAVE PRODUCT TO API (CREATE)
async function guardarProductoAPI(producto) {
  try {
    const response = await fetch(API_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(producto)
    });

    const data = await response.json();
    console.log("Product saved to API:", data);
    return data;
  } catch (error) {
    console.error("Error saving product", error);
  }
}


// DELETE PRODUCT FROM API (DELETE)
async function eliminarProductoAPI(id) {
  try {
    await fetch(`${API_URL}/${id}`, {
      method: "DELETE"
    });
    console.log("Product deleted from API:", id);
  } catch (error) {
    console.error("Error deleting product", error);
  }
}


// ADD PRODUCT EVENT
form.addEventListener("submit", async (e) => {
  e.preventDefault();

  const nombre = nombreInput.value.trim();
  const precio = Number(precioInput.value);


  if (!nombre || precio <= 0) {
    console.error("Invalid data");
    return;
  }

  const nuevoProducto = { nombre, precio };


  const productoGuardado = await guardarProductoAPI(nuevoProducto);


  productos.push(productoGuardado);
  localStorage.setItem("productos", JSON.stringify(productos));


  renderProductos();
  form.reset();
});

async function eliminarProducto(id, index) {
  await eliminarProductoAPI(id);

  productos.splice(index, 1);
  localStorage.setItem("productos", JSON.stringify(productos));

  renderProductos();
}


btnSync.addEventListener("click", async () => {
  console.log("Synchronizing with API...");
  await cargarProductosAPI();
});


cargarProductosAPI();

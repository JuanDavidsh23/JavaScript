const inputNota = document.getElementById("inputNota");
const btnAgregar = document.querySelector("#btnAgregar");
const listaNotas = document.getElementById("listaNotas");

console.log(inputNota, btnAgregar, listaNotas);

let notas = [];

if (localStorage.getItem("notas")) {
    notas = JSON.parse(localStorage.getItem("notas"));
    notas.forEach(nota => crearNota(nota));
    console.log("Notas cargadas:", notas.length);
}

btnAgregar.addEventListener("click", () => {
    const textoNota = inputNota.value.trim();

    if (textoNota === "") {
        console.log("Input vacío");
        return;
    }

    notas.push(textoNota);
    localStorage.setItem("notas", JSON.stringify(notas));

    crearNota(textoNota);

    inputNota.value = "";
    inputNota.focus();

    console.log("Nota agregada");
});

function crearNota(texto) {
    const li = document.createElement("li");
    li.textContent = texto;

    const btnEliminar = document.createElement("button");
    btnEliminar.textContent = "Eliminar";

    btnEliminar.addEventListener("click", () => {
        listaNotas.removeChild(li);
        notas = notas.filter(nota => nota !== texto);
        localStorage.setItem("notas", JSON.stringify(notas));
        console.log("Nota eliminada");
    });

    li.appendChild(btnEliminar);
    listaNotas.appendChild(li);
}

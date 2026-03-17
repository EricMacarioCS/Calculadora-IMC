const lista = document.getElementById("historial");

function mostrarHistorial(historial){

    lista.innerHTML = "";

    historial.forEach(item => {

        const li = document.createElement("li");

        li.textContent =
        `Peso: ${item.peso}kg - Altura: ${item.altura}m - IMC: ${item.imc.toFixed(2)}`;

        lista.appendChild(li);

    });

}

async function calcularIMC(){

    const peso = parseFloat(document.getElementById("peso").value);
    const altura = parseFloat(document.getElementById("altura").value);

    const imc = peso / (altura * altura);

    document.getElementById("resultado").innerText =
    `IMC: ${imc.toFixed(2)}`;

    const dato = {peso, altura, imc};

    const historial = await window.api.guardarIMC(dato);

    mostrarHistorial(historial);

}

async function cargarHistorial(){

    const historial = await window.api.leerHistorial();

    mostrarHistorial(historial);

}

cargarHistorial();
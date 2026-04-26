// las clases del carro y la moto 
class Vehiculo {
    constructor(marca, modelo, año) {
        this.marca = marca;
        this.modelo = modelo;
        this.año = año;
    }
}

class Auto extends Vehiculo {
    constructor(marca, modelo, año, puertas) {
        super(marca, modelo, año);
        this.puertas = puertas;
        this.tipo = "Auto";
    }
}

class Motocicleta extends Vehiculo {
    constructor(marca, modelo, año, cilindrada) {
        super(marca, modelo, año);
        this.cilindrada = cilindrada;
        this.tipo = "Motocicleta";
    }
}

// aqui se gestionan los datos
let listaVehiculos = JSON.parse(localStorage.getItem('vehiculos')) || [];

const formulario = document.getElementById('formulario-vehiculo');
const tablaBody = document.querySelector('#tabla-vehiculos tbody');

// Función para guardar y mostrar
formulario.addEventListener('submit', (e) => {
    e.preventDefault();

    const marca = document.getElementById('marca').value;
    const modelo = document.getElementById('modelo').value;
    const año = document.getElementById('año').value;
    const tipo = document.getElementById('tipo-vehiculo').value;
    const extra = document.getElementById('extra').value;

    let nuevoVehiculo;

    if (tipo === "auto") {
        nuevoVehiculo = new Auto(marca, modelo, año, extra);
    } else {
        nuevoVehiculo = new Motocicleta(marca, modelo, año, extra);
    }

    // Agrega al array y guardar en LocalStorage
    listaVehiculos.push(nuevoVehiculo);
    localStorage.setItem('vehiculos', JSON.stringify(listaVehiculos));

    formulario.reset();
    renderizarTabla();
});

// muestra los datos en el html
function renderizarTabla() {
    tablaBody.innerHTML = ""; // Limpiar tabla antes de añadir datos nuevos

    listaVehiculos.forEach(v => {
        const fila = document.createElement('tr');
        
        // El atributo específico depende de si es Auto o Moto
        const infoExtra = v.tipo === "Auto" ? `${v.puertas} puertas` : `${v.cilindrada} cc`;

        fila.innerHTML = `
            <td>${v.tipo}</td>
            <td>${v.marca}</td>
            <td>${v.modelo}</td>
            <td>${v.año}</td>
            <td>${infoExtra}</td>
        `;
        tablaBody.appendChild(fila);
    });
}

// Botón para limpiar 
document.getElementById('limpiar-storage').addEventListener('click', () => {
    localStorage.removeItem('vehiculos');
    listaVehiculos = [];
    renderizarTabla();
});

// Cargar datos al iniciar la página
renderizarTabla();
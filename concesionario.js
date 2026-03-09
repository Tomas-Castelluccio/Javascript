// Simulación


let seleccion = [];

const models = [
    {
        id: 1,
        marca: "Mazda",
        modelo: "RX-7 Spirit R Type A (FD)",
        anio: "2002",
        motor: "2 Rotores",
        aspiracion: "Turbo",
        cilindrada: "654 x 2cc",
        potencia: "292 HP",
        tracción: "FR",
        peso: "1350 Kg",
        millaje: "20749 Km",
        precio: 250000000,
    },
    {
        id: 2,
        marca: "Porsche",
        modelo: "911 GT3 (996)",
        anio: "2001",
        motor: "Flat 6",
        aspiracion: "NA",
        cilindrada: "3600cc",
        potencia: "354 HP",
        tracción: "RR",
        peso: "1278 Kg",
        millaje: "17983 Km",
        precio: 180000000,
    },
    {
        id: 3,
        marca: "Honda",
        modelo: "NSX-R (NA1)",
        anio: "1992",
        motor: "V6",
        aspiracion: "NA",
        cilindrada: "2977cc",
        potencia: "284 HP",
        tracción: "MR",
        peso: "1230 Kg",
        millaje: "16497 Km",
        precio: 402700000,
    },
    {
        id: 4,
        marca: "Ferrari",
        modelo: "F430",
        anio: "2006",
        motor: "V8",
        aspiracion: "NA",
        cilindrada: "4300cc",
        potencia: "495 HP",
        tracción: "MR",
        peso: "1450 Kg",
        millaje: "12973 Km",
        precio: 243000000,
    },
        {
        id: 5,
        marca: "Toyota",
        modelo: "Supra RZ (A80)",
        anio: "1997",
        motor: "6 en línea",
        aspiracion: "Turbo",
        cilindrada: "2997cc",
        potencia: "325 HP",
        tracción: "FR",
        peso: "1510 Kg",
        millaje: "29835 Km",
        precio: 250000000,
    },
        {
        id: 6,
        marca: "BMW",
        modelo: "M3 Coupe",
        anio: "2003",
        motor: "6 en línea",
        aspiracion: "NA",
        cilindrada: "3246cc",
        potencia: "239 HP",
        tracción: "FR",
        peso: "1560 Kg",
        millaje: "38636 Km",
        precio: 84000000,
    },
];

let opcion;

function verModelos() {
    for (let i = 0; i < models.length; i++) {
        alert("Marca: " + models[i].marca + "\nModelo: " + models[i].modelo + "\nAño: " + models[i].anio + "\nMotor: " + models[i].motor + "\nAspiración: " + models[i].aspiracion + "\nCilindrada: " + models[i].cilindrada + "\nPotencia: " + models[i].potencia + "\nTracción: " + models[i].traccion + "\nPeso: " + models[i].peso + "\nMillaje: " + models[i].millaje + "\nPrecio: $" + models[i].precio);
    };
};

function agregarModelo() {
    const modeloElegido = parseInt(prompt("Qué auto querés comprar? 1. Mazda, 2. Porsche, 3. Honda, 4. Ferrari, 5. Toyota, 6. BMW"));
    seleccion.push(models[modeloElegido - 1]);
    alert("Agregaste " + models[modeloElegido - 1].modelo + " correctamente a tu selección");
}

function verSeleccion() {
    if (seleccion.length > 0) {
        for (let i = 0; i < seleccion.length; i++) {
            alert("Marca: " + models[i].marca + "\nModelo: " + models[i].modelo + "\nAño: " + models[i].anio + "\nMotor: " + models[i].motor + "\nAspiración: " + models[i].aspiracion + "\nCilindrada: " + models[i].cilindrada + "\nPotencia: " + models[i].potencia + "\nTracción: " + models[i].traccion + "\nPeso: " + models[i].peso + "\nMillaje: " + models[i].millaje + "\nPrecio: $" + models[i].precio);
        };
    } else {
        alert("");
    };
};

function quitarModelo(){
}

function elegirOpcion(opcion) {
    switch (opcion) {
        case 0:
            alert("Gracias vuelva pronto!");
            break;
        case 1:
            verModelos();
            break;
        case 2:
            agregarModelo();
            break;
        case 3:
            alert("Vas a quitar modelos")
            // quitarModelo(); 
            break;
        case 4:
            verSeleccion();
            break;
        default:
            alert("Opción no válida")
            break;
    }
}

do {
    opcion = parseInt(prompt("Bienvenido al concesionario de autos usados\n\n1. Para ver los modelos\n2. Para agregar a su selección\n3. Para desahacer un modelo seleccionado\n4. Para ver su selección\n\n Presione 0 para finalizar"));

    elegirOpcion(opcion);


} while (opcion !== 0);



// ==========================================================================================================================================================================================


function Model(id, marca, modelo, anio, motor, aspiracion, cilindrada, potencia, traccion, peso, millaje, precio){
    this.id = id;
    this.marca = marca;
    this.modelo = modelo;
    this.anio = anio;
    this.motor = motor;
    this.aspiracion = aspiracion;
    this.cilindrada = cilindrada;
    this.potencia = potencia;
    this.traccion = traccion;
    this.peso = peso;
    this.millaje = millaje;
    this.precio = precio;
    this.vendido = false;

    this.marcarComoVendido= function(){
        this.vendido= true;
    };
}


const modeloAutos= []

modeloAutos.push(new Model('Modelo01', "Mazda", "RX-7 Sprit R Type A (FD)", "2002", "2 Rotores", "Turbo", "654 x 2cc", "292 HP", "FR", "1278 Kg", "20749 Km", 250000000));
modeloAutos.push(new Model('Modelo02', "Porsche", "911 GT3 (996)", "2001", "Flat 6", "NA", "3600 cc", "354 HP", "RR", "1350 Kg", "17983 Km", 180000000));
modeloAutos.push(new Model('Modelo03', "Honda", "NSX-R (NA1)", "1992", "V6", "NA", "2977cc", "284 HP", "MR", "1230 Kg", "16497 Km", 402700000));
modeloAutos.push(new Model('Modelo04', "Ferrari", "F430", "2006", "V8", "NA", "4300cc", "495 HP", "MR", "1450 Kg", "12973 Km", 243000000));
modeloAutos.push(new Model('Modelo05', "Toyota", "Supra RZ (A80)", "1997", "6 en línea", "Turbo", "2997cc", "325 HP", "FR", "1510 Kg", "29835 Km", 194200000));
modeloAutos.push(new Model('Modelo06', "BMW", "M3 Coupe", "2003", "6 en línea", "NA", "3246cc", "339 HP", "FR", "1560 Kg", "38636 Km", 84000000));

for (const element of modeloAutos) {
}

function encontrarMasBarato(precio){
    const encontrado= modeloAutos.find((model)=>model <= precio)
    return encontrado
    console.log(encontrado);
}

function encontrarPorMarca(marca){
    return modeloAutos.find((model) => 
        model.marca.includes(marca.toLowerCase()),
    );
}

console.log(encontrarMasBarato(modeloAutos, 200000000));

function masBaratos(arr,precio){
    return arr.filter((t)=>t.precio < precio)
}

const autosBaratos = masBaratos(25000);

console.log(autosBaratos);

console.log(encontrarPorMarca(autosBaratos,"bmw"));

// Encontrar modelo más potente

function encontrarPorPotencia(potencia){
    const encontrado= modeloAutos.find((model)=>model <= potencia)
    return encontrado
    console.log(encontrado);
}

function encontrarPorMarca(marca){
    return modeloAutos.find((model) => 
        model.marca.includes(marca.toLowerCase()),
    );
}

console.log(encontrarPorPotencia(modeloAutos, 200000000));

function masPotentes(arr,precio){
    return arr.filter((t)=>t.precio < precio)
}

const autosPotentes = masPotentes(200000000);

console.log(autosPotentes);

console.log(encontrarPorMarca(autosPotentes,"ferrari"));

// Encontrar por mayor millaje

function encontrarPorMillaje(millaje){
    const encontrado= modeloAutos.find((model)=>model <= millaje)
    return encontrado
    console.log(encontrado);
}

function encontrarPorMarca(marca){
    return modeloAutos.find((model) => 
        model.marca.includes(marca.toLowerCase()),
    );
}

console.log(encontrarPorMillaje(modeloAutos, 30000));

function masMillaje(arr,precio){
    return arr.filter((t)=>t.precio < precio)
}

const mayorMillaje = masMillaje(30000);

console.log(mayorMillaje);

console.log(encontrarPorMarca(mayorMillaje,"bmw"));

function GestorCompras(){
    this.tickets= JSON.parse(localStorage.getItem('autos_comprados')) || [];
}

// métodos de la gestión
this.nuevaReserva = function(id, marca, modelo, anio, motor, aspiracion, cilindrada, potencia, traccion, peso, millaje, precio){
    const newCompra = new Compra(id, marca, modelo, anio, motor, aspiracion, cilindrada, potencia, traccion, peso, millaje, precio);
    // const newTicket = {id, evento, precio, zona};
    this.compras.push(newCompra);
    console.log(this.compras);
};

//agregar al storage
this.sincronizarStorage = function (){
    localStorage.setItem("autos_comprados", JSON.stringify (this.compras));
}

// limpiar el storage
// busquedas
this.buscarMarca = function (marca) {
    return this.compras.filter((t)=> t.marca.includes(marca.toLowerCase()));
};


const miListaComprados= new GestorCompras()


console.log(miListaComprados.compras);
miListaComprados.nuevaCompra('bmw', "mazda", 334000000);
miListaComprados.sincronizarStorage()



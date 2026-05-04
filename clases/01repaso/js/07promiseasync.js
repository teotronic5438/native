// Promesas: son objetos que representan el resultado eventual de una operación asíncrona.
// Tiene tres estados: pendiente, cumplida o rechazada.

// Ejemplo de promesa cumplida
const promesaCumplida = new Promise((resolve, reject) => {
    setTimeout(() => {
        resolve("Promesa cumplida");
    }, 2000);
});

promesaCumplida.then(resultado => console.log(resultado));


// Ejemplo de promesa rechazada
const promesaRechazada = new Promise((resolve, reject) => {
    setTimeout(() => {
        reject("Promesa rechazada");
    }, 2000);
});

promesaRechazada.catch(error => console.log(error));

// Ejemplo de promesa con pokeapi
const promesaPokeapi = new Promise((resolve, reject) => {
    fetch("https://pokeapi.co/api/v2/pokemon")
        .then(response => response.json())
        .then(data => resolve(data))
        .catch(error => reject(error));
});

// promesaPokeapi.then(data => console.log(data));



// Async y Await
// Async y await son azúcar sintáctico para trabajar con promesas.
// Async permite crear funciones asíncronas.
// Await permite esperar a que una promesa se resuelva.

// Las funciones async siempre devuelven una promesa
async function obtenerDatos() {
    const respuesta = await fetch("https://pokeapi.co/api/v2/pokemon");
    const data = await respuesta.json();
    console.log(data);
}

obtenerDatos();

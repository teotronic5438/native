function suma(a, b) {
    return a + b;
}

const sumaArrow = (a, b) => a + b;

console.log(suma(1, 2));
console.log(sumaArrow(1, 2));


const numeros = [1, 2, 3, 4, 5];
console.log(numeros);

const numerosDobles = numeros.map(function (numero) {
    return numero * 2;
});

console.log(numerosDobles);

const numerosDoblesArrow = numeros.map(numero => numero * 2);

console.log(numerosDoblesArrow);

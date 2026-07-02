const prompt = require('prompt-sync')();

let num = parseInt(prompt("Escriba un número: "));
let resultado = 1;

function factorial(n) {
    if (n < 0) 
        return "No puede ser un número negativo";
    for (let i = 2; i <= n; i++) {
        resultado *= i;
    }
    return resultado;
}

console.log("El factorial de " + num + " es: " + factorial(num));
// 12- Realiza un script que genere un número aleatorio entre 1 y 99
const pantalla = document.getElementById("pantalla");

const minCeiled = Math.ceil(1); 
const maxFloored = Math.floor(99);

let numeroAleatorio = Math.floor(Math.random() * (maxFloored - minCeiled + 1) + minCeiled);

pantalla.innerHTML = "Número aleatorio: " + numeroAleatorio;
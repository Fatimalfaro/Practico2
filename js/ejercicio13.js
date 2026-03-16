const pantalla = document.getElementById("pantalla");

let texto = prompt("Ingresa un texto");

let textoMayusculas = texto.toUpperCase();

pantalla.innerHTML = textoMayusculas;
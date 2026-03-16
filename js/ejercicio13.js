//13- Realiza un script que pida un texto y lo muestre en mayúsculas.

const pantalla = document.getElementById("pantalla");

let texto = prompt("Ingresa un texto");

let textoMayusculas = texto.toUpperCase();

pantalla.innerHTML = textoMayusculas;
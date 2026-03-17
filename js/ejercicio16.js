//16- Realiza un script que pida una cadena de texto y la devuelva al revés. Es decir, si tecleo 
// “hola que tal” deberá mostrar “lat euq aloh”.

const pantalla = document.getElementById("pantalla");

let texto = prompt("Ingresa un texto");

let resultado = "";

for (let i = texto.length - 1; i >= 0; i--) {
    resultado += texto[i];
}

pantalla.innerHTML = resultado;
const pantalla = document.getElementById("pantalla");

let numero = Number(prompt("Ingresa un número menor o igual a 50"));

if (isNaN(numero) || numero < 1 || numero > 50) {
  pantalla.innerHTML = "Número inválido";
} else {

  let resultado = "";

  for (let i = numero; i >= 1; i--) {

    for (let j = 1; j <= i; j++) {
      resultado += i;
    }

    resultado += "<br>";
  }

  pantalla.innerHTML = resultado;
}
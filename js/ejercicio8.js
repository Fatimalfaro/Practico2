//8- Crea script para generar pirámide siguiente con los números del 1 al número que indique el 
// usuario (no mayor de 50) 
//1
//12
//123
//1234
//12345
//123456……

const pantalla = document.getElementById("pantalla");

let numero = Number(prompt("Ingresa un número menor o igual a 50"));

if (isNaN(numero) || numero < 1 || numero > 50) {
  pantalla.innerHTML = "Número inválido";
} else {

  let resultado = "";

  for (let i = 1; i <= numero; i++) {

    for (let j = 1; j <= i; j++) {
      resultado += j;
    }

    resultado += "<br>";
  }

  pantalla.innerHTML = resultado;
}
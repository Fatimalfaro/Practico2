//7- Haz un script que escriba una pirámide inversa de los números del 1 al número que indique el 
// usuario (no mayor de 50)  de la siguiente forma : (suponiendo que indica 30).
// 303030303030303030303030303030303030303030303030303030303030
// 2929292929292929292929292929292929292929292929292929292929
// 28282828282828282828282828282828282828282828282828282828
// …..
// 333
// 22
// 1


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
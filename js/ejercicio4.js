//4- Realiza un script que pida números hasta que se pulse “cancelar”. Si no es un número deberá 
// indicarse con un «alert» y seguir pidiendo números. Al salir con “cancelar” deberá indicarse la 
// suma total de los números introducidos.

const pantalla = document.getElementById("pantalla");

let suma = 0;
let numero;

do {
  numero = prompt("Ingresa un número");

  if (numero === null) {
    break;
  }

  if (isNaN(numero)) {
    alert("Debes ingresar un número");
  } else {
    suma += Number(numero);
  }

} while (true);

pantalla.innerHTML = `La suma total de los numeros que ingresaste es: ${suma}`;
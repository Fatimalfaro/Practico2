//3- Realiza un script que pida cadenas de texto  hasta que se pulse “cancelar”. Al salir con “cancelar”
// deben mostrarse todas las cadenas concatenadas con un guión -.

const pantalla = document.getElementById("pantalla");
let resultado = "";

do {
  let texto = prompt("Ingresa una cadena de texto");

  if (resultado === "") {
    resultado = texto;
  } else {
    resultado = resultado + "-" + texto;
  }

} while(confirm('¿Querés ingresar más texto?'));

pantalla.innerHTML = resultado;
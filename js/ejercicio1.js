//1- Escribir un programa que solicite la edad y si es mayor de 18 años mostrar un mensaje que ya puede
//  conducir, si la edad ingresada no es un número válido indicarlo en un mensaje.

const pantalla = document.getElementById("pantalla");
const edad = parseInt(prompt("Ingresa tu edad"));

if (isNaN(edad) || edad < 0) {
  pantalla.innerHTML = "Ingresaste un valor erroneo";
} else if (edad >= 18) {
  pantalla.innerHTML = `Ya podes conducir`;
} else {
  pantalla.innerHTML = "Aún no podes conducir";
}
//2- Escribir un programa que solicite una nota (número) de 0  a 10. Luego mostrar la calificación en un
//  alert según los siguientes rangos de nota:
//0-2: Muy deficiente
//3-4: Insuficiente
//5-6: Suficiente
//7: Bien
//8-9: Notable
//10: Sobresaliente
//Si ingreso un número que no esté dentro del rango de 0 a 10 mostrar un mensaje de “número erróneo”. 
//Si el número ingresado no es válido mostrar el mensaje “Introduce un número válido”.


const pantalla = document.getElementById("pantalla");

const nota = Number(prompt("Ingresa una nota de 0 a 10"));

if (isNaN(nota)) {
  pantalla.innerHTML = "Introduce un número válido";
}
else if (nota < 0 || nota > 10) {
  pantalla.innerHTML = "Número erróneo";
}
else if (nota <= 2) {
  pantalla.innerHTML = "Muy deficiente";
}
else if (nota <= 4) {
  pantalla.innerHTML = "Insuficiente";
}
else if (nota <= 6) {
  pantalla.innerHTML = "Suficiente";
}
else if (nota == 7) {
  pantalla.innerHTML = "Bien";
}
else if (nota <= 9) {
  pantalla.innerHTML = "Notable";
}
else if (nota == 10) {
  pantalla.innerHTML = "Sobresaliente";
}
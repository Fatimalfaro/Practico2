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
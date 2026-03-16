const pantalla = document.getElementById("pantalla");

let resultado = "";

for (let i = 1; i <= 30; i++) {

  for (let j = 1; j <= i; j++) {
    resultado += i;
  }

  resultado += "<br>";
}

pantalla.innerHTML = resultado;
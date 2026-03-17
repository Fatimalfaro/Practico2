//15- Realiza un script que cuente el número de vocales que tiene un texto.

const pantalla = document.getElementById("pantalla");

let texto = prompt("Ingresa un texto");

let contador = 0;

for (let i = 0; i < texto.length; i++) {

    let letra = texto[i].toLowerCase();

    if (
        letra === "a" ||
        letra === "e" ||
        letra === "i" ||
        letra === "o" ||
        letra === "u"
    ) {
        contador++;
    }

}

pantalla.innerHTML = "Cantidad de vocales: " + contador;
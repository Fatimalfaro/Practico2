//17- Realiza un script que muestre la posición de la primera vocal de un texto introducido por teclado.

const pantalla = document.getElementById("pantalla");

let texto = prompt("Ingresa un texto");

let encontrada = false;

for (let i = 0; i < texto.length; i++) {

    let letra = texto[i].toLowerCase();

    if (
        letra === "a" ||
        letra === "e" ||
        letra === "i" ||
        letra === "o" ||
        letra === "u"
    ) {
        pantalla.innerHTML = `La vocal "${texto[i]}" está en la posición ${i}`;
        encontrada = true;
        break;
    }

}

if (!encontrada) {
    pantalla.innerHTML = "No se encontraron vocales";
}


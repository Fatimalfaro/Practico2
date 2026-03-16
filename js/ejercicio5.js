const pantalla = document.getElementById("pantalla");

while (true) {

  let dni = prompt("Ingresa tu número de DNI");

  if (dni === null) {
    break;
  }

  if (isNaN(dni)) {
    alert("Debes ingresar un número");
    continue;
  }

  dni = Number(dni);

  if (dni < 0 || dni > 99999999) {
    alert("Número incorrecto");
    continue;
  }

  let resto = dni % 23;
  let letra = "";

  switch (resto) {
    case 0:
      letra = "T";
      break;
    case 1:
      letra = "R";
      break;
    case 2:
      letra = "W";
      break;
    case 3:
      letra = "A";
      break;
    case 4:
      letra = "G";
      break;
    case 5:
      letra = "M";
      break;
    case 6:
      letra = "Y";
      break;
    case 7:
      letra = "F";
      break;
    case 8:
      letra = "P";
      break;
    case 9:
      letra = "D";
      break;
    case 10:
      letra = "X";
      break;
    case 11:
      letra = "B";
      break;
    case 12:
      letra = "N";
      break;
    case 13:
      letra = "J";
      break;
    case 14:
      letra = "Z";
      break;
    case 15:
      letra = "S";
      break;
    case 16:
      letra = "Q";
      break;
    case 17:
      letra = "V";
      break;
    case 18:
      letra = "H";
      break;
    case 19:
      letra = "L";
      break;
    case 20:
      letra = "C";
      break;
    case 21:
      letra = "K";
      break;
    case 22:
      letra = "E";
      break;
  }

  pantalla.innerHTML = `El DNI ${dni} tiene la letra ${letra}`;
}
//ejercicio #1 = TIPOS DE VARIABLES

let nombre = "dayra saray perez castro";
let edad = 18;
let meGustaProgramar = true;

console.log("nombre:", nombre);
console.log("edad:", edad );
console.log("¿me gusta programar?:", meGustaProgramar);

//ejercicio #2 = diferencias entre let const y var 
let ciudad = "cucuta";
console.log("ciudad inicial:", ciudad);
ciudad = "Medellín";               
console.log("ciudad cambiada:", ciudad);


const pais = "Colombia";
console.log("pais (const):", pais);
try {
  pais = "México";   
  console.log("pais cambiado:", pais);
} catch (e) {
  console.error("Error al cambiar const:", e.message);
}

if (true) {
  var color = "rojo";
  console.log("color dentro del bloque:", color);
}
console.log("color fuera del bloque:", color); 

// parte 2 CONDICIONALES 

// Ejercicio # 3 = if/else

let numero =18;
if (numero >= 18) {
  console.log("Eres mayor de edad");
} else {
  console.log("Eres menor de edad");
}

//  Ejercicio # 4 = Switch 

let dia = "viernes";

switch (dia.toLowerCase()) {
  case "lunes":
    console.log("Es lunes, inicio de semana");
    break;
  case "viernes":
    console.log("Es viernes, casi fin de semana");
    break;
  case "sábado":
  case "sabado": 
  case "domingo":
    console.log("Es sábado o domingo, fin de semana");
    break;
  default:
    console.log("Es un día entre semana");
}


// Parte 3 = CICLOS


//  Ejercicio # 5 = Ciclo For 
for (let i = 1; i <= 10; i++) {
  console.log(i);
}


let cantidad = 5; 
let contador = 1;

while (contador <= cantidad) {
  console.log("Hola");
  contador++;
}
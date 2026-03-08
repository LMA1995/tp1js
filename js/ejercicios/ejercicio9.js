/*Escribe un programa que pida una frase y escriba las vocales que aparecen
Nota: Tener en cuenta la función length y substring o charAt (developer mozilla)*/

const frase = prompt("Ingrese una frase");
let i = 0;
let vocales = "";

while (i < frase.length) {
  let letra = frase.charAt(i);

  if (
    letra === "a" || letra === "e" || letra === "i" ||
    letra === "o" || letra === "u" ||
    letra === "A" || letra === "E" || letra === "I" ||
    letra === "O" || letra === "U"
  ) {
    vocales = vocales + letra;
  }

  i++;
}

document.writeln(`Las vocales que aparecen son:  ${vocales} y en total son : ${vocales.length} `);
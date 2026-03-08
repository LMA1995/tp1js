//8.- Escribe un programa que pida un número y diga si es divisible por 2
const num= parseInt(prompt('Ingrese un numero por favor'));
const resultado= num%2;
if(resultado===0)
{
    document.writeln(`El numero ${num} es dividible por dos`)
}
else
{
     document.writeln(`El numero ${num} no es dividible por dos`)
}
/*Escribe un programa que pida 3 numeros y escriba en pantalla el mayor de los 3 */
const num1= parseInt(prompt('Ingrese el primer numero'));
const num2= parseInt(prompt('ingrese el segundo numero'));
const num3= parseInt(prompt('Escriba el tercer capitulo'));
if(num1>num2 && num1>num3)
{
    alert("De los numeros ingresados el mayor es " +num1)
}
else if (num2>num1 && num2>num3)
{
    alert(`De los numeros ingresados el mayor es ${num2}`)
}
else
{
    alert(`De los numeros ingresados el mayot es ${num3}`)
}
let sueldo = 0, aumento, nuevoSueldo, acum = 0, i = 0, n = 0;
while (true) {
    sueldo = Number(prompt("Ingrese un sueldo"));
    
    if (sueldo === -1) {
        break;
    }

    if (sueldo <= 0) {
        n++; 
        alert("Ingrese un valor válido");
    } else if (sueldo < 1000) {
        aumento = sueldo * 0.15;
        nuevoSueldo = sueldo + aumento;
        acum += nuevoSueldo;
        i++;
        alert("El aumento del sueldo es del 15% Q" + aumento + " el nuevo sueldo es Q" + nuevoSueldo);
    } else if (sueldo >= 1000) {
        aumento = sueldo * 0.12;
        nuevoSueldo = sueldo + aumento;
        acum += nuevoSueldo;
        i++;
        alert("El aumento del sueldo es del 12% Q" + aumento + " el nuevo sueldo es Q" + nuevoSueldo);
    }
}

document.getElementById("respuesta").innerHTML = "La suma de los nuevos sueldos es Q" + acum;
document.getElementById("ciclo").innerHTML = "Se ingresaron " + i + " sueldo(s).";
document.getElementById("novalid").innerHTML = "Se ingresaron " + n + " valores inválidos.";

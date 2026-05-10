let promedioEstudiante = 17;

let nivel = "";

if(promedioEstudiante < 11){
    nivel = "Bajo";
}
else if(promedioEstudiante >= 11 && promedioEstudiante <= 13){
    nivel = "Regular";
}
else if(promedioEstudiante >= 14 && promedioEstudiante <= 16){
    nivel = "Bueno";
}
else{
    nivel = "Excelente";
}

document.getElementById("resultado10").innerHTML =
"Promedio del estudiante: " + promedioEstudiante +
"<br>Nivel de rendimiento: " + nivel;
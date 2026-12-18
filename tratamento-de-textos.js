let semana = prompt("Qual é o dia da semana?");
// toLowerCase(): transforma o texto em minúsculas.
// normalize("NFD"): separa os acentos das letras.
// replace(): remove as marcas de acentuação.
semana = semana.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
if (semana === "sabado" || semana === "domingo") {
    alert("Bom fim de semana!");
} else {
    alert("Hoje é dia de semana! Hora de trabalhar e estudar!");
}

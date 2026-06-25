let estudante = prompt("você é estudante? (responda com 'sim' ou 'não'): ");
let idade = Number (prompt("digite sua idade:"));
if (estudante === "sim" || idade >=60){
    console.log (`você tem direito á meia entrada!`)
}
else {
    console.log (`você paga o valor inteiro`)
}
    
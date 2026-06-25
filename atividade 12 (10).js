let n1 = Number(prompt("salário bruto: "))
let n2 = Number(prompt("valor da parcela: "))
if (n2 <= n1 * 0.30) {
    console.log("aprovado")
}
else {
    console.log("recusado")
}
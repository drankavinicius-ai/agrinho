function calcularAgua() {

    let area = Number(document.getElementById("area").value);

    let consumoPorHectare =
        Number(document.getElementById("cultura").value);

    let total = area * consumoPorHectare;

    document.getElementById("resultadoAgua").innerHTML =
        `💧 Consumo estimado: ${total.toLocaleString()} litros`;
}


function avaliarSustentabilidade() {

    let pontos = 0;

    if(document.getElementById("irrigacao").checked)
        pontos++;

    if(document.getElementById("rotacao").checked)
        pontos++;

    if(document.getElementById("preservacao").checked)
        pontos++;

    if(document.getElementById("reciclagem").checked)
        pontos++;

    let resultado = "";

    if(pontos <= 1){
        resultado = "🔴 Sustentabilidade Baixa";
    }
    else if(pontos <= 3){
        resultado = "🟡 Sustentabilidade Média";
    }
    else{
        resultado = "🟢 Sustentabilidade Alta";
    }

    document.getElementById("resultadoSust").innerHTML =
        resultado;
}
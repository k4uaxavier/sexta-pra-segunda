const btnSim = document.getElementById("btnSim")
const btnNao = document.getElementById("btnNao")

function aceitar(){
    alert ("voce aceitou namorar comigo! :D")
    location.href = "https://www.youtube.com/watch?v=-oYMo8k22Vw&list=RD-oYMo8k22Vw&start_radio=1"
}

function desviar(){
    btnNao.style.position = "absolute";
}

function geraPosicao(min,max){
    return (Math.random () * (max-min) + min) + "%";
}
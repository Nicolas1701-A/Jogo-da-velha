const casas = document.querySelectorAll(".casa");
const mensagem = document.querySelector("#mensagem");

let jogador = "X";

const combinacoes = [
    [0,1,2],
    [3,4,5],
    [6,7,8],

    [0,3,6],
    [1,4,7],
    [2,5,8],

    [0,4,8],
    [2,4,6]
];

casas.forEach(function(casa) {

    casa.addEventListener("click", function() {

        if (casa.textContent !== "") {
            return;
        }

        casa.textContent = jogador;

        verificarVitoria();

        if (jogador === "X") {
            jogador = "O";
        } else {
            jogador = "X";
        }

    });

});

function verificarVitoria() {

    let venceu = false;

    combinacoes.forEach(function(combinacao) {

        const a = casas[combinacao[0]].textContent;
        const b = casas[combinacao[1]].textContent;
        const c = casas[combinacao[2]].textContent;

        if (a !== "" && a === b && b === c) {

            mensagem.textContent = a + " venceu!";

            venceu = true;
        }

    });

    if (!venceu) {

        let todasPreenchidas = true;

        casas.forEach(function(casa) {

            if (casa.textContent === "") {
                todasPreenchidas = false;
            }

        });

        if (todasPreenchidas) {
            mensagem.textContent = "Empate!";
        }

    }

}
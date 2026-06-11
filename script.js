const botoes = document.querySelectorAll(".btn-proximo");

botoes.forEach((botao) => {
    botao.addEventListener("click", () => {

        const passoAtual = document.querySelector(".passo.ativo");

        if (passoAtual) {
            passoAtual.classList.remove("ativo");
        }

        const proximoPasso = botao.dataset.proximo;

        const elementoProximo = document.getElementById(
            `passo-${proximoPasso}`
        );

        if (elementoProximo) {
            elementoProximo.classList.add("ativo");
        }
    });
});

document.addEventListener("DOMContentLoaded", function () {

    const grelha = document.querySelector(".cats-grid");

    if (!grelha) return;

    const cartoes = Array.from(grelha.querySelectorAll(".cat-card"));

    const gatosPorPagina = 9;
    const totalPaginas = Math.ceil(cartoes.length / gatosPorPagina);

    // Não mostrar paginação se existir apenas uma página
    if (totalPaginas <= 1) return;

    let paginaAtual = 1;

    // Criar navegação
    const navegacao = document.createElement("nav");
    navegacao.className = "cats-pagination";
    navegacao.setAttribute("aria-label", "Navegação entre páginas de gatos");

    grelha.insertAdjacentElement("afterend", navegacao);

    function mostrarPagina(pagina) {

        paginaAtual = pagina;

        const inicio = (pagina - 1) * gatosPorPagina;
        const fim = inicio + gatosPorPagina;

        cartoes.forEach(function (cartao, indice) {

            if (indice >= inicio && indice < fim) {
                cartao.classList.remove("cat-card-hidden");
            } else {
                cartao.classList.add("cat-card-hidden");
            }

        });

        atualizarNavegacao();
    }

    function atualizarNavegacao() {

        navegacao.innerHTML = "";

        // Botão anterior
        const anterior = document.createElement("button");
        anterior.type = "button";
        anterior.textContent = "‹";
        anterior.className = "pagination-arrow";
        anterior.disabled = paginaAtual === 1;
        anterior.setAttribute("aria-label", "Página anterior");

        anterior.addEventListener("click", function () {
            if (paginaAtual > 1) {
                mostrarPagina(paginaAtual - 1);
                grelha.scrollIntoView({ behavior: "smooth", block: "start" });
            }
        });

        navegacao.appendChild(anterior);

        // Números das páginas
        for (let i = 1; i <= totalPaginas; i++) {

            const botao = document.createElement("button");
            botao.type = "button";
            botao.textContent = i;
            botao.className = "pagination-number";

            if (i === paginaAtual) {
                botao.classList.add("active");
                botao.setAttribute("aria-current", "page");
            }

            botao.addEventListener("click", function () {
                mostrarPagina(i);
                grelha.scrollIntoView({ behavior: "smooth", block: "start" });
            });

            navegacao.appendChild(botao);
        }

        // Botão seguinte
        const seguinte = document.createElement("button");
        seguinte.type = "button";
        seguinte.textContent = "›";
        seguinte.className = "pagination-arrow";
        seguinte.disabled = paginaAtual === totalPaginas;
        seguinte.setAttribute("aria-label", "Página seguinte");

        seguinte.addEventListener("click", function () {
            if (paginaAtual < totalPaginas) {
                mostrarPagina(paginaAtual + 1);
                grelha.scrollIntoView({ behavior: "smooth", block: "start" });
            }
        });

        navegacao.appendChild(seguinte);
    }

    mostrarPagina(1);

});

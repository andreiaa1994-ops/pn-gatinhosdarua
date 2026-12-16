
/* ==========================================
   PN_GATINHOS DA RUA
   LOJA SOLIDÁRIA
   Produtos, categorias e encomendas
========================================== */

(() => {

    "use strict";

    // ELEMENTOS HTML

    const lojaGrid = document.getElementById("loja-grid");
    const categoriasContainer = document.getElementById("loja-categorias");

    // VERIFICAR SE OS ELEMENTOS EXISTEM

    if (!lojaGrid || !categoriasContainer) {
        console.error(
            "Loja: não foram encontrados os elementos loja-grid ou loja-categorias."
        );
        return;
    }


    // ======================================
    // LISTA DE PRODUTOS
    // ======================================

    const produtos = [

        {
            id: 1,
            nome: "Chávena natalícia",
            categoria: "Acessórios",
            descricao: "Uma caneca especial para oferecer este natal!",
            preco: "4 patinhas",
            imagem: "../imagens/canecanatal.png"
        },

        {
            id: 2,
            nome: "Placa MDF Alerta",
            categoria: "Decoração",
            descricao: "Um sinal de alerta para proteger os teus amigos de quatro patas.",
            preco: "10 patinhas",
            imagem: "../imagens/placamdf.png"
        },

        {
            id: 3,
            nome: "Canetas solidárias",
            categoria: "Acessórios",
            descricao: "Escreve com estilo e ajuda os gatinhos da rua.",
            preco: "2 patinhas",
            imagem: "../imagens/canetas.png"
        },

        {
            id: 4,
            nome: "Porta-chaves",
            categoria: "Acessórios",
            descricao: "Um pequeno acessório com uma grande missão.",
            preco: "5 patinhas",
            imagem: "../imagens/portachaves.png"
        },

        {
            id: 5,
            nome: "Pulseiras solidárias",
            categoria: "Acessórios",
            descricao: "Mostra o teu apoio aos gatinhos da rua com estilo.",
            preco: "A consultar",
            imagem: "../imagens/pulseira.png"
        },

        {
            id: 6,
            nome: "Canetas",
            categoria: "Acessórios",
            descricao: "Escreve com estilo e ajuda os gatinhos da rua.",
            preco: "2 patinhas",
            imagem: "../imagens/canetas2.png"
        }

    ];


    // ======================================
    // CATEGORIA SELECIONADA
    // ======================================

    let categoriaAtiva = "Todos";


    // ======================================
    // CRIAR BARRA DE CATEGORIAS
    // ======================================

    function criarCategorias() {

        const categorias = [
            "Todos",
            ...new Set(produtos.map(produto => produto.categoria))
        ];

        categoriasContainer.innerHTML = categorias.map(categoria => {

            const ativo = categoria === categoriaAtiva;

            return `
                <button
                    type="button"
                    class="loja-categoria ${ativo ? "active" : ""}"
                    data-categoria="${categoria}"
                    aria-pressed="${ativo}"
                >
                    ${categoria}
                </button>
            `;

        }).join("");

    }


    // ======================================
    // MOSTRAR PRODUTOS
    // ======================================

    function mostrarProdutos() {

        const produtosFiltrados = categoriaAtiva === "Todos"
            ? produtos
            : produtos.filter(
                produto => produto.categoria === categoriaAtiva
            );


        if (produtosFiltrados.length === 0) {

            lojaGrid.innerHTML = `
                <p class="loja-sem-produtos">
                    Não existem artigos disponíveis nesta categoria.
                </p>
            `;

            return;
        }


        lojaGrid.innerHTML = produtosFiltrados.map(produto => {

            const mensagem =
                `Olá! Gostaria de encomendar o seguinte artigo da Loja Solidária PN_Gatinhos da Rua:\n\n` +
                `Produto: ${produto.nome}\n` +
                `Categoria: ${produto.categoria}\n` +
                `Preço: ${produto.preco}\n\n` +
                `Gostaria de saber mais informações sobre a disponibilidade e a encomenda.`;

            return `

                <article class="loja-card">

                    <div class="loja-card-image">

                        <img
                            src="${produto.imagem}"
                            alt="${produto.nome}"
                            loading="lazy"
                            onerror="this.style.display='none';"
                        >

                    </div>


                    <div class="loja-card-content">

                        <span class="loja-card-tag">
                            ${produto.categoria}
                        </span>

                        <h3>
                            ${produto.nome}
                        </h3>

                        <p class="loja-card-description">
                            ${produto.descricao}
                        </p>

                        <p class="loja-card-price">
                            ${produto.preco}
                        </p>

                        <a
                            href="#"
                            class="button button-primary js-whatsapp"
                            data-wa-message="${mensagem.replace(/"/g, "&quot;").replace(/\n/g, "&#10;")}"
                        >
                            Encomendar
                            <span aria-hidden="true">↗</span>
                        </a>

                    </div>

                </article>

            `;

        }).join("");

    }


    // ======================================
    // FILTRAR CATEGORIAS
    // ======================================

    categoriasContainer.addEventListener("click", function(event) {

        const botao = event.target.closest(".loja-categoria");

        if (!botao) return;

        categoriaAtiva = botao.dataset.categoria;

        criarCategorias();
        mostrarProdutos();

    });


    // ======================================
    // INICIALIZAR LOJA
    // ======================================

    criarCategorias();
    mostrarProdutos();

    console.log("Loja solidária carregada com sucesso.");

})();

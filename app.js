// LISTA DE PRODUTOS
const produtos = [
    {
        id: 1,
        nome: "Calabresa",
        descricao: "A tradiocinal e queridinha de todos os brasileiros!",
        preco: 6.5,
        imagem: "https://images.pexels.com/photos/774487/pexels-photo-774487.jpeg",
    },
    {
        id: 2,
        nome: "Frango Catupiry",
        descricao: "A melhor pizza de Frango já feita!!!",
        preco: 12.0,
        imagem: "https://images.pexels.com/photos/33458049/pexels-photo-33458049.jpeg",
    },
    {
        id: 3,
        nome: "Portuguesa",
        descricao: "Português de Portugalll!",
        preco: 11.0,
        imagem: "https://images.pexels.com/photos/33457562/pexels-photo-33457562.jpeg",
    },
    {
        id: 4,
        nome: "Quatro-Queijos",
        descricao: "Essa é para os amantes de queijo.",
        preco: 10.5,
        imagem: "https://images.pexels.com/photos/3644/pizza-restaurant-dinner-lunch.jpg",
    },
    {
        id: 5,
        nome: "Dois Amores",
        descricao: "Essa é para os apaixonados... POR CHOCOLATE!",
        preco: 13.5,
        imagem: "https://images.pexels.com/photos/33457595/pexels-photo-33457595.jpeg",
    },
    {
        id: 6,
        nome: "Brigadeiro",
        descricao: "Essa daqui eu dúvido você não botar no carrinho...",
        preco: 7.0,
        imagem: "https://images.pexels.com/photos/31094828/pexels-photo-31094828.jpeg",
    },
    {
        id: 7,
        nome: "Chocolate com Morango",
        descricao: "Hmmmm pizza de moranguuuu",
        preco: 25.0,
        imagem: "https://images.pexels.com/photos/17637073/pexels-photo-17637073.png",
    },
    {
        id: 8,
        nome: "Banana Nevada",
        descricao: "A queridinha de todos.",
        preco: 35.0,
        imagem: "https://i.ytimg.com/vi/q5YkMIECPOk/maxresdefault.jpg",
    },
];

const whatsapp_numero = "558389038017"

// VARIÁVEIS DO SISTEMA
let carrinho = [];
let produtoSelecionado = null;
let quantidade = 1;

// ELEMENTOS DO HTML
const listaProdutos = document.getElementById("lista-produtos");
const itensCarrinho = document.querySelector("#carrinho .offcanvas-body ul");
const contador = document.getElementById("contador");
const total = document.getElementById("total");
const avisoStorage = document.getElementById("aviso-storage");

const modalImagem = document.getElementById("modal-imagem");
const modalNome = document.getElementById("modal-nome");
const modalDescricao = document.getElementById("modal-descricao");
const modalPreco = document.getElementById("modal-preco");
const modalQtd = document.getElementById("modal-qtd");

const btnAdicionar = document.getElementById("btn-adicionar");
const btnRemover =
    document.getElementById("btn-remover") ||
    document.querySelector("#modalProduto .modal-footer .btn-outline-danger");

const modal = new bootstrap.Modal(
    document.getElementById("modalProduto")
);

// FORMATAR PREÇOS
function formatarPreco(valor) {
    return valor.toLocaleString("pt-BR", {
        style: "currency",
        currency: "BRL"
    });
}

// MOSTRAR PRODUTOS NA TELA
function renderizarProdutos() {
    listaProdutos.innerHTML = "";

    produtos.forEach((produto) => {
        listaProdutos.innerHTML += `
            <div class="col-6 col-md-4 col-lg-3">
                <div class="card card-cafe h-100" onclick="abrirModal(${produto.id})">
                

                    <img
                        class="card-img-top"
                        src="${produto.imagem}"
                        alt="${produto.descricao}"
                    >

                    <div class="card-body">
                        <h5 class="card-title">${produto.nome}</h5>

                        <p class="card-text descricao small">
                            ${produto.descricao}
                        </p>

                        <div class="d-flex justify-content-between align-items-center">
                            <span class="preco">
                                ${formatarPreco(produto.preco)}
                            </span>

                            <button class="btn-add" type="button">+</button>
                        </div>
                    </div>
                </div>
            </div>
        `;
    });
}

// ABRIR MODAL DO PRODUTO
function abrirModal(id) {
    produtoSelecionado = produtos.find((produto) => produto.id === id);

    if (!produtoSelecionado) return;

    quantidade = 1;

    modalImagem.src = produtoSelecionado.imagem;
    modalImagem.alt = produtoSelecionado.nome;
    modalNome.textContent = produtoSelecionado.nome;
    modalDescricao.textContent = produtoSelecionado.descricao;
    modalPreco.textContent = formatarPreco(produtoSelecionado.preco);

    atualizarModal();

    modal.show();
}

// ATUALIZAR INFORMAÇÕES DO MODAL
function atualizarModal() {
    modalQtd.textContent = quantidade;

    const subtotal = produtoSelecionado.preco * quantidade;

    btnAdicionar.textContent = `Adicionar ${formatarPreco(subtotal)}`;
}

// AUMENTAR QUANTIDADE NO MODAL
document.getElementById("btn-mais").addEventListener("click", () => {
    quantidade++;
    atualizarModal();
});

// DIMINUIR QUANTIDADE NO MODAL
document.getElementById("btn-menos").addEventListener("click", () => {
    if (quantidade > 1) {
        quantidade--;
        atualizarModal();
    }
});

// ADICIONAR PRODUTO AO CARRINHO
btnAdicionar.addEventListener("click", () => {
    if (!produtoSelecionado) return;

    adicionarAoCarrinho(produtoSelecionado, quantidade);

    modal.hide();
});

// REMOVER PRODUTO DO CARRINHO PELO MODAL
btnRemover.addEventListener("click", () => {
    if (!produtoSelecionado) return;

    removerDoCarrinho(produtoSelecionado.id);

    modal.hide();
});

// FUNÇÃO PARA ADICIONAR PRODUTO
function adicionarAoCarrinho(produto, qtd) {
    const item = carrinho.find((item) => item.id === produto.id);

    if (item) {
        item.quantidade += qtd;
    } else {
        carrinho.push({
            id: produto.id,
            nome: produto.nome,
            preco: produto.preco,
            imagem: produto.imagem,
            quantidade: qtd
        });
    }

    atualizarCarrinho();
}

// ALTERAR QUANTIDADE DO PRODUTO NO CARRINHO
function alterarQuantidade(id, valor) {
    const item = carrinho.find((item) => item.id === id);

    if (!item) return;

    item.quantidade += valor;

    if (item.quantidade <= 0) {
        removerDoCarrinho(id);
    } else {
        atualizarCarrinho();
    }
}

// REMOVER PRODUTO DO CARRINHO
function removerDoCarrinho(id) {
    carrinho = carrinho.filter((item) => item.id !== id);

    atualizarCarrinho();
}

// MOSTRAR ITENS DO CARRINHO
function renderizarCarrinho() {
    itensCarrinho.innerHTML = "";

    if (carrinho.length === 0) {
        itensCarrinho.innerHTML = `
            <li class="text-center text-muted mt-5">
                Seu carrinho está vazio.
            </li>
        `;
    }

    carrinho.forEach((item) => {
        itensCarrinho.innerHTML += `
            <li class="item-carrinho">

                <img src="${item.imagem}" alt="${item.nome}">

                <div class="flex-grow-1">
                    <strong>${item.nome}</strong>

                    <div class="text-muted small">
                        ${formatarPreco(item.preco)}
                    </div>
                </div>

                <div class="quantidade">
                    <button
                        class="btn-qtd"
                        onclick="alterarQuantidade(${item.id}, -1)"
                    >-</button>

                    <span>${item.quantidade}</span>

                    <button
                        class="btn-qtd"
                        onclick="alterarQuantidade(${item.id}, 1)"
                    >+</button>
                </div>

                <button
                    class="btn btn-sm text-danger"
                    onclick="removerDoCarrinho(${item.id})"
                >
                    <i class="bi bi-trash"></i>
                </button>

            </li>
        `;
    });

    // CALCULAR VALOR TOTAL
    const valorTotal = carrinho.reduce(
        (soma, item) => soma + item.preco * item.quantidade,
        0
    );

    // CALCULAR QUANTIDADE DE ITENS
    const totalItens = carrinho.reduce(
        (soma, item) => soma + item.quantidade,
        0
    );

    total.textContent = formatarPreco(valorTotal);
    contador.textContent = totalItens;
}

// ATUALIZAR CARRINHO
function atualizarCarrinho() {
    renderizarCarrinho();
    salvarCarrinho();
}

// LIMPAR CARRINHO
document.getElementById("btn-limpar").addEventListener("click", () => {
    carrinho = [];
    atualizarCarrinho();
});

function obterDadosPedido(){
    const itens = carrinho.map((item)=> ({
        nome: item.nome,
        quantidade: item.quantidade,
        precoUnitario: item.preco,
        subtotal: item.preco * item.quantidade
    }));

    const total = itens.reduce((soma, item) => soma + item.subtotal, 0);
    return {itens, total};
}

function formatarMensagemPedido(dados){
    let mensagem = "*Novo Pedido - La Italiana* \n\n";

    dados.itens.forEach((item) => {
        mensagem += `${item.quantidade}x ${item.nome}\n`;
        mensagem += `${formatarPreco(item.precoUnitario)} cada = ${formatarPreco(item.subtotal)}\n`;
    });

    mensagem += `\n*Total: ${formatarPreco(dados.total)}*`
    return mensagem;
}

function enviarPedidoWhatsApp() {
    const dados = obterDadosPedido();
    const mensagem = formatarMensagemPedido(dados);

    const link = `https://wa.me/${whatsapp_numero}?text=${encodeURIComponent(mensagem)}`;

    window.open(link, `_blank`);
}
// FINALIZAR PEDIDO
// FINALIZAR PEDIDO
document.getElementById("btn-finalizar").addEventListener("click", () => {
    if (carrinho.length === 0) {
        alert("Adicione algum produto antes de finalizar!");
        return;
    }

    enviarPedidoWhatsApp();

    carrinho = [];
    atualizarCarrinho();
});


// SALVAR CARRINHO NO NAVEGADOR
async function salvarCarrinho() {
    await fetch("/api/carrinho", {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify()
    })
}

// CARREGAR CARRINHO SALVO
async function carregarCarrinho() {
    try{
        const resposta = await fetch("/api/carrinho")
        carrinho = await resposta.json()
        avisoStorage.textContent = "Salvando no SQLite (cafe.db)"
    } catch (erro) {
        console.error("Erro ao carregar o carrinho: ", erro)
        carrinho = []
    }
}

carregarCarrinho();
renderizarProdutos();
renderizarCarrinho();
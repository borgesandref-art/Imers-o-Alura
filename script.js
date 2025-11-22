let cardContainer = document.querySelector(".card-container");
let dados = [];

// Adiciona um ouvinte de eventos ao campo de busca.
// Assumindo que você tenha um <input id="busca"> no seu HTML.
const campoBusca = document.getElementById("busca");
if (campoBusca) {
    campoBusca.addEventListener("input", () => {
        const termoBusca = campoBusca.value.toLowerCase();
        const dadosFiltrados = dados.filter(dado => {
            return dado.nome.toLowerCase().includes(termoBusca) ||
                   dado.descrição.toLowerCase().includes(termoBusca);
        });
        renderizarCard(dadosFiltrados);
    });
}

async function iniciarBusca() {
    let resposta = await fetch("data.json");
    dados = await resposta.json();
    renderizarCard(dados);
}

function renderizarCard(dados) {
    // Limpa o contêiner antes de adicionar novos cards
    cardContainer.innerHTML = "";

    for (let dado of dados) {
        let article = document.createElement("article");
        article.classList.add("card");
        article.innerHTML = `
        <h2>${dado.nome}</h2>
        <p>Ano de criação: ${dado.data_criacao}</p>
        <p>${dado.descricao}</p>
        <a href="${dado.link}" target="_blank">Saiba Mais</a>
        `;
        cardContainer.appendChild(article);
    }
}

// Inicia o carregamento dos dados assim que o script for executado.
iniciarBusca();
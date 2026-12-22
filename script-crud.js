const btnAdicionarFilme = document.querySelector(".app__button--add-movie");
const formAdicionarFilme = document.querySelector(".app__form-add-movie");
const textarea = document.querySelector(".app__form-textarea");
const ulFilmes = document.querySelector(".app__section-movie-list");
const btCancelar = document.querySelector(".app__form-footer__button--cancel");
const btRemoverFilmesConcluidos = document.querySelector(
  "#btn-remover-concluidas",
);
const btRemoverFilmesTodos = document.querySelector("#btn-remover-todas");

let filmes = JSON.parse(localStorage.getItem("filmes")) || [];
let filmeSelecionado = null;
let liFilmeSelecionado = null;

function atualizarFilmes() {
  localStorage.setItem("filmes", JSON.stringify(filmes));
}

function criarElementoFilme(filme) {
  const li = document.createElement("li");
  li.classList.add("app__section-movie-list-item");

  const svg = document.createElement("svg");
  svg.innerHTML = `
        <svg class="app__section-movie-icon-status" width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <circle cx="12" cy="12" r="12" fill="#FFF"></circle>
            <path d="M9 16.1719L19.5938 5.57812L21 6.98438L9 18.9844L3.42188 13.4062L4.82812 12L9 16.1719Z" fill="#01080E"></path>
        </svg>
    `;

  svg.onclick = () => {
    if (filme.completa) {
      li.classList.remove("app__section-movie-list-item-complete");
      li.querySelector("button").removeAttribute("disabled");
      filme.completa = false;
    } else {
      li.classList.add("app__section-movie-list-item-complete");
      li.querySelector("button").setAttribute("disabled", "disabled");
      filme.completa = true;
    }
    atualizarFilmes();
  };

  const paragrafo = document.createElement("p");
  paragrafo.textContent = filme.descricao;
  paragrafo.classList.add("app__section-movie-list-item-description");

  const botao = document.createElement("button");
  botao.classList.add("app_button-edit");
  botao.onclick = () => {
    const novaDescricao = prompt("Qual é o novo nome do filme?");
    if (novaDescricao) {
      paragrafo.textContent = novaDescricao; //camada visual
      filme.descricao = novaDescricao; //camada de dados
      atualizarFilmes();
    }
  };
  const imagemBotao = document.createElement("img");
  imagemBotao.setAttribute("src", "/imagens/edit.png");
  botao.append(imagemBotao);

  li.append(svg);
  li.append(paragrafo);
  li.append(botao);

  if (filme.completa) {
    li.classList.add("app__section-movie-list-item-complete");
    botao.setAttribute("disabled", "disabled");
  } else {
    li.onclick = () => {
      document
        .querySelectorAll(".app__section-movie-list-item-active")
        .forEach((elemento) => {
          elemento.classList.remove("app__section-movie-list-item-active");
        });
      if (filmeSelecionado == filme) {
        filmeSelecionado = null;
        liFilmeSelecionado = null;
        return;
      }
      filmeSelecionado = filme;
      liFilmeSelecionado = li;
      li.classList.add("app__section-movie-list-item-active");
    };
  }

  return li;
}

function limparFormulario() {
  textarea.value = "";
  formAdicionarFilme.classList.add("hidden");
}

btCancelar.addEventListener("click", limparFormulario);

btnAdicionarFilme.addEventListener("click", () => {
  formAdicionarFilme.classList.toggle("hidden");
  textarea.focus();
});

formAdicionarFilme.addEventListener("submit", (evento) => {
  evento.preventDefault();
  const filme = {
    descricao: textarea.value,
  };
  filmes.push(filme);
  const elementoFilme = criarElementoFilme(filme);
  ulFilmes.append(elementoFilme);
  atualizarFilmes();
  textarea.value = "";
  formAdicionarFilme.classList.add("hidden");
});

filmes.forEach((filme) => {
  const elementoFilme = criarElementoFilme(filme);
  ulFilmes.append(elementoFilme);
});

document.addEventListener("focoFinalizado", () => {
  if (filmeSelecionado && liFilmeSelecionado) {
    liFilmeSelecionado.classList.remove("app__section-movie-list-item-active");
    liFilmeSelecionado.classList.add("app__section-movie-list-item-complete");
    liFilmeSelecionado
      .querySelector("button")
      .setAttribute("disabled", "disabled");
    filmeSelecionado.completa = true;
    atualizarFilmes();
  }
});

const removerFilmes = (somenteCompletas) => {
  const seletor = somenteCompletas
    ? ".app__section-movie-list-item-complete"
    : ".app__section-movie-list-item";
  document.querySelectorAll(seletor).forEach((elemento) => {
    elemento.remove();
  });
  filmes = somenteCompletas ? filmes.filter((filme) => !filme.completa) : [];
  atualizarFilmes();
};

btRemoverFilmesConcluidos.onclick = () => removerFilmes(true);
btRemoverFilmesTodos.onclick = () => removerFilmes(false);

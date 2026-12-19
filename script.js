const html = document.querySelector("html");
const focoBt = document.querySelector(".app__card-button--work");
const curtoBt = document.querySelector(".app__card-button--look-at-me");
const longoBt = document.querySelector(".app__card-button--hiss");
const jealousTypeBt = document.querySelector(".app__card-button--jealous-type");
const hypnotizeBt = document.querySelector(".app__card-button--hypnotize");
const banner = document.querySelector(".app__image");
const titulo = document.querySelector(".app__title");
const botoes = document.querySelectorAll(".app__card-button");
const work = new Audio("/sons/work.mp3");
const lookAtMe = new Audio("/sons/look-at-me.mp3");
const hiss = new Audio("/sons/hiss.mp3");
const jealousType = new Audio("/sons/jealous-type.mp3");
const hypnotize = new Audio("/sons/hypnotize.mp3");

focoBt.addEventListener("click", () => {
  alterarContexto("work");
  focoBt.classList.add("active");
});

curtoBt.addEventListener("click", () => {
  alterarContexto("look-at-me");
  curtoBt.classList.add("active");
});

longoBt.addEventListener("click", () => {
  alterarContexto("hiss");
  longoBt.classList.add("active");
});

jealousTypeBt.addEventListener("click", () => {
  alterarContexto("jealous-type");
  jealousTypeBt.classList.add("active");
});

hypnotizeBt.addEventListener("click", () => {
  alterarContexto("hypnotize");
  hypnotizeBt.classList.add("active");
});

function alterarContexto(contexto) {
  botoes.forEach(function (contexto) {
    contexto.classList.remove("active");
  });
  html.setAttribute("data-contexto", contexto);
  banner.setAttribute("src", `/imagens/${contexto}.jpeg`);
  switch (contexto) {
    case "work":
      titulo.innerHTML = `BILLLIE,<br>
            <strong class="app__title-strong">WORK.</strong>`;
      break;
    case "look-at-me":
      titulo.innerHTML = `ALLDAY PROJECT,<br>
            <strong class="app__title-strong"> LOOK AT ME.</strong>`;
      break;
    case "hiss":
      titulo.innerHTML = `MEGAN THEE STALLION,<br>
            <strong class="app__title-strong">HISS.</strong>`;
      break;
    case "jealous-type":
      titulo.innerHTML = `DOJA CAT,<br>
            <strong class="app__title-strong">JEALOUS TYPE.</strong>`;
      break;
    case "hypnotize":
      titulo.innerHTML = `XG,<br>
            <strong class="app__title-strong"> HYPNOTIZE.</strong>`;
    default:
      break;
  }
  music.setAttribute("src", `/sons/${contexto}.mp3`);
}

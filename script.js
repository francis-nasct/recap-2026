const html = document.querySelector("html");
const focoBt = document.querySelector(".app__card-button--work");
const curtoBt = document.querySelector(".app__card-button--look-at-me");
const longoBt = document.querySelector(".app__card-button--hiss");
const jealousTypeBt = document.querySelector(".app__card-button--jealous-type");
const hypnotizeBt = document.querySelector(".app__card-button--hypnotize");
const banner = document.querySelector(".app__image");
const titulo = document.querySelector(".app__title");
const startPauseBt = document.querySelector("#start-pause");
const botoes = document.querySelectorAll(".app__card-button");
const musicaFocoInput = document.querySelector("#alternar-musica"); //# pra id
const iniciarOuPausarBt = document.querySelector("#start-pause span");
const pauseBt = document.querySelector(".app__card-primary-butto-icon");
const tempoNaTela = document.querySelector("#timer");
const musica = new Audio("/sons/luna-rise-part-one.mp3");
const audioBeep = new Audio("/sons/beep.mp3");
const audioPlay = new Audio("/sons/play.wav");
const audioPause = new Audio("/sons/pause.mp3");
const killah = new Audio("/sons/look-at-me.mp3");
const hiss = new Audio("/sons/hiss.mp3");

let tempoDecorridoEmSegundos = 5;
let intervaloId = null;

musica.loop = true;

musicaFocoInput.addEventListener("change", () => {
  if (musica.paused) {
    musica.play();
  } else {
    musica.pause();
  }
});

focoBt.addEventListener("click", () => {
  tempoDecorridoEmSegundos = 5;
  alterarContexto("work");
  focoBt.classList.add("active");
});

curtoBt.addEventListener("click", () => {
  tempoDecorridoEmSegundos = 300;
  alterarContexto("look-at-me");
  curtoBt.classList.add("active");
});

longoBt.addEventListener("click", () => {
  tempoDecorridoEmSegundos = 49;
  alterarContexto("hiss");
  longoBt.classList.add("active");
  musicaFocoInput.addEventListener("change", () => {
    if (hiss.paused) {
      hiss.play();
    } else {
      hiss.pause();
    }
  });
});

jealousTypeBt.addEventListener("click", () => {
  tempoDecorridoEmSegundos = 900;
  alterarContexto("jealous-type");
  jealousTypeBt.classList.add("active");
});

hypnotizeBt.addEventListener("click", () => {
  tempoDecorridoEmSegundos = 900;
  alterarContexto("hypnotize");
  hypnotizeBt.classList.add("active");
});

function alterarContexto(contexto) {
  mostrarTempo();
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
}

const contagemRegressiva = () => {
  if (tempoDecorridoEmSegundos <= 0) {
    audioBeep.play();
    alert("Tempo finalizado!");
    const focoAtivo = html.getAttribute("data-contexto") == "work";
    if (focoAtivo) {
      const elemento = new CustomEvent("focoFinalizado");
      document.dispatchEvent(elemento); // é importante dispachar o elemento
    }
    zerar();
    return;
  }
  tempoDecorridoEmSegundos -= 1;
  mostrarTempo();
};

startPauseBt.addEventListener("click", iniciarOuPausar);

function iniciarOuPausar() {
  if (intervaloId) {
    audioPause.play();
    zerar();
    return;
  }
  audioPlay.play();
  intervaloId = setInterval(contagemRegressiva, 1000);
  iniciarOuPausarBt.textContent = "Pausar";
  pauseBt.setAttribute("src", `/imagens/pause.png`);
}

function zerar() {
  clearInterval(intervaloId);
  iniciarOuPausarBt.textContent = "Começar";
  pauseBt.setAttribute("src", `/imagens/play_arrow.png`);
  intervaloId = null;
}

function mostrarTempo() {
  const tempo = new Date(tempoDecorridoEmSegundos * 1000);
  const tempoFormatado = tempo.toLocaleTimeString("pt-Br", {
    minute: "2-digit",
    second: "2-digit",
  });
  tempoNaTela.innerHTML = `${tempoFormatado}`;
}

mostrarTempo();

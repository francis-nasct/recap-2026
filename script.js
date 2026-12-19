const html = document.querySelector("html");
const focoBt = document.querySelector(".app__card-button--work");
const curtoBt = document.querySelector(".app__card-button--look-at-me");
const longoBt = document.querySelector(".app__card-button--hiss");
const jealousTypeBt = document.querySelector(".app__card-button--jealous-type");
const hypnotizeBt = document.querySelector(".app__card-button--hypnotize");
const banner = document.querySelector(".app__image");
const titulo = document.querySelector(".app__title");
const botoes = document.querySelectorAll(".app__card-button");
const music = document.querySelector(".app__card-primary-button-audio");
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
  btnPlay.textContent = "▶";
  barraProgresso.value = 0;
  tempoAtualEl.textContent = "0:00";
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
  audio.setAttribute("src", `/sons/${contexto}.mp3`);
}

const audio = document.getElementById("app__card-primary-button-audio");
const btnPlay = document.getElementById("start-pause");
const barraProgresso = document.getElementById("barra-progresso");
const tempoAtualEl = document.getElementById("tempo-atual");
const tempoTotalEl = document.getElementById("tempo-total");

// Formata segundos (ex: 95) para "1:35"
function formatarTempo(segundos) {
  const min = Math.floor(segundos / 60);
  const seg = Math.floor(segundos % 60);
  return `${min}:${seg.toString().padStart(2, "0")}`;
}

// 1. Tocar ou pausar ao clicar no botão
btnPlay.addEventListener("click", () => {
  if (audio.paused) {
    audio.play();
    btnPlay.textContent = "❚❚";
    btnPlay.setAttribute("aria-label", "Pausar áudio");
  } else {
    audio.pause();
    btnPlay.textContent = "▶";
    btnPlay.setAttribute("aria-label", "Tocar áudio");
  }
});

// 2. Exibir a duração total assim que o áudio carregar os metadados
audio.addEventListener("loadedmetadata", () => {
  tempoTotalEl.textContent = formatarTempo(audio.duration);
});

// 3. Atualizar a barra e o tempo atual enquanto o áudio toca
audio.addEventListener("timeupdate", () => {
  if (audio.duration) {
    const progresso = (audio.currentTime / audio.duration) * 100;
    barraProgresso.value = progresso;
    tempoAtualEl.textContent = formatarTempo(audio.currentTime);
  }
});

// 4. Permitir que o usuário clique/arraste a barra para pular para outro trecho
barraProgresso.addEventListener("input", () => {
  if (audio.duration) {
    const novoTempo = (barraProgresso.value / 100) * audio.duration;
    audio.currentTime = novoTempo;
  }
});

// 5. Resetar o botão quando o áudio chegar ao fim
audio.addEventListener("ended", () => {
  btnPlay.textContent = "▶";
  barraProgresso.value = 0;
  tempoAtualEl.textContent = "0:00";
});

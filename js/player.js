var meuvideo = document.getElementById("playerCustomizado")
const audio = document.getElementById("playerCustomizado");

function playPause() {
    if(meuvideo.paused){
        meuvideo.play();
    }else{
        meuvideo.pause()
    }
}

function telacheia() {
    if(meuvideo.requestFullscreen){
        meuvideo.requestFullscreen();

    }else if (meuvideo.webkitRequestFullscreen){
        meuvideo.webkitRequestFullscreen();

    }else if(meuvideo.msRequestFullscreen){
        meuvideo.msRequestFullscreen();
    }
}

function aumentarVolume() {
  if (audio.volume < 1) {
    audio.volume = Math.min(1, audio.volume + 0.1);
    console.log(`Volume: ${Math.round(audio.volume * 100)}%`);
  }
}

function diminuirVolume() {
  if (audio.volume > 0) {
    audio.volume = Math.max(0, audio.volume - 0.1);
    console.log(`Volume: ${Math.round(audio.volume * 100)}%`);
  }
}

function toggleMute() {
    audio.muted = !audio.muted;
    console.log(audio.muted ? "Áudio mutado" : "Áudio ativado");
  }
  
  function aumentarTamanho() {
    const larguraAtual = audio.style.width ? parseInt(audio.style.width) : 500;
    const novaLargura = Math.min(larguraAtual + 50, 800); // limite máximo
    audio.style.width = novaLargura + "px";
    console.log(`Largura: ${novaLargura}px`);
  }
  
  function diminuirTamanho() {
    const larguraAtual = audio.style.width ? parseInt(audio.style.width) : 500;
    const novaLargura = Math.max(larguraAtual - 50, 100); // limite mínimo
    audio.style.width = novaLargura + "px";
    console.log(`Largura: ${novaLargura}px`);
  }
  
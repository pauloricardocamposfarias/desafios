function horario() {
    var data = new Date();
    Date.now();
    var horas = data.getHours();
    var minutos = data.getMinutes();
    var segundos = data.getSeconds();
    var H = document.getElementById("p2");
    var imagens = document.getElementById("imagem");
    H.innerText = `Agora são ${horas} horas, ${minutos} minutos e ${segundos} segundos`;

    if (horas >= 12 && horas < 18) {
        imagens.src = "tarde.jpeg";
    } else if (horas <= 12) {
        imagens.src = "manha.jpeg";
    } else {
        imagens.src = "noite.jpeg";
    }
}
setInterval(horario, 1000);

document.addEventListener("DOMContentLoaded", () => {

    // 🎵 Música
    const musicBtn = document.getElementById("play-music");
    const music = document.getElementById("music");

    if (musicBtn && music) {
        musicBtn.addEventListener("click", () => {
            music.play();
            musicBtn.style.display = "none";
        });
    }

    // 😈 Botón NO que huye
    const btnNo = document.getElementById("btn-random");

    if (btnNo) {
        btnNo.addEventListener("mouseover", () => {
            const x = Math.random() * (window.innerWidth - btnNo.clientWidth);
            const y = Math.random() * (window.innerHeight - btnNo.clientHeight);

            btnNo.style.position = "absolute";
            btnNo.style.left = x + "px";
            btnNo.style.top = y + "px";
        });
    }
});
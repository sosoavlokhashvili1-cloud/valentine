const noBtn = document.getElementById("no");
const yesBtn = document.getElementById("yes");
const result = document.getElementById("result");
const song = document.getElementById("song");

/* "არა" გარბის */
noBtn.addEventListener("mouseover", () => {
    const card = document.querySelector(".card");
    const rect = card.getBoundingClientRect();

    const x = Math.random() * (rect.width - noBtn.offsetWidth);
    const y = Math.random() * (rect.height - noBtn.offsetHeight);

    noBtn.style.left = x + "px";
    noBtn.style.top = y + "px";
});

/* გულების აფეთქება */
function heartExplosion() {
    for (let i = 0; i < 20; i++) {
        const heart = document.createElement("div");
        heart.className = "heart";
        heart.innerText = "❤️";
        heart.style.left = Math.random() * window.innerWidth + "px";
        heart.style.top = Math.random() * window.innerHeight + "px";
        document.body.appendChild(heart);

        setTimeout(() => heart.remove(), 2500);
    }
}

/* კი 😍 */
yesBtn.addEventListener("click", () => {
    // ❌ "არა" ქრება
    noBtn.style.display = "none";

    // 🎵 მუსიკა
    song.currentTime = 0;
    song.play().catch(() => {});

    // ❤️ გულები
    heartExplosion();

    // 💌 ტექსტი
    result.innerHTML = `
        <h2>ვიცოდიიიი 😘❤️</h2>
        <p>ახლა ოფიციალურად ჩემი ვალენტინი ხარ 💍</p>
        <img src="https://media.giphy.com/media/26BRv0ThflsHCqDrG/giphy.gif" width="260">
    `;
});
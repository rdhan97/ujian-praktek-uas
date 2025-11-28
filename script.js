function tebakIdol() {
    const idol = [
        { nama: "Hoshi (SEVENTEEN) 🐯", foto: "https://i.pinimg.com/originals/f1/77/21/f17721712d9e43fe97e4d0471fe60017.jpg" },
        { nama: "Seungkwan (SEVENTEEN)🍊", foto: "https://i.pinimg.com/originals/23/4c/eb/234ceb8fdb1ad614a59f4eb2a43e84b0.jpg" },
        { nama: "Mark (NCT)🐅", foto: "https://ttalgihana.com/wp-content/uploads/2021/10/FBqpZeHVkAcuUaG.jpeg" },
        { nama: "Haechan (NCT)🐻", foto: "https://i.pinimg.com/originals/b0/6e/28/b06e2891c825fc4542aa14e8067b9cba.jpg" },
        { nama: "Moka (ILLIT) 💗", foto: "https://tse4.mm.bing.net/th/id/OIP.nCsbbyGC5KuxuNx0XDdrxAHaLH?rs=1&pid=ImgDetMain&o=7&rm=3" },
        { nama: "Yunah (ILLIT) 🍬", foto: "https://tse2.mm.bing.net/th/id/OIP.-YJOiiOi6AiobiQQMjftxAHaJQ?rs=1&pid=ImgDetMain&o=7&rm=3" }
    ];

     const random = idol[Math.floor(Math.random() * idol.length)];

    document.getElementById("hasil").innerText = random.nama;
    document.getElementById("fotoIdol").src = random.foto;

    const card = document.getElementById("idolCard");
    card.style.display = "block";
}

// DARK MODE
document.getElementById("darkBtn").addEventListener("click", () => {
    document.body.classList.toggle("dark");
    document.getElementById("darkBtn").innerText =
        document.body.classList.contains("dark") ? "☀️ Mode Light" : "🌙 Mode Dark";
});
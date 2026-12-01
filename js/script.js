document.addEventListener("DOMContentLoaded", () => {
    // =========================================
    // 1. LOGIKA AMPLOP & ICE-BREAKER PEMBUKA
    // =========================================
    const welcomeOverlay = document.getElementById("welcomeOverlay");
    const envelope = document.getElementById("envelope");
    const openEnvelopeBtn = document.getElementById("openEnvelopeBtn");
    const tapHint = document.getElementById("tapHint");
    const questionText = document.getElementById("questionText");
    const choiceButtons = document.getElementById("choiceButtons");
    const btnSudah = document.getElementById("btnSudah");
    const btnBelum = document.getElementById("btnBelum");

    const musicBtn = document.getElementById("musicBtn");
    const bgMusic = document.getElementById("backgroundMusic");
    let isPlaying = false;

    if (openEnvelopeBtn && envelope) {
        openEnvelopeBtn.addEventListener("click", () => {
            envelope.classList.add("open");
            if (tapHint) tapHint.style.opacity = "0";

            if (bgMusic && !isPlaying) {
                bgMusic.play().then(() => {
                    isPlaying = true;
                    if (musicBtn) musicBtn.innerHTML = '<i class="fa-solid fa-pause"></i> Pause';
                }).catch(() => {});
            }
        });
    }

    function enterWebsite(replyMessage) {
        if (choiceButtons) choiceButtons.style.display = "none";
        if (questionText) {
            questionText.innerHTML = replyMessage;
            questionText.style.fontSize = "15px";
        }

        setTimeout(() => {
            if (welcomeOverlay) {
                welcomeOverlay.classList.add("fade-out");
            }
        }, 2000);
    }

    if (btnSudah) {
        btnSudah.addEventListener("click", () => {
            enterWebsite('Yeay! Pertahankan senyum manisnya ya Jihan <i class="fa-solid fa-heart"></i>');
        });
    }

    if (btnBelum) {
        btnBelum.addEventListener("click", () => {
            enterWebsite('Kalau gitu, semoga halaman setelah ini bikin kamu senyum ya <i class="fa-solid fa-heart"></i>');
        });
    }

    // =========================================
    // 2. KONTROL MUSIK LATAR
    // =========================================
    if (musicBtn && bgMusic) {
        musicBtn.addEventListener("click", async () => {
            if (!isPlaying) {
                try {
                    await bgMusic.play();
                    isPlaying = true;
                    musicBtn.innerHTML = '<i class="fa-solid fa-pause"></i> Pause';
                } catch (error) {
                    alert("Musik belum bisa diputar. Periksa file music/lagu.mp3 kamu!");
                }
            } else {
                bgMusic.pause();
                isPlaying = false;
                musicBtn.innerHTML = '<i class="fa-solid fa-music"></i> Music';
            }
        });
    }

    // =========================================
    // 3. MODAL SURAT, KEJUTAN & LEDAKAN HATI
    // =========================================
    const openLetterBtn = document.getElementById("openLetter");
    const surpriseBtn = document.getElementById("surpriseBtn");
    const letterModal = document.getElementById("letterModal");
    const surpriseModal = document.getElementById("surpriseModal");

    function openModal(modal) {
        if (!modal) return;
        modal.classList.add("show");
        modal.style.display = "flex";
    }

    function closeModal(modal) {
        if (!modal) return;
        modal.classList.remove("show");
        modal.style.display = "none";
    }

    function createHeartBurst() {
        for (let i = 0; i < 30; i++) {
            const heart = document.createElement("div");
            heart.innerHTML = '<i class="fa-solid fa-heart" style="color: #ff4d8d;"></i>';
            heart.style.position = "fixed";
            heart.style.left = Math.random() * 100 + "vw";
            heart.style.top = Math.random() * 100 + "vh";
            heart.style.fontSize = Math.random() * 16 + 18 + "px";
            heart.style.pointerEvents = "none";
            heart.style.zIndex = "10000";

            document.body.appendChild(heart);

            heart.animate([
                { transform: "scale(0) rotate(0deg)", opacity: 0 },
                { transform: "scale(1.5) rotate(180deg)", opacity: 1 },
                { transform: "scale(0) rotate(360deg)", opacity: 0 }
            ], {
                duration: 1500,
                easing: "ease-out"
            });

            setTimeout(() => heart.remove(), 1500);
        }
    }

    if (openLetterBtn) {
        openLetterBtn.addEventListener("click", () => openModal(letterModal));
    }

    if (surpriseBtn) {
        surpriseBtn.addEventListener("click", () => {
            openModal(surpriseModal);
            createHeartBurst();
        });
    }

    document.querySelectorAll("[data-close]").forEach((button) => {
        button.addEventListener("click", () => {
            const modal = document.getElementById(button.dataset.close);
            closeModal(modal);
        });
    });

    document.querySelectorAll(".modal").forEach((modal) => {
        modal.addEventListener("click", (event) => {
            if (event.target === modal) closeModal(modal);
        });
    });

    document.addEventListener("keydown", (event) => {
        if (event.key === "Escape") {
            document.querySelectorAll(".modal").forEach((modal) => closeModal(modal));
        }
    });

    // =========================================
    // 4. ANIMASI IKON ESTETIK MELAYANG
    // =========================================
    const heartsContainer = document.getElementById("hearts");
    const aestheticIcons = [
        "fa-solid fa-heart",
        "fa-regular fa-heart",
        "fa-solid fa-star",
        "fa-solid fa-spa"
    ];

    function createFloatingIcon() {
        if (!heartsContainer) return;

        const iconWrapper = document.createElement("div");
        const icon = document.createElement("i");
        
        icon.className = aestheticIcons[Math.floor(Math.random() * aestheticIcons.length)];
        iconWrapper.appendChild(icon);

        iconWrapper.style.position = "fixed";
        iconWrapper.style.left = Math.random() * 100 + "vw";
        iconWrapper.style.bottom = "-30px";
        iconWrapper.style.fontSize = Math.random() * 14 + 12 + "px";
        iconWrapper.style.color = Math.random() > 0.3 ? "#ff8fab" : "#ffc2d1";
        iconWrapper.style.opacity = Math.random() * 0.5 + 0.3;
        iconWrapper.style.pointerEvents = "none";
        iconWrapper.style.zIndex = "0";
        
        const duration = Math.random() * 4 + 5;
        iconWrapper.style.transition = `transform ${duration}s linear, opacity ${duration}s ease-out`;

        heartsContainer.appendChild(iconWrapper);

        requestAnimationFrame(() => {
            iconWrapper.style.transform = `translateY(-110vh) rotate(${Math.random() * 360}deg)`;
            iconWrapper.style.opacity = "0";
        });

        setTimeout(() => iconWrapper.remove(), duration * 1000);
    }

    setInterval(createFloatingIcon, 700);

    // =========================================
    // 5. CHAT FEEDBACK (KIRIM PESAN KE EMAIL)
    // =========================================
    const chatForm = document.getElementById("chatForm");
    const chatInput = document.getElementById("chatInput");
    const chatMessages = document.getElementById("chatMessages");
    const sendChatBtn = document.getElementById("sendChatBtn");

    if (chatForm && chatInput && chatMessages) {
        chatForm.addEventListener("submit", async (e) => {
            e.preventDefault();

            const text = chatInput.value.trim();
            if (!text) return;

            const now = new Date();
            const timeString = now.getHours().toString().padStart(2, '0') + ":" + now.getMinutes().toString().padStart(2, '0');

            const userBubble = document.createElement("div");
            userBubble.className = "message sent";
            userBubble.innerHTML = `<p>${text}</p><span class="time">${timeString} ✓</span>`;
            chatMessages.appendChild(userBubble);

            chatInput.value = "";
            chatMessages.scrollTop = chatMessages.scrollHeight;

            sendChatBtn.disabled = true;
            sendChatBtn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i>';

            try {
                await fetch(chatForm.action, {
                    method: "POST",
                    headers: {
                        "Accept": "application/json",
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify({
                        Pengirim: "Jihan",
                        Pesan: text,
                        Waktu: timeString
                    })
                });

                setTimeout(() => {
                    const replyBubble = document.createElement("div");
                    replyBubble.className = "message received";
                    replyBubble.innerHTML = `<p>Pesan kamu udah terkirim ke Alif! Makasih udah dibales ya Jihan <i class="fa-solid fa-heart" style="color: #ff4d8d;"></i></p><span class="time">${timeString}</span>`;
                    chatMessages.appendChild(replyBubble);
                    chatMessages.scrollTop = chatMessages.scrollHeight;
                }, 800);

            } catch (error) {
                console.error("Gagal mengirim pesan:", error);
            } finally {
                sendChatBtn.disabled = false;
                sendChatBtn.innerHTML = '<i class="fa-solid fa-paper-plane"></i>';
            }
        });
    }

    console.log("💗 Welcome to Jihan's Little World!");
    console.log("Made with love ♡");
});
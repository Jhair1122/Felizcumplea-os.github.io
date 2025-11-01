/* script.js — versión con comprobaciones para evitar errores cuando faltan elementos */

// ==== 🎵 LÓGICA DE MÚSICA (Modificada) ====
const music = document.getElementById("music");
const musicToggleBtn = document.getElementById("musicToggleBtn");

if (music && musicToggleBtn) {

     // 1. Función para actualizar el texto del botón Play/Pause
     function updateButtonText() {
        musicToggleBtn.innerHTML = music.paused ? "Play 🎵" : "Pause ⏸️";
     }

     // 2. Lógica del botón de Play/Pause (funciona en ambas páginas)
     musicToggleBtn.addEventListener("click", (e) => {
        e.stopPropagation(); // Evita que el clic se propague
        if (music.paused) {
             music.play();
             sessionStorage.setItem("musicPaused", "false");
        } else {
             music.pause();
             sessionStorage.setItem("musicPaused", "true");
        }
     });

     // 3. Sincronizar el botón si la música se pausa/reproduce por otros medios
     music.addEventListener("play", () => {
        sessionStorage.setItem("musicPaused", "false");
        updateButtonText();
     });
     music.addEventListener("pause", () => {
        sessionStorage.setItem("musicPaused", "true");
        updateButtonText();
     });

     // 4. Guardar el tiempo de reproducción antes de salir de la página
     window.addEventListener("beforeunload", () => {
        sessionStorage.setItem("musicTime", music.currentTime);
     });
}
// ==== FIN LÓGICA DE MÚSICA ====


// ==== 🎉 CONFETTI (solo si existe el canvas) ====
const confettiCanvas = document.getElementById("confetti");
if (confettiCanvas) {
     const ctx = confettiCanvas.getContext("2d");
     confettiCanvas.width = window.innerWidth;
     confettiCanvas.height = window.innerHeight;

     let confetti = [];

     function random(min, max) {
        return Math.random() * (max - min) + min;
     }

     for (let i = 0; i < 100; i++) {
        confetti.push({
             x: random(0, confettiCanvas.width),
             y: random(0, confettiCanvas.height),
             r: random(2, 6),
             d: random(1, 5),
             color: `hsl(${random(0, 360)}, 100%, 70%)`,
        });
     }

     function drawConfetti() {
        ctx.clearRect(0, 0, confettiCanvas.width, confettiCanvas.height);
        confetti.forEach(p => {
             ctx.beginPath();
             ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2, false);
             ctx.fillStyle = p.color;
             ctx.fill();
        });
        moveConfetti();
     }

     function moveConfetti() {
        confetti.forEach(p => {
             p.y += p.d;
             if (p.y > confettiCanvas.height) {
                p.y = 0;
                p.x = random(0, confettiCanvas.width);
             }
        });
     }

     setInterval(drawConfetti, 30);

     // Ajustar tamaño si redimensionan ventana
     window.addEventListener("resize", () => {
        confettiCanvas.width = window.innerWidth;
        confettiCanvas.height = window.innerHeight;
     });
}


// ==== 🔀 BOTÓN SORPRESA EN index.html (✅ MODIFICADO) ====
const showMessageBtn = document.getElementById("showMessageBtn");
// Asegurarse de que el botón y la música existen
if (showMessageBtn && music) { 
     showMessageBtn.addEventListener("click", () => {
        
        // ✅ LÓGICA AÑADIDA: Inicia la música al hacer clic
        music.play();
        
        // ✅ LÓGICA AÑADIDA: Guarda el estado para la página 'mensaje.html'
        sessionStorage.setItem("musicShouldPlay", "true"); // Flag para 'mensaje.html'
        sessionStorage.setItem("musicPaused", "false"); 
        
        // Lógica original: navegar
        window.location.href = "mensaje.html";
     });
}


// ==== 🎈 GLOBOS (solo si existe el contenedor) ====
const balloonContainer = document.getElementById("balloons-container");
if (balloonContainer) {
     function createBalloon() {
        const balloon = document.createElement("div");
        balloon.classList.add("balloon");
        balloon.style.left = Math.random() * 100 + "%";
        balloon.style.backgroundColor = `hsl(${Math.random() * 360}, 80%, 70%)`;
        balloon.style.animationDuration = 6 + Math.random() * 4 + "s";
        balloonContainer.appendChild(balloon);

        setTimeout(() => balloon.remove(), 10000);
     }

     setInterval(createBalloon, 1000);
}

// ==== 🎆 FUEGOS ARTIFICIALES (solo si existe el canvas) ====
const fwCanvas = document.getElementById("fireworks");
if (fwCanvas) {
     const fwCtx = fwCanvas.getContext("2d");
     fwCanvas.width = window.innerWidth;
     fwCanvas.height = window.innerHeight;

     let fireworks = [];

     function Firework(x, y) {
        this.x = x;
        this.y = y;
        this.sparks = [];
        for (let i = 0; i < 60; i++) {
             this.sparks.push({
                x: x,
                y: y,
                angle: (Math.PI * 2 * i) / 60,
                speed: Math.random() * 5 + 2,
                radius: Math.random() * 2 + 1,
                life: 100,
                color: `hsl(${Math.random() * 360},100%,70%)`,
             });
        }
     }

     function drawFireworks() {
        fwCtx.clearRect(0, 0, fwCanvas.width, fwCanvas.height);
        fireworks.forEach((fw, i) => {
             fw.sparks.forEach(s => {
                s.x += Math.cos(s.angle) * s.speed;
                s.y += Math.sin(s.angle) * s.speed;
                s.life--;
                fwCtx.beginPath();
                fwCtx.arc(s.x, s.y, s.radius, 0, Math.PI * 2);
                fwCtx.fillStyle = s.color;
                fwCtx.fill();
             });
             fw.sparks = fw.sparks.filter(s => s.life > 0);
             if (fw.sparks.length === 0) fireworks.splice(i, 1);
        });
     }

     function launchFirework() {
        const x = Math.random() * fwCanvas.width;
        const y = Math.random() * (fwCanvas.height / 2);
        fireworks.push(new Firework(x, y));
     }

     setInterval(drawFireworks, 30);
     setInterval(launchFirework, 1500);

     // ajustar tamaño al redimensionar
     window.addEventListener("resize", () => {
        fwCanvas.width = window.innerWidth;
        fwCanvas.height = window.innerHeight;
     });
}

// ==== 💬 MENSAJES INTERACTIVOS EN index.html (solo si existe container) ====
const messagesContainer = document.getElementById("messages");
if (messagesContainer) {
     const messages = [
        "🎂 Hoy es tu día especial, ¡así que disfruta cada momento al máximo!",
        "🌸 Gracias por ser una amiga tan increíble y siempre estar ahí 💕",
        "🎁 Espero que la vida te regale muchas sonrisas y sueños cumplidos.",
        "✨ Eres una persona única, llena de alegría y energía positiva.",
        "💖 ¡Te mereces todo lo bonito del mundo y mucho más!",
     ];

     let messageIndex = 0;

     function showNextMessage() {
        if (messageIndex < messages.length) {
             const msg = document.createElement("div");
             msg.classList.add("message");
             msg.innerHTML = messages[messageIndex];
             messagesContainer.appendChild(msg);
             messagesContainer.style.display = "block";

             setTimeout(() => msg.classList.add("show"), 100);

             messageIndex++;
             setTimeout(showNextMessage, 2500);
        }
     }

     window.addEventListener("load", showNextMessage);
}

// ==== ❤️ INTERACTIVIDAD DE MENSAJE.HTML (✅ MODIFICADO) ====
window.addEventListener("DOMContentLoaded", () => {

     // ✅ LÓGICA AÑADIDA: Autoplay en 'mensaje.html'
     if (music && sessionStorage.getItem("musicShouldPlay") === "true") {
        
        const savedTime = parseFloat(sessionStorage.getItem("musicTime")) || 0;
        const wasPaused = sessionStorage.getItem("musicPaused") === "true";

        if (!wasPaused) {
             music.currentTime = savedTime;
             
             // Intentar reproducir automáticamente
             const playPromise = music.play();

             if (playPromise !== undefined) {
                playPromise.then(() => {
                     // ¡Éxito! El autoplay funcionó.
                     if (musicToggleBtn) updateButtonText();
                }).catch(error => {
                     // Falló. El navegador bloquea el autoplay.
                     // Añadimos un listener de "clic" como fallback.
                     console.warn("Autoplay bloqueado. Se requiere interacción.");
                     window.addEventListener("click", () => {
                        if (music.paused) { // Solo si sigue pausado
                             music.play();
                        }
                     }, { once: true });
                });
             }
        } else {
             // Si venía pausado (ej: pausó en index), solo actualiza el botón
             if (musicToggleBtn) updateButtonText();
        }
        
        // Limpiamos el flag para que no intente reproducir si el usuario recarga
        sessionStorage.removeItem("musicShouldPlay"); 
     
     } else if (music && musicToggleBtn) {
        // Esto es por si el usuario recarga 'mensaje.html'
        // Restaura el tiempo y el estado del botón
        const savedTime = parseFloat(sessionStorage.getItem("musicTime")) || 0;
        music.currentTime = savedTime;
        if (sessionStorage.getItem("musicPaused") === "true") {
             music.pause();
        }
        updateButtonText();
     }
     // --- Fin de la lógica de música en DOMContentLoaded ---


     const nextMsgBtn = document.getElementById("btnNextMessage");
     const surpriseBtn = document.getElementById("btnSurprise");
     const extraContainer = document.getElementById("extraMessages");
     const surpriseBox = document.getElementById("surprise");

     if (nextMsgBtn && surpriseBtn && extraContainer && surpriseBox) {
        const mensajesExtra = [
             "🎊 Espero que este día esté lleno de abrazos, risas y momentos hermosos.",
             "🌷 Gracias por iluminar los días de los que te rodean con tu alegría.",
             "💝 Eres única, especial y alguien a quien vale la pena celebrar.",
             "🎶 Que cada día de este nuevo año esté lleno de melodías felices.",
             "🌟 Nunca dejes de brillar con esa sonrisa tan tuya 💫"
        ];

        let contador = 0;

        nextMsgBtn.addEventListener("click", () => {
     if (contador < mensajesExtra.length) {
        const msg = document.createElement("p");
        msg.classList.add("fade-message");
        msg.innerHTML = mensajesExtra[contador];
        extraContainer.appendChild(msg);

        setTimeout(() => {
             msg.style.opacity = "1";
             msg.style.transform = "translateX(0)";
        }, 100);

        // Desplazar automáticamente hacia el nuevo mensaje
        window.scrollTo({ top: document.body.scrollHeight, behavior: "smooth" });

        contador++;

        if ( contador === mensajesExtra.length) {
             nextMsgBtn.disabled = true;
             nextMsgBtn.innerText = "✨ Ya viste todos los mensajes ✨";
        }
     }
});


        surpriseBtn.addEventListener("click", () => {
             surpriseBox.classList.toggle("hidden");
        });
     }

     // ==== 💞 CORAZONES FLOTANTES EN MENSAJE.HTML (solo si existe canvas) ====
     const heartsCanvas = document.getElementById("hearts");
     if (heartsCanvas) {
        const hCtx = heartsCanvas.getContext("2d");
        heartsCanvas.width = window.innerWidth;
        heartsCanvas.height = window.innerHeight;

        const hearts = [];

        function Heart(x, y, size, speed, color) {
             this.x = x;
             this.y = y;
             // ✅ CORREGIDO: Se eliminó la 's' de esta línea
             this.size = size; 
             this.speed = speed;
             this.color = color;
        }

        function drawHearts() {
             hCtx.clearRect(0, 0, heartsCanvas.width, heartsCanvas.height);
             hearts.forEach((h, i) => {
                h.y -= h.speed;
                if (h.y + h.size < 0) hearts.splice(i, 1);
                hCtx.beginPath();
                hCtx.font = `${h.size}px Arial`;
                hCtx.fillText("❤️", h.x, h.y);
             });
        }

        function createHeart() {
             const x = Math.random() * heartsCanvas.width;
             const y = heartsCanvas.height + 20;
             const size = Math.random() * 20 + 10;
             // ✅ CORREGIDO: Se eliminó la 's' de esta línea
             const speed = Math.random() * 2 + 1; 
             hearts.push(new Heart(x, y, size, speed, "red"));
        }

        setInterval(createHeart, 400);
        setInterval(drawHearts, 30);

        window.addEventListener("resize", () => {
             heartsCanvas.width = window.innerWidth;
             heartsCanvas.height = window.innerHeight;
        });
     }
});
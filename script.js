
const yesBtn = document.getElementById("yesBtn");
const balloonScreen = document.getElementById("balloonScreen");
const balloonContainer = document.getElementById("balloonContainer");
const birthdayPage = document.getElementById("birthdayPage");

// Restore saved birthday progress
if (localStorage.getItem("birthdayProgress") === "completed") {
    document.querySelector(".welcome-page").style.display = "none";
    balloonScreen.style.display = "none";
    birthdayPage.style.display = "flex";
}

yesBtn.addEventListener("click", function () {

    document.querySelector(".welcome-page").style.display = "none";
    balloonScreen.style.display = "flex";
    birthdayPage.style.display = "none";
    balloonContainer.innerHTML = "";

    balloonScreen.querySelectorAll(".sparkle").forEach(s => s.remove());

    // Golden particles
    for (let i = 0; i < 28; i++) {
        const sparkle = document.createElement("span");
        sparkle.className = "sparkle";
        sparkle.style.left = Math.random() * 100 + "%";
        sparkle.style.top = (30 + Math.random() * 65) + "%";
        sparkle.style.animationDelay = Math.random() * 5 + "s";
        sparkle.style.animationDuration = (3 + Math.random() * 4) + "s";
        balloonScreen.appendChild(sparkle);
    }

    const colors = [
        "#e83e67", "#f45b82", "#ff7898",
        "#d92e59", "#ffb1c5", "#c83d72",
        "#ff8eae"
    ];

    
    // Generate naturally scattered filled heart positions
    
 
 
const points = [];

for (let y = 1.3; y >= -1.1; y -= 0.075) {
    for (let x = -1.15; x <= 1.15; x += 0.075) {
        const equation =
            Math.pow(x * x + y * y - 1, 3)
            - x * x * y * y * y;

        if (equation <= 0) {
            points.push({
                x: 50 + (x / 2.5) * 88,
                y: 47 - (y / 2.5) * 88
            });
        }
    }
}

points.sort(() => Math.random() - 0.5);

// Shuffle positions
// Cover the exposed left and right tree branches


points.sort(() => Math.random() - 0.5);

const total = points.length;



    points.forEach((point, index) => {

        const balloon = document.createElement("div");
        balloon.className = "heart-balloon";

        // Curved balloon string
        const thread = document.createElementNS(
            "http://www.w3.org/2000/svg",
            "svg"
        );

        thread.setAttribute("viewBox", "0 0 30 32");
        thread.classList.add("balloon-string");

        thread.innerHTML = `
        <path d="M15 0 C5 8 23 14 14 22 C10 26 17 29 15 32" />
        `;

        balloon.appendChild(thread);

        const color = colors[
            Math.floor(Math.random() * colors.length)
        ];

        balloon.style.background =
            `radial-gradient(circle at 30% 25%, #ffffff 0%, ${color} 35%, ${color} 65%, #79223f 100%)`;

        balloonContainer.appendChild(balloon);

        const finalX = point.x;
        const finalY = point.y;

        const startX = 5 + Math.random() * 90;
        const delay = index * 18;

        setTimeout(() => {

            const duration = 4500 + Math.random() * 1200; 
            const drift = Math.random() * 8 - 4;

            const animation = balloon.animate(
                [
                    {
                        left: startX + "%",
                        top: "110%",
                        opacity: 0,
                        transform: "translate(-50%, 0) scale(.65)"
                    },
                    {
                        left: (startX + drift) + "%",
                        top: "75%",
                        opacity: 1,
                        transform: "translate(-50%, 0) scale(1.05)"
                    },
                    {
                        left: (finalX + drift * .3) + "%",
                        top: (finalY - 3) + "%",
                        opacity: 1,
                        transform: "translate(-50%, -50%) scale(1.04)"
                    },
                    {
                        left: finalX + "%",
                        top: finalY + "%",
                        opacity: 1,
                        transform: "translate(-50%, -50%) scale(1)"
                    }
                ],
                {
                    duration: duration,
                    easing: "cubic-bezier(0.22, 1, 0.36, 1)",
                    fill: "forwards"
                }
            );

            animation.onfinish = () => {
                balloon.style.left = finalX + "%";
                balloon.style.top = finalY + "%";
                balloon.style.transform = "translate(-50%, -50%)";
                balloon.style.opacity = "1";
                balloon.classList.add("settled");
            };

        }, delay);

    });

    // Wait until the last balloon has arrived
    const finishTime = total * 45;

setTimeout(() => {

    document.querySelector(".scene-title").textContent = "A HEART FULL OF WISHES ❤️";
    document.querySelector(".scene-caption").textContent = "Wishing you happiness, always! 🌷";

    setTimeout(() => {
    balloonScreen.style.display = "none";
    birthdayPage.style.display = "flex";

    localStorage.setItem("birthdayProgress", "completed");
}, 3000);

}, finishTime);

});


const birthdayMessage = "I hope your day is filled with smiles, little moments of happiness and memories that you will always cherish. You deserve all the beautiful things in life. ❤️";

const typingText = document.getElementById("typingText");

let messageIndex = 0;

function typeBirthdayMessage() {
    if (messageIndex < birthdayMessage.length) {
        typingText.textContent += birthdayMessage.charAt(messageIndex);
        messageIndex++;

        setTimeout(typeBirthdayMessage, 50);
    }
}

const surpriseBtn = document.getElementById("surpriseBtn");
const letterBox = document.getElementById("letterBox");

surpriseBtn.addEventListener("click", function () {
    letterBox.style.display = "block";
    surpriseBtn.style.display = "none";
});



function showBirthdayWish() {
    document.querySelector(".next-surprise").innerHTML = `
        <div class="birthday-screen">

            <div class="balloon-stage">
                <div class="balloon balloon-one"><span></span></div>
                <div class="balloon balloon-two"><span></span></div>
                <div class="balloon balloon-three"><span></span></div>
                <div class="balloon balloon-four"><span></span></div>
                <div class="balloon balloon-five"><span></span></div>
            </div>

            <div class="cake-wrapper">
                <div class="cake-glow"></div>

                <div class="cake" onclick="blowCandles()" title="Click to blow the candles">
                    <div class="candles">
                        <div class="candle">
                            <div class="flame"></div>
                        </div>
                        <div class="candle">
                            <div class="flame"></div>
                        </div>
                        <div class="candle">
                            <div class="flame"></div>
                        </div>
                    </div>

                    <div class="cake-top"></div>
                    <div class="cake-middle"></div>
                    <div class="cake-bottom"></div>
                    <div class="cake-plate"></div>
                </div>
            </div>

            <h1>Happy Birthday! ✨</h1>

            <p>
                May your day be filled with laughter,
                happiness and beautiful memories.
            </p>

            <p>
                Never stop smiling, because your smile
                makes the world a little brighter.
            </p>

            <h3>Have the most wonderful day! 💛</h3>

            <button onclick="toggleMusic()" class="music-btn">
                🎵 Play Music
            </button>


            <div class="letter-surprise">
    <button class="envelope-btn" onclick="openLetter()">
        💌 A Little Letter For You
    </button>
</div>


<div class="letter-overlay" id="letterOverlay">
    <div class="birthday-letter">
        <button class="close-letter" onclick="closeLetter()">×</button>

        <div class="letter-content">
            <span class="letter-icon">💌</span>

            <h2>A Little Birthday Letter</h2>

            <p id="letterTyping1"></p>

            <p id="letterTyping2"></p>

            <h3>Happy Birthday! 🌷</h3>

            <button class="secret-btn" onclick="showSecretMessage()">
    One Last Surprise ✨
</button>

<div id="secretMessage" class="secret-message">
    <p>You deserve happiness today, tomorrow and every single day. ❤️</p>
</div>

        </div>
    </div>
</div>
            

<div class="memory-section">
    <h2>Beautiful Memories 📸</h2>

    <div class="memory-gallery">
        <div class="memory-card">
            <img src="photo4.jpg.webp" alt="Memory 1">
            <p>A beautiful moment ✨</p>
        </div>

        <div class="memory-card">
            <img src="photo5.jpg.webp" alt="Memory 2">
            <p>A little happiness 🌷</p>
        </div>

        <div class="memory-card">
            <img src="photo6.jpg.webp" alt="Memory 3">
            <p>A memory to cherish ❤️</p>
        </div>
    </div>
</div>

        </div>
        
    `;
}
function toggleMusic() {
    const audio = document.getElementById("birthdayAudio");

    if (audio.paused) {
        audio.play();
    } else {
        audio.pause();
    }
}


function blowCandles() {
    const flames = document.querySelectorAll(".flame");

    flames.forEach(flame => {
        flame.classList.add("blown");
    });

    launchConfetti();

    const cake = document.querySelector(".cake");

    cake.classList.add("celebrated");
}




function launchConfetti() {
    const screen = document.querySelector(".birthday-screen");

    for (let i = 0; i < 100; i++) {
        const piece = document.createElement("div");

        piece.className = "confetti-piece";

        piece.style.left = Math.random() * 100 + "%";
        piece.style.animationDelay = Math.random() * 2 + "s";
        piece.style.animationDuration = (3 + Math.random() * 3) + "s";

        screen.appendChild(piece);

        setTimeout(() => {
            piece.remove();
        }, 6000);
    }
}


function openLetter() {
    const overlay = document.getElementById("letterOverlay");
    overlay.style.display = "flex";

    document.getElementById("letterTyping1").textContent = "";
    document.getElementById("letterTyping2").textContent = "";

    requestAnimationFrame(() => {
        overlay.classList.add("show");

        setTimeout(() => {
            startLetterTyping();
        }, 600);
    });
}

function closeLetter() {
    const overlay = document.getElementById("letterOverlay");

    overlay.classList.remove("show");

    setTimeout(() => {
        overlay.style.display = "none";
    }, 500);
}



function resetBirthday() {
    localStorage.removeItem("birthdayProgress");
    location.reload();
}


function typeLetterText(element, text, speed = 35) {
    let index = 0;

    element.textContent = "";

    function type() {
        if (index < text.length) {
            element.textContent += text.charAt(index);
            index++;

            setTimeout(type, speed);
        }
    }

    type();
}

function startLetterTyping() {
    const text1 = "On your special day, I just want to wish you endless happiness, beautiful memories and countless reasons to smile.";

    const text2 = "May every new day bring something wonderful into your life. Keep shining, keep smiling and never forget how special you are. ❤️";

    typeLetterText(document.getElementById("letterTyping1"), text1);

    setTimeout(() => {
        typeLetterText(document.getElementById("letterTyping2"), text2);
    }, 4000);
}


function showSecretMessage() {
    const message = document.getElementById("secretMessage");
    const button = document.querySelector(".secret-btn");

    message.style.display = "block";
    button.style.display = "none";
}
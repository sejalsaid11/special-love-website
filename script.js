
// PASSWORD
const correctPassword = "5/12/25";

// FACE RECOGNITION
let faceModelsLoaded = false;
let pilyaDescriptor = null;

async function loadFaceModels() {
    if (faceModelsLoaded) return;

    const MODEL_URL =
        "https://cdn.jsdelivr.net/gh/justadudewhohacks/face-api.js@master/weights";

    await Promise.all([
        faceapi.nets.tinyFaceDetector.loadFromUri(MODEL_URL),
        faceapi.nets.faceLandmark68Net.loadFromUri(MODEL_URL),
        faceapi.nets.faceRecognitionNet.loadFromUri(MODEL_URL)
    ]);

    const referenceImage = await faceapi.fetchImage("images/pilya.jpg");

    const result = await faceapi
        .detectSingleFace(referenceImage, new faceapi.TinyFaceDetectorOptions())
        .withFaceLandmarks()
        .withFaceDescriptor();

    if (!result) {
        throw new Error("Reference photo madhye face sapadla nahi.");
    }

    pilyaDescriptor = result.descriptor;
    faceModelsLoaded = true;
}

// CAMERA
let cameraStream = null;

async function startCamera() {
    const camera = document.getElementById("camera");
    const message = document.getElementById("scanMessage");

    try {
        message.innerText = "Face recognition load hot aahe... ❤️";

        await loadFaceModels();

        cameraStream = await navigator.mediaDevices.getUserMedia({
            video: true,
            audio: false
        });

        camera.srcObject = cameraStream;

        message.innerText =
            "Camera ready! Ata Majhi Olakh De! 😘❤️";

    } catch (error) {
        console.error(error);

        message.innerText =
            "Camera kiwa face model load zala nahi. Internet check kar. ❤️";
    }
}

// PASSWORD UNLOCK
function checkPassword() {
    const password = document.getElementById("passwordInput").value;

    if (password === correctPassword) {
        showWelcome();
    } else {
        document.getElementById("scanMessage").innerText =
            "Arey pilya, password chukla! Parat try kar. 😜";
    }
}

// WELCOME SCREEN
function showWelcome() {
    if (cameraStream) {
        cameraStream.getTracks().forEach(track => track.stop());
    }

    document.getElementById("lockScreen").classList.add("hidden");
    document.getElementById("welcomeScreen").classList.remove("hidden");
}

async function verifyFace() {
    const camera = document.getElementById("camera");
    const message = document.getElementById("scanMessage");

    try {
        if (!cameraStream) {
            message.innerText = "Adhi Camera Start Kar! 📸";
            return;
        }

        if (!faceModelsLoaded || !pilyaDescriptor) {
            message.innerText = "Face recognition load hot aahe. Thoda wait kar!";
            return;
        }

        message.innerText = "Pilyacha face scan hot aahe... ❤️";

        const result = await faceapi
            .detectSingleFace(
                camera,
                new faceapi.TinyFaceDetectorOptions()
            )
            .withFaceLandmarks()
            .withFaceDescriptor();

        if (!result) {
            message.innerText = "Face sapadla nahi! Camera kade bagh. 🥺";
            return;
        }

        const distance = faceapi.euclideanDistance(
            pilyaDescriptor,
            result.descriptor
        );

        if (distance < 0.5) {
            message.innerText = "Majha Pilya! Olakhla tula! ❤️";
            showWelcome();
        } else {
            message.innerText =
                "Arey! Tu majha Pilya nahiyes! 😜❤️";
        }

    } catch (error) {
        console.error(error);
        message.innerText =
            "Face scan error! Internet ani photo check kar. ❤️";
    }
}

// ENTER MAIN WEBSITE
function enterWorld() {
    document.getElementById("welcomeScreen").classList.add("hidden");
    document.getElementById("websiteContent").classList.remove("hidden");

    window.scrollTo(0, 0);
    startHearts();
}

// BACKGROUND MUSIC
let musicPlaying = false;

function toggleMusic() {
    const music = document.getElementById("backgroundMusic");
    const button = document.getElementById("musicButton");

    if (!musicPlaying) {
        music.play().then(() => {
            musicPlaying = true;
            button.innerText = "⏸ Pause Music";
        }).catch(() => {
            button.innerText = "Music file check kar 🎵";
        });
    } else {
        music.pause();
        musicPlaying = false;
        button.innerText = "🎵 Play Music";
    }
}

// ROMANTIC SURPRISES
const surprises = {
    miss: {
        title: "Missing Me? 🥺",
        message: "Awww! Mala pan tuzhi khup aathavan yete. Ek tight hug ghe majhyakadun! ❤️"
    },

    hug: {
        title: "A Big Hug For You 🤗",
        message: "Doly band kar ani imagine kar mi tula ek moththi jadu ki jhappi dete aahe! 🥰"
    },

    kiss: {
        title: "One Sweet Kiss 😘",
        message: "Mwahhhh! Ek cute kiss fakt majhya pilyasathi! 💋"
    },

    love: {
        title: "Do I Love You? ❤️",
        message: "Khup khup khup! Shabdat sangta yenar nahi evdha! 🥹❤️"
    },

    sad: {
        title: "Don't Be Sad 🥺",
        message: "Tu ektach nahiyes. Mi nehmi tujhya sobat aahe. Smile kar majhya baccha! ❤️"
    },

    happy: {
        title: "Smile Please! 😊",
        message: "Tujha smile majha favourite aahe. Asaach hasat raha! 😍"
    },

    memory: {
        title: "Our Memories 📸",
        message: "Aaplya pratyek aathavanila majhya heart madhye special place aahe. 💗"
    },

    forever: {
        title: "Us Forever? 💍",
        message: "Aaj, udya ani yenarya pratyek divshi... fakt tu ani mi! ❤️"
    }
};

function openSurprise(type) {
    const surprise = surprises[type];

    if (!surprise) return;

    document.getElementById("surpriseTitle").innerText = surprise.title;
    document.getElementById("surpriseMessage").innerText = surprise.message;
    document.getElementById("surpriseModal").classList.remove("hidden");
}

function closeSurprise() {
    document.getElementById("surpriseModal").classList.add("hidden");
}

// LOVE GAME
function gameAnswer(answer) {
    document.getElementById("gameResult").innerText =
        answer + " ❤️ Hehehe! Tu khup cute aahes!";
}

// FINAL SURPRISE
function finalSurprise() {
    document.getElementById("finalMessage").innerText =
        "Majhya pilya, tu majhya ayushyatil saglyat sundar surprise aahes! I LOVE YOU FOREVER! ❤️🖤😘";
}

// FLOATING HEARTS
function createHeart() {
    if (document.getElementById("websiteContent").classList.contains("hidden")) {
        return;
    }

    const heart = document.createElement("div");

    heart.className = "floating-heart";
    heart.innerText = ["❤️", "🖤", "💕", "💋"][Math.floor(Math.random() * 4)];

    heart.style.left = Math.random() * 100 + "vw";
    heart.style.fontSize = (15 + Math.random() * 20) + "px";

    document.body.appendChild(heart);

    setTimeout(() => {
        heart.remove();
    }, 7000);
}

let heartInterval;

function startHearts() {
    if (!heartInterval) {
        heartInterval = setInterval(createHeart, 700);
    }
}


function checkQuiz() {
    const answers = {
        q1: "a",
        q2: "b",
        q3: "a",
        q4: "b",
        q5: "c"
    };

    let score = 0;

    for (let question in answers) {
        const selected = document.querySelector(
            `input[name="${question}"]:checked`
        );

        if (!selected) {
            document.getElementById("quizResult").innerText =
                "Pilya, saglya questions chi answers de na! 😘";
            return;
        }

        if (selected.value === answers[question]) {
            score++;
        }
    }

    document.getElementById("quizResult").innerText =
        `Your Score: ${score}/5 ❤️`;

    if (score === 5) {
        document.getElementById("quizResult").innerText +=
            " Perfect! Tu mala khup changla olakhtos! 🥹💕";
    } else if (score >= 3) {
        document.getElementById("quizResult").innerText +=
            " Not bad pilya! अजून मला ओळखायचं आहे! 😜";
    } else {
        document.getElementById("quizResult").innerText +=
            " Areee! Mala ajun changla olakhun ghe! 😂❤️";
    }
}

function checkRelationshipGame() {
    const answers = {
        r1: "b",
        r2: "a",
        r3: "a",
        r4: "b",
        r5: "b"
    };

    let score = 0;

    for (let question in answers) {
        const selected = document.querySelector(
            `input[name="${question}"]:checked`
        );

        if (!selected) {
            document.getElementById("relationshipResult").innerText =
                "Aree pilya! Saglya questions chi answers de na! 😂❤️";
            return;
        }

        if (selected.value === answers[question]) {
            score++;
        }
    }

    let message = "";

    if (score === 5) {
        message = "Perfect Couple! Tu mala khup changla olakhtos! 🥹❤️";
    } else if (score >= 3) {
        message = "Not bad pilya! Thoda ajun practice kar! 😜💕";
    } else {
        message = "Areee! Mala ajun samjun ghe majhya pilya! 😂❤️";
    }

    document.getElementById("relationshipResult").innerText =
        "Your Score: " + score + "/5 ❤️ " + message;
}


function showSection(sectionId) {
    const sections = document.querySelectorAll(".content-section");

    sections.forEach(section => {
        section.classList.remove("active");
    });

    const selectedSection = document.getElementById(sectionId);

    if (selectedSection) {
        selectedSection.classList.add("active");
        selectedSection.scrollIntoView({
            behavior: "smooth",
            block: "start"
        });
    }
}

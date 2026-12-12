const stages = [
    [
        ["Suv", "вода"], ["Non", "хлеб"], ["Uy", "дом"], ["Men", "я"], ["Sen", "ты"],
        ["Daftar", "тетрадь"], ["Qalam", "ручка"], ["Kitob", "книга"], ["Maktab", "школа"],
        ["Do‘st", "друг"], ["Mama", "мама"], ["Ota", "папа"], ["Qiz", "девочка"], ["O‘g‘il", "мальчик"],
        ["Kun", "день"], ["Tun", "ночь"], ["Yaxshi", "хорошо"], ["Rahmat", "спасибо"], ["Salom", "привет"], ["Xayr", "пока"]
    ],
    [
        ["Olma", "яблоко"], ["Sut", "молоко"], ["Choy", "чай"], ["Qahva", "кофе"], ["Tuz", "соль"],
        ["Shakar", "сахар"], ["Piyoz", "лук"], ["Kartoshka", "картошка"], ["Sabzi", "морковь"], ["Banan", "банан"],
        ["Uzum", "виноград"], ["Limon", "лимон"], ["Ko‘cha", "улица"], ["Avtobus", "автобус"], ["Mashina", "машина"],
        ["Bekat", "остановка"], ["Bilet", "билет"], ["Jamoat", "общественный"], ["Bor", "есть"], ["Yo‘q", "нет"]
    ],
    [
        ["Bugun", "сегодня"], ["Erta", "завтра"], ["Kecha", "вчера"], ["Ertalab", "утром"], ["Kunduzi", "днём"],
        ["Kechqurun", "вечером"], ["Hozir", "сейчас"], ["Vaqt", "время"], ["Soat", "час"], ["Daqiqa", "минута"],
        ["Rang", "цвет"], ["Qizil", "красный"], ["Ko‘k", "синий"], ["Yashil", "зелёный"], ["Sariq", "жёлтый"],
        ["Qora", "чёрный"], ["Oq", "белый"], ["Issiq", "теплый"], ["Sovuq", "холодный"], ["Katta", "большой"]
    ],
    [
        ["Qayerda", "где"], ["Nima", "что"], ["Kim", "кто"], ["Qachon", "когда"], ["Nega", "почему"],
        ["Qanday", "как"], ["Qancha", "сколько"], ["Chap", "левый"], ["O‘ng", "правый"], ["To‘g‘ri", "прямо"],
        ["Darvoz", "дверь"], ["Daryoz", "окно"], ["Stol", "стол"], ["Kursi", "стул"], ["Xona", "комната"],
        ["Bino", "здание"], ["Kiyim", "одежда"], ["Shim", "брюки"], ["Ko‘ylak", "платье"], ["Poyabzal", "обувь"]
    ],
    [
        ["Sog‘", "здоровый"], ["Sog‘ay", "выздороветь"], ["Kasallik", "болезнь"], ["Shifokor", "врач"],
        ["Dori", "лекарство"], ["Kuyish", "жечь"], ["Aql", "ум"], ["Baxt", "счастье"], ["Muhabbat", "любовь"],
        ["Oilaviy", "семейный"], ["To‘y", "свадьба"], ["Ism", "имя"], ["Familiya", "фамилия"], ["Manzil", "адрес"],
        ["Telefon", "телефон"], ["Xabar", "сообщение"], ["Qiziqarli", "интересный"], ["Oson", "легкий"],
        ["Qiyin", "трудный"], ["Umid", "надежда"]
    ]
];

const defaultState = {
    balance: 0,
    activeStage: 0,
    completedStages: [],
    learned: [],
    earningRuns: 0,
    sound: true,
    registered: false,
    cardLast4: "",
    name: ""
};

let state = loadState();
let wordIndex = 0;
let stageInRunMistake = false;
let recognition = null;
let recognizing = false;
let autoListenAfterCurrent = false;
let gameStarted = false;
let micTestStream = null;

const $ = (selector) => document.querySelector(selector);
const stageTabs = $("#stageTabs");
const wordStageSelect = $("#wordStageSelect");

function loadState() {
    try {
        return { ...defaultState, ...JSON.parse(localStorage.getItem("ruschaQadamState") || "{}") };
    } catch {
        return { ...defaultState };
    }
}

function saveState() {
    localStorage.setItem("ruschaQadamState", JSON.stringify(state));
}

function formatMoney(amount) {
    return `${amount.toLocaleString("uz-UZ")} so‘m`;
}

function showToast(message) {
    const toast = $("#toast");
    toast.textContent = message;
    toast.classList.add("show");
    clearTimeout(showToast.timer);
    showToast.timer = setTimeout(() => toast.classList.remove("show"), 2600);
}

function isStageUnlocked(stageIndex) {
    return stageIndex === 0 || state.completedStages.includes(stageIndex - 1);
}

function renderStages() {
    stageTabs.innerHTML = "";
    stages.forEach((_, index) => {
        const button = document.createElement("button");
        const unlocked = isStageUnlocked(index);
        const complete = state.completedStages.includes(index);
        button.type = "button";
        button.className = `stage-tab${index === state.activeStage ? " active" : ""}${!unlocked ? " locked" : ""}`;
        button.innerHTML = `${!unlocked ? '<span class="lock">🔒</span>' : complete ? '<span>✓ </span>' : ""}${index + 1}-bosqich`;
        button.addEventListener("click", () => {
            if (!unlocked) {
                showToast("Avval oldingi bosqichni to‘liq tugating");
                return;
            }
            openStage(index);
        });
        stageTabs.appendChild(button);
    });

    wordStageSelect.innerHTML = "";
    stages.forEach((_, index) => {
        const option = document.createElement("option");
        const unlocked = isStageUnlocked(index);
        option.value = index;
        option.textContent = `${index + 1}-bosqich${unlocked ? "" : " — qulflangan"}`;
        option.disabled = !unlocked;
        wordStageSelect.appendChild(option);
    });
    wordStageSelect.value = state.activeStage;
}

function openStage(index) {
    state.activeStage = index;
    wordIndex = 0;
    stageInRunMistake = false;
    saveState();
    renderStages();
    renderWord();

    if (index === 2 && !state.registered) {
        setTimeout(() => $("#registrationModal").showModal(), 300);
    }
}

function renderWord() {
    const [uzbek] = stages[state.activeStage][wordIndex];
    $("#uzbekWord").textContent = uzbek;
    $("#wordCounter").textContent = wordIndex + 1;
    $("#stageLabel").textContent = `${state.activeStage + 1}-bosqich`;
    $("#progressFill").style.width = `${((wordIndex + 1) / 20) * 100}%`;
    $("#revealButton").hidden = true;
    $("#correctButton").hidden = true;
    setStatus("Tayyor");
    $("#micButton").classList.remove("listening");
    $("#micLabel").textContent = gameStarted ? "Qayta tinglash" : "O‘yinni boshlash";
}

function setStatus(text, type = "") {
    const status = $("#attemptStatus");
    status.textContent = text;
    status.className = `attempt-status${type ? ` ${type}` : ""}`;
}

function showRecoveryButtons() {
    $("#revealButton").hidden = false;
    $("#correctButton").hidden = false;
}

function normalize(text) {
    return text.toLowerCase()
        .replace(/ё/g, "е")
        .replace(/[.,!?;:"'`()\[\]{}]/g, " ")
        .replace(/\s+/g, " ")
        .trim();
}

function levenshtein(a, b) {
    const rows = Array.from({ length: b.length + 1 }, (_, index) => [index]);
    for (let i = 0; i <= a.length; i++) rows[0][i] = i;
    for (let i = 1; i <= b.length; i++) {
        for (let j = 1; j <= a.length; j++) {
            rows[i][j] = Math.min(
                rows[i - 1][j] + 1,
                rows[i][j - 1] + 1,
                rows[i - 1][j - 1] + (a[j - 1] === b[i - 1] ? 0 : 1)
            );
        }
    }
    return rows[b.length][a.length];
}

function isSpokenMatch(spoken, expected) {
    if (!spoken || !expected) return false;
    const words = spoken.split(" ");
    return words.some((word) => {
        if (
            word === expected
            || word.includes(expected)
            || (word.length >= expected.length - 1 && expected.includes(word))
        ) return true;
        const distance = levenshtein(word, expected);
        const allowed = expected.length <= 5 ? 1 : Math.min(3, Math.floor(expected.length * 0.3));
        return distance <= allowed;
    });
}

function speakRussian() {
    speakRussianText(stages[state.activeStage][wordIndex][1]);
}

function getRussianVoice() {
    if (!window.speechSynthesis) return null;
    const voices = window.speechSynthesis.getVoices();
    return voices.find((voice) => /^ru([-_]|$)/i.test(voice.lang))
        || voices.find((voice) => /russian/i.test(voice.name));
}

function speakRussianText(text) {
    if (!state.sound) {
        showToast("Ovoz o‘chirilgan. Yuqoridagi 🔇 belgini bosing.");
        return;
    }
    if (!("speechSynthesis" in window) || !("SpeechSynthesisUtterance" in window)) {
        showToast("Bu brauzer ruscha ovoz chiqarishni qo‘llamaydi.");
        setStatus("Chrome yoki Edge brauzerini ishlating.", "error");
        return;
    }

    window.speechSynthesis.resume();
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = "ru-RU";
    utterance.rate = 0.82;
    utterance.pitch = 1;
    utterance.volume = 1;

    const voice = getRussianVoice();
    if (voice) utterance.voice = voice;

    utterance.onerror = (event) => {
        const reason = event.error || "unknown";
        if (reason === "synthesis-unavailable" || reason === "voice-unavailable") {
            showToast("Telefonda ruscha TTS ovozi o‘rnatilmagan.");
            setStatus("Ruscha ovozni tinglash uchun telefoningizga ruscha ovoz qo‘shing.", "error");
        } else if (reason !== "canceled" && reason !== "interrupted") {
            showToast("Ruscha ovoz chiqarilmadi.");
        }
    };

    window.speechSynthesis.speak(utterance);
}

function setupRecognition() {
    const Recognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!Recognition) return null;
    const instance = new Recognition();
    instance.lang = "ru-RU";
    instance.interimResults = true;
    instance.maxAlternatives = 5;
    instance.continuous = false;
    return instance;
}

async function startListening() {
    if (recognizing) return;
    if (!window.isSecureContext) {
        setStatus("Telefon uchun HTTPS sayt kerak. GitHub Pages yoki HTTPS hostingdan oching.", "error");
        stageInRunMistake = true;
        showRecoveryButtons();
        showToast("Bu LAN adresida mikrofon ishlamasligi mumkin");
        return;
    }
    if (navigator.mediaDevices?.getUserMedia) {
        try {
            if (micTestStream) {
                micTestStream.getTracks().forEach((track) => track.stop());
            }
            micTestStream = await navigator.mediaDevices.getUserMedia({ audio: true });
            micTestStream.getTracks().forEach((track) => track.stop());
            micTestStream = null;
        } catch (error) {
            const messages = {
                NotAllowedError: "Mikrofon ruxsati berilmagan. Xabarni tasdiqlab, yana bosing.",
                NotFoundError: "Mikrofon topilmadi.",
                NotReadableError: "Mikrofon boshqa dastur yoki qo‘ng‘iroq tomonidan band.",
                SecurityError: "Ovoz olish uchun HTTPS manzil kerak."
            };
            setStatus(messages[error.name] || `Mikrofon xatosi: ${error.name}`, "error");
            stageInRunMistake = true;
            showRecoveryButtons();
            return;
        }
    }
    if (!recognition) {
        recognition = setupRecognition();
    }
    if (!recognition) {
        setStatus("Brauzer ovozni tanimaydi. Google Chrome ishlating.", "error");
        showToast("Ovoz tanish uchun Chrome yoki Edge kerak");
        showRecoveryButtons();
        return;
    }

    let resultReceived = false;
    let wordResolved = false;
    let listeningTimer = null;

    recognition.onstart = () => {
        recognizing = true;
        $("#micButton").classList.add("listening");
        $("#micLabel").textContent = "Tinglayapman...";
        setStatus("Ruscha talaffuz qiling", "listening");
        listeningTimer = setTimeout(() => {
            if (!resultReceived) {
                setStatus("Eshitilmadi. Mikrofon ruxsatini tekshirib, qayta ayting", "error");
                stageInRunMistake = true;
                showRecoveryButtons();
                recognition.stop();
            }
        }, 8000);
    };

    recognition.onresult = (event) => {
        const lastResult = event.results[event.results.length - 1];
        const lastTranscript = normalize(lastResult[0].transcript);
        if (!lastResult.isFinal) {
            setStatus(`Eshitilyapti: ${lastTranscript}...`, "listening");
            return;
        }
        resultReceived = true;
        clearTimeout(listeningTimer);
        const spokenOptions = [];
        for (let resultIndex = event.resultIndex; resultIndex < event.results.length; resultIndex++) {
            const result = event.results[resultIndex];
            if (!result.isFinal) continue;
            for (let alternativeIndex = 0; alternativeIndex < result.length; alternativeIndex++) {
                spokenOptions.push(normalize(result[alternativeIndex].transcript));
            }
        }
        const [, russian] = stages[state.activeStage][wordIndex];
        const expected = normalize(russian);
        if (spokenOptions.some((spoken) => isSpokenMatch(spoken, expected))) {
            if (wordResolved) return;
            wordResolved = true;
            handleCorrect();
        } else {
            setStatus(`Eshitildi: “${lastTranscript}”. Qayta ayting`, "error");
            stageInRunMistake = true;
            showRecoveryButtons();
        }
    };

    recognition.onerror = (event) => {
        clearTimeout(listeningTimer);
        const messages = {
            "not-allowed": "Mikrofon ruxsati berilmagan",
            "service-not-allowed": "Brauzer ovoz xizmatini bloklagan",
            "no-speech": "Ovoz eshitilmadi",
            "audio-capture": "Mikrofon band yoki topilmadi. Qo‘ng‘iroq, ovoz yozish va boshqa mikrofon dasturlarini yopib, qayta urinib ko‘ring.",
            "network": "Ovoz tanish uchun internet kerak"
        };
        setStatus(messages[event.error] || "Eshitilmadi. Qayta ayting", "error");
        stageInRunMistake = true;
        showRecoveryButtons();
    };

    recognition.onnomatch = () => {
        clearTimeout(listeningTimer);
        resultReceived = true;
        stageInRunMistake = true;
        setStatus("So‘z tushunilmadi. Qayta ayting yoki to‘g‘ri variantni tinglang", "error");
        showRecoveryButtons();
    };

    recognition.onend = () => {
        clearTimeout(listeningTimer);
        recognizing = false;
        $("#micButton").classList.remove("listening");
        $("#micLabel").textContent = gameStarted ? "Qayta tinglash" : "O‘yinni boshlash";
        if (autoListenAfterCurrent) {
            autoListenAfterCurrent = false;
            startListening();
            return;
        }
        if (!resultReceived) {
            setStatus("Eshitilmadi. Mikrofonni tekshirib, qayta ayting", "error");
            stageInRunMistake = true;
            showRecoveryButtons();
        }
    };

    try {
        recognition.start();
    } catch {
        setStatus("Ovoz mikrofoni ishlamadi", "error");
    }
}

function handleCorrect() {
    setStatus("Juda yaxshi! ✓", "success");
    $("#revealButton").hidden = true;
    $("#correctButton").hidden = true;
    const wordKey = `${state.activeStage}-${wordIndex}`;
    if (!state.learned.includes(wordKey)) state.learned.push(wordKey);
    saveState();

    setTimeout(() => {
        if (wordIndex < stages[state.activeStage].length - 1) {
            wordIndex++;
            renderWord();
            autoListenAfterCurrent = true;
            if (!recognizing) {
                autoListenAfterCurrent = false;
                startListening();
            }
        } else {
            finishStage();
        }
    }, 300);
}

function handleWrong() {
    stageInRunMistake = true;
    setStatus("To‘g‘ri chiqmadimi? Quyidagi tugmalardan foydalaning.", "error");
    showRecoveryButtons();
}

function revealAnswer() {
    const [, russian] = stages[state.activeStage][wordIndex];
    stageInRunMistake = true;
    setStatus(`To‘g‘ri variant: ${russian}`, "error");
    showRecoveryButtons();
    speakRussian();
}

async function testMicrophone() {
    if (!window.isSecureContext) {
        setStatus("Telefon uchun HTTPS kerak. GitHub Pages orqali oching.", "error");
        $("#correctButton").hidden = false;
        return;
    }
    if (!navigator.mediaDevices?.getUserMedia) {
        setStatus("Bu brauzer mikrofon testini qo‘llamaydi. Chrome yoki Edge ishlating.", "error");
        return;
    }

    if (micTestStream) {
        micTestStream.getTracks().forEach((track) => track.stop());
        micTestStream = null;
    }

    try {
        micTestStream = await navigator.mediaDevices.getUserMedia({ audio: true });
        const devices = await navigator.mediaDevices.enumerateDevices();
        const audioInputs = devices.filter((device) => device.kind === "audioinput");
        setStatus(`Mikrofon ulandi: ${audioInputs.length} ta kirish qurilmasi`, "success");
        showToast("Endi mikrofoningizga bir necha soniya gapiring");

        const audioContext = new AudioContext();
        const source = audioContext.createMediaStreamSource(micTestStream);
        const analyser = audioContext.createAnalyser();
        analyser.fftSize = 256;
        source.connect(analyser);
        const data = new Uint8Array(analyser.frequencyBinCount);
        let detectedLevel = 0;

        const sample = () => {
            analyser.getByteFrequencyData(data);
            detectedLevel = Math.max(detectedLevel, ...data);
            if (detectedLevel > 8) {
                setStatus("Mikrofon ovozni qabul qilyapti ✓", "success");
            }
        };
        const interval = setInterval(sample, 200);

        setTimeout(() => {
            clearInterval(interval);
            if (detectedLevel <= 8) {
                setStatus("Mikrofon ovozni qabul qilmadi. Windows va brauzer qurilmasini tekshiring", "error");
                stageInRunMistake = true;
                showRecoveryButtons();
            }
            micTestStream.getTracks().forEach((track) => track.stop());
            micTestStream = null;
            audioContext.close();
        }, 5000);
    } catch (error) {
        const messages = {
            NotAllowedError: "Mikrofon ruxsati berilmagan. Brauzer sozlamalarida Mikrofonni yoqing.",
            NotFoundError: "Mikrofon topilmadi. Telefon mikrofonini tekshiring.",
            NotReadableError: "Mikrofon band. Qo‘ng‘iroq, ovoz yozish, diktafon va boshqa mikrofon ishlatadigan dasturlarni yopib, qayta urinib ko‘ring.",
            SecurityError: "HTTPS yoki localhost orqali oching."
        };
        setStatus(messages[error.name] || `Mikrofon xatosi: ${error.name}`, "error");
        showRecoveryButtons();
    }
}

function goToNextWord() {
    if (wordIndex < stages[state.activeStage].length - 1) {
        wordIndex++;
        renderWord();
    } else {
        finishStage();
    }
}

function finishStage() {
    const stageIndex = state.activeStage;
    const alreadyCompleted = state.completedStages.includes(stageIndex);
    if (!stageInRunMistake && !alreadyCompleted) {
        state.balance += 5000;
        state.earningRuns += 1;
        if (!state.completedStages.includes(stageIndex)) state.completedStages.push(stageIndex);
        saveState();
        renderAll();
        showResult(
            "🎉",
            "Mukammal urinish!",
            `20 ta so‘zni bitta urinishda aytdingiz. Qutichaga 5 000 so‘m qo‘shildi.`,
            true
        );
    } else {
        if (!state.completedStages.includes(stageIndex)) state.completedStages.push(stageIndex);
        saveState();
        renderAll();
        const message = alreadyCompleted
            ? "Bu bosqich oldin o‘tilgan. Mashqda pul berilmaydi."
            : "Mashq qilindingiz, ammo xato bo‘lgan urinish uchun pul berilmadi.";
        showResult("📘", "Bosqich yakunlandi", message, false);
    }
}

function showResult(icon, title, text, earned) {
    $("#resultIcon").textContent = icon;
    $("#resultTitle").textContent = title;
    $("#resultText").textContent = text;
    $("#resultButton").textContent = earned ? "Keyingi bosqich" : "Xarita bo‘yicha mashq";
    $("#resultModal").showModal();
}

function renderWords() {
    const stageIndex = Number(wordStageSelect.value);
    const list = $("#wordList");
    list.innerHTML = "";
    stages[stageIndex].forEach(([uzbek, russian], index) => {
        const row = document.createElement("article");
        row.className = "word-row";
        row.innerHTML = `
            <span class="word-number">${index + 1}</span>
            <div><strong>${uzbek}</strong><span>${russian}</span></div>
            <button class="mini-sound" type="button" aria-label="${russian} ni tinglash">🔊</button>
        `;
        row.querySelector("button").addEventListener("click", () => {
            speakRussianText(russian);
        });
        list.appendChild(row);
    });
}

function renderWallet() {
    $("#sidebarBalance").textContent = formatMoney(state.balance);
    $("#walletBalance").textContent = formatMoney(state.balance);
    $("#walletProgress").style.width = `${Math.min((state.balance / 50000) * 100, 100)}%`;
    $("#completedStages").textContent = state.completedStages.length;
    $("#learnedWords").textContent = state.learned.length;
    $("#earningRuns").textContent = state.earningRuns;

    if (state.balance >= 50000) {
        $("#walletHint").textContent = "Kartaga o‘tkazishga tayyor";
    } else {
        $("#walletHint").textContent = `${formatMoney(50000 - state.balance)} qoldi — 50 000 so‘mgacha`;
    }
}

function switchView(viewName) {
    document.querySelectorAll(".nav-item").forEach((item) => {
        item.classList.toggle("active", item.dataset.view === viewName);
    });
    document.querySelectorAll(".view").forEach((view) => view.classList.remove("active"));
    $(`#${viewName}View`).classList.add("active");
    const titles = { game: "So‘zlarni ayting", words: "So‘zlar lug‘ati", wallet: "Mening quticham" };
    $("#pageTitle").textContent = titles[viewName];
    if (viewName === "words") renderWords();
    if (viewName === "wallet") renderWallet();
}

function renderAll() {
    renderStages();
    renderWord();
    renderWallet();
}

function requestWithdrawal() {
    if (state.activeStage < 2) {
        showToast("Kartaga o‘tkazish 3-bosqichdan keyin ochiladi");
        return;
    }
    if (state.balance < 50000) {
        showToast("Kartaga o‘tkazish uchun kamida 50 000 so‘m kerak");
        return;
    }
    if (!state.registered) {
        $("#registrationModal").showModal();
        showToast("Avval karta ma’lumotlarini kiriting");
        return;
    }
    showToast(`Demo: ${formatMoney(state.balance)} to‘lovga tayyor. Real to‘lov uchun backend ulanmagan.`);
}

document.querySelectorAll(".nav-item").forEach((button) => {
    button.addEventListener("click", () => switchView(button.dataset.view));
});
$("#micButton").addEventListener("click", () => {
    gameStarted = true;
    startListening();
});
$("#micTestButton").addEventListener("click", testMicrophone);
$("#listenButton").addEventListener("click", speakRussian);
$("#revealButton").addEventListener("click", revealAnswer);
$("#correctButton").addEventListener("click", handleCorrect);
$("#withdrawButton").addEventListener("click", requestWithdrawal);
$("#soundToggle").addEventListener("click", () => {
    state.sound = !state.sound;
    $("#soundIcon").textContent = state.sound ? "🔊" : "🔇";
    saveState();
});
$("#wordStageSelect").addEventListener("change", renderWords);

$("#registrationForm").addEventListener("submit", (event) => {
    event.preventDefault();
    const name = $("#fullName").value.trim();
    const digits = $("#cardNumber").value.replace(/\D/g, "");
    if (digits.length < 16) {
        showToast("16 raqamli karta raqamini kiriting");
        return;
    }
    state.registered = true;
    state.name = name;
    state.cardLast4 = digits.slice(-4);
    saveState();
    $("#registrationModal").close();
    showToast(`Ro‘yxatdan o‘tildi: **** ${state.cardLast4}`);
});

$("#cardNumber").addEventListener("input", (event) => {
    const digits = event.target.value.replace(/\D/g, "").slice(0, 16);
    event.target.value = digits.replace(/(\d{4})(?=\d)/g, "$1 ");
});

$("#resultButton").addEventListener("click", () => {
    $("#resultModal").close();
    if (state.activeStage < stages.length - 1) {
        openStage(state.activeStage + 1);
    } else {
        wordIndex = 0;
        stageInRunMistake = false;
        renderWord();
    }
});

$("#soundIcon").textContent = state.sound ? "🔊" : "🔇";
renderAll();
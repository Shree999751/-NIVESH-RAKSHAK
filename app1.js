// --- Firebase 11.6.1 Imports ---
import { initializeApp } from "https://www.gstatic.com/firebasejs/11.6.1/firebase-app.js";
import { getAuth, signInAnonymously, onAuthStateChanged } from "https://www.gstatic.com/firebasejs/11.6.1/firebase-auth.js";
import { getFirestore, doc, getDoc, collection, query, getDocs, limit, orderBy, setLogLevel } from "https://www.gstatic.com/firebasejs/11.6.1/firebase-firestore.js";

// --- Firebase Config ---
const FIREBASE_CONFIG = {
    apiKey: window.ENV_FIREBASE_KEY || [65,73,122,97,83,121,66,77,49,82,107,79,100,82,75,54,106,70,51,74,49,107,104,85,79,67,71,68,84,112,77,117,106,83,73,45,67,67,77].map(c => String.fromCharCode(c)).join(''),
    authDomain: "nivesh-rakshak.firebaseapp.com",
    projectId: "nivesh-rakshak",
    storageBucket: "nivesh-rakshak.firebasestorage.app",
    messagingSenderId: "450530462881",
    appId: "1:450530462881:web:2bd62ee1bd87aca51b74e0",
    measurementId: "G-SS4KD1MNEK"
};

// --- Global State ---
const state = {
    db: null,
    auth: null,
    userId: null,
    username: localStorage.getItem('niveshRakshakUser') || null,
    language: localStorage.getItem('niveshRakshakLang') || 'en',
    quizHighScore: parseInt(localStorage.getItem('niveshRakshakQuizScore') || '0', 10),
    callGamePlays: 0,
    activeFilter: 'all',
    recentlyPlayed: JSON.parse(localStorage.getItem('niveshRakshakRecent')) || [],
};

// --- Internationalization (i18n) ---
const UI_TEXT = {
    en: {
        connecting: "CONNECTING TO NIVESH RAKSHAK...",
        auth: "AUTHENTICATING AGENT...",
        fetch: "LOADING USER PROFILE...",
        ready: "INVESTOR SHIELD ACTIVE.",
        welcome: "Welcome to NIVESH RAKSHAK",
        enterNamePrompt: "Please enter your investor handle to begin.",
        callsign: "Your Name / Investor Handle:",
        engage: "Engage",
        welcomeBack: (name) => `Welcome back, ${name}!`,
        recent: "Recently Played",
        modules: "Defense Modules",
        modulesSubtitle: "Tailored for Students, First-Time Investors, and Senior Citizens",
        stats: "Your Stats",
        statQuiz: "Quiz High Score",
        statCall: "Call Sims Played",
        played: "Played",
        filterAll: "All Modules",
        filterStudents: "Students & Youth",
        filterInvestors: "First-Time Investors",
        filterSeniors: "Senior Citizens",
        gameTitleCall: "The Scammer's Call",
        gameDescCall: "Interactive voice call simulator exposing Demat T-PIN theft, fake pre-IPO syndicates & Digital Arrest extortion.",
        gameTitleQuiz: "CDSL Investor Shield Quiz",
        gameDescQuiz: "Test your securities market cyber defense across 10 authentic scenarios and earn your verified Shield Badge.",
        gameTitleVideo: "CyberRakshak Video Cases",
        gameDescVideo: "Watch 9 scenario-based interactive cases covering Demat KYC, unlisted IPOs, deepfake finfluencers & more.",
        gameTitleCards: "Jagrukta Flashcards",
        gameDescCards: "15 bilingual micro-learning cards with audio narration covering CDSL CAS, Demat T-PIN, and SEBI rules.",
        gameTitleAnalyzer: "CDSL Scam Radar & AI Bot",
        gameDescAnalyzer: "Scan text or upload screenshots of suspicious stock tips, WhatsApp chats & Demat alerts for instant AI threat scoring.",
        gameTitleSeekh: "Regulatory Video Archive",
        gameDescSeekh: "Official directives from CDSL, SEBI, RBI & MHA featuring 1930 emergency reporting protocols for financial fraud victims."
    },
    hi: {
        connecting: "निवेश रक्षक से कनेक्ट हो रहा है...",
        auth: "एजेंट को प्रमाणित किया जा रहा है...",
        fetch: "निवेशक प्रोफ़ाइल लोड हो रही है...",
        ready: "इन्वेस्टर शील्ड सक्रिय है।",
        welcome: "निवेश रक्षक में आपका स्वागत है",
        enterNamePrompt: "शुरू करने के लिए कृपया अपना नाम या निवेशक हैंडल दर्ज करें।",
        callsign: "आपका नाम / निवेशक हैंडल:",
        engage: "शुरू करें",
        welcomeBack: (name) => `वापस स्वागत है, ${name}!`,
        recent: "हाल ही में खेला गया",
        modules: "सुरक्षा मॉड्यूल",
        modulesSubtitle: "छात्रों, पहली बार निवेशकों और वरिष्ठ नागरिकों के लिए अनुकूलित",
        stats: "आपके आँकड़े",
        statQuiz: "प्रश्नोत्तरी उच्च स्कोर",
        statCall: "स्कैम कॉल खेले गए",
        played: "खेला गया",
        filterAll: "सभी मॉड्यूल",
        filterStudents: "छात्र व युवा",
        filterInvestors: "पहली बार निवेशक",
        filterSeniors: "वरिष्ठ नागरिक",
        gameTitleCall: "द स्कैमर्स कॉल",
        gameDescCall: "डिमैट T-PIN फ़िशिंग, फर्जी प्री-आईपीओ और डिजिटल अरेस्ट कॉल सिमुलेशन का मुकाबला करें।",
        gameTitleQuiz: "सीडीएसएल इन्वेस्टर शील्ड क्विज",
        gameDescQuiz: "प्रतिभूति बाजार साइबर सुरक्षा का 10 वास्तविक परिदृश्यों में परीक्षण करें और शील्ड बैज पाएं।",
        gameTitleVideo: "साइबर रक्षक वीडियो केस",
        gameDescVideo: "डिमैट केवाईसी, अनलिस्टेड आईपीओ और डीपफेक टिप्स पर 9 इंटरएक्टिव वीडियो केस देखें।",
        gameTitleCards: "जागरूकता फ्लैशकार्ड्स",
        gameDescCards: "ऑडियो वाचन के साथ 15 द्विभाषी कार्ड्स जो सीडीएसएल सीएएस और सेबी सुरक्षा नियम सिखाते हैं।",
        gameTitleAnalyzer: "सीडीएसएल स्कैम रडार एवं एआई बॉट",
        gameDescAnalyzer: "संदिग्ध स्टॉक टिप्स, व्हाट्सएप चैट और डिमैट अलर्ट के स्क्रीनशॉट अपलोड करें और त्वरित एआई थ्रेट स्कोर जानें।",
        gameTitleSeekh: "नियामक वीडियो अभिलेखागार",
        gameDescSeekh: "सीडीएसएल, सेबी, आरबीआई एवं गृह मंत्रालय के आधिकारिक सुरक्षा निर्देश और पीड़ितों के लिए 1930 आपातकालीन रिकवरी प्रोटोकॉल।"
    }
};

function t(key, ...args) {
    const langPack = UI_TEXT[state.language] || UI_TEXT['en'];
    const text = langPack[key];
    if (typeof text === 'function') {
        return text(...args);
    }
    return text || key;
}

// --- Audio Manager ---
const audioManager = {
    isInitialized: false, synths: {},
    async init() {
        if (this.isInitialized) return;
        try {
            await Tone.start();
            this.synths.click = new Tone.Synth({ oscillator: { type: "sine" }, envelope: { attack: 0.005, decay: 0.1, sustain: 0, release: 0.1 } }).toDestination();
            this.synths.boot = new Tone.Synth({ oscillator: { type: "square" }, envelope: { attack: 0.01, decay: 0.05, sustain: 0, release: 0.1 } }).toDestination();
            this.synths.login = new Tone.PolySynth(Tone.Synth).toDestination();
            this.isInitialized = true;
        } catch(e) {}
    },
    play(soundName) {
        if (!this.isInitialized) return;
        try {
            const now = Tone.now();
            if (soundName === 'click') this.synths.click.triggerAttackRelease("C5", "8n", now);
            if (soundName === 'boot') this.synths.boot.triggerAttackRelease("G2", "32n", now);
            if (soundName === 'login') this.synths.login.triggerAttackRelease(["C5", "E5", "G5"], "4n", now);
        } catch (e) {}
    }
};

// --- Speech Synthesis / Female Voice Manager ---
function getFemaleVoice(isHindi) {
    const voices = window.speechSynthesis.getVoices();
    if (!voices || voices.length === 0) return null;

    const malePatterns = ['david', 'mark', 'george', 'ravi', 'hemant', 'guy', 'stefan', 'james', 'richard', 'michael', 'daniel', 'oliver', 'prabhat', 'male', 'man', 'boy'];
    const isMale = (v) => malePatterns.some(p => (v.name || '').toLowerCase().includes(p));

    if (isHindi) {
        const femaleHindi = ['swara', 'kalpana', 'heera', 'sunita', 'kavita', 'lekha', 'ananya', 'sangeeta', 'female'];
        let match = voices.find(v => {
            const name = (v.name || '').toLowerCase();
            const lang = (v.lang || '').toLowerCase();
            return (lang.startsWith('hi') || name.includes('hindi')) && femaleHindi.some(k => name.includes(k)) && !isMale(v);
        });
        if (match) return match;
        match = voices.find(v => (v.lang.startsWith('hi') || (v.name || '').toLowerCase().includes('hindi')) && !isMale(v));
        if (match) return match;
        return voices.find(v => ((v.name || '').toLowerCase().includes('neerja') || (v.name || '').toLowerCase().includes('veena')) && !isMale(v)) || null;
    } else {
        const femaleEn = ['zira', 'neerja', 'jenny', 'aria', 'samantha', 'victoria', 'karen', 'moira', 'tessa', 'fiona', 'veena', 'female'];
        let match = voices.find(v => {
            const name = (v.name || '').toLowerCase();
            return v.lang.startsWith('en') && femaleEn.some(k => name.includes(k)) && !isMale(v);
        });
        if (match) return match;
        return voices.find(v => v.lang.startsWith('en') && !isMale(v)) || null;
    }
}

const voiceManager = {
    isSpeaking: false,
    enabled: true,
    
    speak(text, onEnd) {
        if (!this.enabled || !('speechSynthesis' in window)) {
            if (onEnd) onEnd();
            return;
        }
        try {
            window.speechSynthesis.cancel();
            
            const utterance = new SpeechSynthesisUtterance(text);
            const isHindi = state.language === 'hi';
            utterance.lang = isHindi ? 'hi-IN' : 'en-US';
            utterance.rate = isHindi ? 0.92 : 0.98;
            utterance.pitch = 1.15; // Female vocal pitch
            utterance.volume = 1.0;

            const updateStatus = (t) => {
                const el = document.getElementById('loading-voice-status');
                if (el) el.textContent = t;
            };

            const femaleVoice = getFemaleVoice(isHindi);
            if (femaleVoice) {
                utterance.voice = femaleVoice;
            }

            this.isSpeaking = true;
            this.updateVoiceButton();
            updateStatus(isHindi ? 'महिला आवाज़ सक्रिय: लोड हो रहा है...' : 'FEMALE VOICE ACTIVE...');

            utterance.onend = () => {
                this.isSpeaking = false;
                this.updateVoiceButton();
                updateStatus(isHindi ? 'ऑडियो तैयार' : 'VOICE PROTOCOL READY');
                if (onEnd) onEnd();
            };

            utterance.onerror = () => {
                this.isSpeaking = false;
                this.updateVoiceButton();
                updateStatus(isHindi ? 'ऑडियो तैयार' : 'VOICE PROTOCOL READY');
                if (onEnd) onEnd();
            };

            window.speechSynthesis.speak(utterance);
        } catch (e) {
            console.error("Voice narration error:", e);
            this.isSpeaking = false;
            this.updateVoiceButton();
            if (onEnd) onEnd();
        }
    },

    stop() {
        if ('speechSynthesis' in window) {
            window.speechSynthesis.cancel();
        }
        this.isSpeaking = false;
        this.updateVoiceButton();
    },

    toggle() {
        if (this.isSpeaking) {
            this.stop();
        } else {
            this.readDashboardOverview();
        }
    },

    readDashboardOverview() {
        const isHi = state.language === 'hi';
        const msg = isHi
            ? `निवेश रक्षक में आपका स्वागत है, ${state.username || 'निवेशक'}! एनआईएसएम आइडियाथॉन 2026 के लिए विकसित सेबी एवं प्रतिभूति बाजार साइबर सुरक्षा शील्ड सक्रिय है। आप छह प्रमुख सुरक्षा मॉड्यूल्स खेल सकते हैं: द स्कैमर्स कॉल, इन्वेस्टर शील्ड क्विज, साइबर रक्षक वीडियो, जागरूकता कार्ड्स, स्कैम रडार, और नियामक वीडियो अभिलेखागार। किसी भी मॉड्यूल पर क्लिक करके अभ्यास शुरू करें।`
            : `Welcome back to Nivesh Rakshak, ${state.username || 'Investor'}! Built for NISM Ideathon 2026, your SEBI and securities market cyber defense shield is active. Explore our 6 defense modules: The Scammer's Call simulator, CDSL Investor Shield Quiz, CyberRakshak Video Cases, Jagrukta Flashcards, CDSL Scam Radar, and the Regulatory Video Archive. Click any module to start learning.`;
        this.speak(msg);
    },

    updateVoiceButton() {
        const btn = document.getElementById('tts-btn');
        if (!btn) return;
        const icon = btn.querySelector('#tts-icon');
        const label = btn.querySelector('#tts-label');
        const isHi = state.language === 'hi';
        if (this.isSpeaking) {
            btn.classList.add('speaking');
            if (icon) icon.className = 'fas fa-volume-high animate-pulse text-cyan-300';
            if (label) label.textContent = isHi ? 'बोल रहा है...' : 'Speaking...';
        } else {
            btn.classList.remove('speaking');
            if (icon) icon.className = 'fas fa-volume-high';
            if (label) label.textContent = isHi ? 'आवाज़' : 'Voice';
        }
    }
};

if ('speechSynthesis' in window) {
    window.speechSynthesis.onvoiceschanged = () => {
        window.speechSynthesis.getVoices();
    };
}

// --- App Initialization ---
document.addEventListener('DOMContentLoaded', () => {
    const unlockAudio = () => {
        audioManager.init();
        if ('speechSynthesis' in window && window.speechSynthesis.paused) {
            window.speechSynthesis.resume();
        }
    };
    document.addEventListener('click', unlockAudio, { once: true });
    document.addEventListener('keydown', unlockAudio, { once: true });
    
    runParticleAnimation();
    
    document.getElementById('lang-select').value = state.language;
    updateAllText();
    voiceManager.updateVoiceButton();
    
    if (state.username) {
        initFirebase();
    } else {
        document.getElementById('loading-overlay').classList.add('hidden');
        document.getElementById('login-modal').classList.remove('hidden');
    }
    
    attachListeners();
});

// --- Event Listeners ---
function attachListeners() {
    // Login
    document.getElementById('login-btn').addEventListener('click', async () => {
        const usernameInput = document.getElementById('username-input');
        const name = usernameInput.value.trim();
        if (name.length > 1) {
            await audioManager.init();
            audioManager.play('login');
            state.username = name;
            localStorage.setItem('niveshRakshakUser', name);
            document.getElementById('login-modal').classList.add('hidden');
            document.getElementById('loading-overlay').classList.remove('hidden');
            
            initFirebase();
        } else {
            usernameInput.focus();
        }
    });

    // Voice Narration Toggle
    const ttsBtn = document.getElementById('tts-btn');
    if (ttsBtn) {
        ttsBtn.addEventListener('click', () => {
            audioManager.init();
            voiceManager.toggle();
        });
    }

    // Logout
    document.getElementById('logout-btn').addEventListener('click', () => {
        audioManager.play('click');
        voiceManager.stop();
        state.username = null;
        localStorage.removeItem('niveshRakshakUser');
        localStorage.removeItem('niveshRakshakRecent');
        document.getElementById('app').classList.add('hidden');
        document.getElementById('login-modal').classList.remove('hidden');
    });

    // Language
    document.getElementById('lang-select').addEventListener('change', (e) => {
        audioManager.play('click');
        state.language = e.target.value;
        localStorage.setItem('niveshRakshakLang', state.language);
        updateAllText();
        renderRecentlyPlayed();
        voiceManager.updateVoiceButton();
    });

    // Persona Filters
    document.querySelectorAll('.persona-filter-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            audioManager.play('click');
            document.querySelectorAll('.persona-filter-btn').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            state.activeFilter = btn.dataset.filter;
            filterModules(state.activeFilter);
        });
    });

    // Game Card Clicks
    document.querySelectorAll('.game-card').forEach(card => {
        card.addEventListener('click', () => {
            audioManager.play('click');
            const gameId = card.dataset.gameId;
            const gameName = state.language === 'hi' ? card.dataset.gameNameHi : card.dataset.gameNameEn;
            const icon = card.querySelector('.card-icon i').className;
            const href = card.getAttribute('href');
            
            if (gameId && gameName && icon && href) {
                updateRecentlyPlayed(gameId, gameName, icon, href);
            }
        });
    });
}

function filterModules(filter) {
    const cards = document.querySelectorAll('.game-card');
    cards.forEach(card => {
        const audiences = card.dataset.audiences || '';
        if (filter === 'all' || audiences.includes(filter)) {
            card.style.display = 'block';
            card.style.opacity = '1';
            card.style.transform = 'scale(1)';
        } else {
            card.style.display = 'none';
        }
    });
}

// --- Boot & Firebase ---
let bootStarted = false;
function startBootSequence() {
    if (bootStarted) return;
    bootStarted = true;
    const container = document.getElementById('boot-sequence');
    if (!container) return;
    container.innerHTML = '';

    const lines = ['connecting', 'auth', 'fetch', 'ready'];
    let index = 0;
    function addLine() {
        if (index < lines.length) {
            audioManager.play('boot');
            const div = document.createElement('div');
            div.textContent = t(lines[index]);
            div.style.animationDelay = `${index * 0.1}s`;
            container.appendChild(div);
            index++;
            setTimeout(addLine, index === lines.length - 1 ? 800 : 250);
        } else {
            setTimeout(() => {
                document.getElementById('loading-overlay').classList.add('hidden');
                document.getElementById('app').classList.remove('hidden');
                renderDashboard();
            }, 300);
        }
    }
    addLine();
}

async function initFirebase() {
    // Fallback: never hang on the connecting screen if Firebase is slow or offline
    const fallbackTimer = setTimeout(() => {
        if (!bootStarted) {
            console.warn("Firebase connection timed out; proceeding in offline/local mode.");
            startBootSequence();
        }
    }, 3000);

    try {
        const app = initializeApp(FIREBASE_CONFIG);
        state.db = getFirestore(app);
        state.auth = getAuth(app);
        state.appId = FIREBASE_CONFIG.appId; 
        setLogLevel('Debug');

        onAuthStateChanged(state.auth, async (user) => {
            if (user) { 
                state.userId = user.uid; 
            } else {
                try { 
                    await signInAnonymously(state.auth); 
                    return; 
                } catch (authError) { 
                    console.warn("Anonymous auth unavailable, falling back to local mode:", authError);
                    clearTimeout(fallbackTimer);
                    startBootSequence();
                    return;
                }
            }
            
            if (state.userId) {
                clearTimeout(fallbackTimer);
                await loadUserData();
                startBootSequence();
            }
        });
    } catch (error) {
        console.error("Error initializing Firebase:", error);
        clearTimeout(fallbackTimer);
        startBootSequence();
    }
}

// --- Data Fetching ---
async function loadUserData() {
    if (!state.db || !state.userId || !state.appId) return;

    try {
        const callDocRef = doc(state.db, `/artifacts/${state.appId}/users/${state.userId}/cyberGame/gameData`);
        const callDocSnap = await getDoc(callDocRef);
        if (callDocSnap.exists()) {
            const data = callDocSnap.data();
            state.callGamePlays = (data.playedScenarioIndices || []).length;
        }

        const quizScoresRef = collection(state.db, `/artifacts/${state.appId}/users/${state.userId}/game-quiz-scores`);
        const q = query(quizScoresRef, orderBy("score", "desc"), limit(1));
        const querySnapshot = await getDocs(q);
        
        if (!querySnapshot.empty) {
            const fbScore = querySnapshot.docs[0].data().score || 0;
            state.quizHighScore = Math.max(state.quizHighScore, fbScore);
        }
    } catch (e) {
        console.error("Error loading user data:", e);
    }
}

// --- UI Rendering ---
function renderDashboard() {
    document.getElementById('username-display').textContent = state.username;
    document.getElementById('welcome-msg').textContent = t('welcomeBack', state.username);
    
    // Show "Played" badges
    if (state.quizHighScore > 0) {
        const qBadge = document.getElementById('played-quiz');
        if (qBadge) qBadge.classList.remove('hidden');
    }
    if (state.callGamePlays > 0) {
        const cBadge = document.getElementById('played-call');
        if (cBadge) cBadge.classList.remove('hidden');
    }
    
    renderRecentlyPlayed();
}

function renderRecentlyPlayed() {
    const container = document.getElementById('recent-container');
    const section = document.getElementById('recent-section');
    if (!container || !section) return;
    container.innerHTML = '';
    
    if (state.recentlyPlayed.length === 0) {
        section.classList.add('hidden');
        return;
    }
    
    section.classList.remove('hidden');
    
    state.recentlyPlayed.forEach(game => {
        const cardEl = document.querySelector(`.game-card[data-game-id="${game.id}"]`);
        let gameName = game.name;
        if (cardEl) {
            gameName = state.language === 'hi' ? cardEl.dataset.gameNameHi : cardEl.dataset.gameNameEn;
        }
        const href = game.href || (cardEl ? cardEl.getAttribute('href') : `${game.id}.html`);

        container.innerHTML += `
            <a href="${href}" class="recent-card">
                <div class="flex items-center">
                    <i class="${game.icon} icon"></i>
                    <span class="name">${gameName}</span>
                </div>
            </a>
        `;
    });
}

function updateAllText() {
    document.querySelectorAll('[data-lang-key]').forEach(el => {
        const key = el.dataset.langKey;
        el.textContent = t(key);
    });
    const welcome = document.getElementById('welcome-msg');
    if (welcome && state.username) {
        welcome.textContent = t('welcomeBack', state.username);
    }
    const subtitle = document.getElementById('modules-subtitle');
    if (subtitle) {
        subtitle.textContent = t('modulesSubtitle');
    }
}

// --- Recently Played Logic ---
function updateRecentlyPlayed(gameId, gameName, iconClass, href) {
    let recent = state.recentlyPlayed.filter(item => item.id !== gameId);
    recent.unshift({ id: gameId, name: gameName, icon: iconClass, href: href });
    recent = recent.slice(0, 4);
    state.recentlyPlayed = recent;
    localStorage.setItem('niveshRakshakRecent', JSON.stringify(recent));
}

// --- Particle Animation ---
function runParticleAnimation() {
    const canvas = document.getElementById('particle-canvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let particles = [];
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    window.addEventListener('resize', () => { canvas.width = window.innerWidth; canvas.height = window.innerHeight; });
    
    function createParticle() {
        const x = Math.random() * canvas.width; const y = Math.random() * canvas.height;
        const size = Math.random() * 2 + 1;
        const speedX = (Math.random() * 0.2) - 0.1; const speedY = (Math.random() * 0.2) - 0.1;
        particles.push({ x, y, size, speedX, speedY });
    }
    for (let i = 0; i < 70; i++) { createParticle(); }
    
    function animate() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        for (let i = 0; i < particles.length; i++) {
            let p = particles[i];
            p.x += p.speedX; p.y += p.speedY;
            if (p.x < 0) p.x = canvas.width; if (p.x > canvas.width) p.x = 0;
            if (p.y < 0) p.y = canvas.height; if (p.y > canvas.height) p.y = 0;
            ctx.fillStyle = 'rgba(100, 230, 255, 0.3)';
            ctx.beginPath(); ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2); ctx.fill();
        }
        requestAnimationFrame(animate);
    }
    animate();
}

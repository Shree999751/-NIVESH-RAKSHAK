// Game state
const gameState = {
    currentScreen: 'home',
    cards: [],
    seenCards: 0,
    currentCardIndex: -1,
    quizCards: [],
    isQuizActive: false,
    isGameCompleted: false,
    isSpeaking: false,
    usedQuizCards: [],
    // Track which cards have been seen to prevent double-counting
    seenCardIndices: new Set(),
    // 15 Comprehensive Questions targeting Securities Market Literacy, CDSL Depository Awareness, and Investor Cyber Safety
    facts: [
        // 1. CDSL Depository Role
        {
            text: "CDSL भारत का प्रमुख डिपाजिटरी है जो आपके शेयर्स और सिक्योरिटीज को इलेक्ट्रॉनिक रूप से सुरक्षित लॉकर (Demat) में रखता है। ब्रोकर केवल माध्यम है, आपके शेयर CDSL के पास सुरक्षित रहते हैं।",
            quiz: {
                question: "CDSL का मुख्य कार्य क्या है?",
                options: ["शेयर्स को इलेक्ट्रॉनिक रूप में सुरक्षित रखना", "लोन देना", "क्रिप्टो बेचना", "सिर्फ मोबाइल रिचार्ज करना"],
                correct: 0
            }
        },
        // 2. Demat T-PIN Secrecy
        {
            text: "Demat T-PIN एक 6-अंकों का गुप्त कोड है जो आपके शेयर्स बेचने या ट्रांसफर करने के लिए CDSL द्वारा मांगा जाता है। यह कोड कभी भी किसी ब्रोकर, एडवाइजर या कॉलर से शेयर न करें।",
            quiz: {
                question: "Demat T-PIN किसके साथ साझा करना चाहिए?",
                options: ["किसी के साथ नहीं (बिल्कुल गुप्त रखें)", "व्हाट्सएप एडवाइजर के साथ", "फोन पर बैंक मैनेजर के साथ", "सोशल मीडिया पर"],
                correct: 0
            }
        },
        // 3. Consolidated Account Statement (CAS)
        {
            text: "CDSL हर महीने आपको CAS (Consolidated Account Statement) ईमेल करता है। इससे आप अपने सभी डीमैट खातों, म्यूचुअल फंड्स और बॉन्ड्स की सही होल्डिंग्स खुद वेरीफाई कर सकते हैं।",
            quiz: {
                question: "CDSL द्वारा भेजा जाने वाला CAS क्या है?",
                options: ["सभी निवेशों का आधिकारिक विवरण", "एक लोन नोटिस", "एक स्पैम ईमेल", "ट्रेडिंग बिल"],
                correct: 0
            }
        },
        // 4. Power of Compounding & SIP for Students
        {
            text: "छात्र और युवा निवेशक कम उम्र से छोटी राशि (जैसे ₹500/माह) की SIP शुरू करके चक्रवृद्धि ब्याज (Compounding) से लंबी अवधि में बड़ा वेल्थ फंड बना सकते हैं। जल्द शुरुआत करना ही सबसे बड़ी बढ़त है।",
            quiz: {
                question: "छोटी उम्र में नियमित SIP का सबसे बड़ा लाभ क्या है?",
                options: ["कंपाउंडिंग (चक्रवृद्धि) का लंबा लाभ", "तुरंत दोगुना पैसा", "बिना किसी रिसर्च के लॉटरी", "कर से पूरी छूट"],
                correct: 0
            }
        },
        // 5. Fake Telegram Tips & Pump-and-Dump
        {
            text: "टेलीग्राम या व्हाट्सएप पर '300% गारंटीड रिटर्न' का दावा करने वाले ग्रुप्स से बचें। ये 'पंप एंड डंप' फ्रॉड होते हैं जहां ऑपरेटर पेनी स्टॉक्स का भाव बढ़ाकर नए निवेशकों को फंसाते हैं।",
            quiz: {
                question: "सोशल मीडिया पर 'गारंटीड रिटर्न' का दावा करने वाले स्टॉक टिप्स के बारे में क्या सच है?",
                options: ["यह अनधिकृत और फर्जी फ्रॉड हो सकता है", "यह SEBI द्वारा प्रमाणित होता है", "यह बैंक का आधिकारिक मैसेज है", "यह तुरंत अमीर बनने का पक्का तरीका है"],
                correct: 0
            }
        },
        // 6. Senior Citizen Demat Nomination
        {
            text: "वरिष्ठ नागरिकों को अपने सभी डीमैट और बैंक खातों में नॉमिनी (वारिस) का नाम अवश्य जोड़ना चाहिए। नॉमिनेशन होने पर परिवार को बिना कानूनी झंझट के निवेश सुरक्षा मिलती है।",
            quiz: {
                question: "डीमैट खाते में नॉमिनी (Nominee) दर्ज करना क्यों आवश्यक है?",
                options: ["भविष्य में परिवार को संपत्ति का आसान हस्तांतरण सुनिश्चित करने के लिए", "टैक्स से बचने के लिए", "ज्यादा रिटर्न पाने के लिए", "खाता बंद करने के लिए"],
                correct: 0
            }
        },
        // 7. Digital Arrest Scam Defense
        {
            text: "यदि कोई व्यक्ति वीडियो कॉल पर खुद को CBI, पुलिस या SEBI अधिकारी बताकर 'डिजिटल अरेस्ट' या म्यूचुअल फंड/शेयर फ्रीज करने की धमकी दे, तो घबराएं नहीं। भारत में कोई कानूनी 'डिजिटल अरेस्ट' नहीं होता। तुरंत 1930 पर रिपोर्ट करें।",
            quiz: {
                question: "पुलिस या CBI के नाम पर वीडियो कॉल पर 'डिजिटल अरेस्ट' की धमकी आने पर क्या करें?",
                options: ["घबराएं नहीं, कॉल काटें और 1930 / cybercrime.gov.in पर रिपोर्ट करें", "तुरंत पैसे ट्रांसफर कर दें", "सारे शेयर बेच दें", "अपना पैन और ओटीपी दें"],
                correct: 0
            }
        },
        // 8. Verify SEBI Registration
        {
            text: "निवेश सलाह केवल SEBI-रजिस्टर्ड रिसर्च एनालिस्ट (RA) या इन्वेस्टमेंट एडवाइजर (RIA) से ही लें। किसी भी एडवाइजर का रजिस्ट्रेशन नंबर sebi.gov.in पर मुफ्त में सत्यापित किया जा सकता है।",
            quiz: {
                question: "किसी भी स्टॉक एडवाइजर की प्रामाणिकता की जांच कहां की जा सकती है?",
                options: ["SEBI की आधिकारिक वेबसाइट (sebi.gov.in) पर", "इंस्टाग्राम कमेंट्स में", "व्हाट्सएप ग्रुप एडमिन से", "गूगल सर्च विज्ञापनों पर"],
                correct: 0
            }
        },
        // 9. Demat vs Trading Account
        {
            text: "ट्रेडिंग अकाउंट शेयर्स को खरीदने और बेचने के लिए उपयोग होता है, जबकि डीमैट अकाउंट (CDSL) आपके खरीदे गए शेयर्स को सुरक्षित इलेक्ट्रॉनिक रूप में रखने की डिजिटल तिजोरी है।",
            quiz: {
                question: "खरीदे गए शेयर्स वास्तव में कहां सुरक्षित रखे जाते हैं?",
                options: ["डीमैट खाते में (CDSL डिपाजिटरी)", "ब्रोकर के पर्सनल बैंक में", "ट्रेडिंग ऐप के सर्वर पर केवल", "मोबाइल गैलरी में"],
                correct: 0
            }
        },
        // 10. Avoid Illegal Dabba Trading
        {
            text: "डब्बा ट्रेडिंग (Dabba Trading) बिना एक्सचेंज और डिपाजिटरी के किया जाने वाला अवैध ऑफलाइन सट्टा है। इसमें कोई निवेशक सुरक्षा नहीं होती और सारा पैसा डूबने का जोखिम रहता है।",
            quiz: {
                question: "डब्बा ट्रेडिंग (Dabba Trading) के संबंध में क्या सत्य है?",
                options: ["यह पूरी तरह से गैर-कानूनी और जोखिम भरा है", "यह CDSL का आधिकारिक ऐप है", "यह छात्रों के लिए सरकारी योजना है", "इसमें कम टैक्स लगता है"],
                correct: 0
            }
        },
        // 11. IPO Allotment & UPI Mandate Safety
        {
            text: "IPO में आवेदन करते समय केवल आधिकारिक ब्रोकर/ASBA या बैंक UPI मैंडेट का ही उपयोग करें। किसी थर्ड-पार्टी लिंक या निजी यूपीआई आईडी पर पैसे भेजने से कभी आईपीओ अलॉटमेंट नहीं मिलता।",
            quiz: {
                question: "IPO आवेदन के लिए पैसे कैसे ब्लॉक होते हैं?",
                options: ["आधिकारिक ASBA / सत्यापित UPI मैंडेट द्वारा", "एडवाइजर के पर्सनल खाते में भेजकर", "नगद देकर", "व्हाट्सएप क्यूआर कोड स्कैन करके"],
                correct: 0
            }
        },
        // 12. Phishing SMS pretending to be CDSL/Broker
        {
            text: "ब्रोकर या CDSL के नाम पर आए ऐसे एसएमएस (जैसे 'आपका खाता 24 घंटे में ब्लॉक हो जाएगा, तुरंत इस लिंक पर केवाईसी अपडेट करें') से सावधान रहें। कभी भी एसएमएस में दिए लिंक से लॉगिन न करें।",
            quiz: {
                question: "'आपका डीमैट खाता ब्लॉक होने वाला है, इस लिंक पर क्लिक करें' ऐसा संदेश आने पर क्या करें?",
                options: ["लिंक पर क्लिक न करें, सीधे आधिकारिक ब्रोकर/CDSL पोर्टल पर लॉगिन करें", "तुरंत लिंक खोलें और पासवर्ड डालें", "मैसेज को फॉरवर्ड करें", "अपना आधार कार्ड भेजें"],
                correct: 0
            }
        },
        // 13. CDSL e-Voting Rights
        {
            text: "एक शेयरधारक के रूप में आपको कंपनी के प्रमुख निर्णयों पर वोट देने का कानूनी अधिकार है। CDSL e-Voting पोर्टल के माध्यम से आप घर बैठे पारदर्शिता के साथ अपने वोट का प्रयोग कर सकते हैं।",
            quiz: {
                question: "CDSL e-Voting का क्या उद्देश्य है?",
                options: ["शेयरधारकों को कंपनी निर्णयों पर वोट देने की डिजिटल सुविधा देना", "ऑनलाइन गेमिंग", "बैंक खाता खोलना", "टैक्स भरना"],
                correct: 0
            }
        },
        // 14. Senior Citizen Physical Share Dematerialization
        {
            text: "कागजी शेयर सर्टिफिकेट खोने, फटने या चोरी होने का खतरा रहता है। वरिष्ठ नागरिक अपने पुराने भौतिक शेयर्स को CDSL डीमैट खाते में ट्रांसफर (Dematerialize) करके सुरक्षित रख सकते हैं।",
            quiz: {
                question: "पुराने कागजी शेयर सर्टिफिकेट्स को डीमैट में क्यों बदलना चाहिए?",
                options: ["सुरक्षा, आसान ट्रेडिंग और लाभांश (Dividends) सीधे बैंक में पाने के लिए", "ताकि सरकार को टैक्स न देना पड़े", "यह अनिवार्य नहीं है", "ताकि सर्टिफिकेट फ्रेम करा सकें"],
                correct: 0
            }
        },
        // 15. SEBI SCORES & 1930 Helpline
        {
            text: "यदि आपके साथ सिक्योरिटीज मार्केट में कोई धोखाधड़ी हो, तो तुरंत SEBI के आधिकारिक 'SCORES' पोर्टल (scores.sebi.gov.in) पर और वित्तीय साइबर फ्रॉड की स्थिति में राष्ट्रीय हेल्पलाइन 1930 पर शिकायत दर्ज करें।",
            quiz: {
                question: "सिक्योरिटीज मार्केट और डीमैट से जुड़ी धोखाधड़ी की आधिकारिक शिकायत कहां करें?",
                options: ["SEBI SCORES और साइबर हेल्पलाइन 1930", "सोशल मीडिया पर केवल", "किसी निजी एजेंट को पैसे देकर", "स्थानीय दुकानदार से"],
                correct: 0
            }
        }
    ]
};

// DOM Elements
const screens = {
    home: document.getElementById('home-screen'),
    card: document.getElementById('card-screen'),
    quiz: document.getElementById('quiz-screen'),
    completion: document.getElementById('completion-screen')
};

const audioElements = {
    bg: document.getElementById('bg-music'),
    click: document.getElementById('click-sound'),
    start: document.getElementById('start-sound'),
    fly: document.getElementById('fly-sound'),
    message: document.getElementById('message-sound'),
    right: document.getElementById('right-sound'),
    wrong: document.getElementById('wrong-sound'),
    ending: document.getElementById('ending-sound')
};

// Initialize the game
function initGame() {
    // Set up event listeners
    document.getElementById('start-btn').addEventListener('click', startGame);
    document.getElementById('back-to-home-btn').addEventListener('click', () => showScreen('home'));
    document.getElementById('play-again-btn').addEventListener('click', () => showScreen('home'));
    
    // Start background music
    if (audioElements.bg) {
        audioElements.bg.volume = 0.2;
    }
    
    console.log("Nivesh Rakshak Cards initialized successfully!");
}

// Switch between screens
function showScreen(screenName) {
    // Hide all screens
    Object.values(screens).forEach(screen => {
        if (screen) screen.classList.remove('active');
    });
    
    // Show the requested screen
    if (screens[screenName]) {
        screens[screenName].classList.add('active');
        gameState.currentScreen = screenName;
    }
    
    // Play appropriate sound
    if (screenName === 'card') {
        playSound('fly');
    } else if (screenName === 'quiz') {
        playSound('message');
    } else if (screenName === 'completion') {
        playSound('ending');
    }
}

// Play sound effects
function playSound(soundName) {
    if (audioElements[soundName]) {
        audioElements[soundName].currentTime = 0;
        audioElements[soundName].play().catch(e => {
            console.log(`Could not play ${soundName}:`, e);
        });
    }
}

// Listen function with Web Speech API
function listenAgain(text) {
    if ('speechSynthesis' in window) {
        speechSynthesis.cancel();
        
        const utterance = new SpeechSynthesisUtterance(text);
        utterance.lang = 'hi-IN';
        utterance.rate = 0.85;
        utterance.pitch = 1;
        utterance.volume = 1;
        
        speechSynthesis.speak(utterance);
    }
}

// Start the game
function startGame() {
    playSound('start');
    
    // Reset game state
    gameState.seenCards = 0;
    gameState.currentCardIndex = -1;
    gameState.quizCards = [];
    gameState.isQuizActive = false;
    gameState.isGameCompleted = false;
    gameState.isSpeaking = false;
    gameState.usedQuizCards = [];
    gameState.seenCardIndices = new Set();
    
    // Shuffle and select 15 cards
    const shuffledFacts = [...gameState.facts].sort(() => Math.random() - 0.5);
    gameState.cards = shuffledFacts.slice(0, 15);
    
    // Create card elements
    const cardContainer = document.getElementById('card-container');
    cardContainer.innerHTML = '';
    
    gameState.cards.forEach((card, index) => {
        const cardElement = document.createElement('div');
        cardElement.className = 'card';
        cardElement.setAttribute('data-index', index);
        
        cardElement.innerHTML = `
            <div class="card-inner">
                <div class="card-front">
                    <div class="card-shine"></div>
                    <span style="font-size: 1.25rem; font-weight: 700; color: #06b6d4;">कार्ड ${index + 1}</span>
                    <span style="font-size: 0.85rem; color: #9ca3af; margin-top: 4px;">क्लिक करके पलटें</span>
                </div>
                <div class="card-back">
                    <div class="card-shine"></div>
                    <div class="fact-text">${card.text}</div>
                    <button class="listen-btn">🔊 फिर से सुनें</button>
                </div>
            </div>
        `;
        
        // Add click event to flip card
        cardElement.addEventListener('click', function(e) {
            if (!e.target.classList.contains('listen-btn') && 
                !gameState.isQuizActive && 
                !gameState.isGameCompleted) {
                flipCard(index);
            }
        });
        
        // Add event listener for the listen button
        const listenBtn = cardElement.querySelector('.listen-btn');
        listenBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            listenAgain(card.text);
        });
        
        cardContainer.appendChild(cardElement);
    });
    
    updateProgress();
    showScreen('card');
}

// Flip a card
function flipCard(index) {
    const cardElements = document.querySelectorAll('.card');
    const cardElement = cardElements[index];
    if (!cardElement) return;
    
    if (!cardElement.classList.contains('seen') && !gameState.isQuizActive && !gameState.isGameCompleted) {
        playSound('click');
        cardElement.classList.add('flipped');
        
        setTimeout(() => {
            speakText(gameState.cards[index].text, () => {
                cardElement.classList.add('seen');
                
                if (!gameState.seenCardIndices.has(index)) {
                    gameState.seenCards++;
                    gameState.seenCardIndices.add(index);
                    updateProgress();
                    
                    gameState.quizCards.push(gameState.cards[index]);
                    
                    // Show quiz after every 5 cards
                    if (gameState.seenCards % 5 === 0 && gameState.seenCards > 0) {
                        if (!gameState.isGameCompleted) {
                            showQuiz();
                        }
                    }
                    
                    if (gameState.seenCards === gameState.cards.length) {
                        gameState.isGameCompleted = true;
                        showCompletion();
                    }
                }
            });
        }, 400);
    }
}

// Update progress display
function updateProgress() {
    const seenEl = document.getElementById('cards-seen');
    if (seenEl) seenEl.textContent = gameState.seenCards;
}

// Show quiz
function showQuiz() {
    if (gameState.isQuizActive || gameState.isGameCompleted) return;
    
    gameState.isQuizActive = true;
    
    const recentQuizCards = gameState.quizCards.slice(-5);
    const availableQuizCards = recentQuizCards.filter(card => 
        !gameState.usedQuizCards.includes(card.text)
    );
    
    let randomCard;
    if (availableQuizCards.length > 0) {
        randomCard = availableQuizCards[Math.floor(Math.random() * availableQuizCards.length)];
    } else {
        randomCard = recentQuizCards[Math.floor(Math.random() * recentQuizCards.length)];
    }
    
    gameState.usedQuizCards.push(randomCard.text);
    
    document.getElementById('quiz-question').textContent = randomCard.quiz.question;
    
    const optionsContainer = document.getElementById('quiz-options');
    optionsContainer.innerHTML = '';
    
    randomCard.quiz.options.forEach((option, index) => {
        const optionElement = document.createElement('div');
        optionElement.className = 'quiz-option';
        optionElement.textContent = `${index + 1}. ${option}`;
        optionElement.addEventListener('click', () => checkAnswer(index, randomCard.quiz.correct, optionElement));
        optionsContainer.appendChild(optionElement);
    });
    
    document.getElementById('quiz-feedback').textContent = '';
    document.getElementById('quiz-feedback').className = 'feedback';
    
    showScreen('quiz');
}

// Check quiz answer
function checkAnswer(selectedIndex, correctIndex, optionElement) {
    if (!gameState.isQuizActive) return;
    
    const feedbackElement = document.getElementById('quiz-feedback');
    
    if (selectedIndex === correctIndex) {
        playSound('right');
        optionElement.classList.add('correct');
        feedbackElement.textContent = 'वाह! बिल्कुल सही उत्तर 🌱 आप जागरूक निवेशक बन रहे हैं!';
        feedbackElement.classList.add('correct');
    } else {
        playSound('wrong');
        optionElement.classList.add('incorrect');
        
        const options = document.querySelectorAll('.quiz-option');
        if (options[correctIndex]) {
            options[correctIndex].classList.add('correct');
        }
        
        feedbackElement.textContent = 'सावधान रहिए! सिक्योरिटीज मार्केट में सतर्कता ही आपकी सुरक्षा है 💡';
        feedbackElement.classList.add('incorrect');
    }
    
    const options = document.querySelectorAll('.quiz-option');
    options.forEach(opt => {
        opt.style.pointerEvents = 'none';
    });
    
    setTimeout(() => {
        gameState.isQuizActive = false;
        if (!gameState.isGameCompleted) {
            showScreen('card');
        }
    }, 3000);
}

// Show completion screen
function showCompletion() {
    gameState.isGameCompleted = true;
    showScreen('completion');
}

// Text-to-speech function (Female Audio Only)
function speakText(text, callback) {
    if ('speechSynthesis' in window) {
        speechSynthesis.cancel();
        gameState.isSpeaking = true;
        
        const utterance = new SpeechSynthesisUtterance(text);
        utterance.lang = 'hi-IN';
        utterance.rate = 0.9;
        utterance.pitch = 1.15; // Female vocal pitch
        utterance.volume = 1;
        
        const voices = speechSynthesis.getVoices();
        if (voices && voices.length > 0) {
            const maleP = ['david', 'mark', 'george', 'ravi', 'hemant', 'guy', 'stefan', 'male', 'boy'];
            const isMale = (v) => maleP.some(p => (v.name || '').toLowerCase().includes(p));
            const fHi = ['swara', 'kalpana', 'heera', 'sunita', 'kavita', 'lekha', 'female'];
            const v = voices.find(v => (v.lang.startsWith('hi') || (v.name||'').toLowerCase().includes('hindi')) && fHi.some(k => (v.name||'').toLowerCase().includes(k)) && !isMale(v))
                   || voices.find(v => (v.lang.startsWith('hi') || (v.name||'').toLowerCase().includes('hindi')) && !isMale(v))
                   || voices.find(v => !isMale(v));
            if (v) utterance.voice = v;
        }

        utterance.onend = function() {
            gameState.isSpeaking = false;
            if (callback) callback();
        };
        
        utterance.onerror = function() {
            gameState.isSpeaking = false;
            if (callback) callback();
        };
        
        speechSynthesis.speak(utterance);
    } else {
        gameState.isSpeaking = false;
        if (callback) callback();
    }
}

// Initialize when DOM is ready
window.addEventListener('DOMContentLoaded', initGame);

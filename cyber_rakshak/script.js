// DOM Elements
let startScreen, startBtn, gameContainer, scenarioIntro, introTitle, introDescription;
let continueBtn, video, questionContainer, questionText, optionYes, optionNo;
let progressFill, progressText, homeBtn, nextBtn, prevBtn, feedbackOverlay;
let feedbackText, endScreen, restartBtn, scenarioSelect;
let playPauseBtn, stopBtn, volumeBtn, volumeSlider;

// Audio Elements
let startSound, rightSound, wrongSound, endingSound, questionSound, clickSound, messageSound;

// Game Data - Securities & Financial Cyber Awareness Scenarios
const scenarios = [
  { 
    title: "डीमैट टी-पिन व ओटीपी धोखाधड़ी", 
    video: "assets/videos/otp.mp4", 
    questionTime: 13, 
    correctAnswer: "no",
    description: "इस परिदृश्य में, कॉलर खुद को ब्रोकर या CDSL अधिकारी बताकर शेयर ट्रांसफर के लिए 6-अंकों का Demat T-PIN व ओटीपी मांग रहा है। क्या यह गोपनीय कोड साझा करना सुरक्षित है?"
  },
  { 
    title: "डिजिटल अरेस्ट एवं पोर्टफोलियो जब्ती", 
    video: "assets/videos/digital.mp4", 
    questionTime: 16, 
    correctAnswer: "no",
    description: "इस परिदृश्य में, फर्जी पुलिस/CBI अधिकारी वरिष्ठ नागरिक को डराकर अपने म्यूचुअल फंड और शेयर बेचकर पैसे 'सरकारी सुरक्षा खाते' में ट्रांसफर करने की धमकी दे रहा है। क्या ऐसे आदेश का पालन करना चाहिए?"
  },
  { 
    title: "डीमैट आधार ई-केवाईसी सत्यापन कॉल", 
    video: "assets/videos/aadhar.mp4", 
    questionTime: 13, 
    correctAnswer: "no",
    description: "इस परिदृश्य में, कॉलर दावा कर रहा है कि 24 घंटे में डीमैट खाता सस्पेंड हो जाएगा और तुरंत आधार ओटीपी शेयर करना होगा। क्या फोन कॉल पर आधार ओटीपी देना सही है?"
  },
  { 
    title: "इमरजेंसी स्टॉक इन्वेस्टमेंट कॉल", 
    video: "assets/videos/relative.mp4", 
    questionTime: 31, 
    correctAnswer: "no",
    description: "इस परिदृश्य में, कोई व्यक्ति रिश्तेदार बनकर शेयर बाजार आईपीओ या अचानक भारी घाटे से उबरने के नाम पर तुरंत यूपीआई पर पैसे मांग रहा है। क्या बिना पुष्टि किए पैसे भेजना चाहिए?"
  },
  { 
    title: "अवैध ट्रेडिंग ऐप / डब्बा ऐप घोटाला", 
    video: "assets/videos/appdownload.mp4", 
    questionTime: 14, 
    correctAnswer: "no",
    description: "इस परिदृश्य में, व्हाट्सएप लिंक से एक 'जीरो टैक्स सीक्रेट ट्रेडिंग ऐप' या AnyDesk रिमोट स्क्रीन ऐप डाउनलोड करने को कहा जा रहा है। क्या ऐसे गैर-पंजीकृत ऐप इंस्टॉल करना सुरक्षित है?"
  },
  { 
    title: "सरकारी गारंटीड रिटर्न योजना घोटाला", 
    video: "assets/videos/gov.mp4", 
    questionTime: 16, 
    correctAnswer: "no",
    description: "इस परिदृश्य में, कॉलर सरकारी योजना के नाम पर 100% गारंटीड मुनाफे वाले गैर-पंजीकृत फंड में निवेश का दावा कर रहा है। क्या बिना SEBI पंजीकरण के निवेश करना चाहिए?"
  },
  { 
    title: "फर्जी प्री-आईपीओ / लॉटरी अलॉटमेंट", 
    video: "assets/videos/lottery.mp4", 
    questionTime: 10, 
    correctAnswer: "no",
    description: "इस परिदृश्य में, आपको किसी बड़ी कंपनी का शेयर लिस्टिंग से पहले 80% छूट पर स्पेशल कोटा में मिलने का झांसा देकर निजी खाते में पैसे ट्रांसफर करने को कहा जा रहा है। क्या यह सुरक्षित है?"
  },
  { 
    title: "डीपफेक स्टॉक सिफारिश फ्रॉड", 
    video: "assets/videos/deepfake.mp4", 
    questionTime: 13.5, 
    correctAnswer: "no",
    description: "इस परिदृश्य में, किसी प्रसिद्ध उद्योगपति के फर्जी एआई डीपफेक वीडियो द्वारा पेनी स्टॉक खरीदने की सलाह दी जा रही है। क्या सोशल मीडिया वीडियो के आधार पर ट्रेड लेना चाहिए?"
  },
  { 
    title: "रोमांस एवं फर्जी विदेशी फॉरेक्स/क्रिप्टो", 
    video: "assets/videos/rel.mp4", 
    questionTime: 17.5, 
    correctAnswer: "no",
    description: "इस परिदृश्य में, सोशल मीडिया पर दोस्ती करके कोई व्यक्ति आपको अपने 'अंदरूनी प्लेटफॉर्म' के जरिए विदेशी मुद्रा ट्रेडिंग में पैसे लगाने के लिए कह रहा है। क्या इसमें निवेश करना चाहिए?"
  },
];

// Game State
let currentScenario = 0;
let pausedTime = 0;
let isAnswerSelected = false;
let isIntroActive = false;
let userPausedVideo = false;

// Play sound function
function playSound(sound) {
  if (sound) {
    sound.currentTime = 0;
    sound.play().catch(e => console.log("Audio play error:", e));
  }
}

// Initialize DOM elements
function initializeDOMElements() {
  startScreen = document.getElementById("start-screen");
  startBtn = document.getElementById("start-btn");
  gameContainer = document.getElementById("game-container");
  scenarioIntro = document.getElementById("scenario-intro");
  introTitle = document.getElementById("intro-title");
  introDescription = document.getElementById("intro-description");
  continueBtn = document.getElementById("continue-btn");
  video = document.getElementById("scenario-video");
  questionContainer = document.getElementById("question-container");
  questionText = document.getElementById("question-text");
  optionYes = document.getElementById("option-yes");
  optionNo = document.getElementById("option-no");
  progressFill = document.getElementById("progress-fill");
  progressText = document.getElementById("progress-text");
  homeBtn = document.getElementById("home-btn");
  nextBtn = document.getElementById("next-btn");
  prevBtn = document.getElementById("prev-btn");
  feedbackOverlay = document.getElementById("feedback-overlay");
  feedbackText = document.getElementById("feedback-text");
  endScreen = document.getElementById("end-screen");
  restartBtn = document.getElementById("restart-btn");
  scenarioSelect = document.getElementById("scenario-select");

  startSound = document.getElementById("start-sound");
  rightSound = document.getElementById("right-sound");
  wrongSound = document.getElementById("wrong-sound");
  endingSound = document.getElementById("ending-sound");
  questionSound = document.getElementById("question-sound");
  clickSound = document.getElementById("click-sound");
  messageSound = document.getElementById("message-sound");

  playPauseBtn = document.querySelector('.play-pause-btn');
  stopBtn = document.querySelector('.stop-btn');
  volumeBtn = document.querySelector('.volume-btn');
  volumeSlider = document.querySelector('.volume-slider');
}

// Initialize the game
function init() {
  initializeDOMElements();
  
  if (!startBtn || !gameContainer) {
    return;
  }

  startBtn.addEventListener("click", () => {
    playSound(clickSound);
    startGame();
  });
  
  continueBtn.addEventListener("click", () => {
    playSound(clickSound);
    continueToScenario();
  });
  
  optionYes.addEventListener("click", () => {
    playSound(clickSound);
    handleAnswer("yes");
  });
  
  optionNo.addEventListener("click", () => {
    playSound(clickSound);
    handleAnswer("no");
  });
  
  homeBtn.addEventListener("click", () => {
    playSound(clickSound);
    goToHome();
  });
  
  nextBtn.addEventListener("click", () => {
    playSound(clickSound);
    goToNextScenario();
  });
  
  prevBtn.addEventListener("click", () => {
    playSound(clickSound);
    goToPrevScenario();
  });
  
  restartBtn.addEventListener("click", () => {
    playSound(clickSound);
    restartGame();
  });
  
  if (scenarioSelect) {
    scenarioSelect.addEventListener("change", () => {
      playSound(clickSound);
      const newScenario = parseInt(scenarioSelect.value);
      if (newScenario !== currentScenario) {
        currentScenario = newScenario;
        showScenarioIntro();
      }
    });
  }
  
  video.addEventListener("ended", handleVideoEnd);
  video.addEventListener("play", updatePlayPauseButton);
  video.addEventListener("pause", updatePlayPauseButton);
  video.addEventListener("volumechange", updateVolumeButton);
  
  if (playPauseBtn) {
    playPauseBtn.addEventListener("click", () => {
      playSound(clickSound);
      togglePlayPause();
    });
  }
  if (stopBtn) {
    stopBtn.addEventListener("click", () => {
      playSound(clickSound);
      stopVideo();
    });
  }
  if (volumeSlider) {
    volumeSlider.addEventListener("input", setVolume);
  }
  if (volumeBtn) {
    volumeBtn.addEventListener("click", () => {
      playSound(clickSound);
      toggleMute();
    });
  }
  
  updateProgress();
  updateNavButtons();
}

function startGame() {
  if (!startScreen || !gameContainer) return;
  playSound(startSound);
  startScreen.classList.add("hidden");
  gameContainer.classList.remove("hidden");
  showScenarioIntro();
}

function showScenarioIntro() {
  const scene = scenarios[currentScenario];
  introTitle.textContent = scene.title;
  introDescription.textContent = scene.description;
  
  if (scenarioSelect) {
    scenarioSelect.value = currentScenario;
  }
  
  if (currentScenario > 0) {
    playSound(messageSound);
  }
  
  video.pause();
  video.currentTime = 0;
  video.ontimeupdate = null;
  userPausedVideo = false;
  
  scenarioIntro.style.animation = 'slideInFromTop 0.8s ease-out';
  scenarioIntro.classList.remove("hidden");
  questionContainer.classList.remove("active");
  isIntroActive = true;
  
  updateProgress();
  updateNavButtons();
  
  setTimeout(() => {
    scenarioIntro.style.animation = '';
  }, 800);
}

function continueToScenario() {
  scenarioIntro.style.animation = 'slideOutToTop 0.8s ease-in';
  
  setTimeout(() => {
    scenarioIntro.classList.add("hidden");
    isIntroActive = false;
    scenarioIntro.style.animation = '';
    
    const videoContainer = document.querySelector('.video-container');
    if (videoContainer) {
      videoContainer.style.animation = 'zoomIn 0.8s ease-out';
    }
    
    loadScenario();
    
    setTimeout(() => {
      if (videoContainer) {
        videoContainer.style.animation = '';
      }
    }, 800);
  }, 500);
}

function loadScenario() {
  const scene = scenarios[currentScenario];
  video.src = scene.video;
  video.currentTime = 0;
  userPausedVideo = false;
  
  questionContainer.classList.remove("active");
  isAnswerSelected = false;
  feedbackOverlay.style.opacity = "0";
  feedbackText.textContent = "";

  video.ontimeupdate = () => {
    if (video.currentTime >= scene.questionTime && !isAnswerSelected && !isIntroActive && !userPausedVideo) {
      pausedTime = video.currentTime;
      video.pause();
      video.ontimeupdate = null;
      showOptions();
    }
  };

  nextBtn.disabled = false;
  updateNavButtons();

  video.play().catch((error) => {
    console.log("Video autoplay blocked:", error);
    showPlayButtonOverlay();
  });
}

function showPlayButtonOverlay() {
  const videoContainer = document.querySelector('.video-container');
  if (!videoContainer) return;
  
  const playOverlay = document.createElement('div');
  playOverlay.className = 'play-overlay';
  playOverlay.innerHTML = `
    <button class="play-overlay-btn">
      <i class="fas fa-play"></i>
    </button>
  `;
  
  playOverlay.querySelector('.play-overlay-btn').onclick = () => {
    video.play();
    playOverlay.remove();
  };
  
  videoContainer.appendChild(playOverlay);
}

function showOptions() {
  questionContainer.style.animation = 'slideInFromBottom 0.6s ease-out';
  questionContainer.classList.add("active");
  playSound(questionSound);
  
  setTimeout(() => {
    questionContainer.style.animation = '';
  }, 600);
}

function handleAnswer(choice) {
  isAnswerSelected = true;
  const scene = scenarios[currentScenario];
  const correct = choice === scene.correctAnswer;

  questionContainer.style.animation = 'slideOutToBottom 0.6s ease-in';
  setTimeout(() => {
    questionContainer.classList.remove("active");
    questionContainer.style.animation = '';
  }, 500);

  if (correct) {
    playSound(rightSound);
    showFeedback(true, "शानदार निर्णय! 🎉 आपने धोखाधड़ी को समय पर पहचान लिया! 💪");
    createConfetti();
  } else {
    playSound(wrongSound);
    showFeedback(false, "सावधान! ❌ सिक्योरिटीज मार्केट में कभी भी OTP, T-PIN या अज्ञात लिंक पर भरोसा न करें!");
  }

  updateNavButtons();

  setTimeout(() => {
    video.currentTime = pausedTime;
    video.play();
    userPausedVideo = false;
  }, 4000);
}

function showFeedback(isCorrect, message) {
  feedbackText.textContent = message;
  feedbackOverlay.className = isCorrect ? 
    "feedback-overlay feedback-correct" : 
    "feedback-overlay feedback-wrong";
  
  feedbackOverlay.style.opacity = "1";
  
  setTimeout(() => {
    feedbackOverlay.style.opacity = "0";
  }, 3500);
}

function createConfetti() {
  const colors = ['#00ff00', '#00f7ff', '#0077b6', '#0ea5e9', '#0369a1', '#ffd700', '#ff6b6b', '#4ecdc4'];
  const container = document.body;
  
  for (let i = 0; i < 80; i++) {
    const confetti = document.createElement('div');
    confetti.className = 'confetti';
    confetti.style.left = Math.random() * 100 + 'vw';
    confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
    confetti.style.opacity = '1';
    confetti.style.width = Math.random() * 15 + 5 + 'px';
    confetti.style.height = Math.random() * 15 + 5 + 'px';
    confetti.style.borderRadius = Math.random() > 0.5 ? '50%' : '0';
    
    const animation = confetti.animate([
      { transform: 'translateY(0) rotate(0deg)', opacity: 1 },
      { transform: `translateY(${Math.random() * 100 + 50}vh) rotate(${Math.random() * 720}deg)`, opacity: 0 }
    ], {
      duration: Math.random() * 3000 + 2000,
      easing: 'cubic-bezier(0.1, 0.8, 0.2, 1)'
    });
    
    container.appendChild(confetti);
    
    animation.onfinish = () => {
      confetti.remove();
    };
  }
}

function handleVideoEnd() {
  const videoContainer = document.querySelector('.video-container');
  if (videoContainer) {
    videoContainer.style.animation = 'fadeOut 0.8s ease-in';
  }
  
  setTimeout(() => {
    if (currentScenario < scenarios.length - 1) {
      currentScenario++;
      showScenarioIntro();
    } else {
      endGame();
    }
  }, 800);
}

function updateProgress() {
  if (!progressFill || !progressText) return;
  const progress = ((currentScenario + 1) / scenarios.length) * 100;
  progressFill.style.width = `${progress}%`;
  progressText.textContent = `${currentScenario + 1}/${scenarios.length}`;
}

function updateNavButtons() {
  if (!nextBtn || !prevBtn) return;
  nextBtn.disabled = currentScenario >= scenarios.length - 1;
  prevBtn.disabled = currentScenario <= 0;
  
  if (currentScenario < scenarios.length - 1) {
    nextBtn.disabled = false;
  }
}

function togglePlayPause() {
  if (video.paused) {
    video.play();
    userPausedVideo = false;
  } else {
    video.pause();
    userPausedVideo = true;
  }
}

function updatePlayPauseButton() {
  if (!playPauseBtn) return;
  const icon = playPauseBtn.querySelector('i');
  if (icon) {
    icon.className = video.paused ? 'fas fa-play' : 'fas fa-pause';
  }
}

function stopVideo() {
  video.pause();
  video.currentTime = 0;
  userPausedVideo = true;
  updatePlayPauseButton();
}

function setVolume() {
  if (volumeSlider) {
    video.volume = volumeSlider.value;
    updateVolumeButton();
  }
}

function updateVolumeButton() {
  if (!volumeBtn) return;
  const icon = volumeBtn.querySelector('i');
  if (!icon) return;
  if (video.volume === 0 || video.muted) {
    icon.className = 'fas fa-volume-mute';
  } else if (video.volume < 0.5) {
    icon.className = 'fas fa-volume-down';
  } else {
    icon.className = 'fas fa-volume-up';
  }
}

function toggleMute() {
  video.muted = !video.muted;
  if (volumeSlider) {
    volumeSlider.value = video.muted ? 0 : video.volume;
  }
  updateVolumeButton();
}

function goToHome() {
  if (confirm("क्या आप वाकई मुख्य स्क्रीन पर वापस जाना चाहते हैं?")) {
    resetGame();
    gameContainer.classList.add("hidden");
    startScreen.classList.remove("hidden");
  }
}

function goToNextScenario() {
  if (currentScenario < scenarios.length - 1) {
    const videoContainer = document.querySelector('.video-container');
    if (videoContainer) {
      videoContainer.style.animation = 'slideOutToLeft 0.8s ease-in';
    }
    
    setTimeout(() => {
      currentScenario++;
      showScenarioIntro();
    }, 500);
  }
}

function goToPrevScenario() {
  if (currentScenario > 0) {
    const videoContainer = document.querySelector('.video-container');
    if (videoContainer) {
      videoContainer.style.animation = 'slideOutToRight 0.8s ease-in';
    }
    
    setTimeout(() => {
      currentScenario--;
      showScenarioIntro();
    }, 500);
  }
}

function endGame() {
  playSound(endingSound);
  gameContainer.classList.add("hidden");
  endScreen.classList.remove("hidden");
}

function restartGame() {
  resetGame();
  endScreen.classList.add("hidden");
  startScreen.classList.remove("hidden");
}

function resetGame() {
  currentScenario = 0;
  pausedTime = 0;
  isAnswerSelected = false;
  isIntroActive = false;
  userPausedVideo = false;
  
  video.pause();
  video.currentTime = 0;
  video.ontimeupdate = null;
  
  questionContainer.classList.remove("active");
  scenarioIntro.classList.add("hidden");
  feedbackOverlay.style.opacity = "0";
  feedbackText.textContent = "";
  
  updateProgress();
  updateNavButtons();
}

document.addEventListener("DOMContentLoaded", function() {
  init();
});

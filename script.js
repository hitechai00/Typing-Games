// --- DOM Elements ---
const themeToggleBtn = document.getElementById('theme-toggle');
const bestWpmDisplay = document.getElementById('best-wpm');
const logoutBtn = document.getElementById('logout-btn');
const soundToggleBtn = document.getElementById('sound-toggle');
const musicToggleBtn = document.getElementById('music-toggle');

// Settings
const languageBtns = document.querySelectorAll('.language-selection .setting-btn');
const difficultyBtns = document.querySelectorAll('.difficulty-selection .setting-btn');
const timeBtns = document.querySelectorAll('.timer-selection .setting-btn');
const difficultyGroup = document.getElementById('difficulty-group');

// Stats
const timeLeftDisplay = document.getElementById('time-left');
const wpmDisplay = document.getElementById('wpm');
const accuracyDisplay = document.getElementById('accuracy');
const errorsDisplay = document.getElementById('errors');
const charsDisplay = document.getElementById('characters');
const progressBar = document.getElementById('progress-bar');

// Typing Area
const textDisplay = document.getElementById('text-display');
const hiddenInput = document.getElementById('hidden-input');
const restartBtn = document.getElementById('restart-btn');
const virtualKeyboard = document.getElementById('virtual-keyboard');
const allKeys = document.querySelectorAll('.virtual-keyboard .key');
const keyboardHandsWrapper = document.getElementById('keyboard-hands-wrapper');
const typingHandLeft = document.getElementById('typing-hand-left');
const typingHandRight = document.getElementById('typing-hand-right');
const allFingers = document.querySelectorAll('.finger');

// Key to Finger Mapping
const keyToFingerMap = {
    // Left Hand
    'q': 'finger-left-pinky', 'a': 'finger-left-pinky', 'z': 'finger-left-pinky',
    'w': 'finger-left-ring',  's': 'finger-left-ring',  'x': 'finger-left-ring',
    'e': 'finger-left-middle','d': 'finger-left-middle','c': 'finger-left-middle',
    'r': 'finger-left-index', 't': 'finger-left-index', 'f': 'finger-left-index', 'g': 'finger-left-index', 'v': 'finger-left-index', 'b': 'finger-left-index',
    // Right Hand
    'y': 'finger-right-index', 'u': 'finger-right-index', 'h': 'finger-right-index', 'j': 'finger-right-index', 'n': 'finger-right-index', 'm': 'finger-right-index',
    'i': 'finger-right-middle','k': 'finger-right-middle',',': 'finger-right-middle',
    'o': 'finger-right-ring',  'l': 'finger-right-ring',  '.': 'finger-right-ring',
    'p': 'finger-right-pinky', ';': 'finger-right-pinky', '/': 'finger-right-pinky',
};

// Modal
const resultsModal = document.getElementById('results-modal');
const resultWpm = document.getElementById('result-wpm');
const resultAccuracy = document.getElementById('result-accuracy');
const newBestMsg = document.getElementById('new-best-msg');
const modalRestartBtn = document.getElementById('modal-restart-btn');

// Nav and View Adjust
const homeBtn = document.getElementById('home-btn');
const viewAdjustBtn = document.getElementById('view-adjust-btn');
const viewModal = document.getElementById('view-modal');
const closeViewModal = document.getElementById('close-view-modal');
const fontSizeSlider = document.getElementById('font-size-slider');
const letterSpacingSlider = document.getElementById('letter-spacing-slider');
const lineHeightSlider = document.getElementById('line-height-slider');
const fitToggleInput = document.getElementById('fit-toggle-input');
const textureSelect = document.getElementById('texture-select');
const customTextureUpload = document.getElementById('custom-texture-upload');
const primaryColorPicker = document.getElementById('primary-color-picker');
const authIcon = document.getElementById('auth-icon');

// Practice Modal
const practiceBtn = document.getElementById('practice-btn');
const practiceModal = document.getElementById('practice-modal');
const closePracticeModal = document.getElementById('close-practice-modal');
const practiceCards = document.querySelectorAll('.practice-card');

// Easy Submode (Home Keys / Scrambles)
const easySubmodeGroup = document.getElementById('easy-submode-group');
const submodeBtns = document.querySelectorAll('.easy-submode-selection .setting-btn');
const homerowPractice = document.getElementById('homerow-practice');
const homerowLeftKeys = document.getElementById('homerow-left-keys');
const homerowRightKeys = document.getElementById('homerow-right-keys');
const homerowLeftSide = document.getElementById('homerow-left-side');
const homerowRightSide = document.getElementById('homerow-right-side');
const toggleLeftBtn = document.getElementById('toggle-left-btn');
const toggleRightBtn = document.getElementById('toggle-right-btn');

// --- Text Data ---
const texts = {
    english: {
        easy: [
            "the sun shines bright in the clear blue sky birds sing sweet songs from the tall green trees",
            "a fast dog ran across the wide open field the cat sat on the mat and watched him go",
            "water is cool and fresh on a hot summer day we drink it to stay strong and healthy"
        ],
        medium: [
            "Technology continues to evolve rapidly transforming the way we live and work Artificial intelligence is becoming more integrated",
            "The majestic mountains stood tall against the horizon their peaks covered in pristine white snow Adventurers travel miles",
            "Learning to type efficiently can significantly improve your productivity Muscle memory plays a crucial role in increasing speed"
        ],
        hard: [
            "Quantum computing paradigm shifts necessitate algorithm restructuring. Superposition and entanglement afford exponential acceleration.",
            "Photosynthesis, a process utilized by plants, algae, and certain bacteria, converts light energy into chemical energy.",
            "The entrepreneurial ecosystem thrives on disruptive innovation and robust venture capital networks. Navigating regulatory landscapes requires planning."
        ]
    },
    gujarati: {
        easy: [
            "આકાશમાં સૂર્ય તેજસ્વી રીતે ચમકી રહ્યો છે અને પક્ષીઓ ઊંચા લીલા વૃક્ષો પરથી મધુર ગીતો ગાઈ રહ્યા છે",
            "એક ઝડપી કૂતરો ખુલ્લા મેદાનમાં દોડ્યો બિલાડી સાદડી પર બેઠી અને તેને ત્યાંથી જતા જોઈ રહી હતી",
            "ઉનાળાના ગરમ દિવસમાં પાણી ઠંડુ અને તાજું લાગે છે આપણે મજબૂત અને સ્વસ્થ રહેવા માટે પાણી પીએ છીએ"
        ],
        medium: [
            "ટેકનોલોજી ઝડપથી વિકસિત થવાનું ચાલુ રાખે છે જે આપણા રહેવાની અને કામ કરવાની રીતને સંપૂર્ણપણે બદલી રહી છે",
            "રાજવી પર્વતો ક્ષિતિજની સામે ઊંચા ઉભા હતા અને તેમના શિખરો સંપૂર્ણ રીતે શુદ્ધ સફેદ બરફથી ઢંકાયેલા જોવા મળતા હતા",
            "અસરકારક રીતે ટાઇપ કરવાનું શીખવાથી તમારી ઉત્પાદકતામાં નોંધપાત્ર સુધારો થઈ શકે છે ઝડપ વધારવામાં સ્નાયુઓની સ્મૃતિ નિર્ણાયક ભૂમિકા ભજવે છે"
        ],
        hard: [
            "ક્વોન્ટમ કમ્પ્યુટિંગના પરિમાણમાં થતા ફેરફારોને કારણે અલ્ગોરિધમની પુનઃરચના આવશ્યક બને છે અને સુપરપોઝિશન ઘાતાંકીય પ્રવેગકતા પ્રદાન કરે છે",
            "પ્રકાશસંશ્લેષણ એ એક એવી પ્રક્રિયા છે જેનો ઉપયોગ વનસ્પતિઓ અને અમુક બેક્ટેરિયા દ્વારા પ્રકાશ ઉર્જાને રાસાયણિક ઉર્જામાં રૂપાંતરિત કરવા થાય છે",
            "સાહસિક ઇકોસિસ્ટમ આકર્ષક નવીનતા અને મજબૂત સાહસિક મૂડી નેટવર્ક પર વિકાસ પામે છે તેથી નિયમનકારી લેન્ડસ્કેપ્સ નેવિગેટ કરવા આયોજનની જરૂર છે"
        ]
    }
};

// --- Segmenter (for Unicode Graphemes) ---
const segmenter = new Intl.Segmenter(undefined, { granularity: 'grapheme' });
function getGraphemes(text) {
    if (!text) return [];
    return Array.from(segmenter.segment(text)).map(s => s.segment);
}

// --- State Variables ---
let currentLanguage = 'english'; // 'english' or 'gujarati'
let currentMode = 'random'; // 'random', 'custom', or 'practice'
let currentPracticeType = null; // 'middle', 'top', 'top_middle', 'bottom'
let currentDifficulty = 'easy'; // 'easy', 'medium', 'hard'
let selectedTime = 30; // 30, 60, 120
let timeRemaining = selectedTime;
let timer = null;
let isTyping = false;
let easySubMode = 'homekeys'; // 'homekeys' or 'scrambles'
let leftHandEnabled = true;
let rightHandEnabled = true;

// Hand splits for each row practice type
const rowHandSplits = {
    middle:     { left: ['a','s','d','f','g'], right: ['h','j','k','l',';'] },
    top:        { left: ['q','w','e','r','t'], right: ['y','u','i','o','p'] },
    bottom:     { left: ['z','x','c','v','b'], right: ['n','m',',','.','/'] },
    top_middle: { left: ['q','w','e','r','t','a','s','d','f','g'], right: ['y','u','i','o','p','h','j','k','l',';'] },
};

let currentText = "";
let expectedGraphemes = [];
let charactersTyped = 0;
let errors = 0;
let charIndex = 0;
let totalCharsInText = 0;
let rightKeysCount = 0;
let wrongKeysCount = 0;
let backspaceCount = 0;

let rawStoredWpm = parseInt(localStorage.getItem('bestWpm'), 10);
let bestWpm = (!isNaN(rawStoredWpm) && rawStoredWpm < 300) ? rawStoredWpm : 0;

// Update header auth icon based on state
if (localStorage.getItem('userEmail')) {
    authIcon.className = 'fas fa-sign-out-alt';
    logoutBtn.style.color = 'var(--incorrect-color)';
} else {
    authIcon.className = 'fas fa-sign-in-alt';
    logoutBtn.style.color = 'var(--text-secondary)';
    
    // Reset best wpm if guest
    bestWpm = 0;
}
bestWpmDisplay.innerText = bestWpm;

let elapsedSeconds = 0;

// --- Theme Logic ---
function updateThemeIcon() {
    const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
    themeToggleBtn.innerHTML = isDark ? '<i class="fas fa-sun"></i>' : '<i class="fas fa-moon"></i>';
}

const savedTheme = localStorage.getItem('theme') || 'light';
document.documentElement.setAttribute('data-theme', savedTheme);
updateThemeIcon();

// Read persisted color theme
const savedPrimaryColor = localStorage.getItem('primaryColor');
if (savedPrimaryColor) {
    document.documentElement.style.setProperty('--primary-color', savedPrimaryColor);
    document.documentElement.style.setProperty('--primary-color-rgb', hexToRgb(savedPrimaryColor));
    primaryColorPicker.value = savedPrimaryColor;
}

themeToggleBtn.addEventListener('click', () => {
    const currentTheme = document.documentElement.getAttribute('data-theme');
    const newTheme = currentTheme === 'light' ? 'dark' : 'light';
    document.documentElement.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);
    updateThemeIcon();
});

// --- Sound Logic ---
let isSoundEnabled = localStorage.getItem('soundEnabled') !== 'false';
function updateSoundIcon() {
    soundToggleBtn.innerHTML = isSoundEnabled ? '<i class="fas fa-volume-up"></i>' : '<i class="fas fa-volume-mute"></i>';
}
updateSoundIcon();

soundToggleBtn.addEventListener('click', () => {
    isSoundEnabled = !isSoundEnabled;
    localStorage.setItem('soundEnabled', isSoundEnabled);
    updateSoundIcon();
});

// --- Music Logic ---
let isMusicEnabled = localStorage.getItem('musicEnabled') === 'true'; // Off by default
function updateMusicIcon() {
    musicToggleBtn.innerHTML = isMusicEnabled ? '<i class="fas fa-compact-disc fa-spin"></i>' : '<i class="fas fa-music"></i>';
}
updateMusicIcon();

musicToggleBtn.addEventListener('click', () => {
    isMusicEnabled = !isMusicEnabled;
    localStorage.setItem('musicEnabled', isMusicEnabled);
    updateMusicIcon();
});

// Twinkle Twinkle Little Star
const melody = [
    261.63, 261.63, 392.00, 392.00, 440.00, 440.00, 392.00,
    349.23, 349.23, 329.63, 329.63, 293.66, 293.66, 261.63,
    392.00, 392.00, 349.23, 349.23, 329.63, 329.63, 293.66,
    392.00, 392.00, 349.23, 349.23, 329.63, 329.63, 293.66,
    261.63, 261.63, 392.00, 392.00, 440.00, 440.00, 392.00,
    349.23, 349.23, 329.63, 329.63, 293.66, 293.66, 261.63
];
let currentMelodyNote = 0;

const AudioContext = window.AudioContext || window.webkitAudioContext;
let audioCtx;

function playKeystrokeSound(isError = false) {
    if (!isSoundEnabled && !isMusicEnabled) return;

    if (!audioCtx) {
        audioCtx = new AudioContext();
    }
    if (audioCtx.state === 'suspended') {
        audioCtx.resume();
    }

    const t = audioCtx.currentTime;

    const osc = audioCtx.createOscillator();
    const gainNode = audioCtx.createGain();

    osc.connect(gainNode);
    gainNode.connect(audioCtx.destination);

    if (isError) {
        // Error sound: deeper hollow thud
        if (!isSoundEnabled) return; // Only play errors if general sound is requested
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(150, t);
        osc.frequency.exponentialRampToValueAtTime(40, t + 0.1);

        gainNode.gain.setValueAtTime(0.5, t);
        gainNode.gain.exponentialRampToValueAtTime(0.01, t + 0.1);

        osc.start(t);
        osc.stop(t + 0.1);
    } else if (isMusicEnabled) {
        // Play Melody Note
        osc.type = 'sine'; // Soft pure tone
        const freq = melody[currentMelodyNote % melody.length];
        osc.frequency.setValueAtTime(freq, t);

        // Slightly longer release for musical aesthetic
        gainNode.gain.setValueAtTime(0.5, t);
        gainNode.gain.linearRampToValueAtTime(0, t + 0.3);

        osc.start(t);
        osc.stop(t + 0.3);

        currentMelodyNote++;
    } else {
        // Normal keystroke: soft, premium "thock"
        if (!isSoundEnabled) return;
        osc.type = 'sine';

        const startFreq = 250 + Math.random() * 40;

        osc.frequency.setValueAtTime(startFreq, t);
        osc.frequency.exponentialRampToValueAtTime(40, t + 0.05);

        gainNode.gain.setValueAtTime(0.6, t);
        gainNode.gain.exponentialRampToValueAtTime(0.01, t + 0.05);

        const bufferSize = audioCtx.sampleRate * 0.01;
        const buffer = audioCtx.createBuffer(1, bufferSize, audioCtx.sampleRate);
        const data = buffer.getChannelData(0);
        for (let i = 0; i < bufferSize; i++) {
            data[i] = Math.random() * 2 - 1;
        }

        const noise = audioCtx.createBufferSource();
        noise.buffer = buffer;

        const noiseFilter = audioCtx.createBiquadFilter();
        noiseFilter.type = 'highpass';
        noiseFilter.frequency.value = 4000;

        const noiseGain = audioCtx.createGain();
        noiseGain.gain.setValueAtTime(0.15, t);
        noiseGain.gain.exponentialRampToValueAtTime(0.01, t + 0.01);

        noise.connect(noiseFilter);
        noiseFilter.connect(noiseGain);
        noiseGain.connect(audioCtx.destination);

        osc.start(t);
        noise.start(t);
        osc.stop(t + 0.05);
    }
}

// --- Auth Error Handling / Logout ---
if (logoutBtn) {
    logoutBtn.addEventListener('click', () => {
    // If user is already logged in, log them out. Otherwise, send them to login.
    if (localStorage.getItem('userEmail')) {
        localStorage.removeItem('userEmail');
        localStorage.removeItem('userName');
        localStorage.removeItem('userPass');
        // Clear Best WPM
        localStorage.removeItem('bestWpm');
        bestWpm = 0;
        bestWpmDisplay.innerText = bestWpm;
        
        authIcon.className = 'fas fa-sign-in-alt';
        logoutBtn.style.color = 'var(--text-secondary)';
        resetTest(); // Reset stats when logging out
    } else {
        window.location.href = 'login.html';
    }
});
}

// --- UI Button Interactions ---
function setActiveButton(buttons, clickedBtn) {
    buttons.forEach(b => b.classList.remove('active'));
    clickedBtn.classList.add('active');
}

languageBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        setActiveButton(languageBtns, btn);
        currentLanguage = btn.dataset.language;
        resetTest();
    });
});



difficultyBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        setActiveButton(difficultyBtns, btn);
        currentDifficulty = btn.dataset.difficulty;
        updateSubmodeVisibility();
        resetTest();
    });
});

// Easy submode toggle (Home Keys / Scrambles)
if (submodeBtns) {
    submodeBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            submodeBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            easySubMode = btn.dataset.submode;
            resetTest();
        });
    });
}

// Left / Right hand toggle buttons
if (toggleLeftBtn) {
    toggleLeftBtn.addEventListener('click', () => {
        // Don't allow disabling both hands
        if (leftHandEnabled && !rightHandEnabled) return;
        leftHandEnabled = !leftHandEnabled;
        toggleLeftBtn.classList.toggle('active', leftHandEnabled);
        homerowLeftSide.classList.toggle('disabled', !leftHandEnabled);
        resetTest();
    });
}
if (toggleRightBtn) {
    toggleRightBtn.addEventListener('click', () => {
        if (rightHandEnabled && !leftHandEnabled) return;
        rightHandEnabled = !rightHandEnabled;
        toggleRightBtn.classList.toggle('active', rightHandEnabled);
        homerowRightSide.classList.toggle('disabled', !rightHandEnabled);
        resetTest();
    });
}

function updateSubmodeVisibility() {
    if (!easySubmodeGroup) return;
    if (currentMode === 'practice' && currentDifficulty === 'easy') {
        easySubmodeGroup.style.display = 'flex';
    } else {
        easySubmodeGroup.style.display = 'none';
    }
}

timeBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        setActiveButton(timeBtns, btn);
        selectedTime = parseInt(btn.dataset.time);
        resetTest();
    });
});



// Practice Modal Events
practiceBtn.addEventListener('click', () => {
    practiceModal.classList.remove('hidden');
});

closePracticeModal.addEventListener('click', () => {
    practiceModal.classList.add('hidden');
});

homeBtn.addEventListener('click', () => {
    if (document.body.id === 'full-words-page') {
        window.location.href = 'index.html';
        return;
    }
    currentMode = 'random';
    currentPracticeType = null;
    easySubMode = 'homekeys';
    difficultyGroup.style.display = 'flex';
    languageBtns[1].style.display = 'block';
    updateSubmodeVisibility();
    // Reset submode buttons to default
    if (submodeBtns) {
        submodeBtns.forEach(b => b.classList.remove('active'));
        submodeBtns[0].classList.add('active');
    }
    resetTest();
});

// View Adjust Events
viewAdjustBtn.addEventListener('click', () => {
    viewModal.classList.remove('hidden');
});

closeViewModal.addEventListener('click', () => {
    viewModal.classList.add('hidden');
});

fontSizeSlider.addEventListener('input', (e) => {
    document.documentElement.style.setProperty('--user-font-size', `${e.target.value}rem`);
});

letterSpacingSlider.addEventListener('input', (e) => {
    document.documentElement.style.setProperty('--user-letter-spacing', `${e.target.value}px`);
});

lineHeightSlider.addEventListener('input', (e) => {
    document.documentElement.style.setProperty('--user-line-height', `${e.target.value}`);
});

function handleFitToPage() {
    const container = document.querySelector('.container');
    if (document.body.classList.contains('fit-to-page-active')) {
        document.body.style.overflow = 'hidden';
        container.style.transform = 'none';
        
        let requiredHeight = container.scrollHeight;
        let availableHeight = window.innerHeight;
        
        if (requiredHeight > availableHeight) {
            let scale = availableHeight / requiredHeight;
            // Provide a tiny extra buffer so nothing gets cropped at very bottom
            scale = scale * 0.98;
            container.style.transformOrigin = 'top center';
            container.style.transform = `scale(${scale})`;
            container.style.height = `${window.innerHeight / scale}px`;
        } else {
            container.style.transform = 'none';
            container.style.height = '100vh';
        }
    } else {
        document.body.style.overflow = 'auto';
        container.style.transform = 'none';
        container.style.height = '100vh';
    }
}

// Background Texture Events
textureSelect.addEventListener('change', (e) => {
    const value = e.target.value;
    
    // Clear old classes
    document.body.classList.remove('texture-none', 'texture-dots', 'texture-lines', 'texture-paper');
    
    if (value === 'custom') {
        customTextureUpload.click();
        // Reset select visually back to 'none' momentarily until file is picked,
        // or just let it stay on Custom.
    } else {
        // Remove any custom inline background if present
        document.body.style.backgroundImage = '';
        document.body.classList.add(`texture-${value}`);
    }
});

customTextureUpload.addEventListener('change', (e) => {
    const file = e.target.files[0];
    if (file) {
        const reader = new FileReader();
        reader.onload = function(event) {
            document.body.classList.remove('texture-none', 'texture-dots', 'texture-lines', 'texture-paper');
            document.body.style.backgroundImage = `url(${event.target.result})`;
            textureSelect.value = 'custom';
        };
        reader.readAsDataURL(file);
    } else {
        textureSelect.value = 'none';
        document.body.classList.add('texture-none');
    }
});

fitToggleInput.addEventListener('change', (e) => {
    if (e.target.checked) {
        document.body.classList.add('fit-to-page-active');
    } else {
        document.body.classList.remove('fit-to-page-active');
    }
    handleFitToPage();
});

function hexToRgb(hex) {
    const r = parseInt(hex.slice(1, 3), 16);
    const g = parseInt(hex.slice(3, 5), 16);
    const b = parseInt(hex.slice(5, 7), 16);
    return `${r}, ${g}, ${b}`;
}

primaryColorPicker.addEventListener('input', (e) => {
    const hex = e.target.value;
    document.documentElement.style.setProperty('--primary-color', hex);
    document.documentElement.style.setProperty('--primary-color-rgb', hexToRgb(hex));
});

primaryColorPicker.addEventListener('change', (e) => {
    localStorage.setItem('primaryColor', e.target.value);
});

window.addEventListener('resize', handleFitToPage);

practiceCards.forEach(card => {
    card.addEventListener('click', () => {
        practiceCards.forEach(c => c.classList.remove('active'));
        card.classList.add('active');

        const type = card.dataset.practice;
        if (type === 'full') {
            window.location.href = 'full_words.html';
            return;
        } else {
            currentMode = 'practice';
            currentPracticeType = type;
            difficultyGroup.style.display = 'flex';

            // Force English language for row practices, since they are based on english QWERTY
            currentLanguage = 'english';
            setActiveButton(languageBtns, languageBtns[0]);
            languageBtns[1].style.display = 'none';
        }

        practiceModal.classList.add('hidden');
        updateSubmodeVisibility();
        resetTest();
    });
});

// --- Core Typing Logic ---

// Get random text based on difficulty and shuffle or pick one
function getRandomText() {
    const textArray = texts[currentLanguage][currentDifficulty];
    // Combine multiple texts to make it long enough for higher timers if needed
    let fullText = textArray[Math.floor(Math.random() * textArray.length)];
    // Simple repeat to ensure enough text for long tests
    for (let i = 0; i < 3; i++) {
        fullText += " " + textArray[Math.floor(Math.random() * textArray.length)];
    }
    return fullText;
}

function getPracticeText() {
    if (currentPracticeType === 'full') {
        return getRandomText();
    }

    const charsForMode = {
        middle: "asdfghjkl",
        top: "qwertyuiop",
        top_middle: "qwertyuiopasdfghjkl",
        bottom: "zxcvbnm",
    };

    // In Home Keys easy mode, generate exact sequences instead of random words
    const isHomeKeysEasy = (currentDifficulty === 'easy' && easySubMode === 'homekeys' && currentPracticeType);
    if (isHomeKeysEasy) {
        const splits = rowHandSplits[currentPracticeType];
        if (splits) {
            let sequences = [];
            // Left hand sequence in order (pinky to index-reach): asdfg
            if (leftHandEnabled) sequences.push(splits.left.join(''));
            // Right hand sequence reversed (pinky to index-reach): ;lkjh
            if (rightHandEnabled) sequences.push([...splits.right].reverse().join(''));
            if (sequences.length === 0) sequences.push(splits.left.join('')); // fallback
            let fullText = '';
            for (let i = 0; i < 20; i++) {
                for (const seq of sequences) {
                    fullText += seq + ' ';
                }
            }
            return fullText.trim();
        }
    }

    // Scrambles mode or non-easy: random scrambled words
    let chars = charsForMode[currentPracticeType];

    let fullText = "";
    
    // Choose length range based on difficulty
    let minWordLen = 3;
    let maxWordLen = 5;
    
    if (currentDifficulty === 'easy') {
        minWordLen = 2;
        maxWordLen = 4;
    } else if (currentDifficulty === 'medium') {
        minWordLen = 4;
        maxWordLen = 7;
    } else if (currentDifficulty === 'hard') {
        minWordLen = 6;
        maxWordLen = 12;
    }

    // Generate ~40 random words of appropriate length
    for (let i = 0; i < 40; i++) {
        let wordLength = Math.floor(Math.random() * (maxWordLen - minWordLen + 1)) + minWordLen;
        let word = "";
        for (let j = 0; j < wordLength; j++) {
            word += chars[Math.floor(Math.random() * chars.length)];
        }
        fullText += word + " ";
    }
    return fullText.trim();
}

function initTest(fetchNewText = true) {
    isTyping = false;
    currentMelodyNote = 0;
    clearInterval(timer);
    timeRemaining = selectedTime;
    elapsedSeconds = 0;
    charactersTyped = 0;
    errors = 0;
    charIndex = 0;
    rightKeysCount = 0;
    wrongKeysCount = 0;
    backspaceCount = 0;

    const isEasyPractice = (currentMode === 'practice' && currentDifficulty === 'easy');
    
    if (isEasyPractice) {
        timeLeftDisplay.innerText = '∞';
        progressBar.style.width = '100%';
    } else {
        timeLeftDisplay.innerText = timeRemaining;
        progressBar.style.width = '0%';
    }
    
    wpmDisplay.innerText = 0;
    accuracyDisplay.innerText = '100%';
    errorsDisplay.innerText = 0;
    charsDisplay.innerText = 0;

    if (fetchNewText) {
        if (currentMode === 'random') {
            currentText = getRandomText();
        } else if (currentMode === 'practice') {
            currentText = getPracticeText();
        }
    }

    if (!currentText) return;

    if (currentLanguage === 'gujarati') {
        document.body.classList.add('gujarati-mode');
        hiddenInput.placeholder = 'અહીં ટાઇપ કરો... (Type here...)';
    } else {
        document.body.classList.remove('gujarati-mode');
        hiddenInput.placeholder = '';
    }

    expectedGraphemes = getGraphemes(currentText);
    totalCharsInText = expectedGraphemes.length;
    textDisplay.innerHTML = '';

    currentText.split(' ').forEach((word, index, arr) => {
        let wordSpan = document.createElement('span');
        wordSpan.classList.add('word');

        getGraphemes(word).forEach(char => {
            let span = document.createElement('span');
            span.textContent = char;
            span.classList.add('char');
            wordSpan.appendChild(span);
        });

        // Add space char to the word span except for the last word
        if (index < arr.length - 1) {
            let spaceSpan = document.createElement('span');
            spaceSpan.textContent = ' ';
            spaceSpan.classList.add('char');
            wordSpan.appendChild(spaceSpan);
        }

        textDisplay.appendChild(wordSpan);
    });

    // Set first character as current
    let firstSpan = textDisplay.querySelector('.char');
    if (firstSpan) {
        firstSpan.classList.add('current');
    }

    // Virtual Keyboard & Hands Visibility + Homerow Display
    const isHomeKeysEasy = (currentMode === 'practice' && currentDifficulty === 'easy' && easySubMode === 'homekeys');
    
    if (isHomeKeysEasy && homerowPractice) {
        // Home Keys easy mode: show big key boxes + hands, HIDE text-display and keyboard
        homerowPractice.classList.remove('hidden');
        textDisplay.style.display = 'none';
        // Show the hands wrapper but hide the virtual keyboard inside it
        keyboardHandsWrapper.classList.remove('hidden');
        if (virtualKeyboard) virtualKeyboard.style.display = 'none';
        typingHandLeft.classList.remove('hidden');
        typingHandRight.classList.remove('hidden');
        populateHomerowDisplay();
    } else {
        // All other modes: show text-display, hide homerow display
        textDisplay.style.display = '';
        if (homerowPractice) homerowPractice.classList.add('hidden');
        if (virtualKeyboard) virtualKeyboard.style.display = '';
        
        if (currentMode === 'practice') {
            keyboardHandsWrapper.classList.remove('hidden');
            if (currentDifficulty === 'easy') {
                typingHandLeft.classList.remove('hidden');
                typingHandRight.classList.remove('hidden');
            } else {
                typingHandLeft.classList.add('hidden');
                typingHandRight.classList.add('hidden');
            }
        } else {
            keyboardHandsWrapper.classList.add('hidden');
        }
    }

    updateSubmodeVisibility();
    updateVirtualKeyboard();
    updateHomerowHighlight();
    handleFitToPage();

    hiddenInput.value = '';
    hiddenInput.focus();
}

// Populate the homerow big key display based on current practice type
function populateHomerowDisplay() {
    if (!homerowLeftKeys || !homerowRightKeys) return;
    const splits = rowHandSplits[currentPracticeType];
    if (!splits) return;

    homerowLeftKeys.innerHTML = '';
    splits.left.forEach(key => {
        const div = document.createElement('div');
        div.className = 'homerow-key';
        div.dataset.homekey = key;
        div.textContent = key.toUpperCase();
        homerowLeftKeys.appendChild(div);
    });

    homerowRightKeys.innerHTML = '';
    // Show right hand keys in reverse order (pinky first): ;LKJH pattern
    const rightReversed = [...splits.right].reverse();
    rightReversed.forEach(key => {
        const div = document.createElement('div');
        div.className = 'homerow-key';
        div.dataset.homekey = key;
        div.textContent = key === ';' ? ';' : key.toUpperCase();
        homerowRightKeys.appendChild(div);
    });

    // Apply disabled state to sides
    homerowLeftSide.classList.toggle('disabled', !leftHandEnabled);
    homerowRightSide.classList.toggle('disabled', !rightHandEnabled);
    toggleLeftBtn.classList.toggle('active', leftHandEnabled);
    toggleRightBtn.classList.toggle('active', rightHandEnabled);
}

// Highlight the current expected key in the homerow display
function updateHomerowHighlight() {
    if (!homerowPractice || homerowPractice.classList.contains('hidden')) return;
    
    const allHomeKeys = homerowPractice.querySelectorAll('.homerow-key');
    allHomeKeys.forEach(k => k.classList.remove('highlight', 'correct-flash', 'error-flash'));

    if (charIndex < expectedGraphemes.length) {
        const expected = expectedGraphemes[charIndex].toLowerCase();
        const target = homerowPractice.querySelector(`.homerow-key[data-homekey="${expected}"]`);
        if (target) {
            target.classList.add('highlight');
        }
    }
}

// Flash a homerow key with correct/error feedback
function flashHomerowKey(graphemeIndex, isError) {
    if (!homerowPractice || homerowPractice.classList.contains('hidden')) return;
    if (graphemeIndex < 0 || graphemeIndex >= expectedGraphemes.length) return;

    const expected = expectedGraphemes[graphemeIndex].toLowerCase();
    const target = homerowPractice.querySelector(`.homerow-key[data-homekey="${expected}"]`);
    if (!target) return;

    const flashClass = isError ? 'error-flash' : 'correct-flash';
    target.classList.add(flashClass);
    setTimeout(() => {
        target.classList.remove(flashClass);
    }, 250);
}

function updateVirtualKeyboard() {
    if (currentMode !== 'practice') return;

    allKeys.forEach(key => key.classList.remove('active'));
    allFingers.forEach(finger => finger.classList.remove('active'));

    if (charIndex < expectedGraphemes.length) {
        let expectedChar = expectedGraphemes[charIndex].toLowerCase();
        let targetKey = Array.from(allKeys).find(k => k.dataset.key === expectedChar);
        if (targetKey) {
            targetKey.classList.add('active');
        }
        
        if (currentDifficulty === 'easy') {
            const fingerId = keyToFingerMap[expectedChar];
            if (fingerId) {
                const targetFinger = document.getElementById(fingerId);
                if (targetFinger) targetFinger.classList.add('active');
            } else if (expectedChar === ' ') {
                document.getElementById('finger-left-thumb').classList.add('active');
                document.getElementById('finger-right-thumb').classList.add('active');
            }
        }
    }
}

function startTimer() {
    timer = setInterval(() => {
        elapsedSeconds++;
        const isEasyPractice = (currentMode === 'practice' && currentDifficulty === 'easy');

        if (isEasyPractice) {
            timeLeftDisplay.innerText = '∞';
            progressBar.style.width = '100%';
            updateStats();
        } else {
            timeRemaining--;
            timeLeftDisplay.innerText = timeRemaining;

            // Update Progress Bar
            const progressPercentage = ((selectedTime - timeRemaining) / selectedTime) * 100;
            progressBar.style.width = `${progressPercentage}%`;

            updateStats();

            if (timeRemaining <= 0) {
                endTest();
            }
        }
    }, 1000);
}

function updateStats() {
    // If not even a second passed, approximate to prevent sudden explosive WPM rates manually.
    let minutesPassed = elapsedSeconds / 60;
    if (minutesPassed === 0) minutesPassed = 1 / 60; 
    
    // Compute fully correct words in the input buffer
    let rawTypedWords = hiddenInput.value.split(' ');
    let expectedWords = currentText.split(' ');
    let validCorrectKeystrokes = 0;
    
    for (let i = 0; i < rawTypedWords.length; i++) {
        let typedW = rawTypedWords[i];
        let expectedW = expectedWords[i];
        
        if (!expectedW) continue;
        
        let isActivelyTyping = (i === rawTypedWords.length - 1);
        
        if (typedW === expectedW && typedW.length > 0) {
            validCorrectKeystrokes += expectedW.length;
            if (!isActivelyTyping) {
                validCorrectKeystrokes += 1; // Credit for the spacebar stroke
            }
        }
    }

    // Standard WPM relies on correctly typed characters within full right words (5 chars = 1 word)
    let wpm = Math.round((validCorrectKeystrokes / 5) / minutesPassed);
    if (!wpm || wpm === Infinity || wpm < 0) wpm = 0;

    // Accuracy reflects percentage of accurate physical keypresses
    let totalKeysPressed = rightKeysCount + wrongKeysCount;
    let accuracy = totalKeysPressed > 0 ? Math.round((rightKeysCount / totalKeysPressed) * 100) : 100;

    wpmDisplay.innerText = wpm;
    accuracyDisplay.innerText = `${accuracy}%`;
    errorsDisplay.innerText = wrongKeysCount;
    charsDisplay.innerText = totalKeysPressed;
}

function endTest() {
    clearInterval(timer);
    isTyping = false;
    hiddenInput.blur();

    let finalWpm = parseInt(wpmDisplay.innerText, 10) || 0;
    let finalAccuracy = accuracyDisplay.innerText.replace('%', '');

    let typedWords = hiddenInput.value.trim().split(/\s+/);
    let expectedWords = currentText.trim().split(/\s+/);
    let correctWordsCount = 0;
    let wrongWordsCount = 0;

    for (let i = 0; i < typedWords.length; i++) {
        if (!typedWords[i] && i === typedWords.length - 1) continue; 
        if (typedWords[i] === expectedWords[i]) {
            correctWordsCount++;
        } else {
            wrongWordsCount++;
        }
    }

    document.getElementById('result-wpm').innerText = finalWpm;
    document.getElementById('result-accuracy').innerText = finalAccuracy;
    document.getElementById('result-correct-words').innerText = correctWordsCount;
    document.getElementById('result-wrong-words').innerText = wrongWordsCount;
    document.getElementById('result-right-keys').innerText = rightKeysCount;
    document.getElementById('result-wrong-keys').innerText = wrongKeysCount;
    document.getElementById('result-backspaces').innerText = backspaceCount;

    // Reject totally impossible bounds (like burst WPM glitches) before saving
    if (finalWpm > bestWpm && finalWpm < 300) {
        bestWpm = finalWpm;
        if (localStorage.getItem('userEmail')) {
            localStorage.setItem('bestWpm', bestWpm);
        }
        bestWpmDisplay.innerText = bestWpm;
        newBestMsg.classList.remove('hidden');
    } else {
        newBestMsg.classList.add('hidden');
    }

    resultsModal.classList.remove('hidden');
}

function resetTest() {
    resultsModal.classList.add('hidden');
    initTest(true);
}

// --- Home Keys Error Mode: Screen Shake & Red Flash ---
function triggerScreenShake() {
    const container = document.querySelector('.container');
    container.classList.remove('screen-shake');
    void container.offsetWidth; // Force reflow to restart animation
    container.classList.add('screen-shake');
    setTimeout(() => container.classList.remove('screen-shake'), 450);
}

function triggerRedFlash() {
    document.body.classList.remove('screen-flash-red');
    void document.body.offsetWidth; // Force reflow to restart animation
    document.body.classList.add('screen-flash-red');
    setTimeout(() => document.body.classList.remove('screen-flash-red'), 350);
}

// --- Typing Input Event ---
hiddenInput.addEventListener('input', () => {
    let currentInput = hiddenInput.value;
    let charSpanArray = textDisplay.querySelectorAll('.char');

    if (!isTyping) {
        if (currentInput.length > 0) {
            isTyping = true;
            startTimer();
        }
    }

    let typedGraphemes = getGraphemes(currentInput);

    charSpanArray.forEach((span, i) => {
        if (i < typedGraphemes.length) {
            if (typedGraphemes[i] === expectedGraphemes[i]) {
                span.className = 'char correct';
            } else {
                span.className = 'char incorrect';
            }
        } else if (i === typedGraphemes.length) {
            span.className = 'char current';
        } else {
            span.className = 'char';
        }
    });

    let newlyCalculatedCharIndex = typedGraphemes.length;

    if (newlyCalculatedCharIndex > charIndex) {
        let isError = false;
        if (typedGraphemes[newlyCalculatedCharIndex - 1] !== expectedGraphemes[newlyCalculatedCharIndex - 1]) {
            errors++;
            wrongKeysCount++;
            isError = true;

            // Home Keys strict error mode: reject wrong key, shake & flash
            const isHomeKeysEasy = (currentMode === 'practice' && currentDifficulty === 'easy' && easySubMode === 'homekeys');
            if (isHomeKeysEasy) {
                // Remove the wrong character — revert input
                hiddenInput.value = currentInput.slice(0, currentInput.length - 1);
                playKeystrokeSound(true);
                flashHomerowKey(newlyCalculatedCharIndex - 1, true);
                triggerScreenShake();
                triggerRedFlash();
                updateStats();
                return; // Don't advance — stay on the same key
            }
        } else {
            rightKeysCount++;
        }
        playKeystrokeSound(isError);
        // Flash the homerow key for visual feedback
        flashHomerowKey(newlyCalculatedCharIndex - 1, isError);
        charactersTyped++;
    } else if (newlyCalculatedCharIndex < charIndex) {
        backspaceCount++;
        // Backspace played as standard click
        playKeystrokeSound(false);
    }

    charIndex = newlyCalculatedCharIndex;

    if (charIndex >= expectedGraphemes.length) {
        if (currentMode === 'practice') {
            allKeys.forEach(key => key.classList.remove('active'));
            allFingers.forEach(finger => finger.classList.remove('active'));
        }
        updateStats(); // Force one finalized calculation
        endTest();
        return;
    }

    updateVirtualKeyboard();
    updateHomerowHighlight();

    if (charSpanArray[charIndex] || charSpanArray[charSpanArray.length - 1]) {
        const currentCharElem = charSpanArray[charIndex] || charSpanArray[charSpanArray.length - 1];
        const containerRect = textDisplay.getBoundingClientRect();
        const charRect = currentCharElem.getBoundingClientRect();

        if (charRect.bottom > containerRect.bottom || charRect.top < containerRect.top) {
            currentCharElem.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
    }
    
    // Instantly update stats visually
    updateStats();
});

// --- Focus Management ---
document.addEventListener('keydown', (e) => {
    // Only auto-focus if not in custom text area, test hasn't started or is running, and modal is hidden
    const isModalOpen = !resultsModal.classList.contains('hidden');
    // Prevent default actions for typical typing keys to avoid scrolling etc when meant to type
    if (!isModalOpen && e.key.length === 1 && !e.ctrlKey && !e.metaKey) {
        hiddenInput.focus();
    }
});

textDisplay.addEventListener('click', () => {
    hiddenInput.focus();
});

restartBtn.addEventListener('click', resetTest);
modalRestartBtn.addEventListener('click', resetTest);

// Initialize on load
if (document.body.id === 'full-words-page') {
    currentMode = 'practice';
    currentPracticeType = 'full';
    easySubMode = 'scrambles';
    if (practiceBtn) {
        practiceBtn.style.display = 'none';
    }
    currentLanguage = 'english';
    if (languageBtns && languageBtns.length > 1) {
        languageBtns[1].style.display = 'none';
    }
}
initTest(true);

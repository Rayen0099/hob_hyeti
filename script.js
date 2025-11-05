// Configuration - تحديث الكود السري
const SECRET_WORD = 'samsouumyy'; // تم التحديث إلى Samsouumyy
const anniversary = new Date('2024-11-05T00:00:00');

// DOM Elements
const screens = document.querySelectorAll('.screen');
const enterBtn = document.getElementById('enterBtn');
const passInput = document.getElementById('pass');
const entryError = document.getElementById('entryError');
const musicPopup = document.getElementById('musicPopup');
const bgAudio = document.getElementById('bgAudio');
const playPauseBtn = document.getElementById('playPause');
const currentSongLabel = document.getElementById('currentSong');
const timeBox = document.getElementById('timeBox');
const enterUniverse = document.getElementById('enterUniverse');
const surpriseBtn = document.getElementById('surpriseBtn');
const surpriseModal = document.getElementById('surpriseModal');
const closeSurprise = document.getElementById('closeSurprise');
const reminderPopup = document.getElementById('reminderPopup');
const closeReminder = document.getElementById('close-reminder');
const disableReminderBtn = document.getElementById('disable-reminder');
const menuToggle = document.getElementById('menuToggle');
const sidebar = document.getElementById('sidebar');
const secretBtn = document.getElementById('secret-btn');
const backToPasswordBtn = document.getElementById('back-to-password');
const musicBtn = document.getElementById('musicBtn');

// Global Variables
let currentMusicIndex = 0;
let isMusicPlaying = false;
let reminderInterval;
let reminderDisabled = false;
let timerInterval = null;
let isUnlocked = false; // إضافة متغير لتتبع حالة الفتح

// Data
const quotes = [
    "Je t'aime non seulement pour ce que tu es, mais pour ce que je suis quand je suis avec toi.",
    "Chaque seconde avec toi est une éternité d'amour.",
    "نحبك برشا، و الحياة معاكي تصبح حلوة.",
    "Avec toi, même le silence devient une chanson.",
    "أنتِ الوطن و أنا المسافر اللي يرجع ليك.",
    "حبك هو أجمل شيء في حياتي 🌹",
    "معاك كل شيء يصير أجمل ❤️",
    "Tu es le rêve que je ne veux jamais voir se terminer.",
    "Mon amour pour toi est un voyage qui commence à jamais et n'a pas de fin."
];

const galleryImages = [
    { src: "images/tass1.jpg", caption: "Awel nhar no5hrjoo mab3dhnna 💕" },
    { src: "images/tass2.jpg", caption: "Ahsan nhar fi hyeti ❤️" },
    { src: "images/tass3.jpg", caption: "Awel nhar no5hrjoo fi date 🌹" },
    { src: "images/tass4.jpg", caption: "awel maraa no5hrjoo fi mo8hamraa ✨" },
    { src: "images/tass5.jpg", caption: "nhebeeeeek barchaaa 😊" },
    { src: "images/tass6.jpg", caption: "lehnee enty tmouut 3liyaaa 💑" }
];

const musicList = [
    { src: "music/tass.mp3", title: "Ghlia - koul l3alam" },
    { src: "music/tass2.mp3", title: "Sherine - Sabry Aalil" },
    { src: "music/tass3.mp3", title: "Ya Rab" }
];

// Initialize the site
function init() {
    setupNavigation();
    setupEventListeners();
    initializeGalleries();
    setupMusicSystem();
    startHeartsAnimation();
    checkSession();
    
    // Focus on password input
    if (passInput) {
        setTimeout(() => passInput.focus(), 500);
    }
}

// Navigation System - تحديث النظام للتحقق من الصلاحية
function setupNavigation() {
    // Navigation buttons
    document.querySelectorAll('[data-show]').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const targetScreen = btn.getAttribute('data-show');
            
            // السماح بالدخول لصفحة المدخل دائماً
            if (targetScreen === 'entry') {
                showScreen(targetScreen);
                return;
            }
            
            // التحقق إذا كان الموقع مفتوحاً للصفحات الأخرى
            if (!isUnlocked && targetScreen !== 'entry') {
                e.preventDefault();
                showAccessDeniedPopup();
            } else {
                showScreen(targetScreen);
            }
        });
    });

    // Mobile menu toggle
    if (menuToggle) {
        menuToggle.addEventListener('click', () => {
            sidebar.classList.toggle('active');
        });
    }

    // Close sidebar when clicking on a link (mobile)
    document.querySelectorAll('.nav-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            if (window.innerWidth <= 768) {
                sidebar.classList.remove('active');
            }
        });
    });
}

function showScreen(id) {
    screens.forEach(s => {
        s.classList.remove('active');
        s.style.display = 'none';
    });
    
    const targetScreen = document.getElementById(id);
    if (targetScreen) {
        targetScreen.style.display = 'block';
        setTimeout(() => targetScreen.classList.add('active'), 50);
        
        // Special screen initializations
        if (id === 'counter') {
            startTimer();
        } else if (id === 'home') {
            showRandomQuote();
        }
    }
}

// Event Listeners - إضافة المستمعين الجدد
function setupEventListeners() {
    // Password entry - تحديث الدالة
    if (enterBtn) enterBtn.addEventListener('click', tryEnter);
    if (passInput) passInput.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') tryEnter();
    });

    // Hint popup for "قربلي شويا"
    const enterBtnMain = document.querySelector('#enterBtn.primary-btn');
    if (enterBtnMain) {
        enterBtnMain.addEventListener('click', showHintPopup);
    }

    // Secret button - تحديث ليعمل مع الكود الجديد
    if (secretBtn) secretBtn.addEventListener('click', () => {
        // إعطاء تلميح بدلاً من السماح بالدخول المباشر
        showHintPopup();
    });

    // Back to password
    if (backToPasswordBtn) backToPasswordBtn.addEventListener('click', () => {
        showScreen('entry');
        if (passInput) passInput.focus();
    });

    // Enter universe - إضافة التحقق
    if (enterUniverse) enterUniverse.addEventListener('click', () => {
        if (isUnlocked) {
            showScreen('home');
        } else {
            showAccessDeniedPopup();
        }
    });

    // Music button
    if (musicBtn) musicBtn.addEventListener('click', () => {
        musicPopup.style.display = 'flex';
    });

    // Surprise modal - إضافة التحقق
    if (surpriseBtn) surpriseBtn.addEventListener('click', () => {
        if (isUnlocked) {
            surpriseModal.style.display = 'flex';
            createSurpriseHearts();
        } else {
            showAccessDeniedPopup();
        }
    });
    if (closeSurprise) closeSurprise.addEventListener('click', () => {
        surpriseModal.style.display = 'none';
    });

    // Reminder system
    if (closeReminder) closeReminder.addEventListener('click', () => {
        reminderPopup.style.display = 'none';
    });
    if (disableReminderBtn) disableReminderBtn.addEventListener('click', disableReminder);

    // Story events - إضافة التحقق
    document.querySelectorAll('.story-event').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            const popupId = btn.getAttribute('data-popup');
            if (isUnlocked) {
                document.getElementById(popupId).style.display = 'flex';
            } else {
                showAccessDeniedPopup();
            }
        });
    });

    // Close story popups
    document.querySelectorAll('.close-story').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const popupId = e.target.getAttribute('data-popup');
            document.getElementById(popupId).style.display = 'none';
        });
    });

    // Close hint popup
    document.getElementById('closeHint')?.addEventListener('click', () => {
        document.getElementById('hintPopup').style.display = 'none';
    });

    // Go to entry from access denied
    document.getElementById('goToEntry')?.addEventListener('click', () => {
        document.getElementById('accessDeniedPopup').style.display = 'none';
        showScreen('entry');
    });

    // Close modals when clicking outside
    document.querySelectorAll('.modal-overlay').forEach(modal => {
        modal.addEventListener('click', (e) => {
            if (e.target === modal) modal.style.display = 'none';
        });
    });

    // Close story popups when clicking outside
    document.querySelectorAll('.story-popup').forEach(popup => {
        popup.addEventListener('click', (e) => {
            if (e.target === popup) {
                popup.style.display = 'none';
            }
        });
    });
}

// Password System - التحديث الأساسي هنا
function tryEnter() {
    const val = (passInput.value || '').trim().toLowerCase();
    
    // التحقق من الكود الجديد
    if (val === SECRET_WORD) {
        entryError.style.display = 'none';
        sessionStorage.setItem('anniv_unlocked', '1');
        isUnlocked = true;
        showScreen('counter');
        startTimer();
        
        // Animation effect
        const heartIcon = document.querySelector('.heartIcon');
        if (heartIcon) {
            heartIcon.style.transform = 'scale(1.2)';
            setTimeout(() => heartIcon.style.transform = 'scale(1)', 300);
        }
        
        // إظهار رسالة نجاح
        showSuccessMessage();
    } else {
        entryError.style.display = 'block';
        entryError.textContent = 'Désolage , l kelmaa 8haltaa - 3awed habibtyyyy 💕';
        
        // Shake animation
        const card = document.querySelector('#entry .card');
        if (card) {
            card.animate([
                { transform: 'translateX(0)' },
                { transform: 'translateX(-10px)' },
                { transform: 'translateX(10px)' },
                { transform: 'translateX(0)' }
            ], { duration: 400 });
        }
        
        // مسح الحقل بعد الخطأ
        passInput.value = '';
        passInput.focus();
    }
}

// دالة جديدة لإظهار رسالة النجاح
function showSuccessMessage() {
    const originalText = entryError.textContent;
    entryError.style.display = 'block';
    entryError.style.background = '#e8f5e8';
    entryError.style.color = '#2e7d32';
    entryError.style.border = '1px solid #4caf50';
    entryError.textContent = '🎉 صحيح! يلا ندخلو لعالم الحب 💖';
    
    setTimeout(() => {
        entryError.style.display = 'none';
        entryError.style.background = '';
        entryError.style.color = '';
        entryError.style.border = '';
        entryError.textContent = originalText;
    }, 3000);
}

// دوال النوافذ المنبثقة الجديدة
function showHintPopup() {
    // إظهار نافذة التلميح فقط دون السماح بالدخول
    document.getElementById('hintPopup').style.display = 'flex';
}

function showAccessDeniedPopup() {
    document.getElementById('accessDeniedPopup').style.display = 'flex';
}

// Timer System
function computeElapsed(start, now) {
    let years = now.getFullYear() - start.getFullYear();
    let months = now.getMonth() - start.getMonth();
    let days = now.getDate() - start.getDate();
    let hours = now.getHours() - start.getHours();
    let minutes = now.getMinutes() - start.getMinutes();
    let seconds = now.getSeconds() - start.getSeconds();

    // Adjust negatives
    if (seconds < 0) { seconds += 60; minutes -= 1; }
    if (minutes < 0) { minutes += 60; hours -= 1; }
    if (hours < 0) { hours += 24; days -= 1; }
    if (days < 0) {
        const prevMonth = new Date(now.getFullYear(), now.getMonth(), 0);
        days += prevMonth.getDate();
        months -= 1;
    }
    if (months < 0) { months += 12; years -= 1; }

    return { years, months, days, hours, minutes, seconds };
}

function startTimer() {
    function updateTimer() {
        const now = new Date();
        const elapsed = computeElapsed(anniversary, now);
        
        // Update DOM elements
        document.getElementById('years').textContent = elapsed.years;
        document.getElementById('months').textContent = elapsed.months;
        document.getElementById('days').textContent = elapsed.days;
        document.getElementById('hours').textContent = String(elapsed.hours).padStart(2, '0');
        document.getElementById('minutes').textContent = String(elapsed.minutes).padStart(2, '0');
        document.getElementById('seconds').textContent = String(elapsed.seconds).padStart(2, '0');
    }

    updateTimer();
    if (timerInterval) clearInterval(timerInterval);
    timerInterval = setInterval(updateTimer, 1000);
}

// باقي الدوال تبقى كما هي مع بعض التحديثات البسيطة
// Gallery System
function initializeGalleries() {
    // Main gallery
    const gridGallery = document.getElementById('gridGallery');
    const miniGallery = document.getElementById('miniGallery');

    if (gridGallery) {
        gridGallery.innerHTML = galleryImages.map((image, index) => `
            <img src="${image.src}" alt="${image.caption}" 
                 onerror="this.src='https://via.placeholder.com/300x200/ff6b93/ffffff?text=Photo+${index + 1}'"
                 data-caption="${image.caption}">
        `).join('');
    }

    if (miniGallery) {
        miniGallery.innerHTML = galleryImages.slice(0, 3).map((image, index) => `
            <img src="${image.src}" alt="${image.caption}"
                 onerror="this.src='https://via.placeholder.com/200x150/ff6b93/ffffff?text=Photo+${index + 1}'"
                 data-caption="${image.caption}">
        `).join('');
    }

    // Lightbox functionality
    document.addEventListener('click', (e) => {
        if (e.target.tagName === 'IMG' && e.target.parentElement.classList.contains('galleryGrid') || 
            e.target.tagName === 'IMG' && e.target.parentElement.classList.contains('miniGallery')) {
            if (isUnlocked) {
                openLightbox(e.target.src, e.target.getAttribute('data-caption'));
            } else {
                showAccessDeniedPopup();
            }
        }
    });

    // Close lightbox
    document.getElementById('closeLB').addEventListener('click', () => {
        document.getElementById('lightbox').style.display = 'none';
    });
}

function openLightbox(src, caption) {
    document.getElementById('lbImg').src = src;
    document.getElementById('lbCaption').textContent = caption;
    document.getElementById('lightbox').style.display = 'flex';
}

// Quotes System
function showRandomQuote() {
    const quoteBox = document.getElementById('quoteBox');
    if (quoteBox) {
        const randomQuote = quotes[Math.floor(Math.random() * quotes.length)];
        quoteBox.textContent = randomQuote;
    }

    // Initialize quotes list
    const quotesList = document.getElementById('quotesList');
    if (quotesList) {
        quotesList.innerHTML = quotes.map(q => 
            `<p class="muted">" ${q} "</p>`
        ).join('');
    }
}

// New quote button
document.getElementById('newQuote')?.addEventListener('click', showRandomQuote);

// Music System
function setupMusicSystem() {
    // Play song buttons
    document.querySelectorAll('.playSong').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const songDiv = e.target.closest('.song');
            const src = songDiv.getAttribute('data-src');
            const title = songDiv.querySelector('strong').textContent;
            setSong(src, title);
            musicPopup.style.display = 'none';
        });
    });

    // Skip music
    document.getElementById('skipMusic')?.addEventListener('click', () => {
        musicPopup.style.display = 'none';
    });

    // Open music popup
    document.getElementById('openMusicPopup')?.addEventListener('click', () => {
        musicPopup.style.display = 'flex';
    });

    // Play/Pause
    if (playPauseBtn) {
        playPauseBtn.addEventListener('click', () => {
            if (bgAudio.paused) {
                bgAudio.play();
            } else {
                bgAudio.pause();
            }
        });
    }

    // Update song label
    bgAudio.addEventListener('play', () => {
        if (currentSongLabel) {
            currentSongLabel.textContent = musicList[currentMusicIndex]?.title || 'Unknown';
        }
        isMusicPlaying = true;
    });

    bgAudio.addEventListener('pause', () => {
        isMusicPlaying = false;
    });
}

function setSong(src, title) {
    bgAudio.src = src;
    bgAudio.volume = 0.2;
    currentMusicIndex = musicList.findIndex(song => song.src === src);
    
    bgAudio.play().catch(e => {
        console.log('Audio play failed:', e);
    });
    
    if (currentSongLabel) {
        currentSongLabel.textContent = title;
    }
    sessionStorage.setItem('anniv_song', src);
}

// Reminder System
function startReminder() {
    reminderInterval = setInterval(() => {
        if (!reminderDisabled && document.getElementById('home')?.classList.contains('active') && isUnlocked) {
            showReminder();
        }
    }, 35000); // Every 35 seconds
}

function showReminder() {
    reminderPopup.style.display = 'flex';
    
    // Auto close after 6 seconds
    setTimeout(() => {
        if (reminderPopup.style.display === 'flex') {
            reminderPopup.style.display = 'none';
        }
    }, 6000);
}

function disableReminder() {
    reminderDisabled = true;
    reminderPopup.style.display = 'none';
    disableReminderBtn.textContent = "✓ التذكير متوقف";
    disableReminderBtn.style.background = "linear-gradient(135deg, #4CAF50, #45a049)";
    disableReminderBtn.disabled = true;

    // Re-enable after 5 minutes
    setTimeout(() => {
        reminderDisabled = false;
        disableReminderBtn.textContent = "وقف التذكير لمدة 5 دقائق";
        disableReminderBtn.style.background = "linear-gradient(135deg, var(--red), var(--dark-pink))";
        disableReminderBtn.disabled = false;
    }, 300000);
}

// Hearts Animation
function startHeartsAnimation() {
    const container = document.getElementById('hearts');
    const colors = ['#ff9db6', '#ff5c8a', '#ffd6e0'];
    
    function createHeart() {
        const heart = document.createElement('div');
        heart.className = 'fheart';
        
        const size = Math.random() * 20 + 10;
        heart.style.width = size + 'px';
        heart.style.height = size + 'px';
        heart.style.left = Math.random() * 100 + 'vw';
        heart.style.background = colors[Math.floor(Math.random() * colors.length)];
        heart.style.opacity = Math.random() * 0.7 + 0.3;
        
        container.appendChild(heart);
        
        // Remove heart after animation
        setTimeout(() => {
            if (heart.parentNode) {
                heart.parentNode.removeChild(heart);
            }
        }, 8000);
    }
    
    // Create hearts periodically
    setInterval(createHeart, 800);
}

function createSurpriseHearts() {
    const modal = document.querySelector('#surpriseModal .modal');
    for (let i = 0; i < 10; i++) {
        setTimeout(() => {
            const heart = document.createElement('div');
            heart.textContent = '💖';
            heart.style.position = 'absolute';
            heart.style.fontSize = (Math.random() * 20 + 20) + 'px';
            heart.style.left = Math.random() * 100 + '%';
            heart.style.top = Math.random() * 100 + '%';
            heart.style.animation = `float ${Math.random() * 3 + 2}s linear forwards`;
            modal.appendChild(heart);
            
            setTimeout(() => heart.remove(), 5000);
        }, i * 200);
    }
}

// Session Management - التحديث
function checkSession() {
    if (sessionStorage.getItem('anniv_unlocked') === '1') {
        isUnlocked = true;
        showScreen('counter');
        startTimer();
    } else {
        showScreen('entry');
        isUnlocked = false;
    }

    // Resume stored song
    const storedSong = sessionStorage.getItem('anniv_song');
    if (storedSong) {
        bgAudio.src = storedSong;
        bgAudio.volume = 0.2;
    } else if (!sessionStorage.getItem('anniv_seen_music')) {
        musicPopup.style.display = 'flex';
        sessionStorage.setItem('anniv_seen_music', '1');
    }

    // Start reminder system when on home screen
    setTimeout(startReminder, 10000);
}

// Initialize the application
document.addEventListener('DOMContentLoaded', init);

// Handle window resize
window.addEventListener('resize', () => {
    if (window.innerWidth > 768) {
        sidebar.classList.remove('active');
    }
});
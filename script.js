// 1. 資料設定 (多國語言包 - 內容不變)
const i18n = {
    'zh-TW': {
        greeting: "你好，世界！",
        morning: "早安，如天空般澄澈",
        afternoon: "午安，享受這片藍天",
        evening: "晚安，願你有個好夢",
        speak: "zh-TW"
    },
    'en-US': {
        greeting: "Hello, World!",
        morning: "Good Morning, clear skies",
        afternoon: "Good Afternoon, sunny blue",
        evening: "Good Evening, sweet dreams",
        speak: "en-US"
    },
    'ja-JP': {
        greeting: "こんにちは、世界！",
        morning: "おはようございます",
        afternoon: "こんにちは、青空ですね",
        evening: "こんばんは",
        speak: "ja-JP"
    },
    'fr-FR': {
        greeting: "Bonjour le monde !",
        morning: "Bonjour",
        afternoon: "Bon après-midi",
        evening: "Bonsoir",
        speak: "fr-FR"
    },
    'es-ES': {
        greeting: "¡Hola Mundo!",
        morning: "Buenos días",
        afternoon: "Buenas tardes",
        evening: "Buenas noches",
        speak: "es-ES"
    }
};

// 2. DOM 元素選取
const els = {
    langSelect: document.getElementById('languageSelector'),
    timeText: document.getElementById('timeGreeting'),
    typewriter: document.getElementById('typewriter'),
    speakBtn: document.getElementById('speakBtn'),
    refreshBtn: document.getElementById('refreshBtn'),
    body: document.body
};

let currentLang = 'zh-TW';
let typeInterval;

// 3. 核心功能：獲取時間狀態
function getTimeOfDay() {
    const hour = new Date().getHours();
    if (hour >= 5 && hour < 12) return 'morning';
    if (hour >= 12 && hour < 18) return 'afternoon';
    return 'evening';
}

// 4. 核心功能：打字機效果 (不變)
function typeText(text) {
    const element = els.typewriter;
    element.textContent = ''; 
    clearInterval(typeInterval); 

    let index = 0;
    const speed = 100; 

    typeInterval = setInterval(() => {
        if (index < text.length) {
            element.textContent += text.charAt(index);
            index++;
        } else {
            clearInterval(typeInterval);
        }
    }, speed);
}

// 5. 核心功能：更新畫面
function updateUI() {
    const data = i18n[currentLang];
    const timeKey = getTimeOfDay();
    
    // 更新次標題
    els.timeText.style.opacity = 0;
    setTimeout(() => {
        els.timeText.textContent = data[timeKey];
        els.timeText.style.opacity = 1;
    }, 200);

    // 執行打字機
    typeText(data.greeting);

    // 更新天空背景
    updateAmbience(timeKey);
}

// 背景氛圍切換 - 專屬「天空藍」版本
function updateAmbience(timeKey) {
    if(timeKey === 'morning') {
        // 早晨：清新的淡藍色 + 一點點晨曦白 (Fresh Morning Blue)
        els.body.style.backgroundImage = "linear-gradient(to top, #accbee 0%, #e7f0fd 100%)";
    } else if (timeKey === 'afternoon') {
        // 下午：飽和度稍高，溫暖明亮的蔚藍 (Sunny Sky Blue)
        els.body.style.backgroundImage = "linear-gradient(120deg, #89f7fe 0%, #66a6ff 100%)";
    } else {
        // 晚上：深邃但溫柔的夜空藍，不是全黑 (Deep Warm Night Blue)
        els.body.style.backgroundImage = "linear-gradient(to top, #1e3c72 0%, #2a5298 100%)";
    }
}

// 6. 核心功能：語音朗讀 (不變)
function speakGreeting() {
    const data = i18n[currentLang];
    if ('speechSynthesis' in window) {
        const utterance = new SpeechSynthesisUtterance(data.greeting);
        utterance.lang = data.speak;
        utterance.rate = 0.8;
        utterance.pitch = 1.1; 
        window.speechSynthesis.cancel(); 
        window.speechSynthesis.speak(utterance);
    } else {
        alert("您的瀏覽器不支援語音功能");
    }
}

// 7. 事件監聽器
els.langSelect.addEventListener('change', (e) => {
    currentLang = e.target.value;
    updateUI();
});

els.refreshBtn.addEventListener('click', () => {
    updateUI();
});

els.speakBtn.addEventListener('click', speakGreeting);

// 8. 初始化
window.addEventListener('DOMContentLoaded', updateUI);
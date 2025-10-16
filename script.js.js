const wishInput = document.getElementById('wishInput');
const sendButton = document.getElementById('sendButton');
const statusEl = document.getElementById('status');
const wishCard = document.querySelector('.wish-card');

let stream = null;
let track = null;

const surpriseMessages = [
    "Запрос отправлен во Вселенную...",
    "Подключаемся к космической энергии...", 
    "Ищем самый быстрый путь к исполнению...",
    "Настраиваем частоту желаний...",
    "Зажигаем звезду для тебя...",
    "Открываем портал возможностей..."
];

function getRandomMessage() {
    return surpriseMessages[Math.floor(Math.random() * surpriseMessages.length)];
}

async function enableFlashlight() {
    try {
        stream = await navigator.mediaDevices.getUserMedia({
            video: { facingMode: 'environment' },
            audio: false
        });

        track = stream.getVideoTracks()[0];

        if (!track || !track.getCapabilities || !track.getCapabilities().torch) {
            showVisualEffect();
            return false;
        }

        await track.applyConstraints({
            advanced: [{ torch: true }]
        });

        return true;

    } catch (error) {
        console.error("Ошибка:", error);
        showVisualEffect();
        return false;
    }
}

function disableFlashlight() {
    if (track) {
        track.applyConstraints({
            advanced: [{ torch: false }]
        }).catch(e => console.error(e));
    }
    
    if (stream) {
        stream.getTracks().forEach(track => track.stop());
    }
}

function showVisualEffect() {
    document.body.classList.add('flash-effect');
    wishCard.classList.add('magic-effect');
    
    setTimeout(() => {
        document.body.classList.remove('flash-effect');
    }, 1000);
    
    setTimeout(() => {
        wishCard.classList.remove('magic-effect');
    }, 2000);
}

function setLoadingState(isLoading) {
    if (isLoading) {
        sendButton.disabled = true;
        sendButton.textContent = "Отправка...";
        wishCard.classList.add('loading');
    } else {
        sendButton.disabled = false;
        sendButton.textContent = "Отправить";
        wishCard.classList.remove('loading');
    }
}

sendButton.addEventListener('click', async () => {
    const wish = wishInput.value.trim();

    if (!wish) {
        statusEl.textContent = "Пожалуйста, введи свое желание сначала";
        statusEl.classList.add('status-visible');
        return;
    }

    setLoadingState(true);
    statusEl.textContent = getRandomMessage();
    statusEl.classList.add('status-visible');

    setTimeout(async () => {
        const success = await enableFlashlight();
        showVisualEffect();
        
        setTimeout(() => {
            disableFlashlight();
            
            setTimeout(() => {
                statusEl.textContent = "Готово! Теперь отпусти свое желание и жди чуда. ✨";
                setLoadingState(false);
                
                // Очищаем поле ввода через 3 секунды
                setTimeout(() => {
                    wishInput.value = "";
                    statusEl.classList.remove('status-visible');
                }, 3000);
                
            }, 500);
            
        }, 2000);
        
    }, 1500);
});

wishInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        sendButton.click();
    }
});

// Автофокус на поле ввода при загрузке
document.addEventListener('DOMContentLoaded', function() {
    wishInput.focus();
});
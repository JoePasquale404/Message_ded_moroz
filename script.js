// Letter opening functionality
const letter = document.getElementById('letter');
const letterContent = document.getElementById('letterContent');
const closeBtn = document.getElementById('closeBtn');
const body = document.body;

// Create overlay
const overlay = document.createElement('div');
overlay.className = 'overlay';
body.appendChild(overlay);

// Open letter
letter.addEventListener('click', () => {
    letterContent.classList.add('letter-content--open');
    overlay.classList.add('overlay--visible');
    body.style.overflow = 'hidden';
});

// Close letter
closeBtn.addEventListener('click', () => {
    letterContent.classList.remove('letter-content--open');
    overlay.classList.remove('overlay--visible');
    body.style.overflow = '';
});

// Close on overlay click
overlay.addEventListener('click', () => {
    letterContent.classList.remove('letter-content--open');
    overlay.classList.remove('overlay--visible');
    body.style.overflow = '';
});

// Close on Escape key
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && letterContent.classList.contains('letter-content--open')) {
        letterContent.classList.remove('letter-content--open');
        overlay.classList.remove('overlay--visible');
        body.style.overflow = '';
    }
});

// Snow animation
const snowContainer = document.getElementById('snowContainer');
const snowflakes = ['❄', '❅', '❆', '✻', '✼', '✽', '✾', '✿'];

function createSnowflake() {
    const snowflake = document.createElement('div');
    snowflake.className = 'snowflake';
    snowflake.textContent = snowflakes[Math.floor(Math.random() * snowflakes.length)];
    
    const size = Math.random() * 20 + 10;
    snowflake.style.fontSize = size + 'px';
    snowflake.style.left = Math.random() * 100 + '%';
    snowflake.style.animationDuration = Math.random() * 3 + 2 + 's';
    snowflake.style.animationDelay = Math.random() * 2 + 's';
    snowflake.style.opacity = Math.random() * 0.5 + 0.5;
    
    snowContainer.appendChild(snowflake);
    
    // Remove snowflake after animation
    setTimeout(() => {
        snowflake.remove();
    }, 5000);
}

// Create snowflakes periodically
function startSnow() {
    setInterval(createSnowflake, 300);
}

// Start snow animation
startSnow();

// Create initial snowflakes
for (let i = 0; i < 30; i++) {
    setTimeout(createSnowflake, i * 100);
}


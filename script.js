// Create floating hearts background
function createHeart() {
    const heartsContainer = document.getElementById('hearts');
    const heart = document.createElement('div');
    heart.classList.add('floating-heart');
    heart.innerHTML = ['💕', '❤️', '💖', '💗', '💓', '💘'][Math.floor(Math.random() * 6)];
    heart.style.left = Math.random() * 100 + 'vw';
    heart.style.fontSize = (Math.random() * 20 + 15) + 'px';
    heart.style.animationDuration = (Math.random() * 3 + 3) + 's';
    heartsContainer.appendChild(heart);
    
    // Remove heart after animation
    setTimeout(() => {
        heart.remove();
    }, 6000);
}

// Continuously create hearts
setInterval(createHeart, 300);

// Get elements
const questionCard = document.getElementById('questionCard');
const yesCard = document.getElementById('yesCard');
const yesBtn = document.getElementById('yesBtn');
const noBtn = document.getElementById('noBtn');

// Yes button click - show celebration
yesBtn.addEventListener('click', function() {
    questionCard.classList.add('hidden');
    yesCard.classList.remove('hidden');
    
    // Create burst of hearts
    for (let i = 0; i < 30; i++) {
        setTimeout(createHeart, i * 50);
    }
});

// No button - make it run away!
let noClickCount = 0;
const messages = [
    "Are you sure? 🥺",
    "Please reconsider! 💔",
    "Pretty please? 🙏",
    "I'll be sad... 😢",
    "One more chance? 💕"
];

noBtn.addEventListener('mouseover', function() {
    // Make the button run away
    const maxX = window.innerWidth - noBtn.offsetWidth - 50;
    const maxY = window.innerHeight - noBtn.offsetHeight - 50;
    
    const randomX = Math.random() * maxX;
    const randomY = Math.random() * maxY;
    
    noBtn.style.position = 'fixed';
    noBtn.style.left = randomX + 'px';
    noBtn.style.top = randomY + 'px';
    noBtn.style.zIndex = '1000';
});

noBtn.addEventListener('click', function() {
    noClickCount++;
    if (noClickCount < messages.length) {
        noBtn.textContent = messages[noClickCount];
    } else {
        // After many attempts, shrink the no button
        noBtn.style.transform = 'scale(' + Math.max(0.3, 1 - noClickCount * 0.1) + ')';
    }
    
    // Also make yes button bigger
    const currentScale = 1 + noClickCount * 0.1;
    yesBtn.style.transform = 'scale(' + Math.min(currentScale, 1.5) + ')';
});

// Touch support for mobile
noBtn.addEventListener('touchstart', function(e) {
    e.preventDefault();
    const maxX = window.innerWidth - noBtn.offsetWidth - 50;
    const maxY = window.innerHeight - noBtn.offsetHeight - 50;
    
    const randomX = Math.random() * maxX;
    const randomY = Math.random() * maxY;
    
    noBtn.style.position = 'fixed';
    noBtn.style.left = randomX + 'px';
    noBtn.style.top = randomY + 'px';
    noBtn.style.zIndex = '1000';
});

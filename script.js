document.addEventListener('DOMContentLoaded', () => {
    const btnYes = document.getElementById('btn-yes');
    const btnNo = document.getElementById('btn-no');
    
    const questionSection = document.getElementById('question-section');
    const celebrationSection = document.getElementById('celebration-section');
    const rejectionSection = document.getElementById('rejection-section');
    const celebrationBg = document.getElementById('celebration-bg');

    // Function to create floating hearts
    function createHeart() {
        const heart = document.createElement('div');
        heart.classList.add('heart');
        heart.innerHTML = '💖';
        heart.style.left = Math.random() * 100 + 'vw';
        heart.style.animationDuration = Math.random() * 2 + 3 + 's'; // 3-5s
        celebrationBg.appendChild(heart);

        // Remove heart after animation
        setTimeout(() => {
            heart.remove();
        }, 5000);
    }

    // Start celebration
    btnYes.addEventListener('click', () => {
        questionSection.classList.remove('visible');
        questionSection.classList.add('hidden');
        
        celebrationSection.classList.remove('hidden');
        celebrationSection.classList.add('visible');

        // Start heart rain
        setInterval(createHeart, 300);
        
        // Burst of hearts immediately
        for(let i=0; i<10; i++) {
            setTimeout(createHeart, i * 100);
        }
    });

    // Handle rejection
    btnNo.addEventListener('click', () => {
        questionSection.classList.remove('visible');
        questionSection.classList.add('hidden');

        rejectionSection.classList.remove('hidden');
        rejectionSection.classList.add('visible');

        document.body.classList.add('sad-mode');
    });
});

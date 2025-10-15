// Confetti animation
const confettiContainer = document.getElementById('confetti');

function createConfetti() {
  const confetti = document.createElement('div');
  confetti.classList.add('confetti');
  confetti.style.left = Math.random() * window.innerWidth + 'px';
  confetti.style.backgroundColor = `hsl(${Math.random()*360}, 100%, 70%)`;
  confettiContainer.appendChild(confetti);

  let fall = 0;
  const interval = setInterval(() => {
    fall += 5 + Math.random() * 5;
    confetti.style.top = fall + 'px';
    if(fall > window.innerHeight) {
      confetti.remove();
      clearInterval(interval);
    }
  }, 20);
}

setInterval(createConfetti, 100);

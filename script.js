// Floating balloons animation (home page)
const balloons = document.querySelectorAll('.balloon');
balloons.forEach(balloon => {
  let randomX = Math.random() * 100;
  balloon.style.left = randomX + 'vw';
  let speed = 5 + Math.random() * 5;
  balloon.animate([
    { transform: 'translateY(100vh)' },
    { transform: 'translateY(-100px)' }
  ], {
    duration: speed * 1000,
    iterations: Infinity,
    direction: 'alternate'
  });
});

// Message page tap-to-reveal (if used)
const messageLines = document.getElementById('message-lines');
if(messageLines){
  const lines = [
    "Extreme laziness caused this delay.",
    "Calendar negligence is real.",
    "Overconfidence that birthdays last forever.",
    "But here you are, one year older anyway!"
  ];
  let index = 0;
  messageLines.addEventListener('click', () => {
    if(index < lines.length){
      const p = document.createElement('p');
      p.textContent = lines[index];
      p.style.marginTop = '8px';
      messageLines.appendChild(p);
      index++;
    }
  });
}

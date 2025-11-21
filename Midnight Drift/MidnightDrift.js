document.querySelectorAll('.navbar a').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    e.preventDefault(); 
    const targetId = this.getAttribute('href').substring(1);
    document.getElementById(targetId).scrollIntoView({
      behavior: 'smooth',  
      block: 'start'     
    });
  });
});

const music = new Audio('https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3'); // Sample music link
music.loop = true;

document.getElementById('startMusic').addEventListener('click', () => {
  music.play();
});
document.getElementById('stopMusic').addEventListener('click', () => {
  music.pause();
  music.currentTime = 0;
});

document.querySelectorAll('.orderBtn').forEach(btn => {
  btn.addEventListener('click', () => {
    const drinkDiv = btn.closest('.drink');
    const brand = drinkDiv.getAttribute('data‑brand');
    const resultDiv = document.getElementById('orderResult');
    resultDiv.textContent = `Thank you! You ordered a drink from ${brand}. We'll prepare it soon.`;
  });
});

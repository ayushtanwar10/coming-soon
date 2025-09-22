// COUNTDOWN
const LAUNCH_AT = new Date('2025-12-01T10:30:00+05:30').getTime();
function updateCountdown(){
  const now = Date.now();
  let diff = Math.max(0, LAUNCH_AT - now);
  let d = Math.floor(diff / (1000*60*60*24));
  diff -= d*(1000*60*60*24);
  let h = Math.floor(diff / (1000*60*60));
  diff -= h*(1000*60*60);
  let m = Math.floor(diff / (1000*60));
  diff -= m*(1000*60);
  let s = Math.floor(diff / 1000);
  document.getElementById('days').textContent = String(d).padStart(2,'0');
  document.getElementById('hours').textContent = String(h).padStart(2,'0');
  document.getElementById('minutes').textContent = String(m).padStart(2,'0');
  document.getElementById('seconds').textContent = String(s).padStart(2,'0');
}
setInterval(updateCountdown, 1000);
updateCountdown();

// LIVE YEAR
document.getElementById('year').textContent = new Date().getFullYear();

// CONFETTI ON SIGNUP
document.getElementById('signup').addEventListener('submit', function(e){
  e.preventDefault();
  showConfetti();
  this.reset();
});

// Confetti Animation
function showConfetti(){
  const container = document.querySelector('.confetti-container');
  for(let i=0;i<40;i++){
    let conf = document.createElement('div');
    conf.className = 'confetti';
    conf.style.left = (Math.random()*100) + 'vw';
    conf.style.background = (["#43aa8b","#ee7e37","#d74c1a","#f9c74f","#fff"])[Math.floor(Math.random()*5)];
    conf.style.animationDelay = (Math.random()*0.9)+'s';
    conf.style.width = conf.style.height = (12 + 12*Math.random())+'px';
    conf.style.borderRadius = Math.random()>.7?'50%':Math.random()>.5?'33%':'8px';
    container.appendChild(conf);
    setTimeout(()=>conf.remove(), 2400);
  }
}
const style = document.createElement('style');
style.innerHTML = `
.confetti {
  position: fixed;
  bottom: 0;
  opacity: 0.82;
  pointer-events: none;
  z-index: 10;
  animation: fall .99s cubic-bezier(.94,.08,.63,.98) forwards, spin 2.1s linear;
}
@keyframes fall {
  0% { transform: translateY(0) scale(1.2) }
  70% { opacity: 1 }
  87% { transform: translateY(-20px) }
  100% { transform: translateY(-45vh) scale(.6) }
}
@keyframes spin {
  from { transform: rotate(0); }
  to { transform: rotate(370deg);}
}`;
document.head.appendChild(style);

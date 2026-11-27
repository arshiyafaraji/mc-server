// Navbar scroll
const nav = document.getElementById('nav');
window.addEventListener('scroll', () => {
  nav.classList.toggle('scrolled', window.scrollY > 40);
});

// Copy IP
const ipBtn = document.getElementById('ipBtn');
const ipText = document.getElementById('ipText');
ipBtn.addEventListener('click', () => {
  navigator.clipboard.writeText(ipText.textContent).then(() => {
    ipBtn.textContent = 'کپی شد';
    ipBtn.classList.add('copied');
    setTimeout(() => {
      ipBtn.textContent = 'کپی';
      ipBtn.classList.remove('copied');
    }, 2000);
  });
});

// Reveal on scroll
const revealObs = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.classList.add('on');
      revealObs.unobserve(e.target);
    }
  });
}, { threshold: 0.1 });
document.querySelectorAll('.reveal').forEach(el => revealObs.observe(el));

// Live player count (subtle)
let players = 42;
function updatePlayers() {
  const persian = players.toString().replace(/\d/g, d => '۰۱۲۳۴۵۶۷۸۹'[d]);
  document.getElementById('playerCount').innerHTML = persian + ' <small>/ ۱۰۰ بازیکن</small>';
  document.getElementById('playerBar').style.width = players + '%';
}
setInterval(() => {
  players = Math.max(30, Math.min(75, players + Math.floor(Math.random() * 5 - 2)));
  updatePlayers();
}, 6000);

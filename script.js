// script.js (optionnel – pour smooth scroll + glow random subtil)
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    e.preventDefault();
    document.querySelector(this.getAttribute('href')).scrollIntoView({
      behavior: 'smooth'
    });
  });
});

// Petit glow pulse sur les boutons (fun)
const btns = document.querySelectorAll('.neon-btn');
setInterval(() => {
  btns.forEach(btn => {
    btn.style.boxShadow = `0 0 ${Math.random()*20 + 15}px rgba(168,85,247,${Math.random()*0.5 + 0.3})`;
  });
}, 3000);
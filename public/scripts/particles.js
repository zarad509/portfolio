document.addEventListener('DOMContentLoaded', function () {
  const particles = document.querySelectorAll('#particle-container .particle');
  const colors = [
    'hsl(340, 80%, 70%)', // pink
    'hsl(200, 80%, 70%)', // blue
    'hsl(120, 80%, 70%)', // green
    'hsl(45, 90%, 70%)',  // yellow
    'hsl(280, 80%, 70%)', // purple
    'hsl(10, 80%, 70%)',  // red
    'hsl(180, 80%, 70%)', // teal
    'hsl(30, 80%, 70%)',  // orange
    'hsl(220, 80%, 70%)', // indigo
    'hsl(60, 80%, 70%)'   // light yellow
  ];

  particles.forEach((particle, i) => {
    // Random size 8px to 20px
    const size = Math.random() * 12 + 8;
    particle.style.width = `${size}px`;
    particle.style.height = `${size}px`;
    // Random color
    particle.style.background = colors[Math.floor(Math.random() * colors.length)];
    // Random initial position
    particle.style.top = `${Math.random() * 90}%`;
    particle.style.left = `${Math.random() * 90}%`;
    // Random opacity
    particle.style.opacity = Math.random() * 0.5 + 0.3;
    // Animation
    animateParticle(particle, i);
  });

  function animateParticle(particle, i) {
    const duration = Math.random() * 30 + 30; // 30s to 60s
    const x = Math.random() * 90;
    const y = Math.random() * 90;
    const delay = -i * 0.2;
    particle.animate([
      { transform: `translate3d(0,0,0)` },
      { transform: `translate3d(${x}vw, ${y}vh, 0)` }
    ], {
      duration: duration * 1000,
      iterations: Infinity,
      direction: 'alternate',
      delay: delay * 1000,
      easing: 'linear'
    });
  }
}); 
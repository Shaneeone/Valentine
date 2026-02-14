// Initialize animation on page load
onload = () => {
  const c = setTimeout(() => {
    document.body.classList.remove("not-loaded");
    clearTimeout(c);
  }, 1000);
  
  // Add interactive features after initial animation
  setTimeout(() => {
    initializeInteractivity();
  }, 2000);
};

// Initialize interactive features
function initializeInteractivity() {
  const flowers = document.querySelectorAll('.flower');
  const body = document.body;
  
  // Add click interaction to flowers
  flowers.forEach((flower, index) => {
    flower.addEventListener('click', (e) => {
      createSparkles(e.clientX, e.clientY);
      flower.style.animation = 'none';
      setTimeout(() => {
        flower.style.animation = '';
      }, 10);
    });
  });
  
  // Add mousemove glow effect
  document.addEventListener('mousemove', (e) => {
    const x = (e.clientX / window.innerWidth) * 100;
    const y = (e.clientY / window.innerHeight) * 100;
    
    // Create subtle glow that follows cursor
    body.style.background = `radial-gradient(circle at ${x}% ${y}%, rgba(167, 255, 238, 0.05) 0%, transparent 50%)`;
  });
  
  // Add keyboard interaction - press space to create a burst
  document.addEventListener('keydown', (e) => {
    if (e.code === 'Space') {
      e.preventDefault();
      createBurst();
    }
  });
}

// Create sparkle effect when clicking flowers
function createSparkles(x, y) {
  const sparkleCount = 12;
  
  for (let i = 0; i < sparkleCount; i++) {
    const sparkle = document.createElement('div');
    sparkle.className = 'sparkle';
    
    const angle = (Math.PI * 2 * i) / sparkleCount;
    const velocity = 2 + Math.random() * 3;
    
    sparkle.style.cssText = `
      position: fixed;
      left: ${x}px;
      top: ${y}px;
      width: 4px;
      height: 4px;
      background: ${Math.random() > 0.5 ? '#a7ffee' : '#ffeb12'};
      border-radius: 50%;
      pointer-events: none;
      z-index: 9999;
      box-shadow: 0 0 10px currentColor;
    `;
    
    document.body.appendChild(sparkle);
    
    // Animate sparkle
    const animation = sparkle.animate([
      {
        transform: 'translate(0, 0) scale(1)',
        opacity: 1
      },
      {
        transform: `translate(${Math.cos(angle) * velocity * 30}px, ${Math.sin(angle) * velocity * 30}px) scale(0)`,
        opacity: 0
      }
    ], {
      duration: 800 + Math.random() * 400,
      easing: 'cubic-bezier(0.25, 0.46, 0.45, 0.94)'
    });
    
    animation.onfinish = () => sparkle.remove();
  }
}

// Create burst effect (triggered by spacebar)
function createBurst() {
  const centerX = window.innerWidth / 2;
  const centerY = window.innerHeight / 2;
  const particleCount = 30;
  
  for (let i = 0; i < particleCount; i++) {
    const particle = document.createElement('div');
    
    const angle = (Math.PI * 2 * i) / particleCount;
    const velocity = 3 + Math.random() * 4;
    const size = 3 + Math.random() * 5;
    const colors = ['#a7ffee', '#23f0ff', '#ffeb12', '#ffd600', '#54b8aa'];
    const color = colors[Math.floor(Math.random() * colors.length)];
    
    particle.style.cssText = `
      position: fixed;
      left: ${centerX}px;
      top: ${centerY}px;
      width: ${size}px;
      height: ${size}px;
      background: ${color};
      border-radius: 50%;
      pointer-events: none;
      z-index: 9999;
      box-shadow: 0 0 15px ${color};
    `;
    
    document.body.appendChild(particle);
    
    // Animate particle
    const animation = particle.animate([
      {
        transform: 'translate(0, 0) scale(1)',
        opacity: 1
      },
      {
        transform: `translate(${Math.cos(angle) * velocity * 60}px, ${Math.sin(angle) * velocity * 60}px) scale(0)`,
        opacity: 0
      }
    ], {
      duration: 1200 + Math.random() * 600,
      easing: 'cubic-bezier(0.25, 0.46, 0.45, 0.94)'
    });
    
    animation.onfinish = () => particle.remove();
  }
  
  // Add message pulse effect
  const message = document.querySelector('.message-text');
  if (message) {
    message.style.animation = 'none';
    setTimeout(() => {
      message.style.animation = 'glow-pulse 3s ease-in-out infinite';
    }, 10);
  }
}

// Add random floating particles in background
function createFloatingParticles() {
  setInterval(() => {
    if (Math.random() > 0.7) { // 30% chance every interval
      const particle = document.createElement('div');
      const startX = Math.random() * window.innerWidth;
      const colors = ['#a7ffee', '#23f0ff', '#ffeb12'];
      const color = colors[Math.floor(Math.random() * colors.length)];
      
      particle.style.cssText = `
        position: fixed;
        left: ${startX}px;
        bottom: -10px;
        width: 2px;
        height: 2px;
        background: ${color};
        border-radius: 50%;
        pointer-events: none;
        z-index: 5;
        opacity: 0.6;
        box-shadow: 0 0 8px ${color};
      `;
      
      document.body.appendChild(particle);
      
      // Animate upward
      const animation = particle.animate([
        {
          transform: `translate(${(Math.random() - 0.5) * 100}px, 0) scale(1)`,
          opacity: 0.6
        },
        {
          transform: `translate(${(Math.random() - 0.5) * 200}px, -${window.innerHeight + 50}px) scale(0.5)`,
          opacity: 0
        }
      ], {
        duration: 8000 + Math.random() * 4000,
        easing: 'linear'
      });
      
      animation.onfinish = () => particle.remove();
    }
  }, 500);
}

// Start floating particles after initial animation
setTimeout(() => {
  createFloatingParticles();
}, 4000);

// Add double-click to reset animation
document.addEventListener('dblclick', () => {
  document.body.classList.add('not-loaded');
  setTimeout(() => {
    document.body.classList.remove('not-loaded');
  }, 100);
});
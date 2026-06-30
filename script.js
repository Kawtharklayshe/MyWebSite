const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function setupReveal() {
  const targets = document.querySelectorAll('.reveal');

  if (reduceMotion) {
    targets.forEach((target) => target.classList.add('in'));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.14, rootMargin: '0px 0px -8% 0px' },
  );

  targets.forEach((target, index) => {
    target.style.animationDelay = `${Math.min(index % 5, 4) * 70}ms`;
    observer.observe(target);
  });
}

function setupTilt() {
  if (reduceMotion) return;

  document.querySelectorAll('.tilt-card').forEach((card) => {
    card.addEventListener('pointermove', (event) => {
      const rect = card.getBoundingClientRect();
      const x = (event.clientX - rect.left) / rect.width - 0.5;
      const y = (event.clientY - rect.top) / rect.height - 0.5;
      card.style.setProperty('--tilt-x', `${x * 5}deg`);
      card.style.setProperty('--tilt-y', `${y * -5}deg`);
    });

    card.addEventListener('pointerleave', () => {
      card.style.setProperty('--tilt-x', '0deg');
      card.style.setProperty('--tilt-y', '0deg');
    });
  });
}

function setupMagneticButtons() {
  if (reduceMotion) return;

  document.querySelectorAll('.magnetic').forEach((button) => {
    button.addEventListener('pointermove', (event) => {
      const rect = button.getBoundingClientRect();
      const x = event.clientX - rect.left - rect.width / 2;
      const y = event.clientY - rect.top - rect.height / 2;
      button.style.setProperty('--magnet-x', `${x * 0.12}px`);
      button.style.setProperty('--magnet-y', `${y * 0.18}px`);
    });

    button.addEventListener('pointerleave', () => {
      button.style.setProperty('--magnet-x', '0px');
      button.style.setProperty('--magnet-y', '0px');
    });
  });
}

setupReveal();
setupTilt();
setupMagneticButtons();

if (!reduceMotion) {
  const hero = document.querySelector('.hero');

  hero?.addEventListener('pointermove', (event) => {
    const rect = hero.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;

    document.documentElement.style.setProperty('--hero-x', `${x * 24}px`);
    document.documentElement.style.setProperty('--hero-y', `${y * 24}px`);
  });

  hero?.addEventListener('pointerleave', () => {
    document.documentElement.style.setProperty('--hero-x', '0px');
    document.documentElement.style.setProperty('--hero-y', '0px');
  });
}

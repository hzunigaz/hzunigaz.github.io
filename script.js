// Mostrar secciones visibles de inmediato + reveal al hacer scroll
const revealEls = document.querySelectorAll('.reveal');

function showVisibleReveals() {
  revealEls.forEach((el) => {
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight * 1.05) {
      el.classList.add('visible');
    }
  });
}

if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  }, { threshold: 0.05 });

  revealEls.forEach((el) => observer.observe(el));
}

window.addEventListener('scroll', showVisibleReveals, { passive: true });
window.addEventListener('load', showVisibleReveals);
showVisibleReveals();

// Clic en el nombre -> regresar hasta arriba
const brandTop = document.getElementById('brand-top');
if (brandTop) {
  brandTop.addEventListener('click', (e) => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

// Parpadeo al clic en botones y cajitas de colores (.tags span)
function triggerBlink(el) {
  el.classList.remove('blink-active');
  void el.offsetWidth;
  el.classList.add('blink-active');
}

document.querySelectorAll('.btn-vfx, .tags span').forEach((el) => {
  el.addEventListener('click', () => triggerBlink(el));
});

// Lightbox para hojas y moodboard
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightbox-img');

if (lightbox && lightboxImg) {
  document.querySelectorAll('.zoomable').forEach((img) => {
    img.addEventListener('click', () => {
      lightboxImg.src = img.currentSrc || img.src;
      lightbox.classList.add('active');
    });
  });
}

// Email Me: copia, refresca y expira la notificación
const emailBtn = document.getElementById('email-btn');
const emailStatus = document.getElementById('email-status');
let emailTimeoutId = null;
let emailFadeId = null;

if (emailBtn && emailStatus) {
  emailBtn.addEventListener('click', async () => {
    const email = (emailBtn.dataset.email || '').trim();
    if (!email) return;

    clearTimeout(emailTimeoutId);
    clearTimeout(emailFadeId);

    emailStatus.classList.remove('is-fading');
    emailStatus.textContent = 'Copying...';

    try {
      await navigator.clipboard.writeText(email);
      emailStatus.textContent = `Copied to clipboard: ${email}`;
    } catch {
      emailStatus.textContent = email;
    }

    emailTimeoutId = setTimeout(() => {
      emailStatus.classList.add('is-fading');
      emailFadeId = setTimeout(() => {
        emailStatus.textContent = '';
        emailStatus.classList.remove('is-fading');
      }, 300);
    }, 3500);
  });
}
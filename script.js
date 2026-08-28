// Año dinámico en el footer
document.getElementById('year').textContent = new Date().getFullYear();

// Revelado de tarjetas al hacer scroll
const revealTargets = document.querySelectorAll('.card-min, .producto');

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('is-visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.15 });

revealTargets.forEach((el) => observer.observe(el));

// Manejo del formulario de cotización (demo, sin backend real)
const form = document.getElementById('cotizar-form');
const note = document.getElementById('form-note');

form.addEventListener('submit', (e) => {
  e.preventDefault();
  const nombre = form.nombre.value.trim();

  note.textContent = `¡Gracias, ${nombre || 'crack'}! Te vamos a escribir a tu email con la cotización.`;
  form.reset();

  // Nota para cuando conectes un backend real (Formspree, EmailJS, etc.):
  // reemplazar este bloque por el envío real de los datos del formulario.
});

// Menú móvil simple
const burger = document.getElementById('burger');
const nav = document.querySelector('.nav__links');

if (burger) {
  burger.addEventListener('click', () => {
    const isOpen = nav.style.display === 'flex';
    nav.style.display = isOpen ? 'none' : 'flex';
    nav.style.flexDirection = 'column';
    nav.style.position = 'absolute';
    nav.style.top = '100%';
    nav.style.left = '0';
    nav.style.right = '0';
    nav.style.background = '#1c1c1e';
    nav.style.padding = '1.5rem';
    nav.style.borderBottom = '1px solid rgba(255,255,255,0.08)';
  });
}

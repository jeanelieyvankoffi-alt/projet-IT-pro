/* =========================================
   KOFFY PROFESSIONAL IT SERVICES — Document.js
   ========================================= */

// BOUTON RETOUR EN HAUT
const scrollTopBtn = document.getElementById('scrollTop');
if (scrollTopBtn) {
  window.addEventListener('scroll', () => {
    if (window.scrollY > 400) scrollTopBtn.classList.add('show');
    else scrollTopBtn.classList.remove('show');
  }, { passive: true });
  scrollTopBtn.addEventListener('click', () => window.scrollTo({ top: 0 }));
}

// MENU MOBILE
const navbar = document.getElementById('navbar');
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('navLinks');

if (hamburger && navLinks) {
  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('open');
    navLinks.classList.toggle('open');
  });
  navLinks.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
      hamburger.classList.remove('open');
      navLinks.classList.remove('open');
    });
  });
  document.addEventListener('click', (e) => {
    if (navbar && !navbar.contains(e.target)) {
      hamburger.classList.remove('open');
      navLinks.classList.remove('open');
    }
  });
}

/* =========================================
   FORMULAIRE MULTI-ÉTAPES
   ========================================= */

function nextStep(from) {
  if (!validateStep(from)) return;
  const current = document.getElementById(`step${from}`);
  const next = document.getElementById(`step${from + 1}`);
  if (current && next) {
    current.classList.remove('active');
    next.classList.add('active');
  }
}

function prevStep(from) {
  const current = document.getElementById(`step${from}`);
  const prev = document.getElementById(`step${from - 1}`);
  if (current && prev) {
    current.classList.remove('active');
    prev.classList.add('active');
  }
}

function validateStep(step) {
  let valid = true;
  if (step === 1) {
    const nom = document.getElementById('nom');
    const email = document.getElementById('email');
    const tel = document.getElementById('tel');
    if (!nom?.value.trim()) { showError(nom, 'Veuillez saisir votre nom.'); valid = false; }
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value)) { showError(email, 'E-mail invalide.'); valid = false; }
    if (!tel?.value.trim()) { showError(tel, 'Veuillez saisir votre téléphone.'); valid = false; }
  }
  if (step === 2) {
    const service = document.getElementById('selectedService');
    if (!service?.value) {
      const grid = document.querySelector('.service-select-grid');
      if (grid) {
        grid.style.outline = '2px solid rgba(244,63,110,0.6)';
        grid.style.outlineOffset = '4px';
        grid.style.borderRadius = '16px';
        setTimeout(() => { grid.style.outline = ''; }, 2000);
      }
      valid = false;
    }
  }
  if (step === 3) {
    const msg = document.getElementById('message');
    if (!msg?.value.trim()) { showError(msg, 'Veuillez décrire votre besoin.'); valid = false; }
  }
  return valid;
}

function showError(el, message) {
  if (!el) return;
  const wrap = el.closest('.input-wrap') || el.closest('.textarea-wrap') || el.parentElement;
  if (!wrap) return;
  el.style.borderColor = '#F43F6E';
  setTimeout(() => { el.style.borderColor = ''; }, 2500);
  wrap.parentElement.querySelectorAll('.error-tip').forEach(e => e.remove());
  const tip = document.createElement('span');
  tip.className = 'error-tip';
  tip.style.cssText = 'display:block;color:#F43F6E;font-size:0.75rem;margin-top:4px;padding-left:4px;';
  tip.textContent = message;
  wrap.parentElement.appendChild(tip);
  setTimeout(() => tip.remove(), 3000);
}

function selectService(el, name) {
  document.querySelectorAll('.service-option').forEach(o => o.classList.remove('selected'));
  el.classList.add('selected');
  const input = document.getElementById('selectedService');
  if (input) input.value = name;
}

function setUrgency(el, value) {
  document.querySelectorAll('.urgency-btn').forEach(b => b.classList.remove('active'));
  el.classList.add('active');
  const input = document.getElementById('urgence');
  if (input) input.value = value;
}

function submitForm() {
  if (!validateStep(3)) return;
  const nom     = document.getElementById('nom')?.value || '';
  const email   = document.getElementById('email')?.value || '';
  const tel     = document.getElementById('tel')?.value || '';
  const service = document.getElementById('selectedService')?.value || '';
  const urgence = document.getElementById('urgence')?.value || 'Normal';
  const budget  = document.getElementById('budget')?.value || 'Non précisé';
  const message = document.getElementById('message')?.value || '';

  const waMsg = encodeURIComponent(
    `🔵 *KOFFY PROFESSIONAL IT SERVICES*\n` +
    `━━━━━━━━━━━━━━━━━━━\n` +
    `📋 *Nouvelle Demande de Prestation*\n\n` +
    `👤 *Nom :* ${nom}\n` +
    `📧 *Email :* ${email}\n` +
    `📞 *Téléphone :* ${tel}\n\n` +
    `🛠️ *Service demandé :* ${service}\n` +
    `⚡ *Urgence :* ${urgence}\n` +
    `💰 *Budget :* ${budget}\n\n` +
    `💬 *Message :*\n${message}\n\n` +
    `━━━━━━━━━━━━━━━━━━━\n` +
    `_Envoyé depuis le site Koffy IT_`
  );

  const formContent = document.getElementById('formContent');
  const successMsg  = document.getElementById('successMsg');
  if (formContent && successMsg) {
    formContent.style.display = 'none';
    successMsg.style.display = 'block';
  }

  setTimeout(() => {
    window.open(`https://wa.me/2250172258803?text=${waMsg}`, '_blank');
  }, 1200);
}

// Initialisation du formulaire
document.addEventListener('DOMContentLoaded', () => {
  const firstUrgency = document.querySelector('.urgency-btn');
  if (firstUrgency) firstUrgency.classList.add('active');
});

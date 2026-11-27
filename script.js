document.addEventListener('DOMContentLoaded', () => {
  // 1. Menú Móvil
  const navToggle = document.getElementById('navToggle');
  const navLinks = document.getElementById('navLinks');

  navToggle.addEventListener('click', () => {
    navLinks.classList.toggle('open');
  });

  document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => navLinks.classList.remove('open'));
  });

  // 2. Lógica del Tema (Oscuro / Claro)
  const themeToggle = document.getElementById('themeToggle');
  const root = document.documentElement;

  // Comprobar si el usuario ya había elegido un tema antes
  const savedTheme = localStorage.getItem('theme');
  if (savedTheme === 'light') {
    root.setAttribute('data-theme', 'light');
  }

  // Escuchar el clic en el botón
  themeToggle.addEventListener('click', () => {
    if (root.getAttribute('data-theme') === 'light') {
      root.removeAttribute('data-theme');
      localStorage.setItem('theme', 'dark');
    } else {
      root.setAttribute('data-theme', 'light');
      localStorage.setItem('theme', 'light');
    }
  });

  // 3. Copiar Correo
  const copyBtn = document.getElementById('copyEmailBtn');
  if (copyBtn) {
    copyBtn.addEventListener('click', function() {
      navigator.clipboard.writeText('verosusu.1689@gmail.com').then(() => {
        const originalText = this.textContent;
        this.textContent = '¡Copiado!';
        this.style.background = 'var(--accent)';
        this.style.color = 'var(--btn-text)';
        setTimeout(() => {
          this.textContent = originalText;
          this.style.background = '';
          this.style.color = '';
        }, 2000);
      });
    });
  }

  // 4. Animaciones al hacer Scroll
  const revealElements = document.querySelectorAll('.reveal');
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('active');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1, rootMargin: "0px 0px -50px 0px" });

  revealElements.forEach(el => revealObserver.observe(el));
});
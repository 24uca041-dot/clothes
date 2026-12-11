(() => {
  const root = document.documentElement;
  const themeToggle = document.querySelector('.theme-toggle');
  const menuToggle = document.querySelector('.menu-toggle');
  const navContent = document.querySelector('.nav-content');
  const navLinks = document.querySelectorAll('.nav-links a');
  const typingTarget = document.querySelector('.typing-text');
  const copyButton = document.querySelector('.copy-email');
  const toast = document.querySelector('.toast');
  const yearTarget = document.querySelector('#current-year');
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const setTheme = (theme) => {
    root.dataset.theme = theme;
    const lightMode = theme === 'light';
    themeToggle.setAttribute('aria-label', `Switch to ${lightMode ? 'dark' : 'light'} mode`);
    themeToggle.title = `Switch to ${lightMode ? 'dark' : 'light'} mode`;
  };

  let savedTheme = null;
  try {
    savedTheme = localStorage.getItem('portfolio-theme');
  } catch (error) {
    // Theme persistence is optional when storage is unavailable.
  }
  setTheme(savedTheme === 'light' ? 'light' : 'dark');

  themeToggle.addEventListener('click', () => {
    const nextTheme = root.dataset.theme === 'dark' ? 'light' : 'dark';
    setTheme(nextTheme);
    try {
      localStorage.setItem('portfolio-theme', nextTheme);
    } catch (error) {
      // The selected theme remains active for the current page view.
    }
  });

  menuToggle.addEventListener('click', () => {
    const isOpen = menuToggle.getAttribute('aria-expanded') === 'true';
    menuToggle.setAttribute('aria-expanded', String(!isOpen));
    menuToggle.setAttribute('aria-label', isOpen ? 'Open navigation menu' : 'Close navigation menu');
    navContent.classList.toggle('is-open', !isOpen);
  });

  navLinks.forEach((link) => {
    link.addEventListener('click', () => {
      menuToggle.setAttribute('aria-expanded', 'false');
      menuToggle.setAttribute('aria-label', 'Open navigation menu');
      navContent.classList.remove('is-open');
    });
  });

  if (typingTarget) {
    const roles = ['a BCA Student', 'an Aspiring Front-End Web Developer'];
    if (reducedMotion) {
      typingTarget.textContent = roles[0];
    } else {
      let roleIndex = 0;
      let characterIndex = 0;
      let deleting = false;

      const typeRole = () => {
        const role = roles[roleIndex];
        typingTarget.textContent = role.slice(0, characterIndex);
        if (!deleting && characterIndex < role.length) {
          characterIndex += 1;
          window.setTimeout(typeRole, 75);
        } else if (!deleting) {
          deleting = true;
          window.setTimeout(typeRole, 1450);
        } else if (characterIndex > 0) {
          characterIndex -= 1;
          window.setTimeout(typeRole, 34);
        } else {
          deleting = false;
          roleIndex = (roleIndex + 1) % roles.length;
          window.setTimeout(typeRole, 280);
        }
      };
      typeRole();
    }
  }

  if ('IntersectionObserver' in window) {
    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    document.querySelectorAll('.reveal').forEach((element) => revealObserver.observe(element));
  } else {
    document.querySelectorAll('.reveal').forEach((element) => element.classList.add('is-visible'));
  }

  let toastTimeout;
  const showToast = (message) => {
    toast.textContent = message;
    toast.classList.add('is-visible');
    window.clearTimeout(toastTimeout);
    toastTimeout = window.setTimeout(() => toast.classList.remove('is-visible'), 1900);
  };

  const copyText = async (text) => {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      return;
    }
    const temporaryInput = document.createElement('textarea');
    temporaryInput.value = text;
    temporaryInput.setAttribute('readonly', '');
    temporaryInput.style.position = 'fixed';
    temporaryInput.style.opacity = '0';
    document.body.appendChild(temporaryInput);
    temporaryInput.select();
    const copied = document.execCommand('copy');
    temporaryInput.remove();
    if (!copied) {
      throw new Error('Clipboard copy was not permitted by this browser.');
    }
  };

  copyButton.addEventListener('click', async () => {
    try {
      await copyText(copyButton.dataset.email);
      showToast('Copied!');
    } catch (error) {
      showToast('Unable to copy email. Please copy it manually.');
    }
  });

  if (yearTarget) {
    yearTarget.textContent = String(new Date().getFullYear());
  }
})();

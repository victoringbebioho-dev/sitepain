document.addEventListener('DOMContentLoaded', () => {
  if (window.AOS) {
    window.AOS.init({
      once: true,
      duration: 1000,
    });
  }

  const menuButton = document.getElementById('menu-toggle');
  const menu = document.getElementById('navbar-default');

  if (menuButton && menu) {
    menuButton.addEventListener('click', () => {
      const isHidden = menu.classList.toggle('hidden');
      menuButton.setAttribute('aria-expanded', String(!isHidden));
    });

    menu.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        if (window.innerWidth < 768) {
          menu.classList.add('hidden');
          menuButton.setAttribute('aria-expanded', 'false');
        }
      });
    });
  }

  const backToTop = document.getElementById('backToTop');
  if (backToTop) {
    const toggleButton = () => {
      backToTop.classList.toggle('hidden', window.scrollY < 400);
    };

    toggleButton();
    window.addEventListener('scroll', toggleButton, { passive: true });
    backToTop.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  const form = document.getElementById('contact-form');
  const formMessage = document.getElementById('form-message');

  if (form && formMessage) {
    form.addEventListener('submit', (event) => {
      event.preventDefault();

      const formData = new FormData(form);
      const name = formData.get('name')?.toString().trim() || 'Client';
      const email = formData.get('email')?.toString().trim() || 'Non communiqué';
      const products = formData.get('products')?.toString().trim() || 'Non précisé';
      const message = formData.get('message')?.toString().trim() || 'Aucun message détaillé';

      const subject = `Demande de ${name}`;
      const body = `Nom : ${name}\r\nEmail : ${email}\r\nProduits : ${products}\r\nMessage : ${message}`;

      window.location.href = `mailto:atawaroua@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      formMessage.classList.remove('hidden');
      formMessage.textContent = 'Votre demande a été préparée. Votre client de messagerie va s’ouvrir pour l’envoi.';
      form.reset();
    });
  }

  const typewriter = document.getElementById('typewriter');
  if (!typewriter) return;

  const text = 'ATAROUWA !';
  let index = 0;
  let isDeleting = false;

  const typeWriter = () => {
    typewriter.textContent = isDeleting
      ? text.substring(0, index - 1)
      : text.substring(0, index + 1);

    if (!isDeleting) {
      index += 1;

      if (index === text.length) {
        isDeleting = true;
        setTimeout(typeWriter, 1500);
        return;
      }
    } else {
      index -= 1;

      if (index === 0) {
        isDeleting = false;
        setTimeout(typeWriter, 500);
        return;
      }
    }

    setTimeout(typeWriter, isDeleting ? 80 : 120);
  };

  typeWriter();
});

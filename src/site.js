const menuButton = document.querySelector('[data-menu-toggle]');
const mobileMenu = document.querySelector('[data-mobile-menu]');

if (menuButton && mobileMenu) {
  menuButton.addEventListener('click', () => {
    const open = menuButton.getAttribute('aria-expanded') === 'true';
    menuButton.setAttribute('aria-expanded', String(!open));
    mobileMenu.dataset.open = String(!open);
    document.body.classList.toggle('menu-open', !open);
  });

  mobileMenu.querySelectorAll('a').forEach((link) => link.addEventListener('click', () => {
    menuButton.setAttribute('aria-expanded', 'false');
    mobileMenu.dataset.open = 'false';
    document.body.classList.remove('menu-open');
  }));
}

const header = document.querySelector('.site-header');
const updateHeader = () => header?.classList.toggle('is-scrolled', window.scrollY > 16);
updateHeader();
window.addEventListener('scroll', updateHeader, { passive: true });

const revealObserver = 'IntersectionObserver' in window
  ? new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          revealObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 })
  : null;

document.querySelectorAll('[data-reveal]').forEach((element) => {
  if (revealObserver) revealObserver.observe(element);
  else element.classList.add('is-visible');
});

document.querySelectorAll('[data-service-filter]').forEach((button) => {
  button.addEventListener('click', () => {
    const filter = button.dataset.serviceFilter;
    document.querySelectorAll('[data-service-filter]').forEach((item) => {
      item.classList.toggle('is-active', item === button);
      item.setAttribute('aria-pressed', String(item === button));
    });
    document.querySelectorAll('[data-service-card]').forEach((card) => {
      card.hidden = filter !== 'all' && card.dataset.category !== filter;
    });
  });
});

const blogSearch = document.querySelector('[data-blog-search]');
const blogCards = [...document.querySelectorAll('[data-blog-card]')];
const blogCount = document.querySelector('[data-blog-count]');
const blogEmpty = document.querySelector('[data-blog-empty]');
let activeBlogCategory = 'all';

const updateBlogResults = () => {
  const query = blogSearch?.value.trim().toLowerCase() ?? '';
  let visible = 0;
  blogCards.forEach((card) => {
    const matchesCategory = activeBlogCategory === 'all' || card.dataset.category === activeBlogCategory;
    const matchesSearch = !query || card.dataset.search.includes(query);
    card.hidden = !(matchesCategory && matchesSearch);
    if (!card.hidden) visible += 1;
  });
  if (blogCount) blogCount.textContent = `${visible} ${visible === 1 ? 'article' : 'articles'}`;
  if (blogEmpty) blogEmpty.hidden = visible !== 0;
};

document.querySelectorAll('[data-blog-filter]').forEach((button) => {
  button.addEventListener('click', () => {
    activeBlogCategory = button.dataset.blogFilter;
    document.querySelectorAll('[data-blog-filter]').forEach((item) => {
      item.classList.toggle('is-active', item === button);
      item.setAttribute('aria-pressed', String(item === button));
    });
    updateBlogResults();
  });
});

blogSearch?.addEventListener('input', updateBlogResults);

const form = document.querySelector('[data-contact-form]');
if (form) {
  const status = form.querySelector('[data-form-status]');
  const params = new URLSearchParams(window.location.search);
  if (params.get('intent') === 'consultation') {
    form.elements.interest.value = 'consultation';
    form.elements.subject.value = 'Request a Free Consultation';
  }
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    form.querySelectorAll('[aria-invalid="true"]').forEach((field) => field.removeAttribute('aria-invalid'));
    if (!form.checkValidity()) {
      form.querySelectorAll(':invalid').forEach((field) => field.setAttribute('aria-invalid', 'true'));
      status.textContent = 'Please complete the highlighted fields before sending.';
      status.dataset.state = 'error';
      form.reportValidity();
      return;
    }
    const name = form.elements.name.value.trim().split(' ')[0];
    status.textContent = `Thanks, ${name}. Your consultation request is ready to send. Connect a form service to deliver live inquiries.`;
    status.dataset.state = 'success';
    form.reset();
  });
}

document.querySelectorAll('[data-current-year]').forEach((element) => {
  element.textContent = new Date().getFullYear();
});

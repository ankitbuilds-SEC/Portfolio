(() => {
  const configuredApiBase = typeof window.__API_BASE__ === 'string' ? window.__API_BASE__.trim().replace(/\/$/, '') : '';
  const apiBase = configuredApiBase || (window.location.hostname === 'localhost' ? 'http://localhost:3000' : null);
  const header = document.querySelector('.site-header');
  const toggle = document.querySelector('.menu-toggle'); const menu = document.querySelector('#site-menu');
  const links = [...document.querySelectorAll('.nav-link')]; const sections = [...document.querySelectorAll('main section[id]')];
  const closeMenu = () => { menu?.classList.remove('open'); toggle?.setAttribute('aria-expanded', 'false'); };
  toggle?.addEventListener('click', () => { const open = menu.classList.toggle('open'); toggle.setAttribute('aria-expanded', String(open)); });
  links.forEach(link => link.addEventListener('click', closeMenu));
  menu?.addEventListener('click', event => { if (event.target.closest('a[href^="#"]')) closeMenu(); });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && menu?.classList.contains('open')) {
      closeMenu();
      toggle?.focus();
    }
  });
  const progressBar = document.querySelector('#scroll-progress-bar');
  const backToTop = document.querySelector('#back-to-top');
  backToTop?.classList.add('back-to-top');
  const activeNav = () => { const current = sections.reduce((active, section) => scrollY + 150 >= section.offsetTop ? section.id : active, 'home'); links.forEach(link => link.classList.toggle('active', link.hash === `#${current}`)); header.classList.toggle('scrolled', scrollY > 20); if (progressBar) { const distance = document.documentElement.scrollHeight - innerHeight; progressBar.style.width = `${distance > 0 ? Math.min(100, scrollY / distance * 100) : 0}%`; } backToTop?.classList.toggle('visible', scrollY > 420); }; window.addEventListener('scroll', activeNav, { passive: true }); window.addEventListener('resize', activeNav); activeNav();
  const items = document.querySelectorAll('.reveal'); const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  if ('IntersectionObserver' in window && !reduced) { const observer = new IntersectionObserver(entries => entries.forEach(entry => { if (entry.isIntersecting) { entry.target.classList.add('visible'); observer.unobserve(entry.target); } }), { threshold: .12 }); items.forEach(item => observer.observe(item)); } else items.forEach(item => item.classList.add('visible'));

  const roleElement = document.querySelector('#typed-role');
  if (roleElement && !reduced) {
    const roles = ['Python', 'SQL', 'Power BI', 'Generative AI', 'Data Analytics'];
    let roleIndex = 0;
    let characterIndex = roles[0].length;
    let deleting = true;
    const typeRole = () => {
      const role = roles[roleIndex];
      characterIndex += deleting ? -1 : 1;
      roleElement.textContent = role.slice(0, characterIndex);
      let delay = deleting ? 38 : 65;
      if (characterIndex === 0) { deleting = false; roleIndex = (roleIndex + 1) % roles.length; delay = 280; }
      else if (characterIndex === role.length) { deleting = true; delay = 1500; }
      window.setTimeout(typeRole, delay);
    };
    window.setTimeout(typeRole, 1800);
  }

  async function loadEducation() { const grid = document.querySelector('#educationGrid'); if (!grid || !apiBase) return; try { const response = await fetch(`${apiBase}/api/education`); if (!response.ok) throw new Error('Education unavailable'); const records = await response.json(); if (!Array.isArray(records) || !records.length) return; grid.innerHTML = records.map((record, index) => `<article class="education-card reveal visible"><div class="education-year">${record.period ? escapeHtml(record.period) : `${escapeHtml(record.start_year || '')}<br><span>—</span><br>${escapeHtml(record.end_year || '')}`}</div><div class="education-details"><p class="card-index">${String(index + 1).padStart(2, '0')} / ${record.status || 'EDUCATION'}</p><h3>${escapeHtml(record.degree || record.title || '')}</h3><p class="degree">${escapeHtml(record.field_of_study || '')}</p><p class="college">${escapeHtml(record.institution || record.college || '')}</p></div><div class="cgpa"><span>${escapeHtml(record.score_label || 'CGPA')}</span><strong>${escapeHtml(record.score || record.cgpa || '—')}</strong>${record.score_suffix ? `<small>${escapeHtml(record.score_suffix)}</small>` : ''}</div></article>`).join(''); } catch { /* Static verified education remains visible when API is unavailable. */ } }
  const escapeHtml = value => String(value).replace(/[&<>'"]/g, char => ({ '&':'&amp;', '<':'&lt;', '>':'&gt;', "'":'&#39;', '"':'&quot;' }[char])); loadEducation();

  document.querySelector('.copy-email')?.addEventListener('click', async event => { const button = event.currentTarget; try { await navigator.clipboard.writeText(button.dataset.email); button.innerHTML = 'Copied <span>✓</span>'; setTimeout(() => { button.innerHTML = 'Copy email <span>⧉</span>'; }, 1600); } catch { button.textContent = 'Use the email link above'; } });
  document.querySelectorAll('[data-resume-request]').forEach(link => link.addEventListener('click', () => {
    const subject = document.querySelector('#subject');
    const message = document.querySelector('#message');
    const status = document.querySelector('#form-status');
    if (subject) subject.value = 'Resume request';
    if (message && !message.value.trim()) message.value = 'Hello Ankit, please share your resume for my review.';
    if (status) status.textContent = 'Complete the form to request Ankit’s resume.';
    window.setTimeout(() => subject?.focus(), 500);
  }));
  const form = document.querySelector('#contact-form');
  const formStatus = document.querySelector('#form-status');
  const fieldError = (field, value, input) => {
    if (!value) return 'This field is required.';
    if (field === 'name' && value.length < 2) return 'Enter at least 2 characters.';
    if (field === 'email' && !input.validity.valid) return 'Enter a valid email address.';
    if (field === 'subject' && value.length < 3) return 'Enter at least 3 characters.';
    if (field === 'message' && value.length < 20) return 'Enter at least 20 characters.';
    return '';
  };
  form?.addEventListener('submit', event => {
    event.preventDefault();
    const data = new FormData(form);
    let valid = true;
    ['name', 'email', 'subject', 'message'].forEach(field => {
      const value = String(data.get(field) || '').trim();
      const error = form.querySelector(`[data-error-for="${field}"]`);
      const input = form.elements.namedItem(field);
      const message = fieldError(field, value, input);
      error.textContent = message;
      input.setAttribute('aria-invalid', String(Boolean(message)));
      if (message) valid = false;
    });
    if (!valid) {
      formStatus.textContent = 'Please check the highlighted fields.';
      form.querySelector('[aria-invalid="true"]')?.focus();
      return;
    }
    const params = new URLSearchParams({
      subject: String(data.get('subject')).trim(),
      body: `Name: ${String(data.get('name')).trim()}\nEmail: ${String(data.get('email')).trim()}\n\n${String(data.get('message')).trim()}`,
    });
    formStatus.textContent = 'Your email app should open with a prefilled draft. If it does not, use the email link above.';
    window.location.href = `mailto:ankitkumar.data39@gmail.com?${params}`;
  });
  form?.addEventListener('input', event => {
    const input = event.target;
    if (!input.name) return;
    const error = form.querySelector(`[data-error-for="${input.name}"]`);
    if (!error || input.getAttribute('aria-invalid') !== 'true') return;
    const message = fieldError(input.name, input.value.trim(), input);
    error.textContent = message;
    input.setAttribute('aria-invalid', String(Boolean(message)));
    if (!form.querySelector('[aria-invalid="true"]')) formStatus.textContent = '';
  });
  const dashboardDialog = document.querySelector('#dashboard-dialog');
  const dashboardImage = dashboardDialog?.querySelector('.dashboard-preview-image');
  const dashboardStage = dashboardDialog?.querySelector('.dashboard-dialog-stage');
  const dashboardZoomLabel = dashboardDialog?.querySelector('#dashboard-zoom-level');
  const zoomInButton = dashboardDialog?.querySelector('[data-dashboard-zoom-in]');
  const zoomOutButton = dashboardDialog?.querySelector('[data-dashboard-zoom-out]');
  let dashboardZoom = 1;
  const updateDashboardZoom = () => {
    if (!dashboardImage) return;
    dashboardImage.style.width = `${dashboardZoom * 100}%`;
    if (dashboardZoomLabel) dashboardZoomLabel.textContent = `${Math.round(dashboardZoom * 100)}%`;
    if (zoomInButton) zoomInButton.disabled = dashboardZoom >= 3;
    if (zoomOutButton) zoomOutButton.disabled = dashboardZoom <= 1;
  };
  document.querySelectorAll('[data-dashboard-open]').forEach(button => button.addEventListener('click', () => {
    if (!dashboardDialog) return;
    dashboardZoom = 1;
    updateDashboardZoom();
    if (typeof dashboardDialog.showModal === 'function') dashboardDialog.showModal();
    else window.open('assets/images/olist-customer-analysis-dashboard.png', '_blank', 'noopener');
    dashboardDialog.querySelector('[data-dashboard-close]')?.focus();
  }));
  zoomInButton?.addEventListener('click', () => {
    dashboardZoom = Math.min(3, dashboardZoom + .25);
    updateDashboardZoom();
  });
  zoomOutButton?.addEventListener('click', () => {
    dashboardZoom = Math.max(1, dashboardZoom - .25);
    updateDashboardZoom();
  });
  dashboardDialog?.querySelector('[data-dashboard-zoom-reset]')?.addEventListener('click', () => {
    dashboardZoom = 1;
    updateDashboardZoom();
    if (dashboardStage) {
      dashboardStage.scrollTop = 0;
      dashboardStage.scrollLeft = 0;
    }
  });
  dashboardDialog?.querySelector('[data-dashboard-close]')?.addEventListener('click', () => dashboardDialog.close());
  dashboardDialog?.addEventListener('keydown', event => {
    if (event.key === 'Escape') {
      event.preventDefault();
      dashboardDialog.close();
    }
  });
  backToTop?.addEventListener('click', () => scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' })); document.querySelector('#copyright-year').textContent = new Date().getFullYear();

})();

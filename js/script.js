(() => {
  const configuredApiBase = typeof window.__API_BASE__ === 'string' ? window.__API_BASE__.trim().replace(/\/$/, '') : '';
  const apiBase = configuredApiBase || (window.location.hostname === 'localhost' ? 'http://localhost:3000' : null);
  const header = document.querySelector('.site-header');
  const toggle = document.querySelector('.menu-toggle'); const menu = document.querySelector('#site-menu');
  const links = [...document.querySelectorAll('.nav-link')]; const sections = [...document.querySelectorAll('main section[id]')];
  toggle?.addEventListener('click', () => { const open = menu.classList.toggle('open'); toggle.setAttribute('aria-expanded', String(open)); });
  links.forEach(link => link.addEventListener('click', () => { menu.classList.remove('open'); toggle.setAttribute('aria-expanded', 'false'); }));
  const progressBar = document.querySelector('#scroll-progress-bar');
  const backToTop = document.querySelector('#back-to-top');
  backToTop?.classList.add('back-to-top');
  const activeNav = () => { const current = sections.reduce((active, section) => scrollY + 150 >= section.offsetTop ? section.id : active, 'home'); links.forEach(link => link.classList.toggle('active', link.hash === `#${current}`)); header.classList.toggle('scrolled', scrollY > 20); if (progressBar) { const distance = document.documentElement.scrollHeight - innerHeight; progressBar.style.width = `${distance > 0 ? Math.min(100, scrollY / distance * 100) : 0}%`; } backToTop?.classList.toggle('visible', scrollY > 420); }; window.addEventListener('scroll', activeNav, { passive: true }); window.addEventListener('resize', activeNav); activeNav();
  const items = document.querySelectorAll('.reveal'); const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  if ('IntersectionObserver' in window && !reduced) { const observer = new IntersectionObserver(entries => entries.forEach(entry => { if (entry.isIntersecting) { entry.target.classList.add('visible'); observer.unobserve(entry.target); } }), { threshold: .12 }); items.forEach(item => observer.observe(item)); } else items.forEach(item => item.classList.add('visible'));

  const roleElement = document.querySelector('#typed-role');
  if (roleElement && !reduced) {
    const roles = ['Python applications', 'Generative AI experiences', 'data-informed solutions'];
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

  document.querySelectorAll('.filter-button').forEach(button => button.addEventListener('click', () => {
    const filter = button.dataset.filter;
    const cards = [...document.querySelectorAll('.project-card')];
    let visible = 0;
    cards.forEach(card => {
      const matches = filter === 'all' || card.dataset.category.split(' ').includes(filter);
      card.hidden = !matches;
      if (matches) visible += 1;
    });
    const empty = document.querySelector('.filter-empty');
    if (empty) empty.hidden = visible > 0;
    document.querySelectorAll('.filter-button').forEach(item => {
      const selected = item === button;
      item.classList.toggle('active', selected);
      item.setAttribute('aria-pressed', String(selected));
    });
  }));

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
  const form = document.querySelector('#contact-form'); form?.addEventListener('submit', event => { event.preventDefault(); const data = new FormData(form); let valid = true; ['name', 'email', 'subject', 'message'].forEach(field => { const value = String(data.get(field) || '').trim(); const error = document.querySelector(`[data-error-for="${field}"]`); const input = form.elements.namedItem(field); let message = value ? '' : 'This field is required.'; if (field === 'email' && value && !/^\S+@\S+\.\S+$/.test(value)) message = 'Enter a valid email address.'; error.textContent = message; input.setAttribute('aria-invalid', String(Boolean(message))); if (message) valid = false; }); const status = document.querySelector('#form-status'); if (!valid) { status.textContent = 'Please check the highlighted fields.'; form.querySelector('[aria-invalid="true"]')?.focus(); return; } const params = new URLSearchParams({ subject: String(data.get('subject')), body: `Name: ${data.get('name')}\nEmail: ${data.get('email')}\n\n${data.get('message')}` }); window.location.href = `mailto:ankitkumar.data39@gmail.com?${params}`; status.textContent = 'Opening your email app…'; form.reset(); form.querySelectorAll('[aria-invalid]').forEach(input => input.setAttribute('aria-invalid', 'false')); });
  form?.addEventListener('input', event => { const input = event.target; if (!input.name) return; const error = document.querySelector(`[data-error-for="${input.name}"]`); if (error && input.getAttribute('aria-invalid') === 'true' && input.validity.valid) { error.textContent = ''; input.setAttribute('aria-invalid', 'false'); } });
  backToTop?.addEventListener('click', () => scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' })); document.querySelector('#copyright-year').textContent = new Date().getFullYear();

  const chatbot = document.querySelector('#portfolio-chatbot'); const panel = chatbot?.querySelector('.chatbot-panel'); const chatToggle = chatbot?.querySelector('.chatbot-toggle'); const messages = chatbot?.querySelector('.chatbot-messages'); const input = chatbot?.querySelector('.chatbot-input');
  const addMessage = (sender, text) => { const bubble = document.createElement('div'); bubble.className = `chat-message ${sender}`; bubble.textContent = text; messages.appendChild(bubble); messages.scrollTop = messages.scrollHeight; };
  const askAssistant = async question => { addMessage('user', question); const typing = document.createElement('div'); typing.className = 'chat-message bot'; typing.textContent = 'Thinking…'; messages.appendChild(typing); if (!apiBase) { typing.textContent = 'The assistant API is not configured for this deployment yet.'; return; } try { const response = await fetch(`${apiBase}/api/chatbot/message`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ message: question }) }); const data = await response.json(); if (!response.ok) throw new Error(data.error || 'Assistant unavailable.'); typing.remove(); addMessage('bot', data.answer); } catch (error) { typing.textContent = error.message === 'Failed to fetch' ? 'The assistant server is unavailable. Please try again later.' : error.message; } };
  const openChat = () => { panel.hidden = false; chatToggle.setAttribute('aria-expanded', 'true'); input.focus(); if (!messages.children.length) addMessage('bot', 'Hi! I’m Ankit’s AI Portfolio Assistant. Ask me about education, skills, projects, or interests.'); }; chatToggle?.addEventListener('click', openChat); chatbot?.querySelector('.chatbot-close')?.addEventListener('click', () => { panel.hidden = true; chatToggle.setAttribute('aria-expanded', 'false'); }); chatbot?.querySelector('.chatbot-form')?.addEventListener('submit', event => { event.preventDefault(); const question = input.value.trim(); if (question) { input.value = ''; askAssistant(question); } }); chatbot?.querySelectorAll('.chatbot-quick button').forEach(button => button.addEventListener('click', () => askAssistant(button.textContent)));
  document.addEventListener('keydown', event => { if (event.key === 'Escape' && panel && !panel.hidden) { panel.hidden = true; chatToggle.setAttribute('aria-expanded', 'false'); chatToggle.focus(); } });
})();

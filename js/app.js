(() => {
  const cfg = window.RESTAURANT;
  const body = document.body;
  const menuGrid = document.getElementById('menuGrid');
  const favoritesGrid = document.getElementById('favoritesGrid');
  let currentMenu = 'cenas';
  const money = n => `$${Number(n).toFixed(0)}`;
  const escapeHTML = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

  function dishCard(d, index, compact = false) {
    return `<article class="dish-card ${compact ? 'favorite-card' : ''}" style="--delay:${index * 65}ms"><div class="dish-image"><img loading="lazy" src="${escapeHTML(d.image)}" alt="${escapeHTML(d.name)}"><span class="dish-number">${String(index + 1).padStart(2,'0')}</span>${d.tag ? `<span class="dish-tag">${escapeHTML(d.tag)}</span>` : ''}</div><div class="dish-info"><div><h4>${escapeHTML(d.name)}</h4><p>${escapeHTML(d.description)}</p></div><strong>${money(d.price)}</strong></div></article>`;
  }

  function renderMenu(key) {
    currentMenu = key;
    body.classList.toggle('theme-dinner', key === 'cenas');
    body.classList.toggle('theme-seafood', key === 'mariscos');
    const menu = cfg.menus[key];
    document.querySelectorAll('.menu-tab').forEach(btn => {
      const active = btn.dataset.menu === key;
      btn.classList.toggle('active', active);
      btn.setAttribute('aria-selected', String(active));
    });
    document.getElementById('menuTitle').textContent = menu.title;
    document.getElementById('menuDescription').textContent = menu.description;
    document.querySelector('.menu-label').textContent = menu.label;
    menuGrid.classList.add('is-changing');
    window.setTimeout(() => {
      menuGrid.innerHTML = menu.dishes.map((d,i) => dishCard(d,i)).join('');
      document.getElementById('menuCount').textContent = `${menu.dishes.length} OPCIONES PARA ELEGIR`;
      menuGrid.classList.remove('is-changing');
      observeReveals();
    }, 170);
    favoritesGrid.innerHTML = menu.dishes.filter(d => d.favorite).map((d,i) => dishCard(d,i,true)).join('');
  }

  document.querySelectorAll('.menu-tab').forEach(btn => btn.addEventListener('click', () => renderMenu(btn.dataset.menu)));
  function renderGallery() {
    document.getElementById('galleryGrid').innerHTML = cfg.gallery.map((item,i) => {
      const media = item.type === 'video'
        ? `<video controls preload="metadata" playsinline ${item.poster ? `poster="${escapeHTML(item.poster)}"` : ''}><source src="${escapeHTML(item.src)}"></video>`
        : `<img loading="lazy" src="${escapeHTML(item.src)}" alt="${escapeHTML(item.alt || item.title || 'Galería del restaurante')}">`;
      return `<figure class="gallery-item gallery-${i+1}">${media}<figcaption>${escapeHTML(item.title || '')}</figcaption></figure>`;
    }).join('');
  }
  function renderTestimonials() {
    document.getElementById('testimonialGrid').innerHTML = cfg.testimonials.map(t => `<article class="testimonial-card"><div class="stars">${'★'.repeat(Math.max(0,Math.min(5,Number(t.rating)||0)))}</div><blockquote>“${escapeHTML(t.quote)}”</blockquote><div class="testimonial-author"><span class="avatar">${escapeHTML((t.name || 'C').trim().charAt(0).toUpperCase())}</span><div><b>${escapeHTML(t.name)}</b><small>${escapeHTML(t.label || 'Cliente')}</small></div></div></article>`).join('');
  }
  function renderContact() {
    document.getElementById('addressText').textContent = cfg.address;
    document.getElementById('hoursText').textContent = cfg.hours;
    document.getElementById('phoneText').textContent = cfg.phone;
    const map = document.getElementById('mapLink');
    if (cfg.mapsUrl) map.href = cfg.mapsUrl; else { map.href = '#'; map.addEventListener('click', e => { e.preventDefault(); alert('Agrega tu enlace de Google Maps en js/data.js'); }); }
    const wa = cfg.whatsapp ? `https://wa.me/${cfg.whatsapp}?text=${encodeURIComponent('Hola, quiero hacer un pedido en El Sazón de la Kushi.')}` : '';
    document.querySelectorAll('.whatsapp-link').forEach(a => {
      if (wa) a.href = wa;
      else a.addEventListener('click', e => { e.preventDefault(); alert('Para activar los pedidos, agrega tu número de WhatsApp en js/data.js.'); });
    });
    document.getElementById('socialLinks').innerHTML = cfg.socials.filter(s => s.url).map(s => `<a href="${escapeHTML(s.url)}" target="_blank" rel="noopener">${escapeHTML(s.name)} ↗</a>`).join('') || '<span class="social-placeholder">Agrega tus enlaces en js/data.js</span>';
  }
  const toggle = document.getElementById('mobileToggle');
  toggle.addEventListener('click', () => { const open = document.getElementById('mainNav').classList.toggle('open'); toggle.setAttribute('aria-expanded', String(open)); toggle.textContent = open ? '×' : '☰'; });
  document.querySelectorAll('#mainNav a').forEach(a => a.addEventListener('click', () => { document.getElementById('mainNav').classList.remove('open'); toggle.setAttribute('aria-expanded','false'); toggle.textContent = '☰'; }));
  function observeReveals() {
    const items = document.querySelectorAll('.dish-card:not(.seen)');
    if (!('IntersectionObserver' in window)) { items.forEach(el => el.classList.add('seen')); return; }
    const observer = new IntersectionObserver(entries => entries.forEach(entry => { if (entry.isIntersecting) { entry.target.classList.add('seen'); observer.unobserve(entry.target); } }), {threshold: .08});
    items.forEach(el => observer.observe(el));
  }
  const revealObserver = new IntersectionObserver(entries => entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); revealObserver.unobserve(e.target); } }), {threshold:.12});
  document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));
  document.getElementById('year').textContent = new Date().getFullYear();
  renderMenu('cenas'); renderGallery(); renderTestimonials(); renderContact();
})();

(() => {
  const items = window.PORTFOLIO_SHOWCASE?.playground || [];
  const stage = document.querySelector('#gallery-stage');
  if (!stage || !items.length) return;
  const root = document.documentElement;
  const density = document.querySelector('#gallery-density');
  const densityLabel = document.querySelector('#density-label');
  const densityOutput = document.querySelector('#density-output');
  const densityControl = document.querySelector('.density-control');
  const readout = document.querySelector('#gallery-readout');
  const help = document.querySelector('#gallery-help');
  const dialog = document.querySelector('#work-dialog');
  const dialogMedia = document.querySelector('#dialog-media');
  let view = 'orbit', angle = 0, cardSize = 340, columns = 3, selected = 0, opener = null, suppressClick = false;

  function imageFor(item) { return root.dataset.theme === 'dark' && item.darkImage ? item.darkImage : item.image; }
  const cards = items.map((item, index) => {
    const card = document.createElement('button'); card.type = 'button'; card.className = 'gallery-card'; card.dataset.kind = item.embed ? 'demo' : 'case'; card.setAttribute('aria-label', `Open ${item.title}`);
    const image = document.createElement('img'); image.src = imageFor(item); image.alt = item.title; image.draggable = false; image.decoding = 'async';
    const caption = document.createElement('span'); caption.className = 'card-caption';
    const name = document.createElement('strong'); name.textContent = item.title;
    const year = document.createElement('span'); year.textContent = item.year; caption.append(name, year); card.append(image, caption);
    card.addEventListener('click', () => { if (!suppressClick) openItem(index, card); });
    const showName = () => { readout.replaceChildren(); readout.append(item.title); const category = document.createElement('span'); category.textContent = item.category; readout.append(category); };
    card.addEventListener('pointerenter', showName); card.addEventListener('focus', showName);
    stage.append(card); return card;
  });

  function layout() {
    const width = stage.clientWidth;
    stage.dataset.view = view;
    stage.style.setProperty('--columns', String(columns));
    stage.style.setProperty('--mobile-columns', String(Math.min(2, columns)));
    if (view === 'grid') { stage.style.height = ''; return; }
    if (view === 'orbit') {
      stage.style.height = '';
      cards.forEach((card, index) => {
        const theta = index / cards.length * Math.PI * 2 + angle;
        const depth = (Math.cos(theta) + 1) / 2;
        const size = Math.min(cardSize, width * .76);
        card.style.setProperty('--card-width', `${size}px`);
        card.style.setProperty('--x', `${Math.sin(theta) * Math.min(width * .35, 520)}px`);
        card.style.setProperty('--y', `${Math.cos(theta) * 50}px`);
        card.style.setProperty('--scale', String(.7 + depth * .42));
        card.style.setProperty('--rotate', `${Math.sin(theta) * -3}deg`);
        card.style.setProperty('--z', String(Math.round(depth * 100)));
        card.style.setProperty('--opacity', String(.72 + depth * .28));
        card.style.setProperty('--brightness', String(.83 + depth * .17));
      });
    } else {
      const count = width < 700 ? 2 : 3;
      const rows = Math.ceil(Math.ceil(items.length / 3) / count);
      const cell = (width - 48) / count;
      const size = Math.min(cell - 36, 330);
      const rowHeight = size * .75 + 95;
      const height = rows * rowHeight + 90;
      stage.style.height = `${height}px`;
      cards.forEach((card, index) => {
        const group = Math.floor(index / 3), layer = index % 3;
        card.style.setProperty('--card-width', `${size}px`);
        card.style.setProperty('--x', `${24 + (group % count + .5) * cell + layer * 8 - width / 2}px`);
        card.style.setProperty('--y', `${65 + size * .375 + Math.floor(group / count) * rowHeight + layer * 12 - height / 2}px`);
        card.style.setProperty('--scale', '1'); card.style.setProperty('--rotate', `${(layer - 1) * 4}deg`); card.style.setProperty('--z', String(layer + 1)); card.style.setProperty('--opacity', '1'); card.style.setProperty('--brightness', '1');
      });
    }
  }

  document.querySelectorAll('input[name="gallery-view"]').forEach(input => input.addEventListener('change', () => {
    if (!input.checked) return;
    view = input.value; densityControl.hidden = view === 'shelf';
    const grid = view === 'grid';
    density.min = grid ? '2' : '240'; density.max = grid ? '5' : '440'; density.step = grid ? '1' : '10'; density.value = grid ? String(columns) : String(cardSize);
    densityLabel.textContent = grid ? 'Columns' : 'Card size'; density.setAttribute('aria-label', densityLabel.textContent); densityOutput.value = density.value;
    help.textContent = view === 'orbit' ? 'Drag to explore · Click a work to open' : view === 'shelf' ? 'Hover or focus to bring a work forward · Click to open' : 'Select a work to take a closer look';
    layout();
  }));
  density.addEventListener('input', () => { if (view === 'grid') columns = Number(density.value); else cardSize = Number(density.value); densityOutput.value = density.value; layout(); });
  stage.addEventListener('pointerdown', event => {
    if (view !== 'orbit' || event.button !== 0) return;
    const start = event.clientX, original = angle; let moved = false;
    const move = e => { const delta = e.clientX - start; if (Math.abs(delta) > 6) { moved = true; stage.classList.add('is-dragging'); angle = original + delta / 250; layout(); } };
    const up = () => { stage.classList.remove('is-dragging'); suppressClick = moved; setTimeout(() => { suppressClick = false; }, 80); window.removeEventListener('pointermove', move); window.removeEventListener('pointerup', up); window.removeEventListener('pointercancel', up); };
    window.addEventListener('pointermove', move); window.addEventListener('pointerup', up); window.addEventListener('pointercancel', up);
  });
  stage.addEventListener('click', event => { if (suppressClick) { event.preventDefault(); event.stopPropagation(); } }, true);
  stage.addEventListener('keydown', event => { if (view === 'orbit' && ['ArrowLeft', 'ArrowRight'].includes(event.key)) { event.preventDefault(); angle += (event.key === 'ArrowRight' ? 1 : -1) * Math.PI * 2 / items.length; layout(); } });
  window.addEventListener('resize', layout);

  function renderDialog() {
    const item = items[selected]; dialogMedia.replaceChildren();
    if (item.embed) {
      const frame = document.createElement('iframe'); frame.src = item.embed; frame.title = `${item.title} interactive demo`; frame.allowFullscreen = true; dialogMedia.append(frame);
    } else {
      const image = document.createElement('img'); image.src = imageFor(item); image.alt = item.title; dialogMedia.append(image);
    }
    document.querySelector('#dialog-title').textContent = item.title;
    document.querySelector('#dialog-description').textContent = item.description;
    document.querySelector('#dialog-count').textContent = `${String(selected + 1).padStart(2, '0')} / ${String(items.length).padStart(2, '0')} · ${item.category} · ${item.year}`;
    const link = document.querySelector('#dialog-link'); link.hidden = !item.href;
    if (item.href) link.href = item.href; else link.removeAttribute('href');
    link.textContent = item.embed ? 'Open live experiment ↗' : 'View case study ↗';
    dialog.scrollTop = 0;
  }
  function openItem(index, source) { selected = index; opener = source; renderDialog(); dialog.showModal(); document.querySelector('#dialog-close').focus(); }
  document.querySelector('#dialog-close').addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', event => { if (event.target === dialog) { const r = dialog.getBoundingClientRect(); if (event.clientX < r.left || event.clientX > r.right || event.clientY < r.top || event.clientY > r.bottom) dialog.close(); } });
  dialog.addEventListener('close', () => { dialogMedia.replaceChildren(); opener?.focus({ preventScroll: true }); });
  function nextItem(direction) { selected = (selected + direction + items.length) % items.length; renderDialog(); }
  document.querySelector('#dialog-previous').addEventListener('click', () => nextItem(-1)); document.querySelector('#dialog-next').addEventListener('click', () => nextItem(1));
  dialog.addEventListener('keydown', event => { if (['ArrowLeft', 'ArrowRight'].includes(event.key)) { event.preventDefault(); nextItem(event.key === 'ArrowRight' ? 1 : -1); } });
  document.querySelector('#theme-button').addEventListener('click', () => {
    const theme = root.dataset.theme === 'dark' ? 'light' : 'dark'; root.dataset.theme = theme;
    try { localStorage.setItem('theme', theme); } catch (_) { /* Storage is optional. */ }
    cards.forEach((card, index) => { card.querySelector('img').src = imageFor(items[index]); });
  });
  layout();
})();

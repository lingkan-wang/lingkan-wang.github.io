(() => {
  const container = document.querySelector('#latest-projects');
  if (!container || !window.PORTFOLIO_SHOWCASE) return;
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
  const playgroundPanel = document.querySelector('#playground-projects');
  const workTabs = [...document.querySelectorAll('.latest-heading [role="tab"]')];
  const latestIds = new Set(window.PORTFOLIO_SHOWCASE.latest.map(project => project.id));
  const playgroundItems = (window.PORTFOLIO_SHOWCASE.playground || []).filter(item => !latestIds.has(item.id));
  const playgroundCards = [];
  let playgroundInView = false;
  function playgroundImage(item) { return document.documentElement.dataset.theme === 'dark' && item.darkImage ? item.darkImage : item.image; }
  function syncPlaygroundPlayback() {
    playgroundCards.forEach(card => {
      const video = card.querySelector('video'); if (!video) return;
      const play = !playgroundPanel.hidden && playgroundInView && card.style.visibility !== 'hidden' && !detailDialog.open && !document.hidden && !reducedMotion.matches;
      if (play && video.paused) video.play().catch(() => {});
      if (!play && !video.paused) video.pause();
    });
  }
  function createPlayground() {
    if (!playgroundPanel || playgroundPanel.childElementCount) return;
    const shelf = document.createElement('div'); shelf.className = 'home-playground-shelf';
    const title = document.createElement('p'); title.className = 'home-playground-title sr-only'; title.setAttribute('aria-live', 'polite'); title.setAttribute('aria-atomic', 'true');
    const scene = document.createElement('div'); scene.className = 'home-playground-scene'; scene.tabIndex = 0; scene.setAttribute('role', 'region'); scene.setAttribute('aria-roledescription', 'carousel'); scene.setAttribute('aria-label', 'Playground works. Swipe or use left and right arrow keys to browse.');
    const category = document.createElement('p'); category.className = 'home-playground-category sr-only';
    const initialItem = Math.max(0, playgroundItems.findIndex(item => item.id === new URLSearchParams(location.search).get('playground')));
    let position = initialItem, target = initialItem, velocity = 0, animation = 0, previousTime = 0, cardWidth = 0, shelfWidth = 0, selected = -1, gesture = null, suppressClick = false, clickTimer = 0, lastWheel = 0;
    const count = playgroundItems.length, wrap = value => ((value % count) + count) % count;
    function renderShelf() {
      if (!cardWidth || !count) return;
      const active = wrap(Math.round(position));
      const narrow = shelfWidth < 640, gap = shelfWidth * (narrow ? .03 : .1033333333), spacing = cardWidth * .05225;
      playgroundCards.forEach((card, index) => {
        let distance = wrap(index - position); if (distance > count / 2) distance -= count;
        const depth = Math.abs(distance), side = Math.sign(distance), fold = Math.min(1, depth);
        const x = side * (cardWidth * Math.cos(70 * Math.PI / 180) * fold + Math.max(0, depth - 1) * spacing);
        card.style.transformOrigin = `${50 + 50 * side * fold}% 50%`;
        card.style.transform = `translate(-50%,-50%) translateX(${side * gap * fold}px) perspective(1400px) translate3d(${x}px,0,${-120 * fold}px) rotateY(${-70 * side * fold}deg)`;
        card.style.zIndex = String(1000 - Math.round(depth * 10));
        const opacity = Math.max(0, Math.min(1, (count / 2 - depth) / .55));
        card.style.opacity = String(opacity); card.style.visibility = opacity < .01 ? 'hidden' : 'visible';
        card.dataset.active = String(index === active); card.tabIndex = index === active ? 0 : -1;
      });
      if (active !== selected) { selected = active; shelf.dataset.index = String(active); title.textContent = playgroundItems[active].title; category.textContent = playgroundItems[active].category; syncPlaygroundPlayback(); }
    }
    function measureShelf() {
      if (playgroundPanel.hidden) return;
      shelfWidth = shelf.clientWidth; cardWidth = Math.min(560, shelfWidth * (shelfWidth < 640 ? .66 : .36));
      shelf.style.setProperty('--shelf-card-width', `${cardWidth}px`); scene.style.height = `${cardWidth * .75 + 48}px`; renderShelf();
    }
    function stopAnimation() { cancelAnimationFrame(animation); animation = 0; previousTime = 0; }
    function settle() {
      if (reducedMotion.matches) { stopAnimation(); position = target; velocity = 0; renderShelf(); return; }
      if (animation) return;
      const tick = now => {
        const dt = Math.min(.032, previousTime ? (now - previousTime) / 1000 : 1 / 60); previousTime = now;
        velocity += ((target - position) * 220 - velocity * 30) * dt; position += velocity * dt;
        if (Math.abs(target - position) < .001 && Math.abs(velocity) < .01) { position = target; velocity = 0; stopAnimation(); renderShelf(); return; }
        renderShelf(); animation = requestAnimationFrame(tick);
      };
      animation = requestAnimationFrame(tick);
    }
    function selectCard(index, focus = false) {
      let distance = wrap(index - position); if (distance > count / 2) distance -= count;
      target = position + distance; settle();
      if (focus) playgroundCards[wrap(index)].focus({ preventScroll: true });
    }
    playgroundItems.forEach((item, index) => {
      const card = document.createElement('button'); card.type = 'button'; card.className = 'home-playground-card';
      card.setAttribute('aria-label', `Open ${item.title}`); card.setAttribute('aria-haspopup', 'dialog'); card.dataset.kind = item.embed ? 'demo' : 'case';
      if (item.presentation) card.dataset.presentation = item.presentation;
      if (item.mediaAspectRatio) card.style.setProperty('--inset-media-aspect', item.mediaAspectRatio);
      if (item.video) card.append(createVideo({ src: item.video, poster: item.poster || item.image, label: item.title }));
      else {
        const image = document.createElement('img'); image.src = playgroundImage(item); image.alt = ''; image.loading = index < 4 ? 'eager' : 'lazy'; image.decoding = 'async'; image.draggable = false; card.append(image);
      }
      const tags = document.createElement('span'); tags.className = 'home-playground-card-tags'; tags.setAttribute('aria-hidden', 'true');
      [item.title, item.category].forEach(text => { const tag = document.createElement('span'); tag.textContent = text; tags.append(tag); }); card.append(tags);
      card.addEventListener('click', () => {
        if (suppressClick) return;
        selectCard(index);
        openDetail({
          type: item.video ? 'video' : item.embed ? 'embed' : 'image', src: item.video || item.embed || playgroundImage(item), poster: item.poster, label: item.title, aspectRatio: item.aspectRatio || 4 / 3, mediaAspectRatio: item.mediaAspectRatio, presentation: item.presentation,
          detail: item.id === 'varsity' && item.detail ? { ...item.detail, description: item.detail.description || item.description, compact: false } : { title: item.title, description: item.description, href: item.href, compact: true, linkLabel: item.embed ? 'Open demo' : 'View project' }
        }, card);
      });
      scene.append(card); playgroundCards.push(card);
    });
    scene.addEventListener('keydown', event => {
      let next;
      if (event.key === 'ArrowRight') next = Math.round(target) + 1;
      if (event.key === 'ArrowLeft') next = Math.round(target) - 1;
      if (event.key === 'Home') next = 0;
      if (event.key === 'End') next = count - 1;
      if (next !== undefined) { event.preventDefault(); selectCard(wrap(next), true); }
    });
    scene.addEventListener('pointerdown', event => {
      if (event.button !== 0 || !event.isPrimary) return;
      gesture = { id: event.pointerId, x: event.clientX, y: event.clientY, origin: position, dragging: false };
    });
    scene.addEventListener('pointermove', event => {
      if (!gesture || gesture.id !== event.pointerId) return;
      const dx = event.clientX - gesture.x, dy = event.clientY - gesture.y;
      if (!gesture.dragging) {
        if (Math.abs(dy) > Math.abs(dx) && Math.abs(dy) > 8) { gesture = null; return; }
        if (Math.abs(dx) < 7) return;
        gesture.dragging = true; stopAnimation(); velocity = 0; scene.setPointerCapture(event.pointerId); scene.classList.add('is-dragging');
      }
      if (event.cancelable) event.preventDefault();
      position = gesture.origin - dx / (cardWidth * .62); target = position; renderShelf();
    });
    function releaseGesture(event) {
      if (!gesture || gesture.id !== event.pointerId) return;
      const dragged = gesture.dragging; gesture = null; scene.classList.remove('is-dragging');
      if (scene.hasPointerCapture(event.pointerId)) scene.releasePointerCapture(event.pointerId);
      if (dragged) { suppressClick = true; clearTimeout(clickTimer); clickTimer = setTimeout(() => { suppressClick = false; }, 180); target = Math.round(position); settle(); }
    }
    scene.addEventListener('pointerup', releaseGesture); scene.addEventListener('pointercancel', releaseGesture);
    scene.addEventListener('click', event => { if (suppressClick) { event.preventDefault(); event.stopPropagation(); } }, true);
    scene.addEventListener('wheel', event => {
      if (Math.abs(event.deltaX) <= Math.abs(event.deltaY) && !event.shiftKey) return;
      event.preventDefault(); const delta = event.deltaX || event.deltaY, now = performance.now();
      if (Math.abs(delta) > 8 && now - lastWheel > 260) { lastWheel = now; selectCard(wrap(Math.round(target) + Math.sign(delta))); }
    }, { passive: false });
    shelf.append(title, scene, category); playgroundPanel.append(shelf);
    new ResizeObserver(measureShelf).observe(shelf);
    document.addEventListener('work-view-change', () => { if (playgroundPanel.hidden) { stopAnimation(); position = target; velocity = 0; } else measureShelf(); syncPlaygroundPlayback(); });
    new IntersectionObserver(entries => { playgroundInView = entries[0].isIntersecting; syncPlaygroundPlayback(); }, { threshold: .1 }).observe(shelf);
    reducedMotion.addEventListener('change', () => { if (reducedMotion.matches) { stopAnimation(); position = target; velocity = 0; renderShelf(); } syncPlaygroundPlayback(); });
  }
  function selectWorkTab(index) {
    if (!playgroundPanel || !workTabs[index]) return;
    if (index === 1) createPlayground();
    workTabs.forEach((tab, i) => { tab.setAttribute('aria-selected', String(i === index)); tab.tabIndex = i === index ? 0 : -1; });
    container.hidden = index !== 0; playgroundPanel.hidden = index !== 1;
    document.dispatchEvent(new Event('work-view-change'));
  }
  workTabs.forEach((tab, index) => {
    tab.addEventListener('click', () => selectWorkTab(index));
    tab.addEventListener('keydown', event => {
      let next;
      if (event.key === 'ArrowRight') next = (index + 1) % workTabs.length;
      if (event.key === 'ArrowLeft') next = (index - 1 + workTabs.length) % workTabs.length;
      if (event.key === 'Home') next = 0;
      if (event.key === 'End') next = workTabs.length - 1;
      if (next !== undefined) { event.preventDefault(); selectWorkTab(next); workTabs[next].focus({ preventScroll: true }); }
    });
  });
  new MutationObserver(() => { playgroundCards.forEach((card, index) => { const image = card.querySelector('img'); if (image) image.src = playgroundImage(playgroundItems[index]); }); }).observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
  document.addEventListener('visibilitychange', syncPlaygroundPlayback);
  document.addEventListener('latest-detail-change', syncPlaygroundPlayback);
  function createIPhone(media, className = '') {
    const phone = document.createElement('div'); phone.className = `apple-iphone ${className}`;
    const screen = document.createElement('div'); screen.className = 'apple-iphone-screen'; screen.append(media);
    const bezel = document.createElement('img'); bezel.className = 'apple-iphone-bezel'; bezel.src = '/assets/devices/iphone-17-pro-max-silver.png'; bezel.alt = ''; bezel.draggable = false; bezel.setAttribute('aria-hidden', 'true');
    phone.append(screen, bezel);
    return phone;
  }
  function createCaptureDemo(demo, title) {
    const figure = document.createElement('figure'); figure.className = 'latest-detail-demo';
    const stage = document.createElement('div'); stage.className = 'capture-demo-stage'; stage.dataset.camera = 'full';
    const video = createVideo({ src: demo.src, poster: demo.poster, label: demo.label || title });
    stage.append(createIPhone(video, 'capture-demo-phone'));
    function setCamera(mode) {
      if (stage.dataset.camera === mode) return;
      stage.dataset.camera = mode;
    }
    const name = demo.src.split('/').pop().split('.')[0];
    const closeups = { facing: [], countdown: [], trim: [[11, 13.5]], comparison: [[1.5, 3.8]], library: [[1.1, 3.6]] }[name] || [];
    video.addEventListener('timeupdate', () => {
      setCamera(!reducedMotion.matches && closeups.some(([start, end]) => video.currentTime >= start && video.currentTime < end) ? 'upper' : 'full');
    });
    figure.append(stage);
    return figure;
  }
  function createOverview(slide, loading = 'eager') {
    if (slide.presentation === 'capture-overview' || slide.presentation === 'masii-project-overview') {
      const overview = document.createElement('div'); overview.className = 'capture-overview';
      if (slide.presentation === 'masii-project-overview') overview.classList.add('masii-project-overview');
      slide.screens.forEach(screen => {
        const image = document.createElement('img'); image.src = screen.src; image.alt = screen.alt; image.loading = loading; image.draggable = false;
        overview.append(createIPhone(image, 'capture-overview-phone'));
      });
      return overview;
    }
    const overview = document.createElement('div'); overview.className = 'masii-overview';
    slide.screens.forEach(screen => {
      const phone = document.createElement('div'); phone.className = `masii-overview-phone masii-overview-${screen.position}`;
      const image = document.createElement('img'); image.src = screen.src; image.alt = screen.alt; image.loading = loading; image.draggable = false;
      phone.append(image); overview.append(phone);
    });
    return overview;
  }
  function createSceneGallery(slide, card) {
    const scenes = slide.videos;
    let selected = 0, instant = false;
    card.classList.add('scene-gallery');
    card.dataset.sceneIndex = '0';
    card.setAttribute('role', 'group');
    card.setAttribute('aria-label', slide.label);
    const media = scenes.map((scene, index) => {
      const video = createVideo(scene, true);
      video.dataset.sceneIndex = String(index);
      video.classList.add('scene-gallery-video');
      video.classList.toggle('is-showing', index === 0);
      video.setAttribute('aria-hidden', String(index !== 0));
      card.append(video);
      return video;
    });
    const status = document.createElement('span'); status.className = 'sr-only';
    status.setAttribute('aria-live', 'polite'); status.setAttribute('aria-atomic', 'true'); card.append(status);
    function reveal(index) {
      if (index !== selected) return;
      media.forEach((video, i) => {
        video.style.transitionDuration = instant || reducedMotion.matches ? '0ms' : '';
        video.classList.toggle('is-showing', i === index);
        video.setAttribute('aria-hidden', String(i !== index));
      });
      card.removeAttribute('aria-busy');
    }
    function select(index, immediately = false) {
      selected = (index + scenes.length) % scenes.length;
      instant = immediately;
      card.dataset.sceneIndex = String(selected);
      status.textContent = `${scenes[selected].label}, ${selected + 1} of ${scenes.length}`;
      card.setAttribute('aria-busy', 'true');
      card.dispatchEvent(new Event('scene-change'));
      // Keep the previous frame in place until the next video is ready.
      if (media[selected].readyState >= 2 || reducedMotion.matches) reveal(selected);
    }
    media.forEach((video, index) => {
      video.addEventListener('loadeddata', () => reveal(index));
      video.addEventListener('playing', () => reveal(index));
      video.addEventListener('error', () => reveal(index));
    });
    [-1, 1].forEach(direction => {
      const button = document.createElement('button'); button.type = 'button';
      button.className = `scene-gallery-nav ${direction < 0 ? 'is-previous' : 'is-next'}`;
      button.setAttribute('aria-label', `${direction < 0 ? 'Previous' : 'Next'} ${slide.itemLabel || '3D scene'}`);
      button.innerHTML = `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${direction < 0 ? 'M15 5 8 12 15 19' : 'M9 5 16 12 9 19'}"/></svg>`;
      button.addEventListener('pointerdown', event => event.stopPropagation());
      button.addEventListener('click', event => { event.stopPropagation(); select(selected + direction, event.detail === 0); });
      card.append(button);
    });
    card.addEventListener('keydown', event => {
      if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
      event.preventDefault(); event.stopPropagation(); select(selected + (event.key === 'ArrowRight' ? 1 : -1), true);
    });
    status.textContent = `${scenes[0].label}, 1 of ${scenes.length}`;
  }
  function createVideo(slide, isCover = false) {
    const video = document.createElement('video'); video.src = slide.src; video.controls = false; video.playsInline = true; video.preload = 'metadata'; video.muted = true; video.defaultMuted = true; video.loop = true; video.tabIndex = -1; video.disablePictureInPicture = true; video.disableRemotePlayback = true; video.setAttribute('aria-label', slide.label);
    if (slide.poster) video.poster = slide.poster;
    if (isCover) video.className = 'latest-cover-video';
    return video;
  }
  const detailDialog = document.createElement('dialog'); detailDialog.className = 'latest-detail';
  detailDialog.setAttribute('aria-labelledby', 'latest-detail-title'); detailDialog.setAttribute('aria-describedby', 'latest-detail-description');
  const detailClose = document.createElement('button'); detailClose.type = 'button'; detailClose.className = 'latest-detail-close'; detailClose.setAttribute('aria-label', 'Close project details');
  const closeIcon = document.createElement('span'); closeIcon.setAttribute('aria-hidden', 'true'); closeIcon.textContent = '×'; detailClose.append(closeIcon);
  const detailContent = document.createElement('div'); detailContent.className = 'latest-detail-content';
  const detailHandle = document.createElement('button'); detailHandle.type = 'button'; detailHandle.className = 'latest-detail-handle'; detailHandle.setAttribute('aria-label', 'Close interaction preview'); detailHandle.append(document.createElement('span'));
  const detailToolbar = document.createElement('div'); detailToolbar.className = 'latest-detail-toolbar'; detailToolbar.append(detailHandle, detailClose);
  detailDialog.append(detailToolbar, detailContent); document.body.append(detailDialog);
  const detailDemoObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => { entry.target.dataset.demoVisible = entry.isIntersecting ? 'true' : 'false'; });
    syncDetailDemos();
  }, { root: detailDialog, threshold: 0.2 });
  function syncDetailDemos() {
    detailContent.querySelectorAll('.latest-detail-demo video').forEach(video => {
      const play = detailDialog.open && video.dataset.demoVisible === 'true' && !document.hidden && !reducedMotion.matches;
      if (play) video.play().catch(() => {}); else video.pause();
    });
  }
  document.addEventListener('visibilitychange', syncDetailDemos);
  reducedMotion.addEventListener('change', syncDetailDemos);
  let detailOpener = null;
  let detailCloseTimer = 0;
  function closeDetail() {
    if (!detailDialog.open || detailDialog.classList.contains('is-closing')) return;
    if (detailDialog.classList.contains('is-playground-detail') && !reducedMotion.matches) {
      detailDialog.classList.add('is-closing'); detailCloseTimer = setTimeout(() => detailDialog.close(), 180);
    } else detailDialog.close();
  }
  function openRelatedDetail(target, project) {
    const index = project.slides.indexOf(target);
    const frame = document.getElementById(`${project.id}-slide-${index + 1}`);
    const opener = frame?.querySelector('.latest-card') || detailOpener;
    detailDialog.addEventListener('close', () => {
      const article = frame?.closest('.latest-project');
      article?.querySelectorAll('.latest-dot')[index]?.click();
      openDetail(target, opener);
    }, { once: true });
    detailDialog.close();
  }
  function openDetail(slide, opener) {
    if (!slide.detail || detailDialog.open) return;
    detailDialog.classList.toggle('is-playground-detail', Boolean(slide.detail.compact)); detailDialog.classList.remove('is-closing');
    const hero = document.createElement('div'); hero.className = 'latest-detail-hero';
    if (slide.presentation) hero.dataset.presentation = slide.presentation;
    if (slide.mediaAspectRatio) hero.style.setProperty('--inset-media-aspect', slide.mediaAspectRatio);
    if (slide.aspectRatio) hero.style.aspectRatio = String(slide.aspectRatio);
    let media;
    if (slide.type === 'video') media = createVideo(slide);
    else if (slide.type === 'embed') {
      media = document.createElement('iframe'); media.src = slide.src; media.title = `${slide.label} interactive demo`; media.allowFullscreen = true;
    }
    else if (slide.type === 'image') {
      media = document.createElement('img'); media.src = slide.src; media.alt = slide.alt || slide.label;
    } else media = createOverview(slide);
    if (slide.detail.comparison && slide.type === 'video') {
      const comparison = slide.detail.comparison;
      hero.classList.add('latest-detail-comparison'); hero.style.aspectRatio = 'auto';
      const before = document.createElement('figure'); before.className = 'comparison-panel';
      const beforeLabel = document.createElement('figcaption'); beforeLabel.textContent = comparison.before.label || 'Before';
      const beforeStage = document.createElement('div'); beforeStage.className = 'comparison-stage';
      const phone = document.createElement('div'); phone.className = 'comparison-before-phone';
      const viewport = document.createElement('div'); viewport.className = 'comparison-before-viewport';
      viewport.tabIndex = 0; viewport.setAttribute('aria-label', comparison.before.alt);
      const image = document.createElement('img'); image.src = comparison.before.src; image.alt = comparison.before.alt; image.draggable = false;
      viewport.append(image); phone.append(viewport); beforeStage.append(phone); before.append(beforeLabel, beforeStage);
      if (comparison.before.focus === 'settings') {
        const fixedHeader = document.createElement('div'); fixedHeader.className = 'comparison-before-header'; fixedHeader.setAttribute('aria-hidden', 'true');
        const headerImage = document.createElement('img'); headerImage.src = comparison.before.src; headerImage.alt = ''; fixedHeader.append(headerImage); phone.append(fixedHeader);
        image.decode().then(() => requestAnimationFrame(() => { viewport.scrollTop = viewport.scrollHeight - viewport.clientHeight; })).catch(() => {});
      }
      const after = document.createElement('figure'); after.className = 'comparison-panel';
      const afterLabel = document.createElement('figcaption'); afterLabel.textContent = comparison.afterLabel || 'After';
      const afterStage = document.createElement('div'); afterStage.className = 'comparison-stage';
      afterStage.append(media); after.append(afterLabel, afterStage); hero.append(before, after);
    } else hero.append(media);
    const title = document.createElement('h2'); title.id = 'latest-detail-title'; title.textContent = slide.detail.title;
    const description = document.createElement('p'); description.id = 'latest-detail-description'; description.textContent = slide.detail.description;
    detailContent.replaceChildren(hero, title, description);
    if (slide.detail.tags?.length) {
      const tags = document.createElement('p'); tags.className = 'latest-detail-tags'; tags.textContent = slide.detail.tags.join(' · '); detailContent.append(tags);
    }
    if (slide.detail.facts?.length) {
      const facts = document.createElement('dl'); facts.className = 'latest-detail-facts';
      slide.detail.facts.forEach(fact => {
        const group = document.createElement('div');
        const label = document.createElement('dt'); label.textContent = fact.label;
        group.append(label);
        fact.values.forEach(value => { const item = document.createElement('dd'); item.textContent = value; group.append(item); });
        facts.append(group);
      });
      detailContent.append(facts);
    }
    if (slide.detail.steps?.length) {
      const flow = document.createElement('ol'); flow.className = 'latest-detail-flow'; flow.setAttribute('aria-label', 'Demo journey');
      slide.detail.steps.forEach((label, index) => {
        const step = document.createElement('li');
        const number = document.createElement('span'); number.className = 'latest-detail-step-number'; number.setAttribute('aria-hidden', 'true'); number.textContent = String(index + 1).padStart(2, '0');
        const name = document.createElement('span'); name.textContent = label;
        step.append(number, name); flow.append(step);
      });
      detailContent.append(flow);
    }
    for (const section of slide.detail.sections || []) {
      const block = document.createElement('section'); block.className = 'latest-detail-section';
      const heading = document.createElement('h3'); heading.textContent = section.title;
      block.append(heading);
      if (section.body) { const body = document.createElement('p'); body.textContent = section.body; block.append(body); }
      detailContent.append(block);
      if (section.demo) {
        block.classList.add('has-demo');
        const copy = document.createElement('div'); copy.className = 'latest-detail-demo-copy';
        copy.append(...block.childNodes); block.append(copy);
        block.append(createCaptureDemo(section.demo, section.title));
      }
      if (section.items?.length) {
        const list = document.createElement('ul'); list.className = 'latest-detail-list';
        section.items.forEach(text => { const item = document.createElement('li'); item.textContent = text; list.append(item); });
        block.append(list);
      }
      if (section.cardLinks?.length) {
        const project = window.PORTFOLIO_SHOWCASE.latest.find(project => project.slides.includes(slide));
        const list = document.createElement('ul'); list.className = 'latest-detail-list latest-detail-card-links';
        section.cardLinks.forEach(link => {
          const target = project?.slides.find(candidate => candidate.label === link.slide);
          if (!target?.detail) return;
          const item = document.createElement('li');
          const button = document.createElement('button'); button.type = 'button'; button.className = 'latest-detail-card-link';
          button.setAttribute('aria-label', `View ${target.label}`);
          const name = document.createElement('span'); name.className = 'latest-detail-card-link-name'; name.textContent = target.label;
          button.append(name);
          if (link.description) button.append(document.createTextNode(` — ${link.description}`));
          button.addEventListener('click', () => openRelatedDetail(target, project));
          item.append(button); list.append(item);
        });
        block.append(list);
      }
      if (section.quotes?.length) {
        const quotes = document.createElement('div'); quotes.className = 'latest-detail-quotes';
        section.quotes.forEach(quote => {
          const figure = document.createElement('figure');
          const text = document.createElement('blockquote'); text.textContent = `“${quote.text}”`;
          const credit = document.createElement('figcaption');
          if (quote.avatar) { const avatar = document.createElement('img'); avatar.src = quote.avatar; avatar.alt = ''; avatar.width = 32; avatar.height = 32; avatar.loading = 'lazy'; credit.append(avatar); }
          const name = document.createElement('span'); name.textContent = quote.name; credit.append(name);
          figure.append(text, credit); quotes.append(figure);
        });
        block.append(quotes);
      }
      if (section.panels?.length) {
        const panels = document.createElement('div'); panels.className = 'latest-detail-panels'; panels.dataset.count = String(section.panels.length);
        section.panels.forEach(panel => {
          const item = document.createElement('div');
          const title = document.createElement('h4'); title.textContent = panel.title;
          const text = document.createElement('p'); text.textContent = panel.body;
          item.append(title, text); panels.append(item);
        });
        block.append(panels);
      }
      if (section.image) {
        const figure = document.createElement('figure'); figure.className = 'latest-detail-figure';
        const image = document.createElement('img'); image.src = section.image.src; image.alt = section.image.alt; image.loading = 'lazy';
        figure.append(image);
        if (section.image.caption) { const caption = document.createElement('figcaption'); caption.textContent = section.image.caption; figure.append(caption); }
        block.append(figure);
      }
      if (section.gallery?.images?.length) {
        const gallery = document.createElement('figure'); gallery.className = 'latest-detail-gallery'; if (section.gallery.layout === 'documents') gallery.classList.add('is-document-gallery');
        const images = document.createElement('div'); images.className = 'latest-detail-gallery-images';
        section.gallery.images.forEach(item => { const image = document.createElement('img'); image.src = item.src; image.alt = item.alt; image.loading = 'lazy'; images.append(image); });
        gallery.append(images);
        if (section.gallery.caption) { const caption = document.createElement('figcaption'); caption.textContent = section.gallery.caption; gallery.append(caption); }
        block.append(gallery);
      }
    }
    detailContent.querySelectorAll('.latest-detail-demo video').forEach(video => detailDemoObserver.observe(video));
    if (slide.detail.href) {
      const link = document.createElement('a'); link.className = 'latest-detail-link'; link.href = slide.detail.href; link.textContent = slide.detail.linkLabel || 'View case study'; detailContent.append(link);
    }
    const series = window.PORTFOLIO_SHOWCASE.latest.find(project => project.slides.includes(slide));
    const next = series?.slides[series.slides.indexOf(slide) + 1];
    if (next?.detail && series.sequential) {
      const button = document.createElement('button'); button.type = 'button'; button.className = 'latest-detail-next'; button.textContent = `Next: ${next.label} →`;
      button.addEventListener('click', () => {
        const origin = detailOpener;
        detailDialog.addEventListener('close', () => openDetail(next, origin), { once: true });
        detailDialog.close();
      });
      detailContent.append(button);
    }
    detailOpener = opener;
    document.documentElement.classList.add('latest-detail-open');
    detailDialog.showModal(); detailDialog.scrollTop = 0; detailClose.focus({ preventScroll: true });
    document.dispatchEvent(new Event('latest-detail-change'));
    if (slide.type === 'video' && !reducedMotion.matches && !document.hidden) media.play().catch(() => {});
  }
  detailClose.addEventListener('click', closeDetail); detailHandle.addEventListener('click', closeDetail);
  detailDialog.addEventListener('cancel', event => { if (detailDialog.classList.contains('is-playground-detail')) { event.preventDefault(); closeDetail(); } });
  detailDialog.addEventListener('click', event => {
    if (event.target !== detailDialog) return;
    const r = detailDialog.getBoundingClientRect(); if (event.clientX < r.left || event.clientX > r.right || event.clientY < r.top || event.clientY > r.bottom) closeDetail();
  });
  detailDialog.addEventListener('close', () => {
    clearTimeout(detailCloseTimer); detailDialog.classList.remove('is-closing');
    detailDemoObserver.disconnect();
    detailContent.querySelectorAll('video').forEach(video => video.pause());
    detailContent.querySelector('iframe')?.remove();
    document.documentElement.classList.remove('latest-detail-open');
    detailOpener?.focus({ preventScroll: true });
    document.dispatchEvent(new Event('latest-detail-change'));
  });
  for (const project of window.PORTFOLIO_SHOWCASE.latest) {
    const article = document.createElement('article'); article.className = 'latest-project'; article.setAttribute('aria-labelledby', `${project.id}-title`);
    const heading = document.createElement('h3'); heading.id = `${project.id}-title`; heading.append(`${project.name}, `);
    const discipline = document.createElement('span'); discipline.textContent = project.discipline; heading.append(discipline);
    const note = document.createElement('p'); note.className = 'latest-project-note';
    if (project.description) { note.textContent = project.description; article.classList.add('has-description'); }
    const reel = document.createElement('div'); reel.className = 'latest-reel'; reel.tabIndex = 0; reel.setAttribute('role', 'region'); reel.setAttribute('aria-roledescription', 'carousel'); reel.setAttribute('aria-label', `${project.name} work`);
    const track = document.createElement('div'); track.className = 'latest-track';
    const ratios = project.slides.map((slide, index) => slide.aspectRatio || (index === 0 ? 16 / 9 : 4 / 3));
    const cards = [];
    const slides = project.slides.map((slide, index) => {
      const frame = document.createElement('div'); frame.className = 'latest-slide'; frame.id = `${project.id}-slide-${index + 1}`; frame.setAttribute('role', 'group'); frame.setAttribute('aria-roledescription', 'slide'); frame.setAttribute('aria-label', `${index + 1} of ${project.slides.length}: ${slide.label}`); frame.style.zIndex = String(index + 1);
      const card = document.createElement(slide.detail ? 'button' : 'div'); card.className = 'latest-card';
      if (slide.presentation) card.dataset.presentation = slide.presentation;
      if (slide.detail) { card.type = 'button'; card.setAttribute('aria-label', `Read about ${project.name}: ${slide.label}`); card.setAttribute('aria-haspopup', 'dialog'); }
      if (slide.type === 'overview' && slide.screens) {
        card.append(createOverview(slide, index ? 'lazy' : 'eager'));
      } else if (slide.type === 'image' && slide.src) {
        const image = document.createElement('img'); image.src = slide.src; image.alt = slide.alt || slide.label; image.loading = index ? 'lazy' : 'eager'; image.draggable = false; card.append(image);
      } else if (slide.type === 'video-gallery' && slide.videos?.length) {
        createSceneGallery(slide, card);
      } else if (slide.type === 'video' && slide.src) {
        card.append(createVideo(slide, true));
      } else {
        const placeholder = document.createElement('div'); placeholder.className = 'latest-placeholder';
        const number = document.createElement('span'); number.className = 'placeholder-number'; number.textContent = `0${index + 1} / 0${project.slides.length}`;
        const title = document.createElement('strong'); title.textContent = slide.title;
        const subtitle = document.createElement('p'); subtitle.textContent = slide.subtitle;
        const status = document.createElement('span'); status.className = 'placeholder-status'; status.textContent = 'Video / image';
        placeholder.append(number, title, subtitle, status); card.append(placeholder);
      }
      const feature = document.createElement('span'); feature.className = 'latest-card-tags'; feature.setAttribute('aria-hidden', 'true');
      const tag = document.createElement('span'); tag.textContent = slide.label || slide.title; feature.append(tag); card.append(feature);
      if (slide.showSceneLabel && slide.videos?.length) {
        const updateSceneLabel = () => { tag.textContent = slide.videos[Number(card.dataset.sceneIndex)].label; };
        card.addEventListener('scene-change', updateSceneLabel); updateSceneLabel();
      }
      frame.append(card); track.append(frame); cards.push(card); return frame;
    });
    reel.append(track);
    const controls = document.createElement('div'); controls.className = 'latest-controls';
    const dots = document.createElement('div'); dots.className = 'latest-dots'; dots.setAttribute('role', 'tablist'); dots.setAttribute('aria-label', `${project.name} slides`);
    const status = document.createElement('span'); status.className = 'sr-only'; status.setAttribute('aria-live', 'polite'); status.setAttribute('aria-atomic', 'true');
    let active = -1, height = 300, anchor = 0, gap = 32, offsets = [], widths = [], scheduled = 0, suppressClick = false, dragging = false;
    let inView = false;
    const manuallyPaused = new WeakSet(), automaticallyPaused = new WeakSet();
    const videos = cards.flatMap((card, index) => [...card.querySelectorAll('video')].map(video => ({ video, index })));
    function syncPlayback() {
      videos.forEach(({ video, index }) => {
        const selectedScene = !cards[index].classList.contains('scene-gallery') || video.dataset.sceneIndex === cards[index].dataset.sceneIndex;
        const shouldPlay = selectedScene && !container.hidden && inView && index === active && !detailDialog.open && !document.hidden && !reducedMotion.matches && !manuallyPaused.has(video);
        if (shouldPlay && video.paused) video.play().catch(() => {});
        if (!shouldPlay && !video.paused) { automaticallyPaused.add(video); video.pause(); }
      });
    }
    videos.forEach(({ video }) => {
      video.addEventListener('pause', () => { if (automaticallyPaused.has(video)) automaticallyPaused.delete(video); else manuallyPaused.add(video); });
      video.addEventListener('play', () => manuallyPaused.delete(video));
    });
    cards.forEach((card, index) => card.addEventListener('scene-change', () => {
      if (index !== active) goTo(index);
      syncPlayback();
    }));
    const clamp = (value, min, max) => Math.max(min, Math.min(max, value));
    function render() {
      scheduled = 0;
      if (container.hidden) return;
      if (!offsets.length) return;
      const scroll = reel.scrollLeft;
      let segment = 0;
      while (segment < offsets.length - 1 && scroll >= offsets[segment + 1]) segment++;
      const fraction = segment < offsets.length - 1 ? clamp((scroll - offsets[segment]) / (offsets[segment + 1] - offsets[segment]), 0, 1) : 0;
      const position = segment + fraction;
      const nearest = offsets.reduce((best, value, index) => Math.abs(value - scroll) < Math.abs(offsets[best] - scroll) ? index : best, 0);
      cards.forEach((card, index) => {
        const distance = position - index;
        if (distance > .0001) {
          const fold = clamp(distance, 0, 1);
          // Keep passed cards beside the reading column and fold them into a shelf.
          const crop = Math.max(0, (widths[index] - height * 4 / 3) / 2) * fold;
          const cancelScroll = scroll - offsets[index] - crop;
          const shelfOffset = -height * .54 * fold - Math.max(0, distance - 1) * height * .2114;
          card.style.transformOrigin = `${crop}px 50%`;
          card.style.clipPath = crop > .01 ? `inset(0px ${crop}px round 16px)` : 'none';
          card.style.transform = `translateX(${cancelScroll}px) perspective(1400px) translate3d(${shelfOffset}px,0,${-120 * fold}px) rotateY(${70 * fold}deg)`;
          card.style.opacity = '1'; card.dataset.state = 'stacked';
        } else {
          const ahead = -distance;
          const scale = reducedMotion.matches ? 1 : 1 - .14 * clamp(ahead, 0, 1);
          const compression = reducedMotion.matches ? 0 : -Math.max(0, ahead - 1) * .14 * widths[index];
          card.style.transformOrigin = '0 50%'; card.style.clipPath = 'none';
          card.style.transform = `translateX(${compression}px) scale(${scale})`;
          card.style.opacity = String(1 - .06 * clamp(ahead, 0, 1)); card.dataset.state = ahead < .5 ? 'active' : 'upcoming';
        }
      });
      if (nearest !== active) {
        active = nearest;
        cards.forEach((card, index) => {
          if (project.slides[index].detail) card.tabIndex = index === active ? 0 : -1;
          card.querySelectorAll('.scene-gallery-nav').forEach(button => { button.tabIndex = index === active ? 0 : -1; });
        });
        [...dots.children].forEach((dot, index) => { dot.setAttribute('aria-selected', String(index === active)); dot.tabIndex = index === active ? 0 : -1; });
        status.textContent = `${project.name}, ${active + 1} of ${slides.length}: ${project.slides[active].label}`;
        syncPlayback();
      }
    }
    function queueRender() { if (!scheduled) scheduled = requestAnimationFrame(render); }
    function goTo(index) { const target = clamp(index, 0, slides.length - 1); reel.scrollTo({ left: offsets[target], behavior: reducedMotion.matches ? 'instant' : 'smooth' }); }
    function measure() {
      if (container.hidden) return;
      const previous = Math.max(0, active);
      anchor = heading.getBoundingClientRect().left + window.scrollX;
      const viewport = document.documentElement.clientWidth;
      height = Math.min(clamp(window.innerWidth * .325, 190, 520), Math.max(140, (viewport - anchor - 56) / ratios[0]));
      article.style.setProperty('--rail-anchor', `${anchor}px`); article.style.setProperty('--rail-width', `${viewport}px`); article.style.setProperty('--card-height', `${height}px`);
      gap = parseFloat(getComputedStyle(track).columnGap);
      widths = ratios.map(ratio => height * ratio);
      offsets = widths.map((width, index) => widths.slice(0, index).reduce((sum, value) => sum + value + gap, 0));
      slides.forEach((slide, index) => { slide.style.width = `${widths[index]}px`; });
      article.style.setProperty('--rail-end', `${Math.max(0, viewport - anchor - widths[widths.length - 1])}px`);
      reel.scrollLeft = offsets[previous]; render();
    }
    project.slides.forEach((slide, index) => {
      const dot = document.createElement('button'); dot.type = 'button'; dot.className = 'latest-dot'; dot.title = slide.label; dot.setAttribute('role', 'tab'); dot.setAttribute('aria-label', `${project.name}: ${slide.label}`); dot.setAttribute('aria-controls', slides[index].id);
      dot.addEventListener('click', () => goTo(index));
      dot.addEventListener('keydown', event => {
        let target;
        if (event.key === 'ArrowRight') target = (index + 1) % slides.length;
        if (event.key === 'ArrowLeft') target = (index - 1 + slides.length) % slides.length;
        if (event.key === 'Home') target = 0;
        if (event.key === 'End') target = slides.length - 1;
        if (target !== undefined) { event.preventDefault(); goTo(target); dots.children[target].focus({ preventScroll: true }); }
      });
      dots.append(dot);
    });
    reel.addEventListener('scroll', queueRender, { passive: true });
    reel.addEventListener('keydown', event => {
      if (event.target !== reel) return;
      if (event.key === 'ArrowRight') { event.preventDefault(); goTo(active + 1); }
      if (event.key === 'ArrowLeft') { event.preventDefault(); goTo(active - 1); }
    });
    reel.addEventListener('pointerdown', event => {
      if (event.pointerType !== 'mouse' || event.button !== 0) return;
      const video = event.target.closest('video');
      if (video?.controls && event.clientY > video.getBoundingClientRect().bottom - 44) return;
      const start = event.clientX, original = reel.scrollLeft; dragging = false;
      const move = e => { if (Math.abs(e.clientX - start) > 5) { dragging = true; reel.classList.add('is-dragging'); reel.scrollLeft = original - (e.clientX - start); } };
      const up = () => { render(); reel.classList.remove('is-dragging'); suppressClick = dragging; if (dragging) goTo(active); setTimeout(() => { suppressClick = false; }, 80); window.removeEventListener('pointermove', move); window.removeEventListener('pointerup', up); window.removeEventListener('pointercancel', up); dragging = false; };
      window.addEventListener('pointermove', move); window.addEventListener('pointerup', up); window.addEventListener('pointercancel', up);
    });
    reel.addEventListener('click', event => {
      if (suppressClick || event.target.closest('video')?.controls) return;
      const frame = event.target.closest('.latest-slide'); if (!frame) return;
      const index = slides.indexOf(frame);
      if (index !== active) goTo(index);
      else if (project.slides[index].detail) openDetail(project.slides[index], cards[index]);
    });
    reel.addEventListener('click', event => { if (suppressClick) { event.preventDefault(); event.stopPropagation(); } }, true);
    controls.append(dots, status); article.append(heading); if (project.description) article.append(note); article.append(reel, controls); container.append(article);
    measure();
    const preview = new URLSearchParams(location.search);
    const requestedSlide = Number(preview.get('slide')) - 1;
    if (preview.get('project') === project.id && Number.isInteger(requestedSlide) && requestedSlide >= 0 && requestedSlide < slides.length) {
      reel.scrollLeft = offsets[requestedSlide]; render();
    }
    new IntersectionObserver(entries => { inView = entries[0].isIntersecting; syncPlayback(); }, { threshold: .25 }).observe(reel);
    document.addEventListener('visibilitychange', syncPlayback);
    document.addEventListener('latest-detail-change', syncPlayback);
    document.addEventListener('work-view-change', () => { if (!container.hidden) measure(); syncPlayback(); });
    let lastWidth = article.clientWidth;
    new ResizeObserver(() => { if (article.clientWidth !== lastWidth) { lastWidth = article.clientWidth; measure(); } }).observe(article);
    window.addEventListener('resize', measure);
    reducedMotion.addEventListener('change', () => { render(); syncPlayback(); });
  }
  if (location.hash === '#playground-projects') selectWorkTab(1);
})();

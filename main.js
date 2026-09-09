// ─── Custom Cursor ─────────────────────────────────────────────
const cur  = document.getElementById('c');
const ring = document.getElementById('cr');
let mx = 0, my = 0, rx = 0, ry = 0;

document.addEventListener('mousemove', e => {
  mx = e.clientX; my = e.clientY;
  cur.style.left = mx + 'px';
  cur.style.top  = my + 'px';
});
(function loop() {
  rx += (mx - rx) * 0.1;
  ry += (my - ry) * 0.1;
  ring.style.left = rx + 'px';
  ring.style.top  = ry + 'px';
  requestAnimationFrame(loop);
})();

function setCursorHover(selector) {
  document.querySelectorAll(selector).forEach(el => {
    el.addEventListener('mouseenter', () => { cur.classList.add('hovered'); ring.classList.add('hovered'); });
    el.addEventListener('mouseleave', () => { cur.classList.remove('hovered'); ring.classList.remove('hovered'); });
  });
}
setCursorHover('a, .project-row, button, .activity-card, .footer-link, .act-photo, .mc-btn, .mc-dot');

// ─── Nav scroll ────────────────────────────────────────────────
window.addEventListener('scroll', () => {
  document.querySelector('nav').classList.toggle('scrolled', window.scrollY > 40);
}, { passive: true });

// ─── Scroll reveal ─────────────────────────────────────────────
const revealObs = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.classList.add('in');
      e.target.querySelectorAll('.bar-fill').forEach(b => { b.style.width = b.dataset.w; });
    }
  });
}, { threshold: 0.1 });
document.querySelectorAll('.fade').forEach(el => revealObs.observe(el));

setTimeout(() => {
  document.querySelectorAll('.hero .fade').forEach((el, i) => {
    setTimeout(() => el.classList.add('in'), i * 140);
  });
}, 80);

// ─── Project data ───────────────────────────────────────────────
const projects = {
  'Portfolio Website': {
    title: 'Portfolio Website', subtitle: '個人作品集網站 · AI 協作實作',
    desc: '將個人作品與經歷整合為一個網站，作為應徵網站數位設計實習的展示。我先請 Claude AI 生成作品集架構，再依自己的需求請它修正，並親自編修網站中的資訊。Claude 協助生成架構與修改版本；我負責提出調整需求與修改個人內容，讓網站逐步符合自己的作品展示需求。',
    year: '2026', role: '需求提出 / 內容編修 / AI 協作', tools: 'Claude AI · HTML / CSS / JavaScript · GitHub Pages',
    tags: ['網站設計', 'AI 協作', 'Vibe Coding', '個人作品集'],
  },
  'Procuber': {
    title: 'Procuber',
    subtitle: '互動音樂裝置',
    desc: '一個結合晃動感測與即時視覺回饋的互動裝置。觀眾透過搖晃裝置的幅度及方向，改變音樂的音調、節奏與節拍，同時轉化為視覺畫面呈現，以此互動裝置體驗探索同一首歌但不同內容的有趣之處，讓體驗者透過簡單的晃動方塊，親自成為Producer。',
    year: '2025',
    role: '互動裝置 / 硬體開發 / 視覺程式整合',
    tools: 'Arduino · Touch Designer · FL studio',
    tags: ['互動裝置', '聲音藝術', 'Arduino', '互動體驗'],
  },
  'Germageddon': {
    title: 'Germageddon',
    subtitle: 'MR混和實境遊戲',
    desc: '一款MR的射擊遊戲，體驗者透過穿戴VR頭盔及使用控制器，擊殺畫面中的各種細菌，也可以設計屬於自己的細菌，讓遊戲過程中更有互動感，在遊戲中盡情的消滅病毒嘗試獲得高分！',
    year: '2025',
    role: '程式設計 / VR、MR製作 / 專案整合',
    tools: 'Unity · HTML / CSS / JS · Python · Blender',
    tags: ['Unity', 'MR遊戲', '虛實整合'],
  },
  'Album Website': {
    title: 'Album Website',
    subtitle: '專輯分享網頁',
    desc: '一個可以收聽與認識專輯的網頁，裡面收錄了我和另一位組員各自喜歡的15張專輯，簡單的UI介面與操作，讓使用者可以快速地瀏覽以及認識這些專輯。',
    year: '2024',
    role: '網頁設計 / UI設計',
    tools: 'HTML / CSS / JS · Adobe Illustrator',
    tags: ['互動式網頁', '前端設計', '音樂'],
  },
  'Additional Works': {
    title: 'Additional Works',
    subtitle: '補充作品',
    desc: '這裡包含了一些課外的作品，包含系學會的卸任影片剪輯、MV動畫試作、饒舌創作及表演影片與系學會IG帳號貼文設計。',
    year: '2023-2025',
    role: '獨立作業',
    tools: 'Adobe Pr · Adobe Ae · Adobe Ai',
    tags: ['影片剪輯', '動畫製作', '饒舌創作', '平面設計'],
  },
};

// ─── Media Carousel ─────────────────────────────────────────────
// Each carousel is declared in HTML as:
// <div class="media-carousel" data-slides='[...]'></div>
// slides: [{type:"img",src:"",alt:""}, {type:"yt",id:"",title:""}]

function buildCarousel(el, slides) {
  el.innerHTML = '';

  const trackWrap = document.createElement('div');
  trackWrap.className = 'mc-track-wrap';
  const track = document.createElement('div');
  track.className = 'mc-track';

  slides.forEach(slide => {
    const s = document.createElement('div');
    s.className = 'mc-slide';
    if (slide.type === 'img') {
      const img = document.createElement('img');
      img.alt = slide.alt || '';
      img.src = slide.src || '';
      img.onerror = () => {
        img.style.display = 'none';
        const ph = document.createElement('div');
        ph.className = 'mc-slide-placeholder';
        ph.textContent = slide.alt || '圖片';
        s.appendChild(ph);
      };
      s.appendChild(img);
    } else if (slide.type === 'yt') {
      const iframe = document.createElement('iframe');
      iframe.title = slide.title || '影片';
      iframe.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture';
      iframe.allowFullscreen = true;
      iframe.dataset.ytId = slide.id;
      // src is set lazily on first show
      s.appendChild(iframe);
    }
    track.appendChild(s);
  });

  trackWrap.appendChild(track);
  el.appendChild(trackWrap);

  // Controls row
  const ctrl = document.createElement('div');
  ctrl.className = 'mc-controls';

  const prev = document.createElement('button');
  prev.className = 'mc-btn'; prev.innerHTML = '&#8592;'; prev.type = 'button';

  const dotsEl = document.createElement('div');
  dotsEl.className = 'mc-dots';
  const allDots = slides.map((sl, i) => {
    const d = document.createElement('div');
    d.className = 'mc-dot' + (sl.type === 'yt' ? ' is-yt' : '') + (i === 0 ? ' active' : '');
    d.addEventListener('click', e => { e.stopPropagation(); go(i); });
    dotsEl.appendChild(d);
    return d;
  });

  const counter = document.createElement('span');
  counter.className = 'mc-counter';

  const next = document.createElement('button');
  next.className = 'mc-btn'; next.innerHTML = '&#8594;'; next.type = 'button';

  ctrl.appendChild(prev); ctrl.appendChild(dotsEl); ctrl.appendChild(counter); ctrl.appendChild(next);
  el.appendChild(ctrl);

  const allSlides = Array.from(track.children);
  let current = 0;

  function pauseYT(slideEl) {
    const iframe = slideEl.querySelector('iframe[data-yt-id]');
    if (iframe) iframe.dataset.ytLoaded = ''; // 只標記，不清 src
    // 用 postMessage 暫停，不破壞 src
    try { iframe.contentWindow.postMessage('{"event":"command","func":"pauseVideo","args":""}', '*'); } catch(e) {}
  }

  function loadYT(slideEl, id) {
    const iframe = slideEl.querySelector('iframe[data-yt-id]');
    if (!iframe) return;
    if (!iframe.src || iframe.src === 'about:blank') {
      iframe.src = `https://www.youtube.com/embed/${id}?rel=0&modestbranding=1&enablejsapi=1`;
    }
  }

  function go(idx) {
    pauseYT(allSlides[current]);
    current = Math.max(0, Math.min(idx, slides.length - 1));
    track.style.transform = `translateX(-${current * 100}%)`;
    allDots.forEach((d, i) => d.classList.toggle('active', i === current));
    counter.textContent = `${current + 1} / ${slides.length}`;
    prev.disabled = current === 0;
    next.disabled = current === slides.length - 1;
    if (slides[current].type === 'yt') loadYT(allSlides[current], slides[current].id);
  }

  prev.addEventListener('click', e => { e.stopPropagation(); go(current - 1); });
  next.addEventListener('click', e => { e.stopPropagation(); go(current + 1); });
  go(0);
}

function initCarousels() {
  document.querySelectorAll('.media-carousel[data-slides]:not([data-built])').forEach(el => {
    el.dataset.built = '1';
    let slides;
    try { slides = JSON.parse(el.dataset.slides); } catch(e) { return; }
    buildCarousel(el, slides);
  });
}

// ─── Project detail panel ───────────────────────────────────────
let currentOpenPanel = null;

function openDetail(key, triggerRow) {
  const panel = triggerRow.nextElementSibling;
  if (!panel || !panel.classList.contains('detail-panel')) return;

  // Close prev
  if (currentOpenPanel && currentOpenPanel !== panel) {
    currentOpenPanel.classList.remove('open');
    currentOpenPanel.previousElementSibling.setAttribute('aria-expanded', 'false');
    const prevRow = currentOpenPanel.previousElementSibling;
    if (prevRow && prevRow.classList.contains('project-row')) {
      const a = prevRow.querySelector('.p-arrow'); if (a) a.textContent = '↓';
    }
  }

  const isOpen = panel.classList.contains('open');
  if (isOpen) {
    panel.classList.remove('open');
    panel.previousElementSibling.setAttribute('aria-expanded', 'false');
    const a = triggerRow.querySelector('.p-arrow'); if (a) a.textContent = '↓';
    currentOpenPanel = null;
    return;
  }

  // Fill content
  const data = projects[key];
  if (!data) return;
  panel.querySelector('.detail-title').innerHTML = data.title + ' <span>·</span>';
  panel.querySelector('.detail-subtitle').textContent = data.subtitle;
  panel.querySelector('.detail-desc').textContent     = data.desc;
  panel.querySelector('.d-year').textContent          = data.year;
  panel.querySelector('.d-role').textContent          = data.role;
  panel.querySelector('.d-tools').textContent         = data.tools;
  panel.querySelector('.detail-tags').innerHTML = data.tags.map(t => `<span class="detail-tag">${t}</span>`).join('');

  panel.classList.add('open');
  triggerRow.setAttribute('aria-expanded', 'true');
  currentOpenPanel = panel;
  const a = triggerRow.querySelector('.p-arrow'); if (a) a.textContent = '↑';

  // Build carousel (lazy)
  initCarousels();

  setTimeout(() => { panel.scrollIntoView({ behavior: 'smooth', block: 'start' }); }, 100);
}

document.querySelectorAll('.project-row[data-key]').forEach((row, index) => {
  row.tabIndex = 0;
  row.setAttribute('role', 'button');
  row.setAttribute('aria-expanded', 'false');
  row.nextElementSibling.id = 'project-panel-' + index;
  row.setAttribute('aria-controls', row.nextElementSibling.id);
  row.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); row.click(); } });
  row.addEventListener('click', () => openDetail(row.dataset.key, row));
});

// Close buttons — event delegation catches all
document.addEventListener('click', e => {
  // Detail panel close
  const detailCloseBtn = e.target.closest('.detail-panel .close-btn');
  if (detailCloseBtn) {
    e.stopPropagation();
    const panel = detailCloseBtn.closest('.detail-panel');
    if (!panel) return;
    panel.classList.remove('open');
    panel.previousElementSibling.setAttribute('aria-expanded', 'false');
    const row = panel.previousElementSibling;
    if (row && row.classList.contains('project-row')) {
      const a = row.querySelector('.p-arrow'); if (a) a.textContent = '↓';
    }
    if (currentOpenPanel === panel) currentOpenPanel = null;
  }
});

// ─── Activity Card Toggle ───────────────────────────────────────
const activityCard  = document.getElementById('activityCard');
const activityPanel = document.getElementById('activityPanel');

if (activityCard && activityPanel) {
  activityCard.addEventListener('click', () => {
    const isOpen = activityPanel.classList.contains('open');
    activityPanel.classList.toggle('open');
    const arrow = activityCard.querySelector('.expand-arrow');
    if (arrow) arrow.textContent = isOpen ? '↓' : '↑';
    if (!isOpen) {
      setTimeout(() => { activityPanel.scrollIntoView({ behavior: 'smooth', block: 'start' }); }, 120);
    }
  });
}

// Activity close button — delegation, STOPS propagation so card doesn't re-open
document.addEventListener('click', e => {
  const actClose = e.target.closest('#activityClose');
  if (!actClose) return;
  e.stopPropagation();
  if (activityPanel) activityPanel.classList.remove('open');
  const arrow = activityCard && activityCard.querySelector('.expand-arrow');
  if (arrow) arrow.textContent = '↓';
}, true); // capture phase so it fires before activityCard's bubble

// ─── Activity Photo Strip ───────────────────────────────────────
// Broken image fallback
document.querySelectorAll('.act-photo img').forEach(img => {
  img.addEventListener('error', function() {
    const label = this.alt || '照片';
    this.parentElement.innerHTML = `<div style="display:flex;align-items:center;justify-content:center;width:100%;height:100%;font-size:11px;color:var(--border2);font-family:var(--font-display);font-style:italic;">${label}</div>`;
  });
});

// Lightbox
const lightbox      = document.getElementById('lightbox');
const lightboxBg    = document.getElementById('lightboxBg');
const lightboxImg   = document.getElementById('lightboxImg');
const lbCloseBtn    = document.getElementById('lightboxClose');
const lbPrevBtn     = document.getElementById('lightboxPrev');
const lbNextBtn     = document.getElementById('lightboxNext');

let lbSrcs  = [];
let lbIdx   = 0;

function lbOpen(idx) {
  lbSrcs = Array.from(document.querySelectorAll('.act-photo[data-src]')).map(el => el.dataset.src);
  if (!lbSrcs.length || !lightbox) return;
  lbIdx = idx;
  lightboxImg.src = lbSrcs[lbIdx];
  lightbox.classList.add('active');
  lbUpdateNav();
  document.body.style.overflow = 'hidden';
}
function lbClose() {
  if (lightbox) lightbox.classList.remove('active');
  document.body.style.overflow = '';
}
function lbGo(dir) {
  lbIdx = Math.max(0, Math.min(lbIdx + dir, lbSrcs.length - 1));
  lightboxImg.src = lbSrcs[lbIdx];
  lbUpdateNav();
}
function lbUpdateNav() {
  if (lbPrevBtn) lbPrevBtn.style.display = lbIdx > 0 ? '' : 'none';
  if (lbNextBtn) lbNextBtn.style.display = lbIdx < lbSrcs.length - 1 ? '' : 'none';
}

document.querySelectorAll('.act-photo').forEach((el, idx) => {
  el.addEventListener('click', () => lbOpen(idx));
});
if (lbCloseBtn) lbCloseBtn.addEventListener('click', lbClose);
if (lightboxBg) lightboxBg.addEventListener('click', lbClose);
if (lbPrevBtn)  lbPrevBtn.addEventListener('click', e => { e.stopPropagation(); lbGo(-1); });
if (lbNextBtn)  lbNextBtn.addEventListener('click', e => { e.stopPropagation(); lbGo(1); });
document.addEventListener('keydown', e => {
  if (!lightbox || !lightbox.classList.contains('active')) return;
  if (e.key === 'Escape')      lbClose();
  if (e.key === 'ArrowLeft')   lbGo(-1);
  if (e.key === 'ArrowRight')  lbGo(1);
});

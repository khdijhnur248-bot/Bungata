/* ============================================================
   BUNGATA — Main Interactions
   Depends on: BungataSVG (svg.js), BungataData (data.js)
   ============================================================ */
(function () {
  'use strict';

  var SVG = window.BungataSVG;
  var FLOWERS = window.BungataData.FLOWERS;

  /* ---------- Helpers ---------- */
  function catLabel(cat) {
    var m = {
      endemik: 'Endemik',
      ornamental: 'Hiasan',
      tradisional: 'Tradisional',
      liar: 'Liar',
      aroma: 'Beraroma'
    };
    return m[cat] || cat;
  }

  /* ---------- Gallery rendering ---------- */
  var grid = document.getElementById('galleryGrid');
  var noResultTpl =
    '<div class="no-results">' +
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="12" cy="12" r="10"/><path d="M8 12h8"/></svg>' +
      '<h3>Bunga tidak ditemukan</h3>' +
      '<p>Coba kata kunci lain atau pilih kategori berbeda.</p>' +
    '</div>';

  var observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (e.isIntersecting) {
        e.target.classList.add('in');
        observer.unobserve(e.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

  function renderGallery(filter, search) {
    filter = filter || 'all';
    search = (search || '').trim().toLowerCase();
    var list = FLOWERS.filter(function (f) {
      var matchFilter = filter === 'all' || f.cats.indexOf(filter) !== -1;
      var matchSearch = !search ||
        f.name.toLowerCase().indexOf(search) !== -1 ||
        f.latin.toLowerCase().indexOf(search) !== -1 ||
        f.family.toLowerCase().indexOf(search) !== -1;
      return matchFilter && matchSearch;
    });

    if (!list.length) { grid.innerHTML = noResultTpl; return; }

    grid.innerHTML = list.map(function (f, i) {
      return '' +
        '<article class="flower-card reveal" data-id="' + f.id + '" style="transition-delay:' + (i * 40) + 'ms">' +
          '<div class="flower-card-img flower-card-bg-' + f.bg + '">' +
            '<span class="flower-card-tag">' + catLabel(f.cats[0]) + '</span>' +
            SVG[f.svg] +
          '</div>' +
          '<div class="flower-card-body">' +
            '<div class="flower-card-name">' + f.name + '</div>' +
            '<div class="flower-card-latin">' + f.latin + '</div>' +
            '<div class="flower-card-meta">' +
              '<span>' + f.family + '</span><span class="dot"></span><span>' + f.color.split(',')[0] + '</span>' +
            '</div>' +
          '</div>' +
        '</article>';
    }).join('');

    // observe new cards for reveal
    var cards = document.querySelectorAll('.flower-card.reveal');
    cards.forEach(function (el) { observer.observe(el); });

    // attach click handlers
    document.querySelectorAll('.flower-card').forEach(function (c) {
      c.addEventListener('click', function () { openModal(c.dataset.id); });
    });
  }

  /* ---------- Modal ---------- */
  var overlay = document.getElementById('modalOverlay');
  var modalArt = document.getElementById('modalArt');
  var modalInfo = document.getElementById('modalInfo');
  var modalBody = document.getElementById('modalBody');

  function openModal(id) {
    var f = FLOWERS.filter(function (x) { return x.id === id; })[0];
    if (!f) return;

    modalArt.className = 'modal-art flower-card-bg-' + f.bg;
    modalArt.innerHTML = SVG[f.svg];

    modalInfo.innerHTML =
      '<div class="latin">' + f.latin + '</div>' +
      '<h3>' + f.name + '</h3>' +
      '<div class="tags">' + f.cats.map(function (c) { return '<span>' + catLabel(c) + '</span>'; }).join('') + '</div>' +
      '<p>' + f.desc + '</p>' +
      '<div class="modal-attrs">' +
        '<div class="attr"><div class="k">Keluarga</div><div class="v">' + f.family + '</div></div>' +
        '<div class="attr"><div class="k">Warna</div><div class="v">' + f.color + '</div></div>' +
        '<div class="attr"><div class="k">Tinggi</div><div class="v">' + f.height + '</div></div>' +
        '<div class="attr"><div class="k">Mekar</div><div class="v">' + f.bloom + '</div></div>' +
      '</div>';

    modalBody.innerHTML =
      '<div class="modal-section">' +
        '<h4>Habitat & Penyebaran</h4>' +
        '<p>' + f.habitat_long + '</p>' +
        '<p style="margin-top:8px"><strong style="color:var(--navy)">Asal:</strong> ' + f.origin +
        ' · <strong style="color:var(--navy)">Habitat:</strong> ' + f.habitat + '</p>' +
      '</div>' +
      '<div class="modal-section">' +
        '<h4>Signifikansi Budaya</h4>' +
        '<p>' + f.culture + '</p>' +
      '</div>' +
      '<div class="modal-section">' +
        '<h4>Penggunaan Tradisional</h4>' +
        '<p>' + f.use + '</p>' +
      '</div>';

    overlay.classList.add('open');
    document.body.style.overflow = 'hidden';
  }

  function closeModal() {
    overlay.classList.remove('open');
    document.body.style.overflow = '';
  }

  document.getElementById('modalClose').addEventListener('click', closeModal);
  overlay.addEventListener('click', function (e) {
    if (e.target === overlay) closeModal();
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') closeModal();
  });

  /* ---------- Hero flower rotate ---------- */
  var heroFlowerEl = document.getElementById('heroFlower');
  var heroFlowers = ['lotus', 'hibiscus', 'rose', 'orchid', 'sunflower', 'bougainvillea'];
  var heroIdx = 0;

  function rotateHero() {
    var id = heroFlowers[heroIdx];
    var f = FLOWERS.filter(function (x) { return x.id === id; })[0];
    heroFlowerEl.innerHTML = SVG[id];
    heroFlowerEl.className = 'hero-flower-card flower-card-bg-' + f.bg;
    heroIdx = (heroIdx + 1) % heroFlowers.length;
  }
  rotateHero();
  setInterval(rotateHero, 4500);

  /* ---------- Filters & Search ---------- */
  var filterBtns = document.querySelectorAll('#filters .chip');
  var searchInput = document.getElementById('searchInput');
  var curFilter = 'all';
  var curSearch = '';
  var searchTimer;

  filterBtns.forEach(function (b) {
    b.addEventListener('click', function () {
      filterBtns.forEach(function (x) { x.classList.remove('active'); });
      b.classList.add('active');
      curFilter = b.dataset.filter;
      renderGallery(curFilter, curSearch);
    });
  });

  searchInput.addEventListener('input', function (e) {
    clearTimeout(searchTimer);
    searchTimer = setTimeout(function () {
      curSearch = e.target.value;
      renderGallery(curFilter, curSearch);
    }, 200);
  });

  /* ---------- Mobile menu ---------- */
  var menuBtn = document.getElementById('menuBtn');
  var navLinks = document.getElementById('navLinks');
  menuBtn.addEventListener('click', function () { navLinks.classList.toggle('open'); });
  navLinks.querySelectorAll('a').forEach(function (a) {
    a.addEventListener('click', function () { navLinks.classList.remove('open'); });
  });

  /* ---------- Reveal on scroll ---------- */
  document.querySelectorAll('.reveal').forEach(function (el) { observer.observe(el); });

  /* ---------- Initial render ---------- */
  renderGallery();
})();

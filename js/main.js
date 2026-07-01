document.addEventListener('DOMContentLoaded', function () {

  /* ---- Filtros de categoría ---- */
  var filterButtons = document.querySelectorAll('.filter-btn');
  var projectCards  = document.querySelectorAll('.project-card');

  filterButtons.forEach(function (btn) {
    btn.addEventListener('click', function () {
      var filter = btn.getAttribute('data-filter');
      filterButtons.forEach(function (b) { b.classList.remove('active'); });
      btn.classList.add('active');
      projectCards.forEach(function (card) {
        var cats = card.getAttribute('data-categories') || '';
        card.style.display = (filter === 'all' || cats.indexOf(filter) !== -1) ? '' : 'none';
      });
    });
  });

  /* ---- Lightbox de ilustraciones (iframe de Drive) ---- */
  var overlay = document.getElementById('lightbox');
  if (!overlay) return;

  var lbIframe = overlay.querySelector('.lightbox-iframe');
  var lbTitle  = overlay.querySelector('.lightbox-title');
  var lbClose  = overlay.querySelector('.lightbox-close');
  var lbPrev   = overlay.querySelector('.lightbox-prev');
  var lbNext   = overlay.querySelector('.lightbox-next');
  var items    = Array.from(document.querySelectorAll('.ilustracion-item'));
  var current  = 0;

  function openLightbox(idx) {
    current = idx;
    var item = items[idx];
    lbIframe.src      = item.getAttribute('data-preview');
    lbIframe.title    = item.getAttribute('data-title');
    lbTitle.textContent = item.getAttribute('data-title');
    overlay.classList.add('open');
    document.body.style.overflow = 'hidden';
  }

  function closeLightbox() {
    overlay.classList.remove('open');
    lbIframe.src = '';          // detener carga
    document.body.style.overflow = '';
  }

  items.forEach(function (item, idx) {
    item.addEventListener('click', function () { openLightbox(idx); });
  });

  lbClose.addEventListener('click', closeLightbox);
  overlay.addEventListener('click', function (e) { if (e.target === overlay) closeLightbox(); });

  lbPrev.addEventListener('click', function (e) {
    e.stopPropagation();
    openLightbox((current - 1 + items.length) % items.length);
  });
  lbNext.addEventListener('click', function (e) {
    e.stopPropagation();
    openLightbox((current + 1) % items.length);
  });
  document.addEventListener('keydown', function (e) {
    if (!overlay.classList.contains('open')) return;
    if (e.key === 'Escape')     closeLightbox();
    if (e.key === 'ArrowLeft')  openLightbox((current - 1 + items.length) % items.length);
    if (e.key === 'ArrowRight') openLightbox((current + 1) % items.length);
  });
});

/** Custom figures page: grid, filters and photo viewer. Content lives in assets/data/figures.js. */
document.addEventListener('DOMContentLoaded', () => {
  Lightbox.init();

  const FOLDER = 'assets/images/figures/';
  const grid = document.getElementById('figures-grid');

  const cards = window.FIGURES_DATA.map((figure, index) => {
    const card = document.createElement('li');
    card.id = figure.slug;

    const button = document.createElement('button');
    button.type = 'button';
    const img = document.createElement('img');
    // The first card is shown at double size, so it gets the full photo.
    img.src = FOLDER + figure.slug + (index === 0 ? '-1.webp' : '.webp');
    img.alt = '';
    img.width = 640;
    img.height = 800;
    if (index > 4) img.loading = 'lazy';
    const name = document.createElement('b');
    name.textContent = figure.name;
    button.append(img, name);

    const how = document.createElement('p');
    how.textContent = figure.how;
    const when = document.createElement('small');
    when.textContent = `${figure.when} · ${figure.photos} ${figure.photos === 1 ? 'photo' : 'photos'}`;
    card.append(button, how, when);

    button.addEventListener('click', () => {
      const photos = Array.from({ length: figure.photos }, (_, n) => ({
        url: `${FOLDER}${figure.slug}-${n + 1}.webp`,
        title: figure.name,
        categoryLabel: `Photo ${n + 1} of ${figure.photos}`
      }));
      Lightbox.open(photos, 0, button);
    });

    return { card, kinds: figure.kinds };
  });
  grid.append(...cards.map(item => item.card));

  const filters = document.querySelectorAll('[data-kind]');
  filters.forEach(filter => {
    const { kind } = filter.dataset;
    const matches = item => kind === 'all' || item.kinds.includes(kind);
    filter.textContent += ` (${cards.filter(matches).length})`;
    filter.addEventListener('click', () => {
      cards.forEach(item => { item.card.hidden = !matches(item); });
      filters.forEach(other => {
        const active = other === filter;
        other.classList.toggle('active', active);
        other.setAttribute('aria-pressed', String(active));
      });
    });
  });

  const SHELF_START = 9;
  const shelf = document.getElementById('shelf-grid');
  const shelfMore = document.getElementById('shelf-more');
  const shelfPhotos = window.SHELF_DATA.map((caption, n) => ({
    url: `${FOLDER}shelf-${n + 1}.webp`,
    title: 'My collection',
    categoryLabel: caption
  }));
  const shelfTiles = shelfPhotos.map((photo, n) => {
    const tile = document.createElement('li');
    tile.hidden = n >= SHELF_START;
    const button = document.createElement('button');
    button.type = 'button';
    button.setAttribute('aria-label', `Toy shelf, ${photo.categoryLabel}`);
    const img = document.createElement('img');
    img.src = `${FOLDER}shelf-${n + 1}-small.webp`;
    img.alt = '';
    img.width = 640;
    img.height = 480;
    img.loading = 'lazy';
    button.append(img);
    button.addEventListener('click', () => Lightbox.open(shelfPhotos, n, button));
    tile.append(button);
    return tile;
  });
  shelf.append(...shelfTiles);
  shelfMore.textContent = `Show all ${shelfTiles.length} photos`;
  shelfMore.hidden = shelfTiles.length <= SHELF_START;
  shelfMore.addEventListener('click', () => {
    shelfTiles.forEach(tile => { tile.hidden = false; });
    shelfMore.hidden = true;
    shelfTiles[SHELF_START].firstChild.focus();
  });

  const menuToggle = document.getElementById('menu-toggle');
  const mobileNav = document.getElementById('mobile-nav');
  const setMenu = open => {
    mobileNav.classList.toggle('open', open);
    menuToggle.setAttribute('aria-expanded', String(open));
    mobileNav.setAttribute('aria-hidden', String(!open));
  };
  menuToggle.addEventListener('click', () => setMenu(!mobileNav.classList.contains('open')));
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && mobileNav.classList.contains('open')) {
      setMenu(false);
      menuToggle.focus();
    }
  });
});

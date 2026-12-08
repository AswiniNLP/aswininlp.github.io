(() => {
  'use strict';
  const container = document.querySelector('#travel-map');
  if (!window.L) return;

  const { L } = window;
  const label = document.querySelector('#travel-view');
  const error = document.querySelector('#travel-map-error');
  const reset = document.querySelector('#travel-reset');
  const places = document.querySelector('.travel-destinations');
  let activeLink = null;

  container.hidden = false;
  document.querySelector('.travel-map-toolbar').hidden = false;
  document.querySelector('#travel-instructions').hidden = false;

  const map = L.map(container, {
    minZoom: 0,
    maxZoom: 18,
    maxBounds: [[-85, -180], [85, 180]],
    scrollWheelZoom: false,
  });

  let tilesAvailable = false;
  const tiles = L.tileLayer(container.dataset.tileUrl, {
    noWrap: true,
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
  });
  tiles.on('tileload', () => {
    tilesAvailable = true;
    error.hidden = true;
  });
  tiles.on('load', () => { error.hidden = tilesAvailable; });
  tiles.addTo(map);

  function showWorld() {
    map.closePopup();
    map.setView([27, 0], map.getSize().x >= 1024 ? 2 : 1, { animate: false });
    label.textContent = 'World view';
    if (activeLink) activeLink.removeAttribute('aria-current');
    activeLink = null;
  }

  function select(link, title) {
    if (activeLink) activeLink.removeAttribute('aria-current');
    activeLink = link;
    link.setAttribute('aria-current', 'location');
    label.textContent = title;
  }

  for (const link of places.querySelectorAll('[data-lat]')) {
    const coordinates = [Number(link.dataset.lat), Number(link.dataset.lon)];
    const title = [...link.children].map(child => child.textContent.trim()).join(', ');
    const popup = document.createElement('strong');
    popup.textContent = title;
    const marker = L.marker(coordinates, { title, alt: title }).addTo(map).bindPopup(popup);
    marker.on('popupopen', () => select(link, title));

    link.addEventListener('click', event => {
      if (!error.hidden || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      map.setView(coordinates, 11, { animate: false });
      marker.openPopup();
      if (container.getBoundingClientRect().bottom < window.innerHeight * 0.35) {
        container.closest('figure').scrollIntoView({ block: 'start' });
      }
    });
  }

  reset.addEventListener('click', showWorld);
  showWorld();
})();

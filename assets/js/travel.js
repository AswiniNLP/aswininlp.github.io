(() => {
  'use strict';
  const map = document.querySelector('.travel-map');
  const viewLabel = document.querySelector('#travel-view');
  const reset = document.querySelector('#travel-reset');
  const places = document.querySelector('.travel-destinations');
  const worldView = map.getAttribute('viewBox');
  let activeMarker = null;
  let activeLink = null;

  function resetSelection() {
    if (activeMarker) activeMarker.classList.remove('is-active');
    if (activeLink) activeLink.removeAttribute('aria-current');
    activeMarker = null;
    activeLink = null;
  }

  places.addEventListener('click', event => {
    const link = event.target.closest('[data-travel-place]');
    if (!link || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    const marker = document.getElementById('map-' + link.dataset.travelPlace);
    if (!marker) return;
    event.preventDefault();

    resetSelection();
    activeMarker = marker;
    activeLink = link;
    marker.classList.add('is-active');
    link.setAttribute('aria-current', 'location');
    const x = marker.cx.baseVal.value;
    const y = marker.cy.baseVal.value;
    map.setAttribute('viewBox', `${x - 65} ${y - 32.5} 130 65`);
    map.classList.add('is-zoomed');
    viewLabel.textContent = marker.querySelector('title').textContent.trim();
    reset.hidden = false;
    const figure = map.closest('figure');
    if (figure.getBoundingClientRect().bottom < window.innerHeight * 0.35) {
      figure.scrollIntoView({ block: 'start' });
    }
  });

  reset.addEventListener('click', () => {
    const previousLink = activeLink;
    resetSelection();
    map.setAttribute('viewBox', worldView);
    map.classList.remove('is-zoomed');
    viewLabel.textContent = 'World view';
    reset.hidden = true;
    if (previousLink) previousLink.focus({ preventScroll: true });
  });

  document.querySelector('#travel-instructions').hidden = false;
})();

export function CommercialBrands(brands = [], { fullWidth = false } = {}) {
  const rowSize = Math.ceil(brands.length / 3);
  const rows = rowSize
    ? Array.from({ length: 3 }, (_, index) => brands.slice(index * rowSize, (index + 1) * rowSize)).filter(row => row.length)
    : [];

  return `
    <section class="commercial-brands-section${fullWidth ? ' commercial-brands-full' : ''}" aria-labelledby="commercial-brands-title">
      <div class="film-container">
        <div class="commercial-brand-heading">
          <div class="film-section-tag">BRAND PARTNERS</div>
          <h2 id="commercial-brands-title">Trusted By Modern Brands</h2>
          <p>We collaborate with brands to build distinctive visual identities and storytelling-driven campaigns.</p>
        </div>
        <div class="commercial-brand-wall">
          <input class="commercial-brand-pause" type="checkbox" id="commercial-brand-pause" aria-label="Pause automatic logo scrolling" />
          <label class="commercial-brand-control" for="commercial-brand-pause">
            <svg class="brand-pause-copy" width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M6 5h4v14H6zm8 0h4v14h-4z" /></svg>
            <svg class="brand-resume-copy" width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M8 5v14l11-7z" /></svg>
          </label>
          <div class="commercial-brand-rows">
            ${rows.map(row => {
              // Each group is at least eight slots wide to cover the desktop viewport.
              const repeats = Math.ceil(8 / row.length);
              const group = Array.from({ length: repeats }, (_, repeat) => row.map(brand => renderBrand(brand, repeat > 0)).join('')).join('');
              return `<div class="commercial-brand-row">
                <div class="commercial-brand-track">
                  <div class="commercial-brand-group">${group}</div>
                  <div class="commercial-brand-group" aria-hidden="true">${group}</div>
                </div>
              </div>`;
            }).join('')}
          </div>
        </div>
      </div>
    </section>
  `;
}

function renderBrand(brand, decorative = false) {
  const opaque = /\.(jpe?g|jfif)(?:[?#]|$)/i.test(brand.logo || '');
  return `<div class="commercial-brand-card"${decorative ? ' aria-hidden="true"' : ''}>
    <img class="${opaque ? 'brand-logo-opaque' : 'brand-logo-transparent'}" src="${escapeHTML(brand.logo)}" alt="${decorative ? '' : escapeHTML(brand.name)}" decoding="async" />
  </div>`;
}

function escapeHTML(value = '') {
  return String(value).replace(/[&<>"']/g, character => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  })[character]);
}

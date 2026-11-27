// Reusable UI Web Components and HTML escape helper.

if (!customElements.get('aesthetic-divider')) {
  customElements.define('aesthetic-divider', class extends HTMLElement {
    connectedCallback() {
      const isReveal = this.hasAttribute('reveal') ? ' reveal' : '';
      const customStyle = this.getAttribute('style') || '';
      const extraClass = this.getAttribute('class') || '';
      this.innerHTML = `
        <div class="aesthetic-divider${isReveal} ${extraClass}" style="${customStyle}" aria-hidden="true">
          <div class="divider-line"></div>
          <div class="divider-icon">✝</div>
          <div class="divider-line"></div>
        </div>`;
    }
  });
}

if (!customElements.get('page-hero')) {
  customElements.define('page-hero', class extends HTMLElement {
    connectedCallback() {
      const title = this.getAttribute('title') || '';
      const subtitle = this.getAttribute('subtitle') || '';
      this.innerHTML = `
        <div class="page-hero">
          <h1 class="page-hero-title animate-fade-in">${title}</h1>
          ${subtitle ? `<p class="page-hero-subtitle animate-fade-in">${subtitle}</p>` : ''}
        </div>`;
    }
  });
}

if (!customElements.get('callout-banner')) {
  customElements.define('callout-banner', class extends HTMLElement {
    connectedCallback() {
      const icon = this.getAttribute('icon') || '✝';
      const title = this.getAttribute('title') || '';
      const desc = this.getAttribute('desc') || '';
      const btnText = this.getAttribute('btn-text') || '';
      const btnHref = this.getAttribute('btn-href') || '#';
      const isReveal = this.hasAttribute('reveal') ? ' reveal' : '';
      const customClass = this.getAttribute('class') || '';

      this.innerHTML = `
        <div class="my-8 sm:my-10 p-5 sm:p-7 rounded-2xl flex flex-col sm:flex-row items-center justify-between gap-4${isReveal} ${customClass}" style="background:var(--surface);border:1px solid rgba(133,94,8,0.24)">
          <div class="flex items-center gap-4 text-center sm:text-left">
            <div class="w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0 text-base font-bold" style="background:var(--gold-muted);color:var(--gold);border:1px solid rgba(133,94,8,0.25)" aria-hidden="true">
              ${icon}
            </div>
            <div>
              <h3 class="font-bold text-base leading-snug" style="color:var(--ink)">${title}</h3>
              ${desc ? `<p class="text-xs sm:text-sm mt-0.5" style="color:var(--ink-soft)">${desc}</p>` : ''}
            </div>
          </div>
          ${btnText ? `<a href="${btnHref}" class="btn-primary flex-shrink-0 w-full sm:w-auto">${btnText}</a>` : ''}
        </div>`;
    }
  });
}

if (!customElements.get('section-header')) {
  customElements.define('section-header', class extends HTMLElement {
    connectedCallback() {
      const title = this.getAttribute('title') || '';
      const subtitle = this.getAttribute('subtitle') || '';
      const align = this.getAttribute('align') || 'center';
      const isCentered = align === 'center';
      const isReveal = this.hasAttribute('reveal') ? ' reveal' : '';

      this.innerHTML = `
        <div class="${isCentered ? 'text-center' : ''} mb-8 sm:mb-10${isReveal}">
          <h2 class="section-title mt-2">${title}</h2>
          <div class="section-divider ${isCentered ? 'centered' : ''}"></div>
          ${subtitle ? `<p class="text-sm mt-3 ${isCentered ? 'max-w-2xl mx-auto' : ''}" style="color:var(--ink-soft)">${subtitle}</p>` : ''}
        </div>`;
    }
  });
}

window.escapeHtml = window.escapeHtml || function (str) {
  if (!str) return '';
  return String(str).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
};

window.renderAestheticDivider = window.renderAestheticDivider || function (extraClass = '', customStyle = '') {
  const styleAttr = customStyle ? ` style="${customStyle}"` : '';
  return `<div class="aesthetic-divider ${extraClass}"${styleAttr} aria-hidden="true"><div class="divider-line"></div><div class="divider-icon">✝</div><div class="divider-line"></div></div>`;
};

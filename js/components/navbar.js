class ModernNavbar extends HTMLElement {
  connectedCallback() {
    const activePage = this.getAttribute('active-page') || 'index.html';
    const content = (typeof window.getSiteContent === 'function' ? window.getSiteContent() : null) || window.SA_SITE_CONTENT_DEFAULTS || {};
    const brand = content.brand || {};

    const links = [
      { href: 'index.html',  text: 'Beranda' },
      { href: 'profil.html', text: 'Profil' },
      { href: 'stasi.html',  text: 'Stasi' },
      { href: 'jadwal.html', text: 'Jadwal Misa' },
      { href: 'galeri.html', text: 'Galeri' },
      { href: 'kontak.html', text: 'Kontak' }
    ];

    const normalizePage = (p) => String(p || '').replace(/^\//, '').replace(/\.html$/, '').toLowerCase() || 'index';
    const currentCleanPage = normalizePage(activePage);

    const desktopLinks = links.map(link => {
      const isActive = currentCleanPage === normalizePage(link.href);
      return `<li><a href="${link.href}" class="nav-pill-link${isActive ? ' active' : ''}"${isActive ? ' aria-current="page"' : ''}>${link.text}</a></li>`;
    }).join('');

    const mobileDockLinks = [
      { href: 'index.html',  text: 'Beranda', icon: '<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path><polyline points="9 22 9 12 15 12 15 22"></polyline></svg>' },
      { href: 'profil.html', text: 'Profil',  icon: '<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"></path><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"></path></svg>' },
      { href: 'stasi.html',  text: 'Stasi',   icon: '<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><polygon points="12 2 2 7 12 12 22 7 12 2"></polygon><polyline points="2 17 12 22 22 17"></polyline><polyline points="2 12 12 17 22 12"></polyline></svg>' },
      { href: 'jadwal.html', text: 'Jadwal',  icon: '<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect><line x1="16" y1="2" x2="16" y2="6"></line><line x1="8" y1="2" x2="8" y2="6"></line><line x1="3" y1="10" x2="21" y2="10"></line></svg>' },
      { href: 'galeri.html', text: 'Galeri',  icon: '<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect><circle cx="8.5" cy="8.5" r="1.5"></circle><polyline points="21 15 16 10 5 21"></polyline></svg>' },
      { href: 'kontak.html', text: 'Kontak',  icon: '<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path><polyline points="22,6 12,13 2,6"></polyline></svg>' }
    ].map(item => {
      const isActive = currentCleanPage === normalizePage(item.href);
      return `<a href="${item.href}" class="dock-item${isActive ? ' active' : ''}"${isActive ? ' aria-current="page"' : ''}>
        <span class="dock-icon">${item.icon}</span>
        <span class="dock-text">${item.text}</span>
      </a>`;
    }).join('');

    this.innerHTML = `
      <a href="#main-content" class="skip-link">Langsung ke konten utama</a>
      <header class="floating-nav-container">
        <nav class="floating-nav" id="main-nav" aria-label="Navigasi Utama">
          <a href="index.html" class="flex items-center gap-2.5 pr-2">
            <div class="w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0" style="background:var(--gold-muted);color:var(--gold);border:1px solid rgba(133,94,8,0.28)" aria-hidden="true">✝</div>
            <div class="flex flex-col">
              <span class="font-bold text-sm tracking-tight" style="color:var(--ink);line-height:1.15" id="navbar-brand-name">${brand.name || 'Paroki Santo Andreas Rasul'}</span>
              <span class="text-[11px] font-medium tracking-wider uppercase" style="color:var(--ink-muted)" id="navbar-brand-subtitle">${brand.subtitle || 'Margo Agung'}</span>
            </div>
          </a>
          <ul class="flex items-center gap-1 list-none p-0 m-0">
            ${desktopLinks}
          </ul>
        </nav>
      </header>

      <nav class="mobile-bottom-dock" aria-label="Navigasi Mobile">
        <div class="dock-inner">
          ${mobileDockLinks}
        </div>
      </nav>
    `;

    if (typeof window.loadSiteContent === 'function') {
      window.loadSiteContent().then(() => {
        const latest = window.getSiteContent ? window.getSiteContent() : content;
        const latestBrand = latest.brand || {};
        const nameEl = this.querySelector('#navbar-brand-name');
        const subEl = this.querySelector('#navbar-brand-subtitle');
        if (nameEl) nameEl.textContent = latestBrand.name || brand.name || 'Paroki Santo Andreas Rasul';
        if (subEl) subEl.textContent = latestBrand.subtitle || brand.subtitle || 'Margo Agung';
      }).catch(() => {});
    }

    const nav = this.querySelector('.floating-nav');
    window.addEventListener('scroll', () => {
      if (window.scrollY > 40) nav?.classList.add('nav-scrolled');
      else nav?.classList.remove('nav-scrolled');
    }, { passive: true });
  }
}

if (!customElements.get('modern-navbar')) {
  customElements.define('modern-navbar', ModernNavbar);
}

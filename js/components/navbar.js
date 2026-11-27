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

    const drawerLinks = links.map(link => {
      const isActive = currentCleanPage === normalizePage(link.href);
      return `<li><a href="${link.href}" class="mobile-drawer-link${isActive ? ' active' : ''}"${isActive ? ' aria-current="page"' : ''}><span>${link.text}</span>${isActive ? '<span aria-hidden="true">•</span>' : ''}</a></li>`;
    }).join('');

    this.innerHTML = `
      <a href="#main-content" class="skip-link">Langsung ke konten utama</a>
      <header class="site-header" id="site-header">
        <nav class="site-nav-inner" id="main-nav" aria-label="Navigasi Utama">
          <a href="index.html" class="flex items-center gap-3 min-w-0">
            <div class="w-9 h-9 rounded-xl flex items-center justify-center text-sm font-bold flex-shrink-0" style="background:var(--gold-muted);color:var(--gold);border:1px solid rgba(124,83,10,0.28)" aria-hidden="true">✝</div>
            <div class="flex flex-col min-w-0">
              <span class="font-bold text-sm tracking-tight truncate" style="color:var(--ink);line-height:1.15" id="navbar-brand-name">${brand.name || 'Paroki Santo Andreas Rasul'}</span>
              <span class="text-[11px] font-medium tracking-wider uppercase truncate" style="color:var(--ink-muted)" id="navbar-brand-subtitle">${brand.subtitle || 'Margo Agung'}</span>
            </div>
          </a>

          <ul class="desktop-nav-list">
            ${desktopLinks}
          </ul>

          <button type="button" class="mobile-menu-btn" id="mobile-menu-toggle" aria-expanded="false" aria-controls="mobile-nav-drawer">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
              <line x1="3" y1="6" x2="21" y2="6"></line>
              <line x1="3" y1="12" x2="21" y2="12"></line>
              <line x1="3" y1="18" x2="21" y2="18"></line>
            </svg>
            <span>Menu</span>
          </button>
        </nav>
      </header>

      <div id="mobile-drawer-backdrop" class="mobile-drawer-backdrop" aria-hidden="true"></div>
      <aside id="mobile-nav-drawer" class="mobile-drawer-panel" role="dialog" aria-modal="true" aria-label="Menu Navigasi" aria-hidden="true">
        <div class="mobile-drawer-head">
          <div class="flex items-center gap-2.5 min-w-0">
            <div class="w-8 h-8 rounded-lg flex items-center justify-center text-sm font-bold flex-shrink-0" style="background:var(--gold-muted);color:var(--gold)" aria-hidden="true">✝</div>
            <div class="font-bold text-sm truncate" style="color:var(--ink)">Navigasi Paroki</div>
          </div>
          <button type="button" id="mobile-drawer-close" class="mobile-drawer-close" aria-label="Tutup menu navigasi">✕</button>
        </div>
        <ul class="mobile-drawer-links">
          ${drawerLinks}
        </ul>
        <div class="mobile-drawer-foot">
          <a href="jadwal.html" class="btn-primary w-full text-sm">Lihat Jadwal Misa</a>
        </div>
      </aside>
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

    const header = this.querySelector('.site-header');
    window.addEventListener('scroll', () => {
      if (window.scrollY > 24) header?.classList.add('nav-scrolled');
      else header?.classList.remove('nav-scrolled');
    }, { passive: true });

    const menuBtn = this.querySelector('#mobile-menu-toggle');
    const closeBtn = this.querySelector('#mobile-drawer-close');
    const drawer = this.querySelector('#mobile-nav-drawer');
    const backdrop = this.querySelector('#mobile-drawer-backdrop');

    const openDrawer = () => {
      drawer?.classList.add('open');
      backdrop?.classList.add('open');
      drawer?.setAttribute('aria-hidden', 'false');
      menuBtn?.setAttribute('aria-expanded', 'true');
      document.body.style.overflow = 'hidden';
      closeBtn?.focus();
    };

    const closeDrawer = () => {
      drawer?.classList.remove('open');
      backdrop?.classList.remove('open');
      drawer?.setAttribute('aria-hidden', 'true');
      menuBtn?.setAttribute('aria-expanded', 'false');
      if (!document.body.classList.contains('modal-open')) {
        document.body.style.overflow = '';
      }
      menuBtn?.focus();
    };

    menuBtn?.addEventListener('click', () => {
      if (drawer?.classList.contains('open')) closeDrawer();
      else openDrawer();
    });
    closeBtn?.addEventListener('click', closeDrawer);
    backdrop?.addEventListener('click', closeDrawer);
    this.querySelectorAll('.mobile-drawer-link').forEach(link => {
      link.addEventListener('click', () => {
        drawer?.classList.remove('open');
        backdrop?.classList.remove('open');
        document.body.style.overflow = '';
      });
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && drawer?.classList.contains('open')) {
        closeDrawer();
      }
    });
  }
}

if (!customElements.get('modern-navbar')) {
  customElements.define('modern-navbar', ModernNavbar);
}

class ModernFooter extends HTMLElement {
  connectedCallback() {
    const content = (typeof window.getSiteContent === 'function' ? window.getSiteContent() : null) || window.SA_SITE_CONTENT_DEFAULTS || {};
    const brand = content.brand || {};
    const contact = content.contact || {};
    const sekretariat = contact.sekretariat || {};

    this.innerHTML = `
      <footer class="site-footer">
        <div class="max-w-7xl mx-auto px-6 py-14">
          <div class="grid grid-cols-1 md:grid-cols-3 gap-10 mb-10">

            <div>
              <div class="flex items-center gap-3 mb-4">
                <div class="w-10 h-10 rounded-xl flex items-center justify-center text-base" style="background:rgba(229,193,88,0.14);border:1px solid rgba(229,193,88,0.3);color:#E5C158" aria-hidden="true">✝</div>
                <div>
                  <div class="font-bold text-white text-base leading-tight" id="footer-brand-name">Paroki Santo Andreas Rasul</div>
                  <div class="text-xs tracking-wider uppercase" id="footer-brand-subtitle" style="color:rgba(246,243,236,0.72)">Margo Agung</div>
                </div>
              </div>
              <p class="text-sm leading-relaxed" id="footer-description" style="color:rgba(246,243,236,0.78);max-width:30ch">
                Pusat pelayanan sakramen, perayaan Ekaristi, dan persekutuan umat Katolik di Jati Agung, Lampung Selatan.
              </p>
              <div class="flex gap-3 mt-5">
                <a href="https://www.instagram.com/omk_parokimargaagung?igsh=MW4wODZ0dTRjZGkwZA==" target="_blank" rel="noopener noreferrer" class="footer-social-btn" aria-label="Instagram OMK Paroki Margo Agung" id="footer-instagram">
                  <svg class="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/></svg>
                </a>
                <a href="https://youtube.com/@parokisantoandreasrasulmar119?si=g3ct2ltcxme66UYq" target="_blank" rel="noopener noreferrer" class="footer-social-btn" aria-label="YouTube Paroki Santo Andreas Rasul" id="footer-youtube">
                  <svg class="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true"><path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/></svg>
                </a>
              </div>
            </div>

            <div>
              <h2 class="font-semibold text-xs tracking-widest uppercase mb-5" style="color:#E5C158">Jadwal Misa Gereja Paroki</h2>
              <ul id="footer-misa-list" class="space-y-3.5 list-none">
                <li class="text-sm" style="color:rgba(246,243,236,0.72)">Memuat jadwal...</li>
              </ul>
            </div>

            <div>
              <h2 class="font-semibold text-xs tracking-widest uppercase mb-5" style="color:#E5C158">Sekretariat</h2>
              <ul class="space-y-3.5 text-sm list-none" style="color:rgba(246,243,236,0.78)">
                <li class="flex items-start gap-3">
                  <span class="mt-1 flex-shrink-0" style="color:#E5C158" aria-hidden="true">
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path><circle cx="12" cy="10" r="3"></circle></svg>
                  </span>
                  <span id="footer-address">Jl. Margo Agung, Marga Kaya, Jati Agung, Lampung Selatan 35365</span>
                </li>
                <li class="flex items-center gap-3" id="footer-phone-row" style="${sekretariat.phone ? '' : 'display:none'}">
                  <span class="flex-shrink-0" style="color:#E5C158" aria-hidden="true">
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path></svg>
                  </span>
                  <span id="footer-phone">${sekretariat.phone || ''}</span>
                </li>
                <li class="flex items-center gap-3">
                  <span class="flex-shrink-0" style="color:#E5C158" aria-hidden="true">
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path><polyline points="22,6 12,13 2,6"></polyline></svg>
                  </span>
                  <a href="mailto:parokimargaagung@gmail.com" id="footer-email" class="underline decoration-white/30 hover:text-white transition-colors break-all" style="color:rgba(246,243,236,0.9)">parokimargaagung@gmail.com</a>
                </li>
                <li class="flex items-start gap-3">
                  <span class="mt-1 flex-shrink-0" style="color:#E5C158" aria-hidden="true">
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline></svg>
                  </span>
                  <span id="footer-hours">Sen-Jum: 08:00-15:00<br>Sab-Min: 08:00-12:00</span>
                </li>
              </ul>
            </div>
          </div>

          <div class="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs" style="border-top:1px solid rgba(255,255,255,0.12);color:rgba(246,243,236,0.68)">
            <span id="footer-copyright">© 2026 Paroki Santo Andreas Rasul Margo Agung.</span>
            <div class="flex items-center gap-3">
              <span id="footer-tagline">Dibuat oleh umat dan untuk umat</span>
              <button type="button" id="adminPortalTrigger" class="min-w-[44px] min-h-[44px] inline-flex items-center justify-center rounded-lg hover:bg-white/10 transition-colors bg-transparent border-0" style="color:rgba(246,243,236,0.78)" aria-label="Masuk Pengurus Paroki" title="Masuk Admin">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect><path d="M7 11V7a5 5 0 0 1 10 0v4"></path></svg>
              </button>
            </div>
          </div>
        </div>
      </footer>

      <div id="secretAdminModal" class="fixed inset-0 z-[9999] hidden items-center justify-center p-4" style="display:none !important;background:rgba(18,16,14,0.68);backdrop-filter:blur(8px)" role="dialog" aria-modal="true" aria-labelledby="secretModalTitle">
        <div class="relative w-full max-w-[390px] rounded-2xl p-7 text-left shadow-xl" style="background:#FFFFFF;border:1px solid rgba(24,22,20,0.1)">
          <button type="button" id="closeSecretModal" class="absolute top-4 right-4 w-11 h-11 rounded-full flex items-center justify-center text-sm font-bold text-[#4A453E] hover:text-[#181614] hover:bg-[#ECE7DC] transition-colors bg-transparent border-0" aria-label="Tutup dialog admin">✕</button>

          <div class="flex items-center gap-3 mb-6">
            <div class="w-10 h-10 rounded-xl flex items-center justify-center text-base text-white" style="background:#181614" aria-hidden="true">✝</div>
            <div>
              <h3 id="secretModalTitle" class="text-base font-bold leading-tight" style="color:var(--ink)">Masuk Admin</h3>
              <p class="text-xs mt-0.5" style="color:var(--ink-soft)">Paroki Margo Agung</p>
            </div>
          </div>

          <div id="secretErrorBox" class="hidden mb-4 p-3 rounded-xl text-xs bg-red-50 border border-red-200 text-red-800 items-center gap-2" role="alert">
            <span id="secretErrorMsg">Email atau kata sandi salah.</span>
          </div>

          <div id="secretLoginFormWrap">
            <form id="secretLoginForm" class="space-y-4" autocomplete="off">
              <div>
                <label for="secretEmail" class="block text-xs font-semibold mb-1.5" style="color:var(--ink)">Email</label>
                <input id="secretEmail" type="email" autocomplete="username" required placeholder="admin@paroki.com" class="form-input">
              </div>

              <div>
                <label for="secretPassword" class="block text-xs font-semibold mb-1.5" style="color:var(--ink)">Kata Sandi</label>
                <input id="secretPassword" type="password" autocomplete="current-password" required placeholder="Masukkan kata sandi" class="form-input">
              </div>

              <button id="secretSubmitBtn" type="submit" class="btn-primary w-full justify-center">
                <span id="secretBtnText">Masuk</span>
              </button>
              <a href="admin/dashboard.html" class="block text-center text-xs font-semibold underline py-2" style="color:var(--gold)">
                Buka Dashboard (Pengaturan Firebase / Mode Lokal)
              </a>
            </form>
          </div>

          <div id="secretLoggedInWrap" class="hidden text-center py-2">
            <div class="w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-3 text-lg font-bold" style="background:#ECFDF5;color:#047857" aria-hidden="true">✓</div>
            <h4 class="font-bold text-sm" style="color:var(--ink)">Sesi Admin Aktif</h4>
            <p id="secretLoggedInEmail" class="text-xs mt-1 mb-5" style="color:var(--ink-soft)">admin@paroki.com</p>
            <div class="flex gap-2">
              <a href="admin/dashboard.html" class="btn-primary flex-1 justify-center text-xs">Buka Dashboard</a>
              <button id="secretLogoutBtn" type="button" class="px-4 min-h-[44px] rounded-lg font-semibold text-xs transition-colors" style="background:#FEF2F2;color:#B91C1C;border:1px solid rgba(185,28,28,0.2)">Keluar</button>
            </div>
          </div>
        </div>
      </div>

      <div id="adminQuickPill" class="fixed bottom-5 left-4 md:bottom-5 md:left-6 z-[9990] hidden items-center gap-2 px-3.5 py-2 rounded-full shadow-xl" style="background:#1C1917;border:1px solid rgba(229,193,88,0.4)">
        <span class="w-2 h-2 rounded-full bg-emerald-400 flex-shrink-0" aria-hidden="true"></span>
        <a href="admin/dashboard.html" class="text-xs font-semibold text-white hover:text-[#E5C158] transition-colors">
          Mode Admin <span class="text-white/75 font-normal hidden sm:inline">| Buka Dashboard</span>
        </a>
        <button type="button" id="hideAdminQuickPillBtn" class="text-white/75 hover:text-white ml-1 text-xs min-w-[28px] min-h-[28px] rounded-full" aria-label="Sembunyikan pintasan admin">✕</button>
      </div>
    `;

    const hidePillBtn = this.querySelector('#hideAdminQuickPillBtn');
    if (hidePillBtn) {
      hidePillBtn.addEventListener('click', () => {
        const pill = document.getElementById('adminQuickPill');
        if (pill) pill.style.display = 'none';
      });
    }

    if (typeof window.loadSiteContent === 'function') {
      window.loadSiteContent().then(() => {
        const latest = window.getSiteContent ? window.getSiteContent() : content;
        const latestBrand = latest.brand || {};
        const latestFooter = latest.footer || {};
        const latestSekretariat = (latest.contact && latest.contact.sekretariat) || {};

        const brandNameEl = this.querySelector('#footer-brand-name');
        const brandSubEl = this.querySelector('#footer-brand-subtitle');
        const descEl = this.querySelector('#footer-description');
        const instagramEl = this.querySelector('#footer-instagram');
        const youtubeEl = this.querySelector('#footer-youtube');
        const addressEl = this.querySelector('#footer-address');
        const phoneRowEl = this.querySelector('#footer-phone-row');
        const phoneEl = this.querySelector('#footer-phone');
        const emailEl = this.querySelector('#footer-email');
        const hoursEl = this.querySelector('#footer-hours');
        const copyrightEl = this.querySelector('#footer-copyright');
        const taglineEl = this.querySelector('#footer-tagline');

        if (brandNameEl) brandNameEl.textContent = latestBrand.name || 'Paroki Santo Andreas Rasul';
        if (brandSubEl) brandSubEl.textContent = latestBrand.subtitle || 'Margo Agung';
        if (descEl) descEl.textContent = latestFooter.description || latestBrand.description || '';
        if (instagramEl && latestBrand.instagram) instagramEl.href = latestBrand.instagram;
        if (youtubeEl && latestBrand.youtube) youtubeEl.href = latestBrand.youtube;
        if (addressEl) addressEl.textContent = latestFooter.address || latestSekretariat.address || '';

        const phoneVal = (latestFooter.phone || latestSekretariat.phone || '').trim();
        if (phoneRowEl && phoneEl) {
          if (phoneVal) {
            phoneEl.textContent = phoneVal;
            phoneRowEl.style.display = '';
          } else {
            phoneRowEl.style.display = 'none';
          }
        }

        if (emailEl) {
          const email = latestFooter.email || latestSekretariat.email || 'parokimargaagung@gmail.com';
          emailEl.textContent = email;
          emailEl.href = `mailto:${email}`;
        }
        if (hoursEl) hoursEl.innerHTML = latestFooter.hours || 'Sen-Jum: 08:00-15:00<br>Sab-Min: 08:00-12:00';
        if (copyrightEl) copyrightEl.textContent = latestFooter.copyright || latestBrand.copyright || '© 2026 Paroki Santo Andreas Rasul Margo Agung.';
        if (taglineEl) taglineEl.textContent = latestFooter.tagline || latestBrand.tagline || 'Dibuat oleh umat dan untuk umat';
      }).catch(() => {});
    }

    this.initAdminPortal();
    this.loadFooterSchedule();
  }

  async loadFooterSchedule() {
    const listEl = this.querySelector('#footer-misa-list');
    if (!listEl) return;

    try {
      const client = await this.getClient();
      if (!client || !client.from) return;

      const { data, error } = await client.from('jadwal_misa')
        .select('*')
        .eq('stasi', 'margo-agung')
        .order('urutan');

      if (error || !data || data.length === 0) {
        listEl.innerHTML = `<li class="text-sm" style="color:rgba(246,243,236,0.72)">Belum ada data jadwal.</li>`;
        return;
      }

      const displayData = data.slice(0, 2);
      let html = displayData.map(j => {
        const label = j.kategori === 'harian' ? `Misa Harian (${j.hari})` : j.hari;
        return `
          <li class="flex items-start gap-3">
            <span class="mt-2 w-1.5 h-1.5 rounded-full flex-shrink-0" style="background:#E5C158" aria-hidden="true"></span>
            <div class="text-sm">
              <span class="block font-semibold text-white">${window.escapeHtml ? window.escapeHtml(label) : label}</span>
              <span style="color:rgba(246,243,236,0.75)">${window.escapeHtml ? window.escapeHtml(j.waktu) : j.waktu}</span>
            </div>
          </li>`;
      }).join('');

      html += `
        <li class="pt-3 mt-3" style="border-top:1px solid rgba(255,255,255,0.1)">
          <a href="jadwal.html" class="text-xs font-semibold uppercase tracking-wider hover:text-white transition-colors" style="color:#E5C158">
            Lihat Seluruh Jadwal →
          </a>
        </li>`;

      listEl.innerHTML = html;
    } catch (e) {
      listEl.innerHTML = `<li class="text-sm" style="color:rgba(246,243,236,0.72)">Gagal memuat jadwal.</li>`;
    }
  }

  async getClient() {
    if (window.db) return window.db;
    if (typeof window.initFirebaseClient === 'function') return window.initFirebaseClient();
    if (typeof window.initSupabaseClient === 'function') return window.initSupabaseClient();
    return window.db;
  }

  async initAdminPortal() {
    const modal = document.getElementById('secretAdminModal');
    const trigger = document.getElementById('adminPortalTrigger');
    const closeBtn = document.getElementById('closeSecretModal');
    const form = document.getElementById('secretLoginForm');
    const formWrap = document.getElementById('secretLoginFormWrap');
    const loggedInWrap = document.getElementById('secretLoggedInWrap');
    const loggedInEmail = document.getElementById('secretLoggedInEmail');
    const logoutBtn = document.getElementById('secretLogoutBtn');
    const quickPill = document.getElementById('adminQuickPill');
    const errBox = document.getElementById('secretErrorBox');
    const errMsg = document.getElementById('secretErrorMsg');
    const btn = document.getElementById('secretSubmitBtn');
    const btnText = document.getElementById('secretBtnText');

    let currentSession = null;

    const checkSession = async () => {
      try {
        const client = await this.getClient();
        if (!client || !client.auth) return;
        const { data: { session } } = await client.auth.getSession();
        currentSession = session;
        if (session && session.user) {
          quickPill?.classList.remove('hidden');
          quickPill?.classList.add('flex');
          formWrap?.classList.add('hidden');
          loggedInWrap?.classList.remove('hidden');
          if (loggedInEmail) loggedInEmail.textContent = session.user.email;
        } else {
          quickPill?.classList.add('hidden');
          quickPill?.classList.remove('flex');
          formWrap?.classList.remove('hidden');
          loggedInWrap?.classList.add('hidden');
        }
      } catch (e) {}
    };

    checkSession();

    const openPortal = async () => {
      await checkSession();
      if (currentSession) {
        window.location.href = 'admin/dashboard.html';
        return;
      }
      if (typeof window.lockBodyScroll === 'function') {
        window.lockBodyScroll();
      } else {
        document.body.classList.add('modal-open');
        document.body.style.overflow = 'hidden';
      }
      modal.classList.remove('hidden');
      modal.classList.add('flex');
      modal.style.setProperty('display', 'flex', 'important');
      modal.style.setProperty('pointer-events', 'auto', 'important');
      document.getElementById('secretEmail')?.focus();
    };

    const closePortal = () => {
      modal.classList.add('hidden');
      modal.classList.remove('flex');
      modal.style.setProperty('display', 'none', 'important');
      modal.style.setProperty('pointer-events', 'none', 'important');
      if (typeof window.unlockBodyScroll === 'function') {
        window.unlockBodyScroll();
      } else {
        document.body.classList.remove('modal-open');
        document.body.style.overflow = '';
      }
      errBox.classList.add('hidden');
      errBox.classList.remove('flex');
      trigger?.focus();
    };

    trigger?.addEventListener('click', openPortal);
    closeBtn?.addEventListener('click', closePortal);

    window.addEventListener('keydown', (e) => {
      if ((e.ctrlKey || e.metaKey) && e.shiftKey && (e.key === 'A' || e.key === 'a')) {
        e.preventDefault();
        openPortal();
      }
      if (e.key === 'Escape' && !modal.classList.contains('hidden')) {
        closePortal();
      }
    });

    modal?.addEventListener('click', (e) => {
      if (e.target === modal) closePortal();
    });

    logoutBtn?.addEventListener('click', async () => {
      const client = await this.getClient();
      await client.auth.signOut();
      currentSession = null;
      checkSession();
      closePortal();
    });

    form?.addEventListener('submit', async (e) => {
      e.preventDefault();
      const email = document.getElementById('secretEmail').value.trim();
      const password = document.getElementById('secretPassword').value;

      errBox.classList.add('hidden');
      errBox.classList.remove('flex');
      btn.disabled = true;
      btnText.textContent = 'Memverifikasi...';

      try {
        const client = await this.getClient();
        const { error } = await client.auth.signInWithPassword({ email, password });

        if (error) {
          errMsg.textContent = error.message || 'Email atau kata sandi salah.';
          errBox.classList.remove('hidden');
          errBox.classList.add('flex');
          btn.disabled = false;
          btnText.textContent = 'Masuk';
          return;
        }

        btnText.textContent = 'Berhasil! Mengalihkan...';
        setTimeout(() => {
          window.location.href = 'admin/dashboard.html';
        }, 350);
      } catch (err) {
        errMsg.textContent = err.message || 'Terjadi kesalahan saat masuk.';
        errBox.classList.remove('hidden');
        errBox.classList.add('flex');
        btn.disabled = false;
        btnText.textContent = 'Masuk';
      }
    });
  }
}

if (!customElements.get('modern-footer')) {
  customElements.define('modern-footer', ModernFooter);
}

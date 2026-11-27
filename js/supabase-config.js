// Firebase Firestore & Auth adapter (Spark free tier, never auto-pauses).
// Keeps the window.db query surface compatible across all public and admin pages.

window.FIREBASE_CONFIG = {
  apiKey: 'AIzaSyBcmkPqifXpo6bpiwNivYnN112coP7C1Q8',
  authDomain: 'saintandrew-942a4.firebaseapp.com',
  projectId: 'saintandrew-942a4',
  storageBucket: 'saintandrew-942a4.firebasestorage.app',
  messagingSenderId: '735494055323',
  appId: '1:735494055323:web:ccbb52b7769d0f0e24ed3e',
  measurementId: 'G-1D6DD95LZJ'
};

// Optional free image hosting (25 GB forever without credit card).
// When empty, admin uploads compress images under Firestore's 1 MB document limit.
window.CLOUDINARY_CONFIG = {
  cloudName: 'yqnz7amu',
  uploadPreset: 'saintandrew_upload'
};

window.USE_LOCAL_DB = false;

(function () {
  const FIREBASE_SDK_BASE = 'https://www.gstatic.com/firebasejs/10.14.1';
  const STORAGE_KEY_PREFIX = 'saint_andrew_';
  const CONFIG_OVERRIDE_KEY = 'sa_firebase_config';
  const CLOUDINARY_OVERRIDE_KEY = 'sa_cloudinary_config';

  const DEFAULT_SEEDS = {
    jadwal_misa: [
      { id: 'seed-misa-1', stasi: 'margo-agung', hari: 'Minggu', waktu: '07:30 WIB', keterangan: 'Misa Umat', minggu_ke: '', urutan: 1, created_at: '2026-01-01T00:00:00Z' },
      { id: 'seed-misa-2', stasi: 'misa-khusus', hari: 'Jumat Pertama', waktu: '18:00 WIB', keterangan: 'Dilanjutkan Adorasi Sakramen Mahakudus di Gereja Paroki', minggu_ke: 'Setiap Jumat Pertama', urutan: 2, created_at: '2026-01-01T00:00:01Z' },
      { id: 'seed-misa-3', stasi: 'marga-lestari', hari: 'Minggu', waktu: '07:30 WIB', keterangan: 'Misa / Ibadat Sabda Mingguan', minggu_ke: '', urutan: 3, created_at: '2026-01-01T00:00:02Z' },
      { id: 'seed-misa-4', stasi: 'rejomulyo', hari: 'Minggu', waktu: '08:00 WIB', keterangan: 'Misa / Ibadat Sabda Mingguan', minggu_ke: '', urutan: 4, created_at: '2026-01-01T00:00:03Z' },
      { id: 'seed-misa-5', stasi: 'sindang-sari', hari: 'Minggu', waktu: '08:00 WIB', keterangan: 'Misa / Ibadat Sabda Mingguan', minggu_ke: '', urutan: 5, created_at: '2026-01-01T00:00:04Z' },
      { id: 'seed-misa-6', stasi: 'jatimulyo', hari: 'Minggu', waktu: '08:00 WIB', keterangan: 'Misa / Ibadat Sabda Mingguan', minggu_ke: '', urutan: 6, created_at: '2026-01-01T00:00:05Z' },
      { id: 'seed-misa-7', stasi: 'way-galih', hari: 'Minggu', waktu: '08:00 WIB', keterangan: 'Misa / Ibadat Sabda Mingguan', minggu_ke: '', urutan: 7, created_at: '2026-01-01T00:00:06Z' },
      { id: 'seed-misa-8', stasi: 'sukadamai', hari: 'Minggu', waktu: '08:30 WIB', keterangan: 'Misa / Ibadat Sabda Mingguan', minggu_ke: '', urutan: 8, created_at: '2026-01-01T00:00:07Z' },
      { id: 'seed-misa-9', stasi: 'pendowo', hari: 'Minggu', waktu: '08:30 WIB', keterangan: 'Misa / Ibadat Sabda Mingguan', minggu_ke: '', urutan: 9, created_at: '2026-01-01T00:00:08Z' },
      { id: 'seed-misa-10', stasi: 'purwotani', hari: 'Minggu', waktu: '08:00 WIB', keterangan: 'Ibadat Sabda & Kunjungan Pastoral', minggu_ke: '', urutan: 10, created_at: '2026-01-01T00:00:09Z' }
    ],
    galeri: [
      { id: 'seed-gal-1', judul: 'Kebersamaan Orang Muda Katolik Paroki', kategori: 'omk', foto_url: 'assets/img/galeri/kegiatanOMK.png', tanggal: '2025-06-20', keterangan: 'Dokumentasi kegiatan OMK Paroki Santo Andreas Rasul Margo Agung.', urutan: 1, created_at: '2025-06-20T00:00:00Z' },
      { id: 'seed-gal-2', judul: 'Gereja Paroki Santo Andreas Rasul Margo Agung', kategori: 'liturgi', foto_url: 'assets/img/stasi/marga-agung.jpg', tanggal: '2025-01-01', keterangan: 'Gedung Gereja Paroki Margo Agung di Jati Agung, Lampung Selatan.', urutan: 2, created_at: '2025-01-01T00:00:00Z' },
      { id: 'seed-gal-3', judul: 'Gereja Stasi Santa Maria Marga Lestari', kategori: 'liturgi', foto_url: 'assets/img/stasi/marga-lestari.jpg', tanggal: '2025-01-02', keterangan: 'Gereja Stasi Marga Lestari yang dibangun bersama warga setempat.', urutan: 3, created_at: '2025-01-02T00:00:00Z' },
      { id: 'seed-gal-4', judul: 'Gereja Stasi Santo Fransiskus Xaverius Jatimulyo', kategori: 'perayaan', foto_url: 'assets/img/stasi/jatimulyo.jpg', tanggal: '2025-01-03', keterangan: 'Gedung Gereja Stasi Jatimulyo Perdana yang diresmikan pada 2019.', urutan: 4, created_at: '2025-01-03T00:00:00Z' }
    ],
    pengumuman: [
      { id: 'seed-peng-1', judul: 'Pelayanan Sekretariat & Pengajuan Intensi Misa', isi: 'Pendaftaran intensi Misa syukur, arwah, dan konsultasi sakramen dilayani melalui Sekretariat Paroki pada jam operasional (Senin-Jumat 08:00-15:00 WIB, Sabtu-Minggu 08:00-12:00 WIB).', kategori: 'umum', tanggal: '2026-01-01', aktif: true, created_at: '2026-01-01T00:00:00Z' }
    ]
  };

  function getActiveFirebaseConfig() {
    try {
      const saved = localStorage.getItem(CONFIG_OVERRIDE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed && parsed.apiKey && parsed.projectId) return parsed;
      }
    } catch (e) {}
    return window.FIREBASE_CONFIG || {};
  }

  function getActiveCloudinaryConfig() {
    try {
      const saved = localStorage.getItem(CLOUDINARY_OVERRIDE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed && parsed.cloudName && parsed.uploadPreset) return parsed;
      }
    } catch (e) {}
    return window.CLOUDINARY_CONFIG || {};
  }

  function hasValidFirebaseConfig(cfg) {
    return Boolean(cfg && cfg.apiKey && cfg.projectId && !String(cfg.apiKey).includes('YOUR_'));
  }

  function applyClientFiltersAndSorts(rows, filters, orders, limitCount, rangeBounds, singleMode) {
    let res = Array.isArray(rows) ? [...rows] : [];

    if (filters.length > 0) {
      res = res.filter(item =>
        filters.every(f => {
          const left = item ? item[f.col] : undefined;
          if (typeof f.val === 'boolean') return Boolean(left) === f.val;
          return String(left ?? '') === String(f.val ?? '');
        })
      );
    }

    if (orders.length > 0) {
      res.sort((a, b) => {
        for (const ord of orders) {
          const valA = a?.[ord.col] ?? '';
          const valB = b?.[ord.col] ?? '';
          if (valA === valB) continue;
          if (typeof valA === 'number' && typeof valB === 'number') {
            return ord.asc ? valA - valB : valB - valA;
          }
          const cmp = String(valA).localeCompare(String(valB), undefined, { numeric: true });
          if (cmp !== 0) return ord.asc ? cmp : -cmp;
        }
        return 0;
      });
    }

    const totalCount = res.length;

    if (rangeBounds) {
      res = res.slice(rangeBounds.from, rangeBounds.to + 1);
    } else if (typeof limitCount === 'number' && limitCount > 0) {
      res = res.slice(0, limitCount);
    }

    if (singleMode === 'single') {
      if (!res.length) return { data: null, error: { message: 'Data tidak ditemukan.' }, count: 0 };
      return { data: res[0], error: null, count: 1 };
    }
    if (singleMode === 'maybeSingle') {
      return { data: res.length ? res[0] : null, error: null, count: res.length };
    }

    return { data: res, error: null, count: totalCount };
  }

  function seedCacheIfEmpty(table) {
    const key = STORAGE_KEY_PREFIX + table;
    const raw = localStorage.getItem(key);
    if (raw !== null) {
      try {
        const parsed = JSON.parse(raw);
        return Array.isArray(parsed) ? parsed : [];
      } catch (e) {
        return [];
      }
    }
    const seed = DEFAULT_SEEDS[table] ? JSON.parse(JSON.stringify(DEFAULT_SEEDS[table])) : [];
    try {
      localStorage.setItem(key, JSON.stringify(seed));
    } catch (e) {}
    return seed;
  }

  function saveCache(table, data) {
    try {
      localStorage.setItem(STORAGE_KEY_PREFIX + table, JSON.stringify(data));
    } catch (e) {}
  }

  function createLocalFallbackClient() {
    const fallbackQuery = (table) => {
      const filters = [];
      const orders = [];
      let action = 'select';
      let payload = null;
      let limitCount = null;
      let rangeBounds = null;
      let singleMode = null;

      const execute = async () => {
        let data = seedCacheIfEmpty(table);

        if (action === 'select') {
          return applyClientFiltersAndSorts(data, filters, orders, limitCount, rangeBounds, singleMode);
        }

        if (action === 'insert') {
          const arr = Array.isArray(payload) ? payload : [payload];
          const withIds = arr.map(item => ({
            ...item,
            id: item.id || 'local-' + Date.now() + '-' + Math.floor(Math.random() * 1000)
          }));
          data.push(...withIds);
          saveCache(table, data);
          return { data: withIds, error: null };
        }

        if (action === 'update') {
          if (!filters.length) return { data: null, error: { message: 'Update membutuhkan filter .eq().' } };
          const updated = [];
          data = data.map(item => {
            const match = filters.every(f => String(item[f.col] ?? '') === String(f.val ?? ''));
            if (match) {
              const nextItem = { ...item, ...payload };
              updated.push(nextItem);
              return nextItem;
            }
            return item;
          });
          saveCache(table, data);
          return { data: updated, error: null };
        }

        if (action === 'delete') {
          if (!filters.length) return { data: null, error: { message: 'Hapus membutuhkan filter .eq().' } };
          data = data.filter(item => !filters.every(f => String(item[f.col] ?? '') === String(f.val ?? '')));
          saveCache(table, data);
          return { data: null, error: null };
        }

        if (action === 'upsert') {
          const arr = Array.isArray(payload) ? payload : [payload];
          arr.forEach(item => {
            const next = { ...item, id: item.id || 'local-' + Date.now() };
            const idx = data.findIndex(d => String(d.id) === String(next.id));
            if (idx !== -1) data[idx] = { ...data[idx], ...next };
            else data.push(next);
          });
          saveCache(table, data);
          return { data: arr, error: null };
        }

        return { data: null, error: { message: 'Aksi tidak dikenal.' } };
      };

      const builder = {
        select() { action = 'select'; return this; },
        insert(p) { action = 'insert'; payload = p; return this; },
        update(p) { action = 'update'; payload = p; return this; },
        delete() { action = 'delete'; return this; },
        upsert(p) { action = 'upsert'; payload = p; return this; },
        eq(col, val) { filters.push({ col, val }); return this; },
        order(col, { ascending = true } = {}) { orders.push({ col, asc: ascending }); return this; },
        limit(n) { limitCount = Number(n) || null; return this; },
        range(from, to) { rangeBounds = { from: Number(from) || 0, to: Number(to) || 0 }; return this; },
        single() { singleMode = 'single'; return this; },
        maybeSingle() { singleMode = 'maybeSingle'; return this; },
        then(onFulfilled, onRejected) { return execute().then(onFulfilled, onRejected); },
        catch(onRejected) { return execute().catch(onRejected); }
      };
      return builder;
    };

    return {
      __isFallback: true,
      __backend: 'local',
      from: fallbackQuery,
      auth: {
        getSession: async () => ({ data: { session: null }, error: null }),
        signInWithPassword: async () => ({
          data: {},
          error: { message: 'Firebase belum dikonfigurasi. Tambahkan firebaseConfig di Pengaturan Firebase atau js/supabase-config.js.' }
        }),
        signOut: async () => ({ error: null })
      },
      storage: {
        from: () => ({
          upload: async () => ({ data: null, error: { message: 'Mode lokal menggunakan kompresi gambar langsung.' } }),
          getPublicUrl: () => ({ data: { publicUrl: '' } })
        })
      }
    };
  }

  let sdkLoadPromise = null;
  function loadScriptOnce(src) {
    return new Promise((resolve, reject) => {
      if (document.querySelector(`script[src="${src}"]`)) {
        resolve();
        return;
      }
      const script = document.createElement('script');
      script.src = src;
      script.async = true;
      script.onload = resolve;
      script.onerror = () => reject(new Error(`Gagal memuat SDK Firebase: ${src}`));
      document.head.appendChild(script);
    });
  }

  async function ensureFirebaseReady() {
    const cfg = getActiveFirebaseConfig();
    if (!hasValidFirebaseConfig(cfg)) return null;

    if (!window.firebase || !window.firebase.firestore || !window.firebase.auth) {
      if (!sdkLoadPromise) {
        sdkLoadPromise = (async () => {
          await loadScriptOnce(`${FIREBASE_SDK_BASE}/firebase-app-compat.js`);
          const extras = [
            loadScriptOnce(`${FIREBASE_SDK_BASE}/firebase-firestore-compat.js`),
            loadScriptOnce(`${FIREBASE_SDK_BASE}/firebase-auth-compat.js`)
          ];
          if (cfg.measurementId) {
            extras.push(loadScriptOnce(`${FIREBASE_SDK_BASE}/firebase-analytics-compat.js`).catch(() => {}));
          }
          await Promise.all(extras);
        })();
      }
      await sdkLoadPromise;
    }

    if (!window.firebase.apps.length) {
      window.firebase.initializeApp(cfg);
      if (cfg.measurementId && typeof window.firebase.analytics === 'function') {
        try {
          if (location.protocol.startsWith('http')) window.firebase.analytics();
        } catch (e) {}
      }
    }

    return {
      firestore: window.firebase.firestore(),
      auth: window.firebase.auth()
    };
  }

  const SEED_STATE_KEY = 'sa_seed_state_v1';
  let _seedStateCache = null;

  function readLocalSeedState() {
    try {
      const raw = localStorage.getItem(SEED_STATE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && typeof parsed === 'object') return parsed;
      }
    } catch (e) {}
    return { initialized: {} };
  }

  function writeLocalSeedState(state) {
    try {
      localStorage.setItem(SEED_STATE_KEY, JSON.stringify(state));
    } catch (e) {}
  }

  async function getSeedState(firestore) {
    if (_seedStateCache) return _seedStateCache;
    let state = readLocalSeedState();
    try {
      const doc = await firestore.collection('website_content').doc('seed_state').get();
      if (doc.exists) {
        const remote = doc.data() || {};
        state = {
          initialized: {
            ...(state.initialized || {}),
            ...(remote.initialized || {})
          }
        };
        writeLocalSeedState(state);
      }
    } catch (e) {}
    _seedStateCache = state;
    return state;
  }

  async function markTableInitialized(firestore, table) {
    const current = await getSeedState(firestore);
    const next = {
      initialized: {
        ...(current.initialized || {}),
        [table]: true
      },
      updated_at: new Date().toISOString()
    };
    _seedStateCache = next;
    writeLocalSeedState(next);
    try {
      await firestore.collection('website_content').doc('seed_state').set(next, { merge: true });
    } catch (e) {}
  }

  async function materializeSeedsIfNeeded(firestore, table, colRef) {
    if (!DEFAULT_SEEDS[table]) return false;
    const snap = await colRef.get();
    if (!snap.empty) {
      await markTableInitialized(firestore, table);
      return false;
    }
    const state = await getSeedState(firestore);
    if (state.initialized && state.initialized[table]) {
      return false;
    }
    const seedRows = JSON.parse(JSON.stringify(DEFAULT_SEEDS[table]));
    for (const item of seedRows) {
      const docRef = item.id ? colRef.doc(String(item.id)) : colRef.doc();
      await docRef.set({ ...item, id: docRef.id });
    }
    await markTableInitialized(firestore, table);
    return true;
  }

  function createFirebaseAdapter() {
    const queryBuilder = (table) => {
      const filters = [];
      const orders = [];
      let action = 'select';
      let payload = null;
      let limitCount = null;
      let rangeBounds = null;
      let singleMode = null;

      const execute = async () => {
        try {
          const fb = await ensureFirebaseReady();
          if (!fb) {
            // Fall back to local cache seamlessly when Firebase keys are not yet configured.
            const localClient = createLocalFallbackClient();
            const q = localClient.from(table);
            if (action === 'insert') q.insert(payload);
            else if (action === 'update') q.update(payload);
            else if (action === 'delete') q.delete();
            else if (action === 'upsert') q.upsert(payload);
            else q.select();
            filters.forEach(f => q.eq(f.col, f.val));
            orders.forEach(o => q.order(o.col, { ascending: o.asc }));
            if (limitCount) q.limit(limitCount);
            if (rangeBounds) q.range(rangeBounds.from, rangeBounds.to);
            if (singleMode === 'single') q.single();
            if (singleMode === 'maybeSingle') q.maybeSingle();
            return await q;
          }

          const colRef = fb.firestore.collection(table);

          if (action === 'select') {
            try {
              // Fetch collection and sort/filter client-side so both Web and Admin stay 100% synced.
              const snap = await colRef.get();
              let rows = snap.docs.map(doc => ({ id: doc.id, ...doc.data() }));
              if (rows.length > 0 && DEFAULT_SEEDS[table]) {
                const state = await getSeedState(fb.firestore);
                if (!state.initialized || !state.initialized[table]) {
                  const next = {
                    initialized: { ...(state.initialized || {}), [table]: true },
                    updated_at: new Date().toISOString()
                  };
                  _seedStateCache = next;
                  writeLocalSeedState(next);
                }
              } else if (rows.length === 0 && DEFAULT_SEEDS[table]) {
                const state = await getSeedState(fb.firestore);
                if (!state.initialized || !state.initialized[table]) {
                  rows = JSON.parse(JSON.stringify(DEFAULT_SEEDS[table]));
                }
              }
              return applyClientFiltersAndSorts(rows, filters, orders, limitCount, rangeBounds, singleMode);
            } catch (readErr) {
              const code = String(readErr?.code || '');
              const msg = String(readErr?.message || '');
              if (code.includes('permission-denied') || code.includes('failed-precondition') || msg.includes('permissions') || msg.includes('offline')) {
                console.warn(`Firestore (${table}) fallback to parish defaults:`, readErr.message);
                const rows = DEFAULT_SEEDS[table] ? JSON.parse(JSON.stringify(DEFAULT_SEEDS[table])) : [];
                return applyClientFiltersAndSorts(rows, filters, orders, limitCount, rangeBounds, singleMode);
              }
              throw readErr;
            }
          }

          if (action === 'insert') {
            await materializeSeedsIfNeeded(fb.firestore, table, colRef);
            const arr = Array.isArray(payload) ? payload : [payload];
            const inserted = [];
            for (const item of arr) {
              const docRef = item.id ? colRef.doc(String(item.id)) : colRef.doc();
              const cleanItem = { ...item, id: docRef.id };
              await docRef.set(cleanItem);
              inserted.push(cleanItem);
            }
            if (DEFAULT_SEEDS[table]) await markTableInitialized(fb.firestore, table);
            return { data: inserted, error: null };
          }

          if (action === 'update') {
            if (!filters.length) return { data: null, error: { message: 'Update membutuhkan filter .eq().' } };
            await materializeSeedsIfNeeded(fb.firestore, table, colRef);
            const snap = await colRef.get();
            const updated = [];
            for (const doc of snap.docs) {
              const row = { id: doc.id, ...doc.data() };
              const match = filters.every(f => String(row[f.col] ?? '') === String(f.val ?? ''));
              if (match) {
                await doc.ref.update(payload);
                updated.push({ ...row, ...payload });
              }
            }
            return { data: updated, error: null };
          }

          if (action === 'delete') {
            if (!filters.length) return { data: null, error: { message: 'Hapus membutuhkan filter .eq().' } };
            await materializeSeedsIfNeeded(fb.firestore, table, colRef);
            const snap = await colRef.get();
            for (const doc of snap.docs) {
              const row = { id: doc.id, ...doc.data() };
              const match = filters.every(f => String(row[f.col] ?? '') === String(f.val ?? ''));
              if (match) {
                await doc.ref.delete();
              }
            }
            if (DEFAULT_SEEDS[table]) await markTableInitialized(fb.firestore, table);
            return { data: null, error: null };
          }

          if (action === 'upsert') {
            const arr = Array.isArray(payload) ? payload : [payload];
            const saved = [];
            for (const item of arr) {
              const docRef = item.id ? colRef.doc(String(item.id)) : colRef.doc();
              const cleanItem = { ...item, id: docRef.id };
              await docRef.set(cleanItem, { merge: true });
              saved.push(cleanItem);
            }
            if (DEFAULT_SEEDS[table]) await markTableInitialized(fb.firestore, table);
            return { data: saved, error: null };
          }

          return { data: null, error: { message: 'Aksi Firestore tidak dikenal.' } };
        } catch (err) {
          return { data: null, error: err };
        }
      };

      const builder = {
        select() { action = 'select'; return this; },
        insert(p) { action = 'insert'; payload = p; return this; },
        update(p) { action = 'update'; payload = p; return this; },
        delete() { action = 'delete'; return this; },
        upsert(p) { action = 'upsert'; payload = p; return this; },
        eq(col, val) { filters.push({ col, val }); return this; },
        order(col, { ascending = true } = {}) { orders.push({ col, asc: ascending }); return this; },
        limit(n) { limitCount = Number(n) || null; return this; },
        range(from, to) { rangeBounds = { from: Number(from) || 0, to: Number(to) || 0 }; return this; },
        single() { singleMode = 'single'; return this; },
        maybeSingle() { singleMode = 'maybeSingle'; return this; },
        then(onFulfilled, onRejected) { return execute().then(onFulfilled, onRejected); },
        catch(onRejected) { return execute().catch(onRejected); }
      };
      return builder;
    };

    const uploadedUrls = {};

    return {
      __isFallback: false,
      __backend: 'firebase',
      isConfigured: () => hasValidFirebaseConfig(getActiveFirebaseConfig()),
      from: queryBuilder,
      auth: {
        getSession: async () => {
          const fb = await ensureFirebaseReady();
          if (!fb) return { data: { session: null }, error: null };
          return new Promise((resolve) => {
            const unsub = fb.auth.onAuthStateChanged((user) => {
              unsub();
              resolve({
                data: {
                  session: user ? { user: { uid: user.uid, email: user.email } } : null
                },
                error: null
              });
            }, (err) => {
              resolve({ data: { session: null }, error: err });
            });
          });
        },
        signInWithPassword: async ({ email, password }) => {
          const fb = await ensureFirebaseReady();
          if (!fb) {
            return {
              data: {},
              error: { message: 'Firebase belum dikonfigurasi. Isi firebaseConfig di js/supabase-config.js atau buka menu Pengaturan Firebase di Dashboard.' }
            };
          }
          try {
            const cred = await fb.auth.signInWithEmailAndPassword(email, password);
            return {
              data: {
                user: { uid: cred.user.uid, email: cred.user.email },
                session: { user: { uid: cred.user.uid, email: cred.user.email } }
              },
              error: null
            };
          } catch (err) {
            return { data: {}, error: err };
          }
        },
        signOut: async () => {
          const fb = await ensureFirebaseReady();
          if (!fb) return { error: null };
          try {
            await fb.auth.signOut();
            return { error: null };
          } catch (err) {
            return { error: err };
          }
        }
      },
      storage: {
        from: (bucket) => ({
          upload: async (fileName, blob) => {
            const cloud = getActiveCloudinaryConfig();
            if (!cloud || !cloud.cloudName || !cloud.uploadPreset) {
              return { data: null, error: { message: 'Cloudinary belum diatur; menggunakan kompresi gambar langsung.' } };
            }
            const formData = new FormData();
            formData.append('file', blob, fileName);
            formData.append('upload_preset', cloud.uploadPreset);
            formData.append('folder', `saint-andrew/${bucket}`);

            const resp = await fetch(`https://api.cloudinary.com/v1_1/${encodeURIComponent(cloud.cloudName)}/image/upload`, {
              method: 'POST',
              body: formData
            });
            const json = await resp.json();
            if (!resp.ok || !json.secure_url) {
              return { data: null, error: { message: json.error?.message || 'Upload ke Cloudinary gagal.' } };
            }
            uploadedUrls[`${bucket}/${fileName}`] = json.secure_url;
            return { data: { path: fileName }, error: null };
          },
          getPublicUrl: (fileName) => ({
            data: { publicUrl: uploadedUrls[`${bucket}/${fileName}`] || '' }
          })
        })
      }
    };
  }

  function initFirebaseClient() {
    if (window.USE_LOCAL_DB) {
      window.db = createLocalFallbackClient();
      return window.db;
    }

    const cfg = getActiveFirebaseConfig();
    if (hasValidFirebaseConfig(cfg)) {
      window.db = createFirebaseAdapter();
      return window.db;
    }

    // Use local seeded client when Firebase keys are not yet entered so public pages never look broken.
    window.db = createLocalFallbackClient();
    return window.db;
  }

  window.saveFirebaseRuntimeConfig = function (firebaseCfg, cloudinaryCfg) {
    if (firebaseCfg && typeof firebaseCfg === 'object') {
      localStorage.setItem(CONFIG_OVERRIDE_KEY, JSON.stringify(firebaseCfg));
    }
    if (cloudinaryCfg && typeof cloudinaryCfg === 'object') {
      localStorage.setItem(CLOUDINARY_OVERRIDE_KEY, JSON.stringify(cloudinaryCfg));
    }
    return initFirebaseClient();
  };

  window.SA_DEFAULT_SEEDS = DEFAULT_SEEDS;
  window.getActiveFirebaseConfig = getActiveFirebaseConfig;
  window.getActiveCloudinaryConfig = getActiveCloudinaryConfig;
  window.initSupabaseClient = initFirebaseClient;
  window.initFirebaseClient = initFirebaseClient;
  window.db = initFirebaseClient();
})();

var db = window.db;

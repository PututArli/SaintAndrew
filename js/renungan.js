// Daily Catholic devotion & liturgical reflection (cycles automatically by day of year,
// with Firestore override when parish admin publishes a devotion for today).

const KATALOG_RENUNGAN = [
  {
    tema: 'Menjadi Garam dan Terang Dunia',
    perikop: 'Matius 5:13-16',
    ayat: 'Kamu adalah garam dunia. Jika garam itu menjadi tawar, dengan apakah ia diasinkan? Tidak ada lagi gunanya selain dibuang dan diinjak orang. Demikianlah hendaknya terangmu bercahaya di depan orang, supaya mereka melihat perbuatanmu yang baik dan memuliakan Bapamu yang di sorga.',
    refleksi: 'Kristus tidak meminta kita menjadi sesuatu yang asing, melainkan hadir memberi rasa damai dan menerangi sekitar kita. Di tengah rutinitas keluarga, pekerjaan, dan lingkungan umat, sekecil apa pun kebaikan yang diperbuat dengan tulus adalah wujud nyata kehadiran terang Kristus.',
    doa: 'Tuhan Yesus Kristus, jadikanlah hidup kami saluran kasih dan damai-Mu. Mampukan kami menjadi terang dan garam yang memberi arti bagi sesama di sekitar kami. Amin.'
  },
  {
    tema: 'Tinggallah di Dalam Aku',
    perikop: 'Yohanes 15:4-5',
    ayat: 'Tinggallah di dalam Aku dan Aku di dalam kamu. Sama seperti ranting tidak dapat berbuah dari dirinya sendiri, kalau ia tidak tinggal pada pokok anggur, demikian juga kamu tidak berbuah, jikalau kamu tidak tinggal di dalam Aku.',
    refleksi: 'Kesibukan harian sering membuat kita lelah ketika hanya mengandalkan kekuatan diri sendiri. Yesus mengingatkan bahwa sumber kekuatan sejati ada saat kita melekat pada-Nya melalui doa harian, Ekaristi, dan kerendahan hati.',
    doa: 'Ya Yesus Pokok Anggur yang Benar, kuatkanlah persekutuan kami dengan-Mu agar hidup kami senantiasa berbuah kebaikan bagi sesama. Amin.'
  },
  {
    tema: 'Ketenangan di Tengah Badai',
    perikop: 'Markus 4:39-40',
    ayat: "Lalu Ia bangun, menghardik angin itu dan berkata kepada danau itu: 'Diam! Tenanglah!' Lalu angin itu reda dan danau itu menjadi sunyi senyap sekali.",
    refleksi: 'Terkadang badai persoalan hidup datang tanpa diduga, baik menyangkut kesehatan, keluarga, maupun pekerjaan. Ingatlah bahwa Yesus selalu hadir di perahu kehidupan kita dan mengundang kita percaya pada pemeliharaan-Nya.',
    doa: 'Tuhan Yesus, ketika rasa cemas melanda hati kami, bimbinglah kami memandang kepada-Mu dan berikanlah damai sejahtera-Mu. Amin.'
  },
  {
    tema: 'Kasih yang Menghidupkan',
    perikop: '1 Korintus 13:4-7',
    ayat: 'Kasih itu sabar; kasih itu murah hati; ia tidak cemburu. Ia tidak memegahkan diri dan tidak sombong. Ia tidak melakukan yang tidak sopan dan tidak mencari keuntungan diri sendiri.',
    refleksi: 'Kasih sejati bukanlah sekadar kata-kata manis, melainkan kesabaran, kerelaan mengampuni, dan kemurahan hati. Mari mempraktikkan satu tindakan kasih tanpa pamrih kepada sesama hari ini.',
    doa: 'Allah Bapa Yang Mahakasih, penuhilah hati kami dengan Roh Kudus agar kami dimampukan mengasihi sesama dengan tulus. Amin.'
  },
  {
    tema: 'Jangan Kuatir akan Hidupmu',
    perikop: 'Matius 6:33-34',
    ayat: 'Tetapi carilah dahulu Kerajaan Allah dan kebenaran-Nya, maka semuanya itu akan ditambahkan kepadamu. Sebab itu janganlah kamu kuatir akan hari besok, karena hari besok mempunyai kesusahannya sendiri.',
    refleksi: 'Kekuatiran tidak menambah sehasta pun dalam jalan hidup kita, tetapi doa dan penyerahan diri menghadirkan kelegaan. Ketika Tuhan ditempatkan sebagai prioritas utama, jalan keluar akan Ia sediakan pada waktu-Nya.',
    doa: 'Bapa di Surga, kami menyerahkan segala rencana, keluarga, dan karya kami ke dalam tangan-Mu. Penuhilah hati kami dengan rasa syukur. Amin.'
  },
  {
    tema: 'Gembala yang Baik dan Murah Hati',
    perikop: 'Mazmur 23:1-3',
    ayat: 'TUHAN adalah gembalaku, takkan kekurangan aku. Ia membaringkan aku di padang yang berumput hijau, Ia membimbing aku ke air yang tenang; Ia menyegarkan jiwaku.',
    refleksi: 'Sebagai domba gembalaan Kristus, kita tidak pernah berjalan sendirian. Bahkan di lembah yang sulit sekalipun, penyertaan-Nya memberikan penghiburan dan kekuatan baru.',
    doa: 'Tuhan Yesus Gembala Jiwa kami, tuntunlah setiap langkah kami hari ini agar kami berjalan di jalan kebenaran-Mu. Amin.'
  },
  {
    tema: 'Kekuatan dalam Kelemahan',
    perikop: '2 Korintus 12:9',
    ayat: "Tetapi jawab Tuhan kepadaku: 'Cukuplah kasih karunia-Ku bagimu, sebab justru dalam kelemahanlah kuasa-Ku menjadi sempurna.'",
    refleksi: 'Saat kita merasa terbatas, di situlah rahmat Tuhan bekerja nyata. Jangan berkecil hati atas keterbatasan diri; jadikan itu ruang bagi Tuhan menyatakan pertolongan-Nya.',
    doa: 'Tuhan Yang Mahabaik, dalam keterbatasan kami, kami memohon rahmat-Mu yang mencukupkan dan menguatkan iman kami. Amin.'
  },
  {
    tema: 'Melayani dengan Kerendahan Hati',
    perikop: 'Markus 10:43-45',
    ayat: 'Barangsiapa ingin menjadi besar di antara kamu, hendaklah ia menjadi pelayanmu, karena Anak Manusia juga datang bukan untuk dilayani, melainkan untuk melayani.',
    refleksi: 'Kebesaran seorang murid Kristus diukur dari kesediaan untuk menolong dan melayani sesama dengan tulus di keluarga, paroki, dan lingkungan masyarakat.',
    doa: 'Yesus yang lemah lembut dan rendah hati, bentuklah hati kami agar siap melayani dengan sukacita tanpa mengharapkan pujian. Amin.'
  },
  {
    tema: 'Rahmat Pengampunan yang Membebaskan',
    perikop: 'Kolose 3:12-13',
    ayat: 'Sabarlah kamu seorang terhadap yang lain, dan ampunilah seorang akan yang lain apabila yang seorang menaruh dendam terhadap yang lain, sama seperti Tuhan telah mengampuni kamu.',
    refleksi: 'Pengampunan adalah kunci kebebasan hati. Sebagaimana Kristus telah mengampuni kita, mari belajar melepaskan kepahitan agar damai tinggal di dalam hati.',
    doa: 'Bapa Yang Maharahim, mampukanlah hati kami untuk mengampuni sesama dan mengganti kepahitan dengan sukacita Roh Kudus. Amin.'
  },
  {
    tema: 'Harta yang Abadi di Surga',
    perikop: 'Matius 6:19-21',
    ayat: 'Tetapi kumpulkanlah bagimu harta di sorga; di sorga ngengat dan karat tidak merusakkannya dan pencuri tidak membongkar serta mencurinya. Karena di mana hartamu berada, di situ juga hatimu berada.',
    refleksi: 'Materi duniawi bersifat sementara, namun kasih, perbuatan baik, dan iman kepada Allah tinggal selamanya. Mari menginvestasikan waktu untuk kebaikan sesama.',
    doa: 'Tuhan, bimbinglah hati kami agar tidak terikat pada hal-hal fana, melainkan merindukan kebenaran Kerajaan-Mu. Amin.'
  },
  {
    tema: 'Ketaatan Santa Maria Teladan Iman',
    perikop: 'Lukas 1:38',
    ayat: "Kata Maria: 'Sesungguhnya aku ini adalah hamba Tuhan; jadilah padaku menurut perkataanmu itu.'",
    refleksi: 'Penyerahan diri Bunda Maria adalah teladan ketaatan iman yang tenang dan teguh. Di tengah ketidakpastian hidup, percaya pada kehendak Allah memberi arah yang pasti.',
    doa: 'Bunda Maria, doakanlah kami agar memiliki hati yang terbuka dan taat pada kehendak Allah Bapa. Amin.'
  },
  {
    tema: 'Semangat Kerasulan Santo Andreas',
    perikop: 'Yohanes 1:40-42',
    ayat: "Andreas mula-mula bertemu dengan Simon, saudaranya, dan ia berkata kepadanya: 'Kami telah menemukan Mesias.' Ia membawanya kepada Yesus.",
    refleksi: 'Sebagai umat Paroki Santo Andreas Rasul, teladan pelindung kita sangat jelas: membawa sesama kepada Kristus lewat hidup rukun, sapaan ramah, dan uluran tangan.',
    doa: 'Santo Andreas Rasul, pelindung paroki kami, doakanlah kami agar berani bersaksi dan membawa sesama semakin dekat kepada Kristus. Amin.'
  },
  {
    tema: 'Mendengarkan Firman dan Melakukannya',
    perikop: 'Yakobus 1:22',
    ayat: 'Tetapi hendaklah kamu menjadi pelaku firman dan bukan hanya pendengar saja; sebab jika tidak demikian kamu menipu diri sendiri.',
    refleksi: 'Mendengarkan sabda Tuhan adalah langkah awal, dan mewujudkannya dalam perbuatan nyata setiap hari adalah buah iman yang sejati.',
    doa: 'Tuhan Yesus, kobarkanlah semangat kami untuk sungguh melaksanakan firman-Mu dalam tindakan kasih yang nyata. Amin.'
  },
  {
    tema: 'Damai Sejahtera Kutinggalkan Bagimu',
    perikop: 'Yohanes 14:27',
    ayat: 'Damai sejahtera Kutinggalkan bagimu. Damai sejahtera-Ku Kuberikan kepadamu, dan apa yang Kuberikan tidak seperti yang diberikan oleh dunia kepadamu. Janganlah gelisah dan gentar hatimu.',
    refleksi: 'Damai dari Kristus melampaui situasi yang berubah-ubah, menopang jiwa agar tetap teguh dan tenang di tengah pergumulan hidup.',
    doa: 'Tuhan Yesus Raja Damai, curahkanlah damai sejahtera-Mu ke dalam keluarga dan komunitas paroki kami. Amin.'
  }
];

const NAMA_HARI = ['Minggu', 'Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu'];
const NAMA_BULAN = [
  'Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni',
  'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'
];

function getDayOfYear(date = new Date()) {
  const start = new Date(date.getFullYear(), 0, 0);
  const diff = date - start + (start.getTimezoneOffset() - date.getTimezoneOffset()) * 60 * 1000;
  return Math.floor(diff / 86400000);
}

function getFormattedToday(date = new Date()) {
  return `${NAMA_HARI[date.getDay()]}, ${date.getDate()} ${NAMA_BULAN[date.getMonth()]} ${date.getFullYear()}`;
}

function getLiturgicalSeasonInfo(date = new Date()) {
  const m = date.getMonth();
  const d = date.getDate();
  if (m === 11 && d >= 1 && d <= 24) return 'Masa Adven';
  if ((m === 11 && d >= 25) || (m === 0 && d <= 10)) return 'Masa Natal';
  if ((m === 2 || m === 3) && d < 20) return 'Masa Prapaskah / Paskah';
  return 'Masa Biasa';
}

async function fetchTodayDevotion() {
  const today = new Date();
  const todayStr = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, '0')}-${String(today.getDate()).padStart(2, '0')}`;

  if (typeof db !== 'undefined' && db && db.from) {
    try {
      const { data, error } = await db
        .from('renungan')
        .select('*')
        .eq('tanggal', todayStr)
        .eq('aktif', true)
        .maybeSingle();

      if (!error && data && (data.tema || data.judul)) {
        return {
          source: 'paroki',
          tanggalFormatted: getFormattedToday(today),
          liturgi: data.liturgi || getLiturgicalSeasonInfo(today),
          tema: data.tema || data.judul,
          perikop: data.perikop || data.bacaan || '',
          ayat: data.ayat || data.kutipan_ayat || '',
          refleksi: data.refleksi || data.isi || '',
          doa: data.doa || 'Tuhan memberkati langkah dan karya kita hari ini. Amin.'
        };
      }
    } catch (e) {}
  }

  const item = KATALOG_RENUNGAN[getDayOfYear(today) % KATALOG_RENUNGAN.length];
  return {
    source: 'kalender',
    tanggalFormatted: getFormattedToday(today),
    liturgi: getLiturgicalSeasonInfo(today),
    tema: item.tema,
    perikop: item.perikop,
    ayat: item.ayat,
    refleksi: item.refleksi,
    doa: item.doa
  };
}

function escapeHtml(str) {
  if (!str) return '';
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}

async function initDailyDevotion() {
  const container = document.getElementById('dailyDevotionContainer');
  if (!container) return;

  try {
    const devotion = await fetchTodayDevotion();
    window._currentDevotion = devotion;

    container.innerHTML = `
      <div class="devotion-card h-full flex flex-col justify-between" id="devotionCard">
        <div>
          <div class="mb-5 flex items-center justify-between flex-wrap gap-2">
            <div class="flex items-center gap-3">
              <div class="w-10 h-10 rounded-xl flex items-center justify-center text-lg font-bold" style="background:rgba(229,193,88,0.16);border:1px solid rgba(229,193,88,0.34);color:#E5C158" aria-hidden="true">✝</div>
              <div>
                <div class="text-xs font-bold uppercase tracking-widest" style="color:#E5C158">Renungan Harian</div>
                <div class="font-semibold text-xs mt-0.5" id="devotionDate" style="color:rgba(246,243,236,0.85)">${escapeHtml(devotion.tanggalFormatted)}</div>
              </div>
            </div>
            <span class="text-xs px-2.5 py-1 rounded-md font-semibold" style="background:rgba(255,255,255,0.08);color:rgba(246,243,236,0.9);border:1px solid rgba(255,255,255,0.14)">
              ${escapeHtml(devotion.liturgi)}
            </span>
          </div>

          <h4 class="font-bold text-xl mb-1 font-serif leading-snug" style="color:#E5C158">
            ${escapeHtml(devotion.tema)}
          </h4>
          <p class="text-xs mb-4 italic font-medium" style="color:rgba(246,243,236,0.75)">
            Bacaan: ${escapeHtml(devotion.perikop)}
          </p>

          <blockquote class="my-4 pl-4 border-l-2 py-1" style="border-color:rgba(229,193,88,0.55)">
            <p class="devotion-verse text-sm lg:text-[0.95rem] font-serif">
              "${escapeHtml(devotion.ayat)}"
            </p>
          </blockquote>

          <div class="mt-4 pt-4" style="border-top:1px solid rgba(255,255,255,0.12)">
            <p class="text-sm leading-relaxed" style="color:rgba(246,243,236,0.85)">
              ${escapeHtml(devotion.refleksi)}
            </p>
          </div>
        </div>

        <div class="mt-6 pt-4 flex items-center justify-between flex-wrap gap-3" style="border-top:1px solid rgba(255,255,255,0.12)">
          <button type="button" id="btnOpenDevotionModal" class="inline-flex items-center justify-center min-h-[44px] px-4 py-2 rounded-lg text-xs font-bold transition-colors" style="background:#E5C158;color:#181614">
            Baca Doa Harian
          </button>
          <button type="button" id="btnShareDevotion" class="inline-flex items-center justify-center min-h-[44px] px-4 py-2 rounded-lg text-xs font-semibold text-white transition-colors" style="background:rgba(255,255,255,0.08);border:1px solid rgba(255,255,255,0.2)">
            <span id="copyText">Bagikan Sabda</span>
          </button>
        </div>
      </div>
    `;

    document.getElementById('btnOpenDevotionModal')?.addEventListener('click', openDevotionModal);
    document.getElementById('btnShareDevotion')?.addEventListener('click', function () {
      shareDevotion(this);
    });

    ensureDevotionModal();
  } catch (e) {
    console.error('Error rendering devotion:', e);
  }
}

function ensureDevotionModal() {
  let modal = document.getElementById('devotionModal');
  if (modal) return modal;

  const modalHtml = `
    <div id="devotionModal" class="devotion-modal-overlay" role="dialog" aria-modal="true" aria-labelledby="devotionModalTitle">
      <div class="devotion-modal-card">
        <div class="devotion-modal-head">
          <div class="devotion-modal-title" id="devotionModalTitle">
            <span style="font-size:1.15rem;color:var(--gold);font-weight:bold" aria-hidden="true">✝</span>
            <span>Doa &amp; Refleksi Harian</span>
          </div>
          <button type="button" class="devotion-modal-close" id="closeDevotionModalBtn" aria-label="Tutup dialog renungan">✕</button>
        </div>
        <div class="devotion-modal-body" id="modalDevotionContent"></div>
        <div class="devotion-modal-foot">
          <button type="button" class="btn-secondary" id="closeDevotionModalFootBtn">Tutup</button>
          <button type="button" class="btn-primary" id="shareDevotionModalBtn">
            <span>Bagikan Sabda</span>
          </button>
        </div>
      </div>
    </div>
  `;

  document.body.insertAdjacentHTML('beforeend', modalHtml);
  modal = document.getElementById('devotionModal');

  modal.addEventListener('click', (e) => {
    if (e.target === modal) closeDevotionModal();
  });
  document.getElementById('closeDevotionModalBtn')?.addEventListener('click', () => closeDevotionModal());
  document.getElementById('closeDevotionModalFootBtn')?.addEventListener('click', () => closeDevotionModal());
  document.getElementById('shareDevotionModalBtn')?.addEventListener('click', function () {
    shareDevotion(this);
  });

  return modal;
}

async function openDevotionModal() {
  const modal = ensureDevotionModal();
  let d = window._currentDevotion;

  if (!d) {
    d = await fetchTodayDevotion();
    window._currentDevotion = d;
  }

  const content = document.getElementById('modalDevotionContent');
  if (content && d) {
    content.innerHTML = `
      <div style="margin-bottom:1.25rem">
        <div style="display:inline-block;padding:0.25rem 0.65rem;border-radius:6px;font-size:0.75rem;font-weight:700;text-transform:uppercase;letter-spacing:0.05em;background:var(--gold-muted);color:var(--gold);margin-bottom:0.6rem">
          ${escapeHtml(d.tanggalFormatted)} · ${escapeHtml(d.liturgi)}
        </div>
        <h3 style="font-family:'Playfair Display',serif;font-size:1.4rem;font-weight:700;color:var(--ink);line-height:1.28;margin:0 0 0.35rem 0">
          ${escapeHtml(d.tema)}
        </h3>
        <div style="font-size:0.85rem;color:var(--ink-soft);font-style:italic">
          Bacaan Kitab Suci: <strong>${escapeHtml(d.perikop)}</strong>
        </div>
      </div>

      <div style="padding:1rem 1.25rem;border-radius:12px;background:var(--surface-alt);border-left:3px solid var(--gold);margin-bottom:1.25rem">
        <p style="font-family:'Playfair Display',serif;font-size:0.98rem;font-style:italic;color:var(--ink);line-height:1.7;margin:0">
          "${escapeHtml(d.ayat)}"
        </p>
      </div>

      <div style="margin-bottom:1.25rem">
        <h4 style="font-size:0.75rem;font-weight:700;text-transform:uppercase;letter-spacing:0.06em;color:var(--ink-soft);margin-bottom:0.45rem">
          Refleksi Sabda
        </h4>
        <p style="font-size:0.92rem;color:var(--ink-soft);line-height:1.75;margin:0">
          ${escapeHtml(d.refleksi)}
        </p>
      </div>

      <div style="padding:1.2rem 1.25rem;border-radius:14px;background:var(--bg-alt);border:1px solid var(--border)">
        <h4 style="font-size:0.78rem;font-weight:700;text-transform:uppercase;letter-spacing:0.06em;color:var(--gold);margin:0 0 0.5rem 0;text-align:center">
          Doa Harian
        </h4>
        <p style="font-family:'Playfair Display',serif;font-size:0.95rem;font-style:italic;color:var(--ink);line-height:1.7;margin:0;text-align:center">
          ${escapeHtml(d.doa)}
        </p>
      </div>
    `;
  }

  if (typeof window.lockBodyScroll === 'function') {
    window.lockBodyScroll();
  } else {
    document.body.classList.add('modal-open');
    document.body.style.overflow = 'hidden';
  }
  modal.classList.add('open');
  document.getElementById('closeDevotionModalBtn')?.focus();

  if (window.history && window.history.pushState) {
    window.history.pushState({ modal: 'devotionModal' }, '');
  }
}

function closeDevotionModal(fromPopState = false) {
  const modal = document.getElementById('devotionModal');
  if (!modal) return;
  modal.classList.remove('open');
  if (typeof window.unlockBodyScroll === 'function') {
    window.unlockBodyScroll();
  } else {
    document.body.classList.remove('modal-open');
    document.body.style.overflow = '';
  }

  if (!fromPopState && window.history && history.state && history.state.modal === 'devotionModal') {
    window.history.back();
  }
}

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    const modal = document.getElementById('devotionModal');
    if (modal && modal.classList.contains('open')) {
      closeDevotionModal();
    }
  }
});

async function shareDevotion(btnElement = null) {
  let d = window._currentDevotion;
  if (!d) {
    d = await fetchTodayDevotion();
    window._currentDevotion = d;
  }
  if (!d) return;

  const siteUrl = (window.location.origin && window.location.origin !== 'null')
    ? window.location.origin
    : window.location.href.split('?')[0].split('#')[0].replace(/\/index\.html$/, '');

  const textToShare = `*RENUNGAN HARIAN KATOLIK*\n*Paroki Santo Andreas Rasul Margo Agung*\n${d.tanggalFormatted} (${d.liturgi})\n\n*${d.tema}*\n_Bacaan: ${d.perikop}_\n\n"${d.ayat}"\n\n*Refleksi:*\n${d.refleksi}\n\n*Doa:*\n"${d.doa}"\n\nBerkah Dalem - ${siteUrl}`;

  if (navigator.share) {
    try {
      await navigator.share({
        title: `Renungan Harian: ${d.tema}`,
        text: textToShare
      });
      return;
    } catch (err) {
      if (err.name === 'AbortError') return;
    }
  }

  try {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      await navigator.clipboard.writeText(textToShare);
    } else {
      const textarea = document.createElement('textarea');
      textarea.value = textToShare;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
    }

    const copyText = document.getElementById('copyText');
    if (copyText) {
      copyText.textContent = 'Tersalin!';
      setTimeout(() => { copyText.textContent = 'Bagikan Sabda'; }, 2400);
    }

    if (btnElement && btnElement.querySelector('span:last-child')) {
      const labelEl = btnElement.querySelector('span:last-child');
      const originalText = labelEl.textContent;
      labelEl.textContent = 'Tersalin!';
      setTimeout(() => { labelEl.textContent = originalText; }, 2400);
    }

    if (typeof showToast === 'function') {
      showToast('Renungan harian berhasil disalin ke clipboard.', 'success');
    }
  } catch (err) {
    if (typeof showToast === 'function') {
      showToast('Gagal menyalin renungan ke clipboard.', 'error');
    }
  }
}

window.openDevotionModal = openDevotionModal;
window.closeDevotionModal = closeDevotionModal;
window.shareDevotion = shareDevotion;

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initDailyDevotion);
} else {
  initDailyDevotion();
}

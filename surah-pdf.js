/* Rahma — Surah PDF download (print-to-PDF).
   Uses the same Quran text source as the site reader:
   api.alquran.cloud editions quran-uthmani + ur.jalandhry + en.sahih.
   Clicking a [data-surah-pdf] button (or the reader button added below)
   opens a clean print-ready page for that surah and starts the browser
   print dialog, where the reader chooses "Save as PDF". */
(function () {
  'use strict';
  var API = 'https://api.alquran.cloud/v1';
  var BISMILLAH = 'بِسْمِ ٱللَّهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ';

  function esc(s) {
    return String(s || '').replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  function printDoc(n, ar, ur, en) {
    var name = ar.englishName || ('Surah ' + n);
    var rows = '';
    if (n !== 1 && n !== 9) {
      rows += '<div class="bismillah" dir="rtl" lang="ar">' + BISMILLAH + '</div>';
    }
    ar.ayahs.forEach(function (a, i) {
      var text = a.text.replace(/^\uFEFF/, '');
      if (n !== 1 && text.indexOf(BISMILLAH) === 0) {
        text = text.slice(BISMILLAH.length).replace(/^\s+/, '');
      }
      rows += '<section class="ayah">'
        + '<div class="ref">' + n + ':' + a.numberInSurah + '</div>'
        + '<p class="arabic" dir="rtl" lang="ar">' + esc(text) + '</p>'
        + '<p class="urdu" dir="rtl" lang="ur">' + esc(ur.ayahs[i] ? ur.ayahs[i].text : '') + '</p>'
        + '<p class="english" lang="en">' + esc(en.ayahs[i] ? en.ayahs[i].text : '') + '</p>'
        + '</section>';
    });
    return '<!doctype html><html lang="en"><head><meta charset="utf-8">'
      + '<meta name="viewport" content="width=device-width,initial-scale=1">'
      + '<title>Surah ' + esc(name) + ' PDF — Arabic, Urdu &amp; English | Rahma</title>'
      + '<style>'
      + '@page{margin:18mm 15mm}'
      + 'body{font-family:Georgia,"Times New Roman",serif;color:#17211b;margin:0 auto;max-width:760px;padding:24px 18px;line-height:1.6}'
      + 'header{text-align:center;border-bottom:2px solid #0b6b4f;padding-bottom:14px;margin-bottom:8px}'
      + 'header .ar{font-size:36px;color:#0b6b4f;font-family:"Traditional Arabic","Scheherazade New",serif}'
      + 'h1{margin:4px 0;font-size:28px}header p{margin:2px 0;color:#66736a}'
      + '.bismillah{text-align:center;font-size:30px;line-height:2;color:#0b6b4f;font-family:"Traditional Arabic","Scheherazade New",serif;margin:14px 0 4px}'
      + '.ayah{border-bottom:1px solid #e3ded2;padding:12px 0;page-break-inside:avoid}'
      + '.ref{display:inline-block;background:#e8f3ee;color:#0b6b4f;font-weight:700;border-radius:999px;padding:2px 11px;font-size:13px;font-family:system-ui,Arial,sans-serif}'
      + '.arabic{text-align:right;font-size:28px;line-height:2.1;font-family:"Traditional Arabic","Scheherazade New",serif;margin:8px 0 4px}'
      + '.urdu{text-align:right;font-size:18px;line-height:2;margin:4px 0}'
      + '.english{color:#3d4a42;margin:4px 0}'
      + 'footer{text-align:center;color:#66736a;font-size:13px;margin-top:22px;font-family:system-ui,Arial,sans-serif}'
      + '.hint{background:#e8f3ee;border:1px solid #cfe4d8;border-radius:12px;padding:12px 16px;text-align:center;font-family:system-ui,Arial,sans-serif}'
      + '@media print{.hint{display:none}body{padding:0}}'
      + '</style></head><body>'
      + '<p class="hint">Choose <strong>Save as PDF</strong> in the print dialog to download this surah as a PDF file.</p>'
      + '<header><div class="ar" dir="rtl" lang="ar">' + esc(ar.name || '') + '</div>'
      + '<h1>' + n + '. Surah ' + esc(name) + '</h1>'
      + '<p>' + esc(ar.englishNameTranslation || '') + ' · ' + ar.ayahs.length + ' Ayahs · ' + esc(ar.revelationType || '') + '</p>'
      + '<p>Arabic with Urdu and English translation</p></header>'
      + rows
      + '<footer>Surah ' + esc(name) + ' — Rahma · www.theholyquran.site</footer>'
      + '<script>window.addEventListener("load",function(){setTimeout(function(){window.print();},500);});<\/script>'
      + '</body></html>';
  }

  function download(n, btn) {
    n = parseInt(n, 10);
    if (!n || n < 1 || n > 114) return;
    var win = window.open('', '_blank');
    var old = btn ? btn.textContent : '';
    if (btn) { btn.disabled = true; btn.textContent = 'Preparing PDF…'; }
    if (win) {
      win.document.write('<!doctype html><title>Preparing PDF…</title><p style="font-family:system-ui,Arial,sans-serif;text-align:center;padding:40px">Preparing your surah PDF…</p>');
      win.document.close();
    }
    fetch(API + '/surah/' + n + '/editions/quran-uthmani,ur.jalandhry,en.sahih')
      .then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); })
      .then(function (j) {
        var html = printDoc(n, j.data[0], j.data[1], j.data[2]);
        if (win && !win.closed) {
          win.document.open();
          win.document.write(html);
          win.document.close();
        } else {
          /* Popup blocked: render the print view in this tab instead. */
          document.open();
          document.write(html);
          document.close();
        }
      })
      .catch(function () {
        if (win && !win.closed) {
          win.document.open();
          win.document.write('<!doctype html><title>PDF could not be prepared</title><p style="font-family:system-ui,Arial,sans-serif;text-align:center;padding:40px">The surah text could not be loaded. Please check your internet connection and try the Download PDF button again.</p>');
          win.document.close();
        } else {
          alert('The surah text could not be loaded. Please check your internet connection and try again.');
        }
      })
      .then(function () {
        if (btn) { btn.disabled = false; btn.textContent = old; }
      });
  }

  function styleButton(btn) {
    btn.setAttribute('style', 'display:inline-block;background:#0b6b4f;color:#fff;border:0;border-radius:999px;'
      + 'padding:12px 22px;font:inherit;font-weight:800;font-size:16px;cursor:pointer;margin:6px 0');
  }

  function init() {
    var buttons = document.querySelectorAll('[data-surah-pdf]');
    Array.prototype.forEach.call(buttons, function (btn) {
      styleButton(btn);
      btn.addEventListener('click', function () { download(btn.getAttribute('data-surah-pdf'), btn); });
    });

    /* Quran reader page: add a Download PDF button for the open surah
       (covers every surah, including Ar-Rahman, Al-Mulk, Al-Kahf, Yaseen). */
    var tools = document.querySelector('#readerView .reader-tools');
    if (tools && !document.getElementById('surahPdfBtn')) {
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.id = 'surahPdfBtn';
      btn.className = 'btn primary';
      btn.textContent = '⬇ Download PDF';
      btn.addEventListener('click', function () {
        var m = location.hash.match(/^#\/surah\/(\d{1,3})$/);
        if (m) download(parseInt(m[1], 10), btn);
      });
      tools.appendChild(btn);
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

  window.RahmaSurahPdf = { download: download };
})();

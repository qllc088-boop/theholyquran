/* Rahma — Hani assistant, audio modes, app polish (v11) */
(function(){
'use strict';
var nav=(performance.getEntriesByType&&performance.getEntriesByType('navigation')[0])||{};
try{if('scrollRestoration' in history)history.scrollRestoration='manual';}catch(e){}
if(nav.type==='reload'&&/#(donate|zakat|sadaqah|reader|quran|info)/i.test(location.hash)){try{history.replaceState(null,'',location.pathname+location.search);}catch(e){}}
var KEYWORDS='read quran online, quran urdu translation, quran pak urdu tarjuma, quran with urdu translation, quran english translation, quran audio urdu translation, quran mp3 arabic urdu english, listen quran online, surah yaseen urdu tarjuma, surah kahf, surah mulk, surah rahman, ayatul kursi, namaz ka tarika urdu, how to pray salah step by step, wudu ka tarika, prayer times, zakat calculator, ramadan dua, islamic duas urdu english';
var AVATAR='<svg class="niqab-hani" viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="49" fill="#e9f7ef"/><path d="M14 100c3-24 16-36 36-36s33 12 36 36z" fill="#141c26"/><path d="M50 64v36" stroke="#c9a227" stroke-width="2.4" stroke-dasharray="4 3"/><ellipse cx="50" cy="40" rx="25" ry="29" fill="#10161f"/><ellipse cx="50" cy="36" rx="15.5" ry="10.5" fill="#f2c9a4"/><path d="M34.5 42q15.5 9 31 0l-2 24q-13.5 7-27 0z" fill="#1b2531"/><path d="M34.5 42q15.5 9 31 0" fill="none" stroke="#c9a227" stroke-width="1.8"/><ellipse cx="43.5" cy="36" rx="2.7" ry="3.4" fill="#161616"/><ellipse cx="56.5" cy="36" rx="2.7" ry="3.4" fill="#161616"/><circle cx="44.4" cy="34.8" r="0.9" fill="#fff"/><circle cx="57.4" cy="34.8" r="0.9" fill="#fff"/><path d="M39.5 30.5q4-2.4 8 0M52.5 30.5q4-2.4 8 0" fill="none" stroke="#3a2a1c" stroke-width="1.7" stroke-linecap="round"/><path d="M25 40q0-27 25-27t25 27" fill="none" stroke="#c9a227" stroke-width="2" opacity=".75"/></svg>';var OLD_AVATAR='<svg viewBox="0 0 64 64" aria-hidden="true"><defs><linearGradient id="hg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#0f766e"/><stop offset="1" stop-color="#14532d"/></linearGradient></defs><circle cx="32" cy="32" r="30" fill="url(#hg)"/><circle cx="32" cy="32" r="28.5" fill="none" stroke="#f5c542" stroke-width="2"/><path d="M14 50c3-8 10-12 18-12s15 4 18 12c-5 4-11 6-18 6s-13-2-18-6z" fill="#ecfdf5"/><path d="M20 44l12-6 12 6-3 8H23z" fill="#d1fae5"/><circle cx="32" cy="27" r="11" fill="#f2c99a"/><path d="M21 25c1-8 6-12 11-12s10 4 11 12c-3-3-7-4-11-4s-8 1-11 4z" fill="#fff7ed"/><path d="M21 24c3-2 7-3 11-3s8 1 11 3l-1-5c-3-2-6-3-10-3s-7 1-10 3z" fill="#f5c542"/><path d="M24 34c2 5 5 8 8 8s6-3 8-8c-2 2-5 3-8 3s-6-1-8-3z" fill="#3f2d20"/><circle cx="27.5" cy="27" r="1.6" fill="#1f2937"/><circle cx="36.5" cy="27" r="1.6" fill="#1f2937"/><path d="M28 32c2.5 2 5.5 2 8 0" fill="none" stroke="#7c4a21" stroke-width="1.8" stroke-linecap="round"/></svg>';
function $(s,r){return (r||document).querySelector(s)}
function $all(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s))}
function esc(s){return String(s||'').replace(/[&<>"']/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
function rename(){
 document.title=document.title.replace(/Rahma Foundation/g,'Rahma');
 $all('meta').forEach(function(m){var c=m.getAttribute('content');if(c&&/Rahma Foundation/.test(c))m.setAttribute('content',c.replace(/Rahma Foundation/g,'Rahma'));});
 var kw=$('meta[name="keywords"]');if(!kw){kw=document.createElement('meta');kw.name='keywords';document.head.appendChild(kw);}kw.content=KEYWORDS;
 var walker=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);var n;while(n=walker.nextNode()){if(/Rahma Foundation/.test(n.nodeValue))n.nodeValue=n.nodeValue.replace(/Rahma Foundation/g,'Rahma');}
}
function css(){
 if($('#rahma-v11-css'))return;var st=document.createElement('style');st.id='rahma-v11-css';
 st.textContent=".hani-fab{position:fixed!important;right:16px!important;bottom:calc(96px + env(safe-area-inset-bottom,0px))!important;z-index:2147483000!important;display:flex!important;align-items:center;gap:9px;width:auto!important;height:64px!important;padding:6px 16px 6px 6px!important;border:2px solid #f5c542!important;border-radius:999px!important;background:linear-gradient(135deg,#064e3b,#0f766e)!important;color:#fff!important;box-shadow:0 14px 34px rgba(0,0,0,.38),0 0 0 5px rgba(245,197,66,.18)!important;cursor:pointer;font:700 17px system-ui,sans-serif;animation:haniFloat 2.6s ease-in-out infinite}.hani-fab svg{width:50px;height:50px;border-radius:50%;display:block}.hani-fab .hani-dot{width:10px;height:10px;border-radius:50%;background:#4ade80;box-shadow:0 0 0 3px rgba(74,222,128,.25)}.hani-fab small{display:block;font-size:11px;font-weight:600;opacity:.9}@keyframes haniFloat{0%,100%{transform:translateY(0)}50%{transform:translateY(-5px)}}#haniPanel{position:fixed!important;right:14px!important;bottom:calc(172px + env(safe-area-inset-bottom,0px))!important;z-index:2147483001!important;width:min(400px,calc(100vw - 28px))!important;max-height:min(620px,calc(100dvh - 210px))!important;border-radius:22px!important;box-shadow:0 24px 60px rgba(0,0,0,.4)!important;overflow:hidden}.hani-head-avatar svg{width:46px;height:46px;border-radius:50%;vertical-align:middle}.rahma-audio-mode{display:flex;flex-wrap:wrap;gap:8px;margin:14px 0;padding:12px;border:1px solid rgba(15,118,110,.35);border-radius:16px;background:rgba(15,118,110,.08)}.rahma-audio-mode b{width:100%}.rahma-audio-mode button{flex:1;min-width:105px;padding:11px 8px;border-radius:999px;border:1px solid #0f766e;background:transparent;color:inherit;font-weight:700;cursor:pointer}.rahma-audio-mode button[aria-pressed=true]{background:#0f766e;color:#fff}@media(max-width:640px){.hani-fab{right:12px!important;bottom:calc(92px + env(safe-area-inset-bottom,0px))!important;height:60px!important}.hani-fab svg{width:46px;height:46px}}";
 document.head.appendChild(st);
}
function rahmaFix(){try{var s=document.createElement('style');s.textContent="body [class*='hero']{min-height:0!important;height:auto!important;padding:10px!important}body .quran-hero h1,body .quran-hero h2,body .m12-hero h1{font-size:clamp(1.3rem,4vw,1.9rem)!important;line-height:1.15!important}body .m12-ar{font-size:2.2rem!important}.hero-grid{gap:10px!important}.hero h1{font-size:clamp(1.35rem,4vw,2rem)!important;line-height:1.15!important;margin:6px 0!important}.hero .lede{font-size:.92rem!important;line-height:1.45!important}.hero-photo img{max-height:150px!important}.hero-ar{font-size:3rem!important;line-height:1.1!important}[class*='reader-hero'],[class*='hero-card']{padding:14px!important}#themeBtn,button[aria-label*='Dark'],button[aria-label*='Light'],#themeToggle,.theme-toggle{position:relative!important;z-index:9999!important;flex:0 0 auto!important;min-height:38px!important;padding:6px 10px!important;white-space:nowrap!important}[class*='offline'],[id*='offline'],#offlineBar{position:static!important}.rahma-reading [class*='translation'],.rahma-reading [class*='urdu'],.rahma-reading [class*='english']{display:none!important}";document.head.appendChild(s);function isDark(b){return document.documentElement.classList.contains('dark')||(document.body&&document.body.classList.contains('dark'))||document.documentElement.getAttribute('data-theme')==='dark';}function apply(){document.head.appendChild(s);var b=document.querySelector("#themeBtn,button[aria-label*='Dark'],button[aria-label*='Light'],#themeToggle,.theme-toggle");var saved='';try{saved=localStorage.getItem('rahma-theme')||'';}catch(e){}if(b&&saved){var want=saved==='dark';if(want!==isDark(b)){b.dataset.rahmaProg='1';b.click();delete b.dataset.rahmaProg;}b.textContent=want?'☀ Light':'🌙 Dark';}if(location.pathname==='/'||location.pathname==='/index.html'){try{Object.keys(localStorage).forEach(function(k){if(/view|reader|lastpage|currentpage/i.test(k))localStorage.removeItem(k);});}catch(e){}if(location.hash){try{history.replaceState(null,'',location.pathname+location.search);}catch(e){}}var btns=document.querySelectorAll('button,a');for(var i=0;i<btns.length;i++){if(/Baaki Website/.test(btns[i].textContent||'')&&btns[i].getClientRects().length){btns[i].click();break;}}window.scrollTo(0,0);}if((location.pathname==='/'||location.pathname==='/index.html')&&!document.getElementById('rahmaQuick')){var main0=document.querySelector('main')||document.body;var q=document.createElement('section');q.id='rahmaQuick';q.style.cssText='max-width:980px;margin:10px auto;padding:14px;background:#fff;color:#123524;border:1px solid #d7e8dc;border-radius:16px';var last='';try{last=localStorage.getItem('rahma-last-surah')||'';}catch(e){}q.innerHTML='<b style="font-size:1.15rem">Quran parhna asaan hai</b><form style="display:flex;gap:8px;margin:10px 0"><input name="q" placeholder="Surah ya ayat search karein - maslan Kahf, 2:255" style="flex:1;padding:11px;border:1px solid #bcd8c4;border-radius:10px;font-size:1rem"><button style="background:#1a7f4b;color:#fff;border:0;border-radius:10px;padding:11px 16px">Search</button></form><div style="display:flex;flex-wrap:wrap;gap:8px"><a href="/read-quran/#/surah/2">Ayat al-Kursi</a><a href="/read-quran/#/surah/36">Yaseen</a><a href="/read-quran/#/surah/18">Al-Kahf</a><a href="/read-quran/#/surah/67">Al-Mulk</a><a href="/read-quran/#/surah/55">Ar-Rahman</a><a href="/read-quran/#/surah/56">Al-Waqiah</a></div><div style="display:flex;flex-wrap:wrap;gap:12px;margin-top:10px"><a href="/read-quran/">Surah list</a><a href="/quran-audio/">Audio</a><a href="/dua/">Duas</a><a href="/daily-ayat/">Aaj ki Ayat</a><a href="/bookmarks/">Bookmarks</a>'+(last?'<a href="/read-quran/#/surah/'+last+'">Continue Surah '+last+'</a>':'')+'</div><p style="margin:8px 0 0">Roz sirf <b>10 minute</b> parho - chota goal, rozana.</p>';main0.insertBefore(q,main0.firstChild);q.querySelector('form').onsubmit=function(ev){ev.preventDefault();var v=this.q.value.trim();if(v)location.href='/search/?q='+encodeURIComponent(v);};}if(location.pathname==='/read-quran/'){var mm2=location.hash.match(/surah\/(\d+)/);if(mm2){try{localStorage.setItem('rahma-last-surah',mm2[1]);}catch(e){}}if(!document.getElementById('rahmaReaderBar')){var bar=document.createElement('div');bar.id='rahmaReaderBar';bar.style.cssText='position:sticky;top:8px;z-index:9998;max-width:980px;margin:8px auto;padding:10px;background:#fff;color:#123524;border:1px solid #d7e8dc;border-radius:14px;display:flex;flex-wrap:wrap;gap:8px;align-items:center';bar.innerHTML='<b>Reader</b><button id="rrMode">Reading mode</button><button id="rrMinus">A-</button><button id="rrPlus">A+</button><button id="rrPrev">Pichli Surah</button><button id="rrNext">Agli Surah</button><button id="rrNote">Mera note</button>';var main1=document.querySelector('main')||document.body;main1.insertBefore(bar,main1.firstChild);var fs=100;try{fs=parseInt(localStorage.getItem('rahma-font')||'100',10)||100;}catch(e){}function setFs(){document.body.style.fontSize=fs+'%';try{localStorage.setItem('rahma-font',String(fs));}catch(e){}}setFs();bar.querySelector('#rrMinus').onclick=function(){fs=Math.max(85,fs-10);setFs();};bar.querySelector('#rrPlus').onclick=function(){fs=Math.min(140,fs+10);setFs();};bar.querySelector('#rrMode').onclick=function(){document.body.classList.toggle('rahma-reading');this.textContent=document.body.classList.contains('rahma-reading')?'Verse by verse':'Reading mode';};function goSurah(d){var cur=1;var hm=location.hash.match(/surah\/(\d+)/);if(hm)cur=parseInt(hm[1],10);var n=Math.min(114,Math.max(1,cur+d));location.href='/read-quran/#/surah/'+n;setTimeout(function(){location.reload();},350);}bar.querySelector('#rrPrev').onclick=function(){goSurah(-1);};bar.querySelector('#rrNext').onclick=function(){goSurah(1);};bar.querySelector('#rrNote').onclick=function(){var cur='home';var hm=location.hash.match(/surah\/(\d+)/);if(hm)cur=hm[1];var old='';try{old=localStorage.getItem('rahma-note-'+cur)||'';}catch(e){}var v=prompt('Apna note likhein (sirf is phone/browser mein save hoga)',old);if(v!==null){try{localStorage.setItem('rahma-note-'+cur,v);}catch(e){}alert('Note save ho gaya');}};}}if(location.pathname==='/search/'){var qp=new URLSearchParams(location.search).get('q');if(qp&&!window.__rahmaQ){window.__rahmaQ=1;var inp=document.querySelector('main input');if(inp){inp.value=qp;inp.dispatchEvent(new Event('input',{bubbles:true}));var sb=null;document.querySelectorAll('button').forEach(function(x){if(/^Search$/i.test((x.textContent||'').trim()))sb=x;});if(sb)setTimeout(function(){sb.click();},400);}}}if(location.pathname==='/namaz-method/'&&!document.getElementById('easyNamaz')){var h=document.querySelector('h1');if(h){var d=document.createElement('div');d.id='easyNamaz';d.style.cssText='background:#eaf7ee;color:#123524;border:2px solid #1a7f4b;border-radius:16px;padding:16px;margin:14px 0;font-size:1.05rem;line-height:1.7';d.innerHTML='<b style="font-size:1.25rem">Namaz asaan tarike se — 8 steps</b><ol style="margin:8px 0 8px 22px;padding:0"><li><b>Wudu</b> saaf paani se karo.</li><li>Qibla rukh kharay ho, dil mein <b>niyyat</b> karo.</li><li><b>Allahu Akbar</b> keh kar haath bandh lo.</li><li>Sana, <b>Surah Al-Fatiha</b>, phir ek choti Surah parho.</li><li><b>Ruku:</b> Subhana Rabbiyal Azeem (3 dafa). Khare ho kar: Sami Allahu liman hamidah, Rabbana lakal hamd.</li><li><b>Sajda:</b> Subhana Rabbiyal Aala (3 dafa). Baitho, phir dusra sajda karo.</li><li>Dusri rakat isi tarah. Phir <b>Attahiyyat, Durood aur Dua</b> parho.</li><li>Dahine, phir baayein <b>Salam</b> phero. Namaz mukammal.</li></ol><b>Fard rakatein:</b> Fajr 2 · Zohar 4 · Asr 4 · Maghrib 3 · Isha 4';h.parentNode.insertBefore(d,h.nextSibling);}}}if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',function(){setTimeout(apply,350);});else{setTimeout(apply,350);setTimeout(apply,1200);setTimeout(apply,2500);}document.addEventListener('click',function(e){var b=e.target.closest&&e.target.closest("#themeBtn,button[aria-label*='Dark'],button[aria-label*='Light'],#themeToggle,.theme-toggle");if(!b||b.dataset.rahmaProg)return;setTimeout(function(){var dark=isDark(b);try{localStorage.setItem('rahma-theme',dark?'dark':'light');}catch(x){}b.textContent=dark?'☀ Light':'🌙 Dark';},90);},true);}catch(e){}}rahmaFix();function closeDonateOnReload(){
 if(nav.type!=='reload')return;
 ['donatePage','infoPage','readerPage','quranPage','readPage','surahPage'].forEach(function(id){var el=document.getElementById(id);if(el){el.classList.remove('open');el.style.display='none';}});
 var main=$('main');if(main&&location.pathname==='/' ){main.style.display='';}
 window.scrollTo(0,0);
}
function buildHani(){
 css();
 var fab=$('#haniFab')||$('.hani-fab');
 if(!fab){fab=document.createElement('button');fab.id='haniFab';document.body.appendChild(fab);}
 fab.className='hani-fab';fab.type='button';fab.setAttribute('aria-label','Ask Hani');
 fab.innerHTML=AVATAR+'<span>Hani<small>Ask me anything</small></span><span class="hani-dot"></span>';
 var panel=$('#haniPanel');
 if(!panel){
  panel=document.createElement('section');panel.id='haniPanel';panel.style.display='none';
  panel.innerHTML='<div style="background:linear-gradient(135deg,#064e3b,#0f766e);color:#fff;padding:14px;display:flex;gap:10px;align-items:center"><span class="hani-head-avatar">'+AVATAR+'</span><span style="flex:1"><b style="font-size:19px">Hani</b><br><small>Quran • Namaz • Dua • Zakat — English / Urdu</small></span><button id="haniClose" aria-label="Close" style="background:none;border:0;color:#fff;font-size:24px;cursor:pointer">×</button></div><div id="haniMsgs" style="padding:14px;overflow:auto;max-height:340px;background:var(--bg,#fff);color:inherit"></div><div style="display:flex;flex-wrap:wrap;gap:6px;padding:0 12px 8px;background:var(--bg,#fff)">'+['Surah Al-Kahf about?','Namaz ka tarika','Zakat kaise dein?','Dua for anxiety','Audio Urdu translation'].map(function(q){return '<button class="hani-chip" data-q="'+q+'" style="padding:7px 10px;border-radius:999px;border:1px solid #0f766e;background:transparent;color:inherit;cursor:pointer">'+q+'</button>'}).join('')+'</div><form id="haniForm" style="display:flex;gap:8px;padding:12px;background:var(--bg,#fff);border-top:1px solid #ddd"><input id="haniInput" autocomplete="off" placeholder="Ask Hani… / سوال پوچھیں" style="flex:1;padding:12px;border-radius:999px;border:1px solid #bbb;min-width:0"><button style="padding:12px 16px;border:0;border-radius:999px;background:#0f766e;color:#fff;font-weight:700;cursor:pointer">Send</button></form>';
  document.body.appendChild(panel);
  addMsg('Assalamu alaikum! I am Hani. Ask me about any Surah, Namaz method, Wudu, Zakat, fasting, duas, or Quran audio in Arabic, Urdu or English.\n\nالسلام علیکم! میں ہانی ہوں۔ سورت، نماز، وضو، زکوٰۃ، روزہ، دعا یا آڈیو کے بارے میں پوچھیں۔','bot');
 }
 fab.onclick=function(){panel.style.display=panel.style.display==='none'?'block':'none';var i=$('#haniInput');if(i&&panel.style.display==='block')i.focus();};
 var close=$('#haniClose');if(close)close.onclick=function(){panel.style.display='none'};
 var form=$('#haniForm');if(form)form.onsubmit=function(e){e.preventDefault();var i=$('#haniInput');var q=i.value.trim();if(!q)return;i.value='';ask(q);};
 $all('.hani-chip').forEach(function(b){b.onclick=function(){ask(b.getAttribute('data-q'))}});
 window.haniAsk=ask;window.haniSend=function(){var i=$('#haniInput');if(i&&i.value.trim()){var q=i.value.trim();i.value='';ask(q);}};
}
function addMsg(text,who){
 var box=$('#haniMsgs');if(!box)return;
 var d=document.createElement('div');
 d.style.cssText='margin:8px 0;padding:11px 13px;border-radius:16px;white-space:pre-wrap;line-height:1.55;'+(who==='user'?'margin-left:36px;background:#0f766e;color:#fff':'margin-right:24px;background:rgba(15,118,110,.12)');
 d.textContent=text;box.appendChild(d);box.scrollTop=box.scrollHeight;return d;
}
var SURAH_NAMES=['Al-Fatiha','Al-Baqarah','Aal-e-Imran','An-Nisa','Al-Maidah','Al-Anam','Al-Araf','Al-Anfal','At-Tawbah','Yunus','Hud','Yusuf','Ar-Rad','Ibrahim','Al-Hijr','An-Nahl','Al-Isra','Al-Kahf','Maryam','Ta-Ha','Al-Anbiya','Al-Hajj','Al-Muminun','An-Nur','Al-Furqan','Ash-Shuara','An-Naml','Al-Qasas','Al-Ankabut','Ar-Rum','Luqman','As-Sajdah','Al-Ahzab','Saba','Fatir','Ya-Sin','As-Saffat','Sad','Az-Zumar','Ghafir','Fussilat','Ash-Shura','Az-Zukhruf','Ad-Dukhan','Al-Jathiyah','Al-Ahqaf','Muhammad','Al-Fath','Al-Hujurat','Qaf','Adh-Dhariyat','At-Tur','An-Najm','Al-Qamar','Ar-Rahman','Al-Waqiah','Al-Hadid','Al-Mujadila','Al-Hashr','Al-Mumtahanah','As-Saff','Al-Jumuah','Al-Munafiqun','At-Taghabun','At-Talaq','At-Tahrim','Al-Mulk','Al-Qalam','Al-Haqqah','Al-Maarij','Nuh','Al-Jinn','Al-Muzzammil','Al-Muddaththir','Al-Qiyamah','Al-Insan','Al-Mursalat','An-Naba','An-Naziat','Abasa','At-Takwir','Al-Infitar','Al-Mutaffifin','Al-Inshiqaq','Al-Buruj','At-Tariq','Al-Ala','Al-Ghashiyah','Al-Fajr','Al-Balad','Ash-Shams','Al-Layl','Ad-Duha','Ash-Sharh','At-Tin','Al-Alaq','Al-Qadr','Al-Bayyinah','Az-Zalzalah','Al-Adiyat','Al-Qariah','At-Takathur','Al-Asr','Al-Humazah','Al-Fil','Quraysh','Al-Maun','Al-Kawthar','Al-Kafirun','An-Nasr','Al-Masad','Al-Ikhlas','Al-Falaq','An-Nas'];
var KB=[
[/kahf|کہف/,"Surah Al-Kahf (18, 110 ayahs, Makki) teaches protection from trials: the People of the Cave (faith under pressure), the owner of two gardens (wealth), Musa and Khidr (knowledge and patience), and Dhul-Qarnayn (power with justice). Reading it on Friday is a well-known Sunnah.\n\nسورۃ الکہف آزمائشوں سے بچاؤ سکھاتی ہے: اصحابِ کہف، دو باغوں والا، موسیٰ و خضر، اور ذوالقرنین۔ جمعہ کو پڑھنا سنت ہے۔"],
[/yaseen|ya.?sin|یس|یٰسین/,"Surah Ya-Sin (36, 83 ayahs) is called the heart of the Quran. It proves resurrection, tells of a town that rejected messengers, and shows Allah's signs in nature.\n\nسورۃ یٰسین قرآن کا دل کہلاتی ہے؛ اس میں قیامت، رسولوں کی دعوت اور قدرت کی نشانیاں ہیں۔"],
[/mulk|ملک/,"Surah Al-Mulk (67, 30 ayahs) reminds us life is a test, Allah controls the heavens, and intercedes for its reader by Allah's permission — many read it before sleep.\n\nسورۃ الملک بتاتی ہے زندگی آزمائش ہے؛ سونے سے پہلے پڑھنا مشہور عمل ہے۔"],
[/rahman|رحمن/,"Surah Ar-Rahman (55, 78 ayahs) lists Allah's blessings for humans and jinn, repeating: 'Then which of your Lord's favours will you deny?'\n\nسورۃ الرحمٰن اللہ کی نعمتوں کا ذکر ہے: فَبِأَيِّ آلَاءِ رَبِّكُمَا تُكَذِّبَانِ"],
[/fatiha|فاتحہ/,"Surah Al-Fatiha (1, 7 ayahs) is the Opening: praise of Allah, His mercy, worship, seeking help, and asking for the straight path. It is recited in every rakah.\n\nسورۃ الفاتحہ ہر رکعت میں پڑھی جاتی ہے؛ یہ حمد، عبادت اور ہدایت کی دعا ہے۔"],
[/ayatul kursi|ayat ul kursi|آیت الکرسی/,"Ayatul Kursi (2:255) declares Allah is Ever-Living, Sustainer, never sleeps, owns all in heavens and earth, and His Kursi extends over them. Recite after each prayer and before sleep for protection.\n\nآیت الکرسی (2:255) اللہ کی حیات، قیومیت اور حفاظت کا بیان ہے؛ نماز کے بعد اور سوتے وقت پڑھیں۔"],
[/namaz.*(tarika|method|kaise|how)|how to pray|salah.*step|نماز.*طریق/,"Easy Namaz method: 1) Wudu and face Qibla. 2) Intention in heart, say Allahu Akbar. 3) Sana, Al-Fatiha, a short Surah. 4) Ruku: Subhana Rabbiyal Azeem (3x). 5) Stand: Sami Allahu liman hamidah, Rabbana lakal hamd. 6) Sujood twice: Subhana Rabbiyal A'la (3x). 7) Second rakah same, then Tashahhud, Durood, dua, Salam right and left. Full easy guide: /namaz-method/\n\nآسان طریقہ: وضو، قبلہ رخ، تکبیر، ثنا، فاتحہ و سورت، رکوع، قومہ، دو سجدے، دوسری رکعت، تشہد، درود، دعا، سلام۔ مکمل رہنمائی: /namaz-method/"],
[/rakat|rakah|رکعت/,"Daily rakats: Fajr 2 fard (+2 sunnah), Dhuhr 4 fard, Asr 4 fard, Maghrib 3 fard, Isha 4 fard (+3 witr). Sunnah rakats add reward; fard are obligatory.\n\nفجر 2، ظہر 4، عصر 4، مغرب 3، عشاء 4 فرض ہیں؛ وتر 3 ہیں۔"],
[/wudu|وضو/,"Wudu: Bismillah, wash hands 3x, rinse mouth and nose 3x, wash face 3x, arms to elbows 3x, wipe head and ears once, wash feet to ankles 3x. Then recite the Shahada.\n\nوضو: ہاتھ، کلی، ناک، چہرہ، بازو کہنیوں تک، سر و کان کا مسح، پاؤں ٹخنوں تک۔"],
[/ghusl|غسل/,"Ghusl: intention, wash hands, clean private parts, do wudu, pour water over head 3x, then whole body right then left, ensuring no dry spot remains.\n\nغسل: نیت، وضو، سر پر تین بار پانی، پھر پورا جسم دائیں بائیں دھوئیں۔"],
[/tayammum|تیمم/,"Tayammum when water is unavailable/harmful: intention, strike clean earth once, wipe face, then hands to wrists/elbows according to your school.\n\nپانی نہ ہو تو پاک مٹی سے تیمم کریں: چہرہ اور ہاتھوں کا مسح۔"],
[/zakat|زکو/,"Zakat is 2.5% of eligible savings/gold/business assets kept one lunar year above nisab (about 87.48g gold or 612.36g silver value). Give to eligible poor/needy. Use the Zakat Calculator on this site for your amount; for personal cases ask a trusted scholar.\n\nزکوٰۃ نصاب سے زائد مال پر سال گزرنے پر 2.5٪ ہے۔ اسی ویب سائٹ کا کیلکولیٹر استعمال کریں۔"],
[/nisab|نصاب/,"Nisab is the minimum wealth for Zakat: 87.48 grams of gold or 612.36 grams of silver (or cash equal to that). Below nisab, Zakat is not obligatory, though sadaqah is rewarded.\n\nنصاب: 87.48 گرام سونا یا 612.36 گرام چاندی کے برابر مال۔"],
[/fast|roza|ramadan|روز|رمضان/,"Fasting: eat suhoor, intend before Fajr, avoid food/drink/intimacy until Maghrib, guard tongue and eyes, break fast with dates/water and dua. Missed obligatory fasts are made up later.\n\nروزہ: سحری، فجر سے مغرب تک کھانے پینے سے پرہیز، زبان و نظر کی حفاظت، افطار کھجور/پانی سے۔"],
[/anxiety|stress|pareshan|پریشان|غم|sad|depress/,"For anxiety: recite 'Hasbunallahu wa ni'mal wakeel' (3:173), 'La ilaha illa anta subhanaka inni kuntu minaz-zalimin' (21:87), pray two rakats, breathe slowly, and share your burden with a trusted person. If distress is severe, please seek professional help too.\n\nپریشانی میں حَسْبُنَا اللّٰهُ وَنِعْمَ الْوَكِيل پڑھیں، دو رکعت نماز پڑھیں اور کسی قابلِ اعتماد شخص سے بات کریں۔"],
[/rizq|رزق|job|nokri|نوکری/,"For rizq: keep five prayers, istighfar daily, give sadaqah, be honest in work, and recite Surah Al-Waqiah at night. Dua: Allahumma akfini bihalalika an haramika wa aghnini bifadlika amman siwak.\n\nرزق کے لیے نماز، استغفار، صدقہ اور حلال محنت اختیار کریں؛ سورۃ الواقعہ پڑھیں۔"],
[/dua.*(accept|qabool|قبول)|قبولیت/,"Dua acceptance: praise Allah, send durood, raise hands with certainty, ask in sujood/last third of night/between adhan and iqamah, keep earnings halal, and be patient — Allah answers, delays for good, or averts harm.\n\nدعا: حمد، درود، یقین، سجدے اور تہجد میں مانگیں؛ حلال رزق اور صبر ضروری ہے۔"],
[/tahajjud|تہجد/,"Tahajjud: wake in the last third of night, wudu, pray 2 rakats at a time (as many as easy), long sujood and dua, finish with witr if not prayed. Even 2 rakats regularly is beloved.\n\nتہجد رات کے آخری حصے میں دو دو رکعت پڑھیں؛ سجدے میں خوب دعا کریں۔"],
[/istikhara|استخارہ/,"Istikhara: pray 2 rakats (not fard), recite the Istikhara dua naming your matter, then decide with consultation and trust Allah; ease or obstacles after it guide you. It is not only about dreams.\n\nاستخارہ: دو رکعت کے بعد دعا پڑھ کر مشورے سے فیصلہ کریں؛ صرف خواب شرط نہیں۔"],
[/jummah|jumuah|جمعہ/,"Friday: ghusl, clean clothes, perfume, early to masjid, listen silently to khutbah, read Surah Al-Kahf, send durood abundantly, and seek the hour of accepted dua.\n\nجمعہ: غسل، صاف لباس، جلدی مسجد، خطبہ خاموشی سے، سورۃ الکہف اور درود۔"],
[/hajj|حج/,"Hajj pillars: ihram with intention, standing at Arafah (9 Dhul-Hijjah), Tawaf al-Ifadah, and Sa'i between Safa and Marwah, with stoning, shaving/trimming and sacrifice in the days of Tashreeq.\n\nحج کے ارکان: احرام، وقوفِ عرفہ، طوافِ افاضہ اور سعی۔"],
[/umrah|عمرہ/,"Umrah: ihram from miqat, Tawaf 7 rounds around Kaaba, 2 rakats behind Maqam Ibrahim, Sa'i 7 times Safa-Marwah, then shave/trim hair.\n\nعمرہ: احرام، سات طواف، دو رکعت، سات سعی، پھر حلق/قصر۔"],
[/qibla|قبلہ/,"Qibla is the direction of the Kaaba in Makkah. Use this site's Qibla finder with location permission, or a compass app; in Pakistan/India it is roughly west-northwest.\n\nقبلہ خانہ کعبہ کی سمت ہے؛ سائٹ کا قبلہ فائنڈر استعمال کریں۔"],
[/99 names|asma|اسماء/,"Allah's 99 Names include Ar-Rahman (Most Merciful), Ar-Rahim, Al-Malik, As-Salam, Al-Ghafoor, Ar-Razzaq, Al-Hakeem. Learn a few with meanings weekly and call upon Allah by them (7:180).\n\nاللہ کے 99 نام سیکھیں اور ان کے وسیلے سے دعا کریں (7:180)۔"],
[/sabr|patience|صبر/,"Sabr is patience in obedience, avoiding sin, and bearing hardship without complaining against Allah. 'Indeed Allah is with the patient' (2:153). Prayer and remembrance strengthen it.\n\nصبر اطاعت، گناہ سے بچاؤ اور مصیبت میں ثابت قدمی ہے؛ اللہ صابروں کے ساتھ ہے (2:153)۔"],
[/tawbah|forgive|maafi|توبہ|معاف/,"Tawbah: stop the sin, regret sincerely, resolve not to return, and restore others' rights if taken. Allah loves those who repent; His door is open until death/sunrise from west.\n\nتوبہ: گناہ چھوڑنا، ندامت، دوبارہ نہ کرنے کا عزم، اور حقوق کی ادائیگی۔"],
[/riba|interest|sood|سود/,"Riba (interest) is prohibited in Quran 2:275-279. Seek halal alternatives, avoid interest contracts where possible, and consult a qualified scholar for existing debts.\n\nسود قرآن میں حرام ہے (2:275-279)؛ حلال متبادل اختیار کریں۔"],
[/memoriz|hifz|حفظ/,"Hifz method: same mushaf, small daily portion (3-5 ayahs), repeat 20x looking then from memory, revise yesterday before new, weekly full revision, recite to a teacher. Consistency beats quantity.\n\nحفظ: روزانہ تھوڑا، تکرار، پچھلا سبق دہرانا اور استاد کو سنانا۔"],
[/tajweed|تجوید/,"Tajweed means pronouncing each letter from its makhraj with its rules (noon sakinah, madd, qalqalah). Learn with a teacher, listen to a qari, record yourself and compare.\n\nتجوید حروف کی درست ادائیگی ہے؛ استاد اور قاری کی تلاوت سے سیکھیں۔"],
[/audio|listen|tilawat|آڈیو|تلاوت/,"Quran audio here has 3 options: Arabic only, Arabic + Urdu translation, and Arabic + English translation. Open Quran Audio, choose the mode at the top, pick a Surah and press Play — each ayah plays in Arabic then its translation.\n\nآڈیو کے 3 طریقے ہیں: صرف عربی، عربی+اردو ترجمہ، عربی+انگریزی ترجمہ۔ Quran Audio کھول کر موڈ منتخب کریں۔"],
[/prayer time|namaz time|اوقات/,"Prayer times depend on your city and calculation method. Open Namaz Times on this site and allow location, or search your city for Fajr, Dhuhr, Asr, Maghrib and Isha.\n\nنماز کے اوقات شہر کے مطابق ہوتے ہیں؛ سائٹ پر Namaz Times کھولیں۔"],
[/laylat|shab e qadr|لیلۃ القدر|شب قدر/,"Laylatul Qadr is in the last ten odd nights of Ramadan, better than 1000 months (97:3). Dua: Allahumma innaka afuwwun tuhibbul afwa fa'fu anni.\n\nلیلۃ القدر رمضان کی آخری طاق راتوں میں ہے؛ دعا: اللّٰهُمَّ إِنَّكَ عَفُوٌّ تُحِبُّ الْعَفْوَ فَاعْفُ عَنِّي"],
[/parents|walidain|والدین/,"Parents: speak gently, serve them, pray 'Rabbir hamhuma kama rabbayani sagheera' (17:24), visit/call often, and give sadaqah on their behalf after death.\n\nوالدین سے نرمی، خدمت اور دعا کریں: رَّبِّ ارْحَمْهُمَا كَمَا رَبَّيَانِي صَغِيرًا"],
[/marriage|nikah|شادی|نکاح/,"Nikah is a solemn contract based on consent, mahr, witnesses and kindness (ma'ruf). Choose religion and character first, meet within Islamic limits, and do istikhara and consultation.\n\nنکاح رضامندی، مہر، گواہوں اور حسنِ سلوک کا عہد ہے؛ دین و اخلاق کو ترجیح دیں۔"],
[/death|janaza|جنازہ|موت/,"Janaza prayer: 4 takbeers — after 1st Sana, 2nd Durood, 3rd dua for deceased, 4th salam. Say Inna lillahi wa inna ilayhi rajiun and support the family with food and presence.\n\nنمازِ جنازہ چار تکبیروں سے ہے: ثنا، درود، میت کے لیے دعا، سلام۔"],
[/salam|assalam|السلام/,"Wa alaikum assalam wa rahmatullahi wa barakatuh! How can I help — a Surah's meaning, Namaz method, a dua, or Quran audio?\n\nوعلیکم السلام ورحمۃ اللہ وبرکاتہ! فرمائیے، کس بارے میں مدد کروں؟"],
[/who are you|tum kaun|تم کون|آپ کون/,"I am Hani, the Rahma assistant on theholyquran.site. I answer from Quran knowledge, Surah data and verse search — in English and Urdu. For fatwa/personal rulings, please also ask a qualified scholar.\n\nمیں ہانی ہوں، رحما کا معاون۔ قرآن، نماز، دعا اور زکوٰۃ پر انگریزی و اردو میں جواب دیتا ہوں۔"]
];
function surahNumber(q){
 var m=q.match(/(?:surah|sura|chapter|سورۃ|سورة)\s*(\d{1,3})/i);if(m){var n=+m[1];if(n>=1&&n<=114)return n;}
 var low=q.toLowerCase().replace(/[^a-z ]/g,' ');
 for(var i=0;i<SURAH_NAMES.length;i++){var name=SURAH_NAMES[i].toLowerCase().replace(/^(al|an|ar|as|at|az|ash|adh)-/,'');if(low.indexOf(name)>-1||low.indexOf(SURAH_NAMES[i].toLowerCase())>-1)return i+1;}
 return 0;
}
function fetchJSON(url){return fetch(url).then(function(r){if(!r.ok)throw new Error(r.status);return r.json()})}
function answer(q){
 var low=q.toLowerCase();
 for(var i=0;i<KB.length;i++){if(KB[i][0].test(low)||KB[i][0].test(q))return Promise.resolve(KB[i][1]);}
 var n=surahNumber(q);
 if(n){
  return Promise.all([fetchJSON('https://api.alquran.cloud/v1/surah/'+n+'/en.asad'),fetchJSON('https://api.alquran.cloud/v1/surah/'+n+'/ur.jalandhry')]).then(function(res){
   var en=res[0].data,ur=res[1].data;
   return 'Surah '+en.englishName+' ('+en.englishNameTranslation+') is chapter '+n+', revealed in '+en.revelationType+', with '+en.numberOfAyahs+' ayahs.\n\nFirst ayah meaning: "'+en.ayahs[0].text+'"\n\nاردو ترجمہ (پہلی آیت): '+ur.ayahs[0].text+'\n\nRead/listen here: /read-quran/ and /quran-audio/ — choose Arabic only, Arabic+Urdu, or Arabic+English audio.';
  }).catch(function(){return 'Surah '+SURAH_NAMES[n-1]+' is chapter '+n+' of the Quran. Open Read Quran on this site to read it with Urdu and English translation, or Quran Audio to listen ayah by ayah.';});
 }
 var stop='what is the a an of in on about tell me please kya hai kaise batao quran islam'.split(' ');
 var words=low.replace(/[^a-z ]/g,' ').split(/\s+/).filter(function(w){return w.length>2&&stop.indexOf(w)<0});
 var kw=words.slice(0,3).join(' ');
 if(kw){
  return fetchJSON('https://api.alquran.cloud/v1/search/'+encodeURIComponent(kw)+'/all/en.asad').then(function(res){
   var matches=(res.data&&res.data.matches)||[];
   if(matches.length){
    var out='About "'+kw+'", the Quran says:\n';
    matches.slice(0,2).forEach(function(m){out+='\n• '+m.surah.englishName+' '+m.surah.number+':'+m.numberInSurah+' — "'+m.text.slice(0,260)+'"';});
    out+='\n\nAsk me a follow-up, or try: Namaz ka tarika, Zakat, Wudu, Surah Al-Kahf, dua for anxiety.';
    return out;
   }
   throw new Error('none');
  }).catch(function(){return specificFallback(q,kw)});
 }
 return Promise.resolve(specificFallback(q,kw));
}
function specificFallback(q,kw){
 return 'You asked: "'+q+'"\n\nI could not find a direct verse for "'+(kw||q)+'" in search, so I will not invent an answer. Try asking with a topic word, for example:\n• Surah Al-Mulk about?\n• Namaz ka tarika\n• Zakat kaise dein?\n• Wudu ka tarika\n• Dua for anxiety / rizq\n• Quran audio Urdu translation\n\nآپ موضوع لکھ کر پوچھیں، جیسے: نماز کا طریقہ، زکوٰۃ، وضو، سورۃ الملک۔';
}
function ask(q){
 addMsg(q,'user');var wait=addMsg('Hani is thinking…','bot');
 answer(q).then(function(a){wait.textContent=a;var box=$('#haniMsgs');if(box)box.scrollTop=box.scrollHeight;}).catch(function(){wait.textContent=specificFallback(q,'')});
}
/* Audio modes */
var queue=[],qi=0,playingSurah=0;
function mode(){return localStorage.getItem('rahmaAudioMode')||'ar'}
function setMode(m){localStorage.setItem('rahmaAudioMode',m);$all('.rahma-audio-mode button').forEach(function(b){b.setAttribute('aria-pressed',b.getAttribute('data-mode')===m?'true':'false')});}
function injectAudioMode(){
 var sel=$('#surah');var player=$('#player');
 if(!sel||!player||$('.rahma-audio-mode'))return;
 var box=document.createElement('div');box.className='rahma-audio-mode';
 box.innerHTML='<b>Audio / آڈیو — choose one:</b><button data-mode="ar">Arabic only<br>صرف عربی</button><button data-mode="ar-ur">Arabic + Urdu<br>عربی + اردو ترجمہ</button><button data-mode="ar-en">Arabic + English<br>عربی + انگریزی</button>';
 player.parentNode.insertBefore(box,player);
 $all('button',box).forEach(function(b){b.onclick=function(){setMode(b.getAttribute('data-mode'));var st=$('#status');if(st)st.textContent='Mode: '+b.textContent.replace(/\s+/g,' ')+' — press Play.';};});
 setMode(mode());
 window.play=function(){playSurah(+sel.value)};
 window.step=function(d){var n=Math.min(114,Math.max(1,(+sel.value||1)+d));sel.value=n;playSurah(n);};
 sel.addEventListener('change',function(){queue=[];});
}
function playSurah(n){
 var player=$('#player'),st=$('#status');if(!player)return;playingSurah=n;queue=[];qi=0;
 var name=SURAH_NAMES[n-1]||('Surah '+n);
 if(mode()==='ar'){
  player.src='https://cdn.islamic.network/quran/audio-surah/128/ar.alafasy/'+n+'.mp3';
  if(st)st.textContent='Playing '+name+' — Arabic only';
  player.onended=null;player.play();return;
 }
 var trans=mode()==='ar-ur'?'ur.khan':'en.walk';
 var label=mode()==='ar-ur'?'Urdu':'English';
 if(st)st.textContent='Loading '+name+' — Arabic + '+label+' translation…';
 fetchJSON('https://api.alquran.cloud/v1/surah/'+n+'/editions/ar.alafasy,'+trans).then(function(res){
  var ar=res.data[0].ayahs,tr=res.data[1].ayahs;
  ar.forEach(function(a,i){queue.push({src:a.audio,label:name+' • Ayah '+(i+1)+'/'+ar.length+' • Arabic'});if(tr[i]&&tr[i].audio)queue.push({src:tr[i].audio,label:name+' • Ayah '+(i+1)+'/'+ar.length+' • '+label+' translation'});});
  playQueue();
 }).catch(function(){if(st)st.textContent='Translation audio could not load. Playing Arabic only.';localStorage.setItem('rahmaAudioMode','ar');setMode('ar');playSurah(n);});
}
function playQueue(){
 var player=$('#player'),st=$('#status');if(!player)return;
 if(qi>=queue.length){if(st)st.textContent='Finished. Choose another Surah.';return;}
 var item=queue[qi];player.src=item.src;if(st)st.textContent='Playing '+item.label;
 player.onended=function(){qi++;playQueue();};
 player.onerror=function(){qi++;playQueue();};
 player.play().catch(function(){});
}
function addNamazLink(){
 if($('a[href="/namaz-method/"]'))return;
 var nav=$('nav')||$('header');if(!nav)return;
 var a=document.createElement('a');a.href='/namaz-method/';a.textContent='Namaz Method';a.style.cssText='font-weight:700';nav.appendChild(a);
}
function init(){rename();buildHani();injectAudioMode();addNamazLink();closeDonateOnReload();}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();

;/* Rahma v12: mobile-perfect, clear hero, keyboard-safe Hani, full-site training, 10 free API fallbacks */
(function(){'use strict';if(window.__rahmaV12)return;window.__rahmaV12=1;
function $(s,r){return (r||document).querySelector(s)}
function $all(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s))}
function esc(s){return String(s||'').replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
function txt(el){return ((el&&el.textContent)||'').trim().replace(/\s+/g,' ')}
var CSS=
':root{--m12-cookie:0px;--m12-nav:64px}#haniPanel{flex-direction:column}#haniMsgs{flex:1 1 auto;min-height:0;overflow-y:auto}.m12-what{max-width:38ch;margin:0 auto 10px;text-align:center;color:#fff;position:relative;z-index:2}.m12-what b{display:block;color:#f5c86b;font-size:.72rem;letter-spacing:.16em;text-transform:uppercase;margin-bottom:7px}.m12-what span{display:block;font-size:.98rem;line-height:1.5;font-weight:650}'+
'html{scroll-padding-top:84px;-webkit-text-size-adjust:100%}body{overflow-x:clip}img,video,iframe{max-width:100%}'+
'@media (max-width:760px){'+
'html,body{max-width:100vw;overflow-x:clip!important}'+
'.wrap{padding-left:14px!important;padding-right:14px!important}'+
'header .header-in,.header-in{display:flex!important;flex-wrap:nowrap!important;align-items:center!important;gap:8px!important;padding:9px 0!important;min-height:56px;box-sizing:border-box}'+
'.brand{display:flex!important;align-items:center!important;gap:8px!important;min-width:0!important;flex:1 1 auto!important}'+
'.brand-mark{width:36px!important;height:36px!important;flex:0 0 36px!important;font-size:1.05rem!important}'+
'.brand-name{font-size:1.18rem!important;line-height:1.05!important;white-space:nowrap!important;min-width:0}.brand-name small{display:none!important}'+
'nav.main{display:none!important}'+
'.header-cta{display:flex!important;align-items:center!important;gap:6px!important;margin-left:auto!important;flex:0 0 auto!important}'+
'.header-cta .btn,#installBtn,#installBtnW{padding:8px 12px!important;min-height:40px!important;font-size:.86rem!important;white-space:nowrap!important;border-radius:999px!important}'+
'.menu-btn{width:40px!important;height:40px!important;flex:0 0 40px!important}.mobile-nav{max-height:calc(100dvh - 70px);overflow:auto}'+
'section{scroll-margin-top:76px}.hero{padding:28px 0 8px!important;overflow:hidden!important}'+
'.hero-ar{font-size:6.5rem!important;top:-8px!important;right:0!important;opacity:.05!important;pointer-events:none}'+
'h1{font-size:clamp(2rem,10vw,2.9rem)!important;line-height:1.12!important;overflow-wrap:break-word}h2{overflow-wrap:break-word}'+
'.hero p.lede{font-size:1rem!important;line-height:1.6!important}'+
'.hero-ctas{display:flex!important;flex-wrap:wrap!important;gap:10px!important}.hero-ctas .btn{flex:1 1 150px;text-align:center;justify-content:center}'+
'.hero-points{display:flex!important;flex-wrap:wrap!important;gap:8px 16px!important}.hero-photo img{max-height:380px!important}'+
'.m12-hero{padding:24px 16px 28px!important;min-height:0!important;height:auto!important;overflow:hidden!important;box-sizing:border-box}'+
'.m12-what{max-width:36ch;margin:0 auto 10px;text-align:center;color:#fff;position:relative;z-index:2}'+
'.m12-what b{display:block;color:#f5c86b;font-size:.72rem;letter-spacing:.16em;text-transform:uppercase;margin-bottom:7px}'+
'.m12-what span{display:block;font-size:.98rem;line-height:1.5;font-weight:650;text-shadow:0 1px 8px rgba(0,0,0,.35)}'+
'.m12-ar{font-size:clamp(2.7rem,13vw,4.1rem)!important;line-height:1.55!important;margin:4px auto 10px!important;padding:10px 4px 2px!important;text-align:center!important;overflow:visible!important}'+
'.m12-baaki{position:relative!important;top:auto!important;right:auto!important;left:auto!important;bottom:auto!important;display:flex!important;width:fit-content!important;max-width:92vw!important;margin:14px auto 2px!important;padding:9px 16px!important;font-size:.88rem!important;z-index:3!important;transform:none!important}'+
'.m12-chips{display:flex!important;flex-wrap:wrap!important;justify-content:center!important;gap:8px!important;width:100%!important;max-width:560px!important;margin:14px auto 0!important;box-sizing:border-box}'+
'.m12-chip{flex:1 1 42%!important;max-width:49%!important;min-height:44px!important;display:flex!important;align-items:center!important;justify-content:center!important;text-align:center!important;padding:9px 8px!important;font-size:.88rem!important;line-height:1.25!important;box-sizing:border-box!important;white-space:normal!important}.m12-chip:last-child{max-width:100%!important}'+
'input,textarea,select{font-size:16px!important;max-width:100%;box-sizing:border-box}button,a.btn{min-height:44px}'+
'#rahmaQuickBar{position:fixed!important;left:0!important;right:0!important;bottom:0!important;width:100%!important;display:grid!important;grid-template-columns:repeat(5,1fr)!important;gap:0!important;padding:5px 4px calc(5px + env(safe-area-inset-bottom))!important;box-sizing:border-box!important;z-index:9996!important;background:rgba(255,255,255,.96)!important;backdrop-filter:blur(14px);border-top:1px solid rgba(0,0,0,.1);box-shadow:0 -8px 28px rgba(0,0,0,.14)}'+
'#rahmaQuickBar a,#rahmaQuickBar button{display:flex!important;flex-direction:column!important;align-items:center!important;justify-content:center!important;gap:2px!important;min-height:50px!important;padding:5px 2px!important;font-size:11px!important;line-height:1.15!important;text-align:center!important;white-space:nowrap!important;overflow:hidden!important;border-radius:12px!important}'+
'body{padding-bottom:calc(var(--m12-nav) + env(safe-area-inset-bottom))!important}'+
'#cookieBanner{position:fixed!important;left:12px!important;right:12px!important;bottom:calc(var(--m12-nav) + 10px + env(safe-area-inset-bottom))!important;width:auto!important;max-width:none!important;max-height:36dvh!important;overflow:auto!important;padding:14px!important;font-size:.92rem!important;line-height:1.45!important;z-index:9999!important;box-sizing:border-box!important;border-radius:18px!important}#cookieBanner button{min-height:44px!important;padding:9px 16px!important}'+
'#haniFab{right:12px!important;bottom:calc(var(--m12-nav) + 12px + var(--m12-cookie) + env(safe-area-inset-bottom))!important;height:52px!important;min-height:52px!important;padding:5px 14px 5px 6px!important;gap:8px!important;font-size:15px!important;max-width:52vw!important;z-index:2147483000!important;transition:bottom .25s}'+
'#haniFab svg{width:38px!important;height:38px!important;flex:0 0 38px!important}#haniFab small{display:none!important}'+
'#haniFab.m12-mini{padding:5px!important;width:52px!important;justify-content:center!important}#haniFab.m12-mini>span:not(.hani-dot){display:none!important}'+
'#themeBtn{left:12px!important;bottom:calc(var(--m12-nav) + 12px + var(--m12-cookie) + env(safe-area-inset-bottom))!important;width:46px!important;height:46px!important;min-height:46px!important;padding:0!important;font-size:20px!important;z-index:9997!important}'+
'#haniPanel{left:8px!important;right:8px!important;width:auto!important;max-width:none!important;bottom:calc(var(--m12-nav) + 8px + env(safe-area-inset-bottom))!important;height:min(74dvh,640px)!important;max-height:calc(100dvh - var(--m12-nav) - 24px)!important;flex-direction:column!important;overflow:hidden!important;z-index:2147483001!important;border-radius:22px!important;box-sizing:border-box!important}'+
'#haniPanel.m12-kb{left:6px!important;right:6px!important;max-height:none!important;border-radius:18px!important}'+
'#haniMsgs{flex:1 1 auto!important;min-height:0!important;max-height:none!important;overflow-y:auto!important;overscroll-behavior:contain;-webkit-overflow-scrolling:touch;padding:14px!important}'+
'.hani-chip{min-height:40px!important}'+
'#haniForm{flex:0 0 auto!important;padding:10px 10px calc(10px + env(safe-area-inset-bottom))!important;gap:8px!important}'+
'#haniInput{flex:1 1 auto!important;min-width:0!important;min-height:48px!important;font-size:16px!important;padding:12px 14px!important}'+
'#haniForm button{min-height:48px!important;flex:0 0 auto!important;padding:0 18px!important}'+
'.m12-msg{overflow-wrap:anywhere;line-height:1.55}.m12-msg a{color:#0b6b4f;font-weight:700;text-decoration:underline}'+
'}'+
'@media (max-width:380px){.brand-name{font-size:1.05rem!important}.header-cta .btn,#installBtn{padding:8px 9px!important;font-size:.8rem!important}.brand-mark{width:33px!important;height:33px!important;flex-basis:33px!important}.m12-chip{font-size:.82rem!important}}';
function injectCss(){if($('#rahma-v12-css'))return;var st=document.createElement('style');st.id='rahma-v12-css';st.textContent=CSS;document.head.appendChild(st)}
function findSmall(sel,re,maxLen){var best=null;$all(sel).forEach(function(el){var t=txt(el);if(t&&t.length<=(maxLen||90)&&re.test(t)){if(!best||el.getElementsByTagName('*').length<best.getElementsByTagName('*').length)best=el}});return best}
function fixHero(){
 var baaki=findSmall('a,button',/Baaki Website Dekhein/i,60);if(baaki)baaki.classList.add('m12-baaki');
 var ar=null;$all('h1,h2,h3,div,p,span').forEach(function(el){var t=txt(el).replace(/[\u064B-\u065F\u0670]/g,'');if(t.length<34&&t.indexOf('قرآن')>-1&&t.indexOf('المجيد')>-1&&(!ar||t.length<txt(ar).length))ar=el});
 if(ar){ar.classList.add('m12-ar');var sec=ar.closest?ar.closest('section'):null;var host=sec||(ar.parentElement&&ar.parentElement.parentElement)||ar.parentElement;if(host)host.classList.add('m12-hero');
  if(!$('.m12-what')){var what=document.createElement('div');what.className='m12-what';what.innerHTML='<b>Free Quran Website \u00b7 No Sign-Up</b><span>Rahma par Quran parhein \u2014 Urdu + English tarjuma, audio tilawat, namaz times, duas aur hadith, sab ek jagah.</span>';ar.parentNode.insertBefore(what,ar)}}
 if(!$('.m12-what')){var hd=findSmall('h1,h2,h3',/Quran Majeed.*Allah ki Kitaab/,60);if(hd){var w2=document.createElement('div');w2.className='m12-what';w2.innerHTML='<b>Free Quran Website \u00b7 No Sign-Up</b><span>Rahma par Quran parhein \u2014 Urdu + English tarjuma, audio tilawat, namaz times, duas aur hadith, sab ek jagah.</span>';hd.parentNode.insertBefore(w2,hd)}}var labels=['114 Suratein','Urdu Tarjuma','English Translation','Roman Transliteration','Audio Tilawat'];var found={};
 $all('a,button,span,div,li').forEach(function(el){var t=txt(el);labels.forEach(function(l){if(t.replace(/\s+/g,'')===l.replace(/\s+/g,'')){if(!found[l]||el.getElementsByTagName('*').length<found[l].getElementsByTagName('*').length)found[l]=el}})});
 labels.forEach(function(l){var el=found[l];if(el){el.classList.add('m12-chip');if(el.parentElement)el.parentElement.classList.add('m12-chips')}});
}
function cookieOffset(){var c=$('#cookieBanner');var h=0;if(c&&c.offsetHeight&&getComputedStyle(c).display!=='none')h=c.offsetHeight+12;document.documentElement.style.setProperty('--m12-cookie',h+'px')}
function panel(){return $('#haniPanel')}
function isOpen(){var p=panel();return !!(p&&getComputedStyle(p).display!=='none')}
function fitPanel(){var p=panel();if(!p||!isOpen())return;var vv=window.visualViewport;
 if(vv&&vv.height<window.innerHeight-80){p.classList.add('m12-kb');p.style.top=(vv.offsetTop+6)+'px';p.style.height=(vv.height-12)+'px';p.style.bottom='auto'}
 else{p.classList.remove('m12-kb');p.style.top='auto';p.style.height='';p.style.bottom=''}
 var m=$('#haniMsgs');if(m)setTimeout(function(){m.scrollTop=m.scrollHeight},30)}
function openPanel(){var p=panel();if(!p)return;p.style.display='flex';fitPanel();var m=$('#haniMsgs');if(m)m.scrollTop=m.scrollHeight;
 if(!window.matchMedia||!window.matchMedia('(pointer:coarse)').matches){var i=$('#haniInput');if(i)i.focus()}}
function closePanel(){var p=panel();if(p)p.style.display='none'}
function addMsg(t,who){var m=$('#haniMsgs');if(!m)return null;var d=document.createElement('div');d.className='m12-msg';
 d.style.cssText='white-space:pre-wrap;margin:0 0 10px;padding:11px 13px;border-radius:16px;max-width:92%;'+(who==='user'?'margin-left:auto;background:#0b6b4f;color:#fff;border-bottom-right-radius:5px':'margin-right:auto;background:rgba(11,107,79,.12);border-bottom-left-radius:5px');
 d.textContent=t;m.appendChild(d);m.scrollTop=m.scrollHeight;return d}
function linkify(s){return esc(s).replace(/(^|\s)(\/[a-z0-9][a-z0-9\-\/]*)/gi,'$1<a href="$2">$2</a>')}
var PAGES='Home /, Read Quran /read-quran/, Translation /translation/, Tafseer /tafseer/, Quran Audio /quran-audio/, Search /search/, Daily Ayat /daily-ayat/, Bookmarks /bookmarks/, Reminders /reminders/, Namaz Times /namaz-times/, Qibla /qibla-direction/, Namaz Method /namaz-method/, Dua /dua/, Hadith /hadith/, Articles /articles/, Zakat /zakat/, Tasbeeh /tasbeeh/, Ramadan /ramadan/, 99 Names /99-names-of-allah/, Islamic Calendar /islamic-calendar/, Donate /donate/, About /about-us/, Contact /contact-us/, Privacy /privacy-policy/, Terms /terms-of-use/, Offline /offline/';
var KB=[
 [/^(hi|hello|salam|assalam|aoa|hey)\b/i,'Wa alaikum assalam! Main Hani hoon, Rahma ki assistant. Quran, surah, ayah, namaz times, duas, hadith, zakat ya is website ke kisi page ke baare mein poochiye. Masalan: Ayah 2:255 sunao, ya Namaz times Lahore.'],
 [/who are you|tum kaun|aap kaun|hani kaun|your name/i,'Main Hani hoon, Rahma (theholyquran.site) ki AI assistant. Main poori website par trained hoon: Quran reader, 114 surahs, Urdu/English/Roman tarjuma, audio, namaz times, duas, adhkar, hadith, seerah, zakat calculator, tasbeeh, Ramadan, bookmarks aur donate pages. Jo page chahiye, bas naam likh dein.'],
 [/what can you|kya kar sakti|madad|options/i,'Main yeh kar sakti hoon: 1) Kisi ayah ka tarjuma (masalan 2:255) 2) Namaz times kisi sheher ke 3) Mausam 4) Urdu-English translation 5) Website ke har page ka rasta: '+PAGES],
 [/ye website|yeh website|what is this website|website kya|rahma kya/i,'Rahma (theholyquran.site) ek free Quran website hai, no sign-up. Yahan Quran parhein Urdu + English tarjuma aur audio tilawat ke saath, namaz times dekhein, duas/dua/hadith parhein, zakat calculate karein aur tasbeeh karein. Shuru karein: /read-quran/ ya /read-quran/'],
 [/qibla/i,'Qibla aur namaz times ke liye: /namaz-times/'],
 [/zakat calcul|zakat kitni|zakat nikal/i,'Zakat calculate karein: /zakat/ sona, chandi, cash aur maal ki qeemat daalein, 2.5% zakat nikal ayegi. Zakat dene ke liye: /donate/'],
 [/donate|sadaqah|donation|charity/i,'Donate / Sadaqah / Zakat: /donate/ wahan JazzCash, UPaisa aur bank details hain. Allah aapki madad qubool farmaye.'],
 [/bookmark|saved ayah/i,'Bookmarks: /bookmarks/ kisi ayah par bookmark dabayein, yahan save hogi. Aakhri parhi jagah: /bookmarks/'],
 [/last read|continue reading/i,'Jahan parhna chora tha wahan se continue karein: /bookmarks/'],
 [/tasbeeh|tasbih/i,'Digital Tasbeeh: /tasbeeh/ Adhkar: /dua/'],
 [/\bduas?\b/i,'Rozana duas: /dua/ subah/shaam, khana, safar, neend ki masnoon duas Urdu tarjume ke saath. Wazaif: /dua/'],
 [/hadith|hadees/i,'Hadith collection: /hadith/ Main hadith invent nahi karti; source ke saath page par parhein.'],
 [/seerah|seerat/i,'Seerat-un-Nabi: /articles/ aur ambiya ki kahaniyan: /articles/'],
 [/99 names|allah ke naam|asma/i,'Allah ke 99 Naam matlab ke saath: /99-names-of-allah/'],
 [/kalima/i,'6 Kalimas Urdu tarjume ke saath: /articles/'],
 [/wudu|wuzu|ghusl/i,'Wudu ka tareeqa: /namaz-method/ namaz ka tareeqa: /namaz-method/'],
 [/namaz tareeqa|namaz kaise|how to pray/i,'Namaz ka mukammal tareeqa: /namaz-method/ pehle wudu: /namaz-method/ times: /namaz-times/'],
 [/ramadan|roza|sehri|iftar/i,'Ramadan: /ramadan/ rozay, sehri/iftar, Laylatul Qadr aur Ramadan duas.'],
 [/audio|tilawat|recitation/i,'Audio tilawat: /quran-audio/ ya kisi surah page par play dabayein. Reader: /read-quran/'],
 [/\bjuz\b|\bpara\b/i,'30 Juz (Paray): /read-quran/'],
 [/ayah of the day|aaj ki ayat|daily ayah/i,'Aaj ki Ayah: /daily-ayat/'],
 [/install|app download|home screen/i,'Header mein Install button dabayein, ya browser menu se Add to Home Screen. Phir Rahma app ki tarah khulegi aur offline bhi chalegi.'],
 [/offline/i,'Rahma PWA hai: ek dafa khulne ke baad parhi hui surahs aur pages offline bhi milte hain.'],
 [/dark mode|night mode|theme/i,'Dark / light mode ke liye neeche left wala moon/sun button dabayein.'],
 [/contact|rabta/i,'Rabta: /contact-us/ email hello@rahmafoundation.org. About: /about-us/'],
 [/privacy|terms|cookie/i,'Privacy: /privacy-policy/ Terms: /terms-of-use/ hum sirf zaroori cookies istemal karte hain.'],
 [/article|blog|mazmoon/i,'Islamic articles: /articles/ blog: /articles/'],
 [/surah list|114 surah|tamam surah|all surah/i,'Tamam 114 Surahs: /read-quran/ Reader: /read-quran/'],
 [/urdu tarjuma|urdu translation/i,'Urdu tarjuma har surah page par: /read-quran/ se surah chunein. Roman Urdu bhi available hai.'],
 [/english translation/i,'English translation har surah page par: /read-quran/'],
 [/roman urdu/i,'Roman Urdu tarjuma surah pages par: /read-quran/ se surah kholein aur Roman Urdu mode chunein.'],
 [/all pages|sitemap|pages list|website map/i,'Poori website: '+PAGES]
];
function fetchT(url,opts,ms){opts=opts||{};return new Promise(function(resolve,reject){var c=('AbortController' in window)?new AbortController():null;if(c)opts.signal=c.signal;var t=setTimeout(function(){if(c)c.abort();reject(new Error('timeout'))},ms||8000);fetch(url,opts).then(function(r){clearTimeout(t);if(!r.ok)throw new Error('http '+r.status);resolve(r)}).catch(function(e){clearTimeout(t);reject(e)})})}
function getText(url,opts,ms){return fetchT(url,opts,ms).then(function(r){return r.text()})}
function getJSON(url,opts,ms){return fetchT(url,opts,ms).then(function(r){return r.json()})}
var APIS=['1 Pollinations AI openai','2 Pollinations AI mistral','3 Pollinations OpenAI-compatible POST','4 DuckDuckGo Instant Answer','5 Wikipedia','6 AlQuran Cloud','7 Quran.com API v4','8 Aladhan Prayer Times','9 Open-Meteo Geocoding+Forecast','10 MyMemory Translation','11 Quotable'];
function cleanAI(t){t=String(t||'').trim();if(t.length<25)return '';if(/<html|error|rate limit|too many/i.test(t.slice(0,120)))return '';return t.slice(0,1800)}
function aiPrompt(q){return 'You are Hani, friendly assistant of Rahma, a free Quran website theholyquran.site. Site pages: '+PAGES+'. Answer briefly in the same language/style as the user (Roman Urdu if they use Roman Urdu). Be respectful about Islam, never invent Quran verses or hadith; give references like 2:255 only when sure, and point to the relevant site page path. Question: '+q}
function tryAI(q){var p=encodeURIComponent(aiPrompt(q));var chain=[
 function(){return getText('https://text.pollinations.ai/'+p+'?model=openai',null,10000).then(cleanAI)},
 function(){return getText('https://text.pollinations.ai/'+p+'?model=mistral',null,10000).then(cleanAI)},
 function(){return getJSON('https://text.pollinations.ai/openai',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({model:'openai',messages:[{role:'system',content:aiPrompt('')},{role:'user',content:q}]})},10000).then(function(j){return cleanAI(j&&j.choices&&j.choices[0]&&j.choices[0].message&&j.choices[0].message.content)})},
 function(){return getJSON('https://api.duckduckgo.com/?q='+encodeURIComponent(q)+'&format=json&no_html=1&skip_disambig=1',null,7000).then(function(j){return cleanAI(j&&(j.AbstractText||j.Answer||(j.RelatedTopics&&j.RelatedTopics[0]&&j.RelatedTopics[0].Text)))})},
 function(){return getJSON('https://en.wikipedia.org/w/api.php?action=opensearch&limit=1&namespace=0&format=json&origin=*&search='+encodeURIComponent(q),null,7000).then(function(j){var title=j&&j[1]&&j[1][0];if(!title)throw new Error('none');return getJSON('https://en.wikipedia.org/api/rest_v1/page/summary/'+encodeURIComponent(title),null,7000)}).then(function(j){return cleanAI(j&&j.extract)})},
 function(){return getJSON('https://api.quran.com/api/v4/search?q='+encodeURIComponent(q)+'&size=3',null,7000).then(function(j){var r=j&&j.search&&j.search.results;if(!r||!r.length)return '';return 'Quran mein mila: '+r.map(function(x){return x.verse_key+' - '+String(x.text||'').replace(/<[^>]+>/g,'')}).join('\n')+'\nPoora parhein: /search/'})},
 function(){return getJSON('https://api.alquran.cloud/v1/search/'+encodeURIComponent(q)+'/all/en',null,7000).then(function(j){var m=j&&j.data&&j.data.matches;if(!m||!m.length)return '';return 'Quran mein mila: '+m.slice(0,3).map(function(x){return x.surah.englishName+' '+x.surah.number+':'+x.numberInSurah+' - '+x.text}).join('\n')})}
];var i=0;function next(){if(i>=chain.length)return Promise.resolve('');var fn=chain[i++];return fn().then(function(a){return a||next()}).catch(next)}return next()}
function ayahAnswer(ref){return getJSON('https://api.alquran.cloud/v1/ayah/'+ref+'/editions/quran-uthmani,ur.jalandhry,en.asad',null,9000).then(function(j){var d=j&&j.data;if(!d||!d.length)throw new Error('none');var ar=d[0],ur=d[1],en=d[2];return ar.surah.englishName+' '+ref+'\n'+ar.text+(ur?'\nUrdu: '+ur.text:'')+(en?'\nEnglish: '+en.text:'')+'\nPoori surah: /read-quran/'})}
function cityFrom(q){var cities=['Lahore','Karachi','Islamabad','Rawalpindi','Faisalabad','Multan','Peshawar','Quetta','Dubai','Abu Dhabi','Sharjah','Riyadh','Jeddah','Makkah','Madinah','London','New York','Toronto','Delhi','Mumbai','Dhaka','Kabul','Istanbul'];for(var i=0;i<cities.length;i++){if(new RegExp(cities[i],'i').test(q))return cities[i]}var m=q.match(/(?:in|mein|of)\s+([A-Za-z ]{3,30})$/i);return m?m[1].trim():''}
function prayerAnswer(city){return getJSON('https://api.aladhan.com/v1/timingsByAddress?address='+encodeURIComponent(city)+'&method=1',null,9000).then(function(j){var t=j&&j.data&&j.data.timings;if(!t)throw new Error('none');return city+' namaz times: Fajr '+t.Fajr+', Sunrise '+t.Sunrise+', Dhuhr '+t.Dhuhr+', Asr '+t.Asr+', Maghrib '+t.Maghrib+', Isha '+t.Isha+'. Mazeed: /namaz-times/'})}
function weatherAnswer(city){return getJSON('https://geocoding-api.open-meteo.com/v1/search?count=1&name='+encodeURIComponent(city),null,8000).then(function(j){var r=j&&j.results&&j.results[0];if(!r)throw new Error('none');return getJSON('https://api.open-meteo.com/v1/forecast?latitude='+r.latitude+'&longitude='+r.longitude+'&current=temperature_2m,relative_humidity_2m,wind_speed_10m',null,8000).then(function(w){var c=w.current;return r.name+' mausam: '+c.temperature_2m+'C, nami '+c.relative_humidity_2m+'%, hawa '+c.wind_speed_10m+' km/h.'})})}
function translateAnswer(q){var toUrdu=/urdu mein|in urdu/i.test(q);var text=q.replace(/translate|tarjuma karo|urdu mein|english mein|in urdu|in english/gi,'').trim()||q;return getJSON('https://api.mymemory.translated.net/get?q='+encodeURIComponent(text)+'&langpair='+(toUrdu?'en|ur':'ur|en'),null,8000).then(function(j){var t=j&&j.responseData&&j.responseData.translatedText;if(!t)throw new Error('none');return t})}
function answer(q){var low=q.toLowerCase();
 if(/\bapis?\b|fallback|kaunsi ai|which ai/.test(low))return Promise.resolve('Hani 10+ free APIs fallback chain istemal karti hai: '+APIS.join(', ')+'. Ek fail ho to agli khud try hoti hai, aakhir mein website ka offline jawab milta hai.');
 var ref=q.match(/(\d{1,3})\s*[:.]\s*(\d{1,3})/);if(ref&&+ref[1]>=1&&+ref[1]<=114)return ayahAnswer(ref[1]+':'+ref[2]).catch(function(){return 'Ayah '+ref[1]+':'+ref[2]+' ke liye /search/ par likhein ya /read-quran/ se surah kholein.'});
 if(/namaz|prayer|azaan|azan/.test(low)){var city=cityFrom(q);if(city)return prayerAnswer(city).catch(function(){return 'Namaz times: /namaz-times/'});return Promise.resolve('Namaz times: /namaz-times/ ya sheher likhein, masalan Namaz times Lahore.');}
 if(/weather|mausam|temperature/.test(low))return weatherAnswer(cityFrom(q)||'Lahore').catch(function(){return 'Mausam abhi nahi mil saka, dobara try karein.'});
 if(/translate|tarjuma karo/.test(low))return translateAnswer(q).catch(function(){return tryAI(q)});
 if(/quote|motivational/.test(low))return getJSON('https://api.quotable.io/random',null,6000).then(function(j){return j.content+' - '+j.author}).catch(function(){return 'Aaj ki ayah parhein: /daily-ayat/'});
 for(var i=0;i<KB.length;i++){if(KB[i][0].test(q))return Promise.resolve(KB[i][1])}
 return tryAI(q).then(function(a){return a||('Maaf kijiye, is waqt live jawab nahi mil saka. Website par madad: '+PAGES)});
}
function ask(q){q=String(q||'').trim();if(!q)return;addMsg(q,'user');var wait=addMsg('Hani soch rahi hai...','bot');answer(q).then(function(a){if(wait)wait.innerHTML=linkify(a||'Jawab nahi mil saka.')}).catch(function(){if(wait)wait.innerHTML=linkify('Maaf kijiye, jawab nahi mil saka. Pages: '+PAGES)}).then(function(){var m=$('#haniMsgs');if(m)m.scrollTop=m.scrollHeight;fitPanel()})}
document.addEventListener('click',function(e){if(!e.target.closest)return;
 var f=e.target.closest('#haniFab');if(f){e.preventDefault();e.stopPropagation();if(isOpen())closePanel();else openPanel();return}
 var c=e.target.closest('#haniClose');if(c){e.preventDefault();e.stopPropagation();closePanel();return}
 var chip=e.target.closest('.hani-chip');if(chip){e.preventDefault();e.stopPropagation();openPanel();ask(txt(chip));return}
 if(e.target.closest('#cookieAccept,#cookieDecline'))setTimeout(cookieOffset,350);
},true);
document.addEventListener('submit',function(e){if(e.target&&e.target.id==='haniForm'){e.preventDefault();e.stopPropagation();var i=$('#haniInput');var v=i?i.value.trim():'';if(i)i.value='';ask(v);if(i)i.focus()}},true);
document.addEventListener('focusin',function(e){var t=e.target;if(t&&/INPUT|TEXTAREA|SELECT/.test(t.tagName)&&t.id!=='haniInput'){setTimeout(function(){try{t.scrollIntoView({block:'center',behavior:'smooth'})}catch(x){}},380)}if(t&&t.id==='haniInput')setTimeout(fitPanel,120)});
if(window.visualViewport){window.visualViewport.addEventListener('resize',fitPanel);window.visualViewport.addEventListener('scroll',fitPanel)}
window.addEventListener('resize',function(){fitPanel();cookieOffset()});
var lastY=window.scrollY||0;window.addEventListener('scroll',function(){var y=window.scrollY||0;var fab=$('#haniFab');if(fab){if(y>420&&y>lastY+8&&!isOpen())fab.classList.add('m12-mini');else if(y<lastY-8||y<420)fab.classList.remove('m12-mini')}lastY=y},{passive:true});
window.haniAsk=function(q){openPanel();ask(q)};
window.haniSend=function(q){if(q){openPanel();ask(q)}else{var i=$('#haniInput');if(i&&i.value.trim()){var v=i.value;i.value='';ask(v)}}};
function init(){injectCss();fixHero();cookieOffset();fitPanel()}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
setTimeout(init,700);setTimeout(init,2000);setTimeout(cookieOffset,3500);
try{var mo=new MutationObserver(function(){cookieOffset();if(!$('.m12-what'))fixHero()});if(document.body)mo.observe(document.body,{childList:true})}catch(e){}
})();

/* Rahma m14: bottom-nav icons visible, compact green hero, Hani girl avatar, keyboard-safe no-overlap panel */
(function(){var GIRL='<circle cx="32" cy="32" r="30" fill="#e9f7ee"/><path d="M32 5c12 0 20 10 20 23 0 15-9 26-20 26S12 43 12 28C12 15 20 5 32 5z" fill="#0b6b4f"/><ellipse cx="32" cy="30" rx="13" ry="15" fill="#f3cda8"/><path d="M19 29c1-9 6-14 13-14s12 5 13 14c-2-6-7-9-13-9s-11 3-13 9z" fill="#0b6b4f"/><circle cx="27" cy="30" r="1.9" fill="#263238"/><circle cx="37" cy="30" r="1.9" fill="#263238"/><circle cx="23.5" cy="35" r="2.6" fill="#f4a7b9" opacity=".75"/><circle cx="40.5" cy="35" r="2.6" fill="#f4a7b9" opacity=".75"/><path d="M27 37q5 4.5 10 0" fill="none" stroke="#8a4b2a" stroke-width="2" stroke-linecap="round"/><path d="M18 58c3-7 8-10 14-10s11 3 14 10z" fill="#12805c"/>';
var css='#rahmaQuickBar{background:rgba(255,255,255,.98)!important;box-shadow:0 -4px 18px rgba(6,60,40,.16)!important}#rahmaQuickBar a{color:#14532d!important}#rahmaQuickBar a::before{font-size:1.18rem;line-height:1.15;display:block}#rahmaQuickBar a:nth-child(1)::before{content:"🏠"}#rahmaQuickBar a:nth-child(2)::before{content:"🕌"}#rahmaQuickBar a:nth-child(3)::before{content:"📖"}#rahmaQuickBar a:nth-child(4)::before{content:"🔖"}#rahmaQuickBar a:nth-child(5)::before{content:"🔔"}'
+'#haniPanel{flex-direction:column!important;overflow:hidden!important;box-sizing:border-box!important;height:min(640px,calc(100dvh - 120px))!important;max-height:calc(100dvh - 24px)!important}#haniPanel>*{flex:0 0 auto!important;position:relative!important}#haniMsgs{flex:1 1 auto!important;min-height:0!important;max-height:none!important;overflow-y:auto!important;-webkit-overflow-scrolling:touch!important}#haniPanel .hani-chip{flex:0 0 auto!important}#haniForm{flex:0 0 auto!important}#haniInput{font-size:16px!important}.hani-fab svg{width:38px!important;height:38px!important;border-radius:50%!important}#haniPanel svg{border-radius:50%!important}'
+'@media(max-width:640px){.quran-hero{padding:54px 18px 18px!important;margin-top:10px!important;border-radius:24px!important}.quran-hero .q-back{top:12px!important;padding:7px 14px!important;font-size:.85rem!important}.quran-hero>p{font-size:.95rem!important;line-height:1.5!important;margin:4px 0!important}.quran-hero .q-ar-title{font-size:2.6rem!important;line-height:1.3!important;margin:0!important}.quran-hero h2{font-size:1.35rem!important;line-height:1.3!important;margin:6px 0 2px!important}.quran-hero .q-verse{font-size:1.05rem!important;line-height:1.65!important;margin:4px 0!important}.q-chips{display:flex!important;flex-wrap:nowrap!important;justify-content:flex-start!important;overflow-x:auto!important;gap:6px!important;margin-top:10px!important;padding-bottom:2px!important;scrollbar-width:none}.q-chips span{flex:0 0 auto!important;white-space:nowrap!important;padding:6px 11px!important;font-size:.82rem!important}.quran-panel{margin-top:12px!important;padding:16px 14px!important}.hero-photo img{max-height:240px!important}#haniPanel{left:10px!important;right:10px!important;width:auto!important;max-width:none!important;bottom:84px!important;height:min(600px,calc(100dvh - 96px))!important;max-height:calc(100dvh - 96px)!important}}';
function addCss(){if(document.getElementById('rahma-m14'))return;var s=document.createElement('style');s.id='rahma-m14';s.textContent=css;(document.head||document.documentElement).appendChild(s)}
function girl(){var list=document.querySelectorAll('.hani-fab svg,#haniPanel svg');for(var i=0;i<list.length;i++){var sv=list[i];if(sv.dataset.m14Girl)continue;sv.dataset.m14Girl='1';sv.setAttribute('viewBox','0 0 64 64');sv.innerHTML=GIRL;sv.setAttribute('role','img');sv.setAttribute('aria-label','Hani')}}
function fit(){addCss();girl();var p=document.getElementById('haniPanel');if(!p)return;if(!p.style.display||p.style.display==='none')return;if(p.style.display!=='flex')p.style.display='flex';var vv=window.visualViewport;if(!vv)return;var kb=Math.max(0,window.innerHeight-vv.height-vv.offsetTop);if(kb>60){p.style.setProperty('top','auto','important');p.style.setProperty('bottom',(kb+8)+'px','important');p.style.setProperty('height',Math.max(320,vv.height-16)+'px','important');p.style.setProperty('max-height',(vv.height-16)+'px','important')}else{p.style.removeProperty('top');p.style.removeProperty('bottom');p.style.removeProperty('height');p.style.removeProperty('max-height')}}
addCss();
if(window.visualViewport){window.visualViewport.addEventListener('resize',fit);window.visualViewport.addEventListener('scroll',fit)}
document.addEventListener('focusin',function(){setTimeout(fit,60);setTimeout(fit,350)});
document.addEventListener('focusout',function(){setTimeout(fit,80)});
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',fit);else fit();
setInterval(fit,350);
})();

/* Rahma m15: Hani messages clear of header, hero title clear of back button */
(function(){'use strict';var css='#haniMsgs{padding-top:16px!important;scroll-padding-top:16px!important}#haniPanel>div:first-child{flex:0 0 auto!important}@media(max-width:640px){.quran-hero .q-ar-title{margin-top:16px!important}}';function add(){if(document.getElementById('rahma-m15'))return;var s=document.createElement('style');s.id='rahma-m15';s.textContent=css;(document.head||document.documentElement).appendChild(s)}var was=false;function tick(){add();var p=document.getElementById('haniPanel');var open=!!(p&&p.style.display&&p.style.display!=='none');if(open&&!was){var m=document.getElementById('haniMsgs');if(m)m.scrollTop=0}was=open}add();setInterval(tick,350)})();

/* Rahma m16: hero title clear of button, Hani header/messages no overlap */
(function(){'use strict';var css='#haniPanel{padding:0!important}#haniPanel>*{box-sizing:border-box!important;max-width:100%!important;margin-left:0!important;margin-right:0!important}#haniPanel>div:first-child{padding:12px 16px!important}#haniMsgs{padding:16px!important}@media(max-width:640px){.quran-hero{padding-top:86px!important}.quran-hero .q-ar-title{font-size:2.45rem!important;margin-top:4px!important}.quran-hero>p{font-size:.93rem!important;line-height:1.45!important}}';function add(){if(document.getElementById('rahma-m16'))return;var s=document.createElement('style');s.id='rahma-m16';s.textContent=css;(document.head||document.documentElement).appendChild(s)}function tick(){add();var p=document.getElementById('haniPanel');if(!p||!p.style.display||p.style.display==='none')return;var m=document.getElementById('haniMsgs');if(m&&m.children.length<=1)m.scrollTop=0}add();setInterval(tick,350)})();

/* Rahma m17: hero back button in flow, Quran Majeed title clear below it */
(function(){'use strict';var css='@media(max-width:640px){.quran-hero{padding:18px!important}.quran-hero .q-back{position:static!important;transform:none!important;display:inline-block!important;margin:0 auto 12px!important}.quran-hero .q-ar-title{margin-top:14px!important;line-height:1.55!important}}';function add(){if(document.getElementById('rahma-m17'))return;var s=document.createElement('style');s.id='rahma-m17';s.textContent=css;(document.head||document.documentElement).appendChild(s)}add();setInterval(add,500)})();

/* Rahma m18: m12 hero button/title no overlap */
(function(){'use strict';var css='@media(max-width:640px){.m12-hero,.quran-hero{padding:18px!important}.m12-baaki,.quran-hero .q-back{position:static!important;transform:none!important;display:inline-block!important;margin:0 auto 14px!important}.m12-ar,.quran-hero .q-ar-title{margin-top:16px!important;line-height:1.55!important}}';function add(){if(document.getElementById('rahma-m18'))return;var s=document.createElement('style');s.id='rahma-m18';s.textContent=css;(document.head||document.documentElement).appendChild(s)}add();setInterval(add,500)})();


/* Hani full-website training + greeting rules.
   Rule: 'Wa alaikum assalam' sirf salaam par. Hi/Hello par normal Hi jawab. */
(function(){if(window.__haniTrained)return;window.__haniTrained=1;
var SITE='https://www.theholyquran.site';
var PAGES=[
[['quran','koran','surah','juz','tilawat','recitation'],'Read Quran — Full Quran Reader','/read-quran/','Poora Quran: 114 Surahs, 30 Juz, search, Arabic, Urdu aur English tarjuma, audio. Neeche wala Quran button bhi yahi kholta hai.'],
[['namaz time','prayer time','salah time','fajr','maghrib time','isha time','namaz ka waqt'],'Namaz Times','/namaz-times/','Sheher ke hisaab se Fajr, Dhuhr, Asr, Maghrib, Isha ke auqaat.'],
[['qibla','kaba direction','kaaba'],'Qibla Direction','/qibla-direction/','Apni location se Kaaba ki simt maloom karein.'],
[['dua','duas','duayen','supplication'],'Islamic Duas','/dua/','Rozana ki masnoon duayen Arabic, Roman aur tarjume ke saath.'],
[['tasbeeh','tasbih','zikr counter','dhikr'],'Digital Tasbeeh','/tasbeeh/','SubhanAllah, Alhamdulillah, Allahu Akbar ginne ke liye digital counter.'],
[['daily ayat','ayat of the day','aaj ki ayat'],'Daily Ayat','/daily-ayat/','Har roz ek ayat tarjume ke saath.'],
[['hadith','hadees'],'Hadith','/hadith/','Sahih ahadith parhain.'],
[['99 names','allah ke naam','asma ul husna','names of allah'],'99 Names of Allah','/99-names-of-allah/','Allah Taala ke 99 naam maani ke saath.'],
[['calendar','hijri','islamic date','chand'],'Islamic Calendar','/islamic-calendar/','Hijri tareekh aur Islamic mahine.'],
[['ramadan','roza','sehri','iftar'],'Ramadan','/ramadan/','Ramadan guide, roza, sehri aur iftar ki maloomat.'],
[['audio urdu translation','urdu translation audio','quran audio','audio sunna','audio','sunna','listen quran','qari'],'Quran Audio','/quran-audio/','Quran ki tilawat audio mein sunain.'],
[['bookmark','save ayat','saved'],'Bookmarks','/bookmarks/','Save ki hui ayatein aur pages yahan milte hain.'],
[['search quran','ayat search','lafz search'],'Search Quran','/search/','Quran mein lafz ya ayat search karein.'],
[['tafseer','tafsir'],'Tafseer','/tafseer/','Ayat ki tafseer parhain.'],
[['translation','tarjuma','urdu translation'],'Quran Translation','/translation/','Quran ka Urdu aur English tarjuma.'],
[['zakat','zakaat'],'Zakat Calculator','/zakat/','Apni zakat ka hisaab lagayen.'],
[['reminder','yaad dehani'],'Reminders','/reminders/','Namaz aur zikr ke reminders set karein.'],
[['widget'],'Today Widget','/widget/','Aaj ki ayat aur namaz widget.'],
[['donate','donation','sadaqah','sadqa','charity'],'Donate','/donate/','Rahma ke kaam mein sadaqah aur donation dein.'],
[['namaz ka tarika','namaz method','salah method','namaz parhna'],'Namaz Ka Tarika','/namaz-method/','Namaz parhne ka mukammal tarika step by step.'],
[['wudu','wazu','ablution'],'Wudu Ka Tarika','/namaz-method/','Wudu karne ka sahi tarika.'],
[['article','mazmoon','blog'],'Articles','/articles/','Islami mazameen: sabr, shukr, tawakkul, parents, rizq aur bohat kuch.'],
[['surah yaseen','yaseen','yasin'],'Surah Yaseen','/read-quran/#/surah/36','Surah Yaseen (36) Arabic, Urdu tarjuma aur audio.'],
[['surah al kahf','al kahf','surah kahf','kahf','jumma surah'],'Surah Al-Kahf','/read-quran/#/surah/18','Surah Al-Kahf (18), Jumma ko parhna masnoon hai.'],
[['surah al mulk','al mulk','surah mulk','mulk'],'Surah Al-Mulk','/read-quran/#/surah/67','Surah Al-Mulk (67), raat ko parhna masnoon hai.'],
[['surah ar rahman','ar rahman','surah rahman','rahman'],'Surah Ar-Rahman','/read-quran/#/surah/55','Surah Ar-Rahman (55) tarjume ke saath.'],
[['ayat ul kursi','ayatul kursi','kursi'],'Ayat ul Kursi','/articles/ayatul-kursi-benefits/','Ayat ul Kursi (2:255) fazeelat aur tarjuma.'],
[['privacy'],'Privacy Policy','/privacy-policy/','Website ki privacy policy.'],
[['terms'],'Terms of Use','/terms-of-use/','Website istemal ki sharaait.'],
[['disclaimer'],'Disclaimer','/disclaimer/','Disclaimer page.']
];
function norm(q){return String(q||'').toLowerCase().replace(/[^a-z0-9\u0600-\u06FF ]/g,' ').replace(/\s+/g,' ').trim();}
function localAnswer(raw){
 var q=norm(raw);if(!q)return null;
 if(q.indexOf('assalam')>=0||q.indexOf('asalam')>=0||/(^| )(salam|salaam)( |$)/.test(q)||q.indexOf('السلام')>=0)
  return 'Wa alaikum assalam wa rahmatullahi wa barakatuh! Main Hani hoon. Quran parhna hai, namaz times, dua, tasbeeh ya kisi Surah ke baare mein poochna hai to batayein.';
 if(/^(hi|hii+|hello|hey|hola|good morning|good afternoon|good evening)( there| hani)?$/.test(q))
  return 'Hi! Main Hani hoon, theholyquran.site ki assistant. Main poori website jaanti hoon: Quran reader, Namaz Times, Qibla, Dua, Tasbeeh, Hadith, Zakat aur sab pages. Aap kya parhna ya dhoondna chahte hain?';
 if(/^(shukriya|thanks|thank you|jazak)/.test(q))return 'Bohat shukriya! Allah aap ko jaza-e-khair de. Aur koi madad chahiye to pooch lein.';
 if(/^(bye|allah hafiz|khuda hafiz)/.test(q))return 'Allah Hafiz! Apna khayal rakhein, Quran se rishta mazboot rakhein.';
 if(q.indexOf('dark mode')>=0||q.indexOf('light mode')>=0||q.indexOf('theme')>=0)
  return 'Website light mode mein khulti hai. Dark mode ke liye page ke upar (top) 🌙 Dark button dabayein; wapas light ke liye ☀️ Light button.';
 if((q.indexOf('website')>=0||q.indexOf('site')>=0)&&(q.indexOf('page')>=0||q.indexOf('feature')>=0||q.indexOf('sab')>=0||q.indexOf('all')>=0||q.indexOf('kya')>=0||q.indexOf('menu')>=0))
  return 'theholyquran.site par ye sab hai:\n'+PAGES.map(function(p){return '• '+p[1]+': '+SITE+p[2];}).join('\n');
 if(q.indexOf('hani')>=0&&(q.indexOf('kaun')>=0||q.indexOf('who')>=0||q.indexOf('tum')>=0||q.indexOf('aap')>=0))
  return 'Main Hani hoon, Rahma / theholyquran.site ki assistant. Mujhe poori website ki training hai: Quran (114 Surahs, 30 Juz), Namaz Times, Qibla, Dua, Tasbeeh, Daily Ayat, Hadith, 99 Names, Calendar, Ramadan, Audio, Bookmarks, Search, Tafseer, Translation, Zakat, Reminders, Articles aur Donate. Jo chahiye poochein, main sahi page ka link dungi.';
 var navWords=['page','link','kahan','where','open','kholo','khol','dikhao','show','website','site','button','jana','jao','parhna','parhain','read','calculator','direction','times','about','kaise','kya hai','batao','bata','sunun','sunna','chahiye','fazeelat','benefits','parhun'];
 var wantsNav=navWords.some(function(w){return q.indexOf(w)>=0;})||q.split(' ').length<=3;
 if(!wantsNav)return null;
 var best=null,bestScore=0;
 PAGES.forEach(function(p){p[0].forEach(function(k){if(q.indexOf(k)>=0&&k.length>bestScore){best=p;bestScore=k.length;}});});
 if(best)return best[1]+' — '+best[3]+'\n'+SITE+best[2];
 return null;
}
function addMsg(text,who){
 var box=document.getElementById('haniMsgs');if(!box)return;
 var d=document.createElement('div');
 d.style.cssText='margin:8px 0;padding:11px 13px;border-radius:16px;white-space:pre-wrap;line-height:1.55;'+(who==='user'?'margin-left:36px;background:#0f766e;color:#fff':'margin-right:24px;background:rgba(15,118,110,.12)');
 d.textContent=text;box.appendChild(d);box.scrollTop=box.scrollHeight;
}
function handle(q){
 var a=localAnswer(q);if(!a)return false;
 addMsg(q,'user');addMsg(a,'bot');return true;
}
document.addEventListener('submit',function(e){
 if(!e.target||e.target.id!=='haniForm')return;
 var input=document.getElementById('haniInput');var q=input?input.value.trim():'';
 if(q&&handle(q)){e.preventDefault();e.stopPropagation();if(input)input.value='';}
},true);
document.addEventListener('click',function(e){
 var chip=e.target&&e.target.closest?e.target.closest('.hani-chip'):null;
 if(chip&&chip.dataset.q&&handle(chip.dataset.q)){e.preventDefault();e.stopPropagation();}
},true);
var origAsk=window.haniAsk;
window.haniAsk=function(q){if(handle(q))return;if(origAsk)return origAsk(q);};
window.haniLocalAnswer=localAnswer;
})();

/* Priority: greeting/training answers run before older handlers;
   dark button stays on top (never bottom). */
(function(){function addMsg(text,who){var box=document.getElementById('haniMsgs');if(!box)return;var d=document.createElement('div');d.style.cssText='margin:8px 0;padding:11px 13px;border-radius:16px;white-space:pre-wrap;line-height:1.55;'+(who==='user'?'margin-left:36px;background:#0f766e;color:#fff':'margin-right:24px;background:rgba(15,118,110,.12)');d.textContent=text;box.appendChild(d);box.scrollTop=box.scrollHeight;}
function handle(q){if(!window.haniLocalAnswer)return false;var a=window.haniLocalAnswer(q);if(!a)return false;addMsg(q,'user');addMsg(a,'bot');return true;}
window.addEventListener('submit',function(e){if(!e.target||e.target.id!=='haniForm')return;var input=document.getElementById('haniInput');var q=input?input.value.trim():'';if(q&&handle(q)){e.preventDefault();e.stopPropagation();if(input)input.value='';}},true);
window.addEventListener('click',function(e){var chip=e.target&&e.target.closest?e.target.closest('.hani-chip'):null;if(chip&&chip.dataset.q&&handle(chip.dataset.q)){e.preventDefault();e.stopPropagation();}},true);
function placeThemeBtn(){var b=document.getElementById('themeBtn');if(!b)return;b.style.setProperty('width','auto','important');b.style.setProperty('height','auto','important');b.style.setProperty('flex','0 0 auto','important');b.style.setProperty('font-size','14px','important');b.style.setProperty('padding','9px 13px','important');b.style.setProperty('border-radius','999px','important');
 if(b.closest&&b.closest('header,nav,.topbar')){b.style.setProperty('position','static','important');b.style.setProperty('bottom','auto','important');b.style.setProperty('left','auto','important');}
 else{b.style.setProperty('position','fixed','important');b.style.setProperty('top','12px','important');b.style.setProperty('right','76px','important');b.style.setProperty('bottom','auto','important');b.style.setProperty('left','auto','important');b.style.setProperty('z-index','10000','important');}}
var tries=0;var timer=setInterval(function(){placeThemeBtn();if(++tries>20)clearInterval(timer);},500);
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',placeThemeBtn);else placeThemeBtn();
})();

/* v24: language change (Roman/English/Urdu), overlap + video fixes, SEO tags. */
(function(){
var DICT={
 en:{'Hamare Kaam':'Our Work','Namaz ka Tareeqa':'How to Pray','Quran Majeed':'The Holy Quran','Quran parhna asaan hai':'Reading the Quran is easy','Roz sirf 10 minute parho':'Read only 10 minutes a day','chota goal, bara sukoon':'small goal, great peace','Surah chuno':'Choose a Surah','audio suno':'listen to audio','Urdu ya English tarjuma parho':'read Urdu or English translation','Aaj ke namaz auqaat':'Today prayer times','Quran Parhein':'Read Quran','Namaz':'Prayer','Tasbeeh':'Tasbeeh','Dua':'Dua','Zakat':'Zakat','Hadith':'Hadith','Ramadan':'Ramadan','Hajj & Umrah':'Hajj & Umrah','Islamic Calendar':'Islamic Calendar','Rozana Ayat':'Daily Ayat','About Us':'About Us','Contact':'Contact','Privacy Policy':'Privacy Policy','Terms':'Terms','Home':'Home','Light':'Light','Dark':'Dark','Install App':'Install App','Quick Access':'Quick Access','Quran Parhna Shuru Karein':'Start Reading Quran','Aaj ki Ayat':'Ayat of the Day','Roz sirf 10 minute parho':'Read only 10 minutes daily','Dunya bhar se':'From around the world','Aap ka Sadqah':'Your Sadaqah','Aaj ke Auqaat':'Today Prayer Times','Qibla ki Simt':'Qibla Direction','Online Tasbeeh':'Online Tasbeeh','Tasbeeh Counter':'Tasbeeh Counter','Zakat Calculator':'Zakat Calculator','Duas':'Duas','99 Naam':'99 Names','Hifz Tracker':'Hifz Tracker','Surah List':'Surah List','Para List':'Juz List','Quran Sunain':'Listen Quran','Search karein':'Search','Talaash':'Search','Agla':'Next','Pichla':'Previous','Band Karein':'Close','Menu':'Menu','Read Quran Online Urdu English Translation & Audio':'Read Quran Online with Urdu & English Translation & Audio'},
 ur:{'Hamare Kaam':'ہمارے کام','Namaz ka Tareeqa':'نماز کا طریقہ','Quran Majeed':'قرآن مجید','Quran parhna asaan hai':'قرآن پڑھنا آسان ہے','Roz sirf 10 minute parho':'روز صرف 10 منٹ پڑھیں','chota goal, bara sukoon':'چھوٹا ہدف، بڑا سکون','Surah chuno':'سورت چنیں','audio suno':'آڈیو سنیں','Urdu ya English tarjuma parho':'اردو یا انگریزی ترجمہ پڑھیں','Aaj ke namaz auqaat':'آج کے نماز اوقات','Quran Parhein':'قرآن پڑھیں','Namaz':'نماز','Tasbeeh':'تسبیح','Dua':'دعا','Zakat':'زکوٰۃ','Hadith':'حدیث','Ramadan':'رمضان','Hajj & Umrah':'حج و عمرہ','Islamic Calendar':'اسلامی کیلنڈر','Rozana Ayat':'روزانہ آیت','About Us':'ہمارے بارے میں','Contact':'رابطہ','Privacy Policy':'پرائیویسی پالیسی','Terms':'شرائط','Home':'ہوم','Light':'روشن','Dark':'تاریک','Install App':'ایپ انسٹال کریں','Quick Access':'فوری رسائی','Quran Parhna Shuru Karein':'قرآن پڑھنا شروع کریں','Aaj ki Ayat':'آج کی آیت','Aaj ke Auqaat':'آج کے اوقات','Qibla ki Simt':'قبلہ کی سمت','Online Tasbeeh':'آن لائن تسبیح','Tasbeeh Counter':'تسبیح کاؤنٹر','Zakat Calculator':'زکوٰۃ کیلکولیٹر','Duas':'دعائیں','99 Naam':'99 نام','Surah List':'سورتوں کی فہرست','Para List':'پاروں کی فہرست','Quran Sunain':'قرآن سنیں','Agla':'اگلا','Pichla':'پچھلا','Band Karein':'بند کریں','Menu':'مینیو'}
};
var orig=new WeakMap(),applying=false;window.__rahmaV24=1;
function lang(){try{return localStorage.getItem('rahma-lang')||'roman';}catch(e){return 'roman';}}
function translate(){
 if(applying||!document.body)return;applying=true;
 var l=lang();document.documentElement.lang=(l==='ur'?'ur':l==='en'?'en':'ur-Latn');
 document.documentElement.dir=(l==='ur'?'rtl':'ltr');
 var map=DICT[l]||{};
 var walker=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);
 var nodes=[];while(walker.nextNode())nodes.push(walker.currentNode);
 nodes.forEach(function(n){
  var p=n.parentElement;if(!p||/SCRIPT|STYLE|TEXTAREA/.test(p.tagName))return;
  if(!orig.has(n))orig.set(n,n.nodeValue);
  var raw=orig.get(n),key=raw.trim();
  if(!key)return;
  var nv=(l==='roman'||!map[key])?raw:raw.replace(key,map[key]);if(n.nodeValue!==nv)n.nodeValue=nv;
 });
 applying=false;
}
function css(){
 if(document.getElementById('rahma-v24'))return;
 var s=document.createElement('style');s.id='rahma-v24';
 s.textContent='html,body{overflow-x:hidden!important}body{padding-bottom:112px!important;box-sizing:border-box}header,nav,.topbar{flex-wrap:wrap!important;row-gap:6px!important}#rahmaLang{flex:0 0 auto;max-width:104px;min-height:38px;border-radius:999px;padding:6px 8px;font:600 13px system-ui,sans-serif;cursor:pointer}video,iframe[src*="youtube"],iframe[src*="vimeo"]{display:block;width:100%!important;max-width:100%!important;height:auto!important;aspect-ratio:16/9;object-fit:contain;background:#000;border-radius:14px}.video-wrap,.video-container,[class*="video"]{max-width:100%!important;overflow:hidden}img{max-width:100%}[class*="cookie" i],[id*="cookie" i]{max-width:calc(100vw - 24px)!important;box-sizing:border-box!important;left:12px!important;right:auto!important;bottom:calc(var(--m12-nav,72px) + 12px)!important;z-index:2147483000!important}.hani-fab{transform:scale(.92);transform-origin:bottom right}@media(max-width:640px){#rahmaLang{max-width:88px;font-size:12px;padding:6px 4px}.hani-fab{right:8px!important}}';
 document.head.appendChild(s);
}
function selector(){
 if(document.getElementById('rahmaLang'))return;
 var sel=document.createElement('select');sel.id='rahmaLang';
 sel.setAttribute('aria-label','Language / Zuban / زبان');
 sel.innerHTML='<option value="roman">Roman</option><option value="en">English</option><option value="ur">اردو</option>';
 sel.value=lang();
 sel.onchange=function(){try{localStorage.setItem('rahma-lang',sel.value);}catch(e){}translate();};
 var theme=null;document.querySelectorAll('button,a').forEach(function(b){if(!theme&&/Install App/.test(b.textContent||''))theme=b;});theme=theme||document.getElementById('themeBtn');
 if(theme&&theme.parentNode){theme.parentNode.insertBefore(sel,theme);}
 else{sel.style.cssText='position:fixed;top:12px;left:12px;z-index:2147483647';document.body.appendChild(sel);}
}
function fixOffline(){
 var els=document.querySelectorAll('body *');
 for(var i=0;i<els.length;i++){
  var el=els[i];
  if(/You are offline/i.test(el.textContent||'')&&(el.textContent||'').trim().length<140){
   var box=el.closest('div,section,aside')||el;if((box.textContent||'').trim().length>140)box=el;
   if(navigator.onLine){box.style.setProperty('display','none','important');}
   else{box.style.setProperty('position','static','important');box.style.setProperty('width','100%','important');box.style.setProperty('box-sizing','border-box','important');box.style.setProperty('text-align','center','important');}
  }
 }
}
function fixFab(){
 var fab=document.querySelector('.hani-fab');if(!fab)return;
 var extra=0,els=document.querySelectorAll('body *');
 for(var i=0;i<els.length;i++){
  var t=(els[i].textContent||'');
  if(els[i].children.length<8&&/Accept|Decline/.test(t)&&/cookies/i.test(t)){
   var r=els[i].getBoundingClientRect();
   if(r.height>40&&r.height<320)extra=Math.max(extra,r.height+16);
  }
 }
 fab.style.setProperty('bottom','calc(var(--m12-nav,72px) + 12px + '+extra+'px)','important');
}
function seo(){
 function meta(name,content){var m=document.querySelector('meta[name="'+name+'"]');if(!m){m=document.createElement('meta');m.name=name;document.head.appendChild(m);}m.content=content;}
 meta('keywords','read quran online, quran urdu translation, quran english translation, quran audio, surah yasin, ayatul kursi, namaz timings, qibla direction, online tasbeeh, zakat calculator, daily ayat, dua, hadith, ramadan, hajj umrah guide');
 meta('robots','index,follow,max-image-preview:large,max-snippet:-1');
 if(!document.querySelector('link[rel="canonical"]')){var c=document.createElement('link');c.rel='canonical';c.href='https://www.theholyquran.site/';document.head.appendChild(c);}
 [['en','https://www.theholyquran.site/'],['ur','https://www.theholyquran.site/'],['x-default','https://www.theholyquran.site/']].forEach(function(p){if(!document.querySelector('link[hreflang="'+p[0]+'"]')){var a=document.createElement('link');a.rel='alternate';a.hreflang=p[0];a.href=p[1];document.head.appendChild(a);}});
}
function run(){css();selector();fixOffline();fixFab();seo();translate();}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',run);else run();
window.addEventListener('online',fixOffline);
window.addEventListener('offline',fixOffline);
window.addEventListener('hashchange',function(){setTimeout(run,350);});
setInterval(function(){fixOffline();fixFab();if(!document.getElementById('rahmaLang'))selector();},1500);
var mo=new MutationObserver(function(){if(!applying)setTimeout(translate,250);});
if(document.body)mo.observe(document.body,{childList:true,subtree:true});
})();
/* v25 bootstrap: language change, overlap/video fix. Runs first, guarded. */
(function(){try{
if(window.__rahmaV25)return;window.__rahmaV25=1;
var D={en:{'Quran Parhein':'Read Quran','Namaz':'Prayer','Tasbeeh':'Tasbeeh','Dua':'Dua','Zakat':'Zakat','Hadith':'Hadith','Ramadan':'Ramadan','Rozana Ayat':'Daily Ayat','About Us':'About Us','Contact':'Contact','Home':'Home','Light':'Light','Dark':'Dark','Install App':'Install App','Quick Access':'Quick Access','Quran Parhna Shuru Karein':'Start Reading Quran','Aaj ki Ayat':'Ayat of the Day','Aaj ke Auqaat':'Today Prayer Times','Qibla ki Simt':'Qibla Direction','Online Tasbeeh':'Online Tasbeeh','Tasbeeh Counter':'Tasbeeh Counter','Zakat Calculator':'Zakat Calculator','Duas':'Duas','99 Naam':'99 Names','Surah List':'Surah List','Para List':'Juz List','Quran Sunain':'Listen Quran','Agla':'Next','Pichla':'Previous'},ur:{'Hamare Kaam':'ہمارے کام','Namaz ka Tareeqa':'نماز کا طریقہ','Quran Majeed':'قرآن مجید','Quran parhna asaan hai':'قرآن پڑھنا آسان ہے','Roz sirf 10 minute parho':'روز صرف 10 منٹ پڑھیں','chota goal, bara sukoon':'چھوٹا ہدف، بڑا سکون','Surah chuno':'سورت چنیں','audio suno':'آڈیو سنیں','Urdu ya English tarjuma parho':'اردو یا انگریزی ترجمہ پڑھیں','Aaj ke namaz auqaat':'آج کے نماز اوقات','Quran Parhein':'قرآن پڑھیں','Namaz':'نماز','Tasbeeh':'تسبیح','Dua':'دعا','Zakat':'زکوٰۃ','Hadith':'حدیث','Ramadan':'رمضان','Rozana Ayat':'روزانہ آیت','About Us':'ہمارے بارے میں','Contact':'رابطہ','Home':'ہوم','Light':'روشن','Dark':'تاریک','Install App':'ایپ انسٹال کریں','Quick Access':'فوری رسائی','Quran Parhna Shuru Karein':'قرآن پڑھنا شروع کریں','Aaj ki Ayat':'آج کی آیت','Aaj ke Auqaat':'آج کے اوقات','Qibla ki Simt':'قبلہ کی سمت','Online Tasbeeh':'آن لائن تسبیح','Tasbeeh Counter':'تسبیح کاؤنٹر','Zakat Calculator':'زکوٰۃ کیلکولیٹر','Duas':'دعائیں','99 Naam':'99 نام','Surah List':'سورتوں کی فہرست','Para List':'پاروں کی فہرست','Quran Sunain':'قرآن سنیں','Agla':'اگلا','Pichla':'پچھلا'}};
var orig=new WeakMap(),busy=false;
function L(){try{return localStorage.getItem('rahma-lang')||'roman';}catch(e){return 'roman';}}
function tr(){try{if(window.__rahmaV24||busy||!document.body)return;busy=true;var l=L(),m=D[l]||{};document.documentElement.lang=l==='ur'?'ur':l==='en'?'en':'ur-Latn';document.documentElement.dir=l==='ur'?'rtl':'ltr';var w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT),ns=[];while(w.nextNode())ns.push(w.currentNode);ns.forEach(function(n){var p=n.parentElement;if(!p||/SCRIPT|STYLE|TEXTAREA|OPTION/.test(p.tagName))return;if(!orig.has(n))orig.set(n,n.nodeValue);var raw=orig.get(n),k=raw.trim();if(!k)return;var nv=(l==='roman'||!m[k])?raw:raw.replace(k,m[k]);if(n.nodeValue!==nv)n.nodeValue=nv;});}catch(e){}busy=false;}
function css(){try{if(document.getElementById('rahma-v25'))return;var s=document.createElement('style');s.id='rahma-v25';s.textContent='html,body{overflow-x:hidden!important}body{padding-bottom:112px!important}header,nav{flex-wrap:wrap!important;row-gap:6px!important}#rahmaLang{flex:0 0 auto;max-width:110px;min-height:38px;border-radius:999px;padding:6px 8px;font:600 13px system-ui,sans-serif;cursor:pointer;background:#fff;color:#064e3b;border:1px solid #0f766e}video,iframe[src*="youtube"],iframe[src*="vimeo"]{display:block;width:100%!important;max-width:100%!important;height:auto!important;aspect-ratio:16/9;object-fit:contain;background:#000;border-radius:14px}[class*="video"]{max-width:100%!important}img{max-width:100%}[class*="cookie" i],[id*="cookie" i]{max-width:calc(100vw - 24px)!important;box-sizing:border-box!important;left:12px!important;right:auto!important;bottom:calc(var(--m12-nav,72px) + 12px)!important;z-index:2147483000!important}@media(max-width:640px){#rahmaLang{max-width:88px;font-size:12px}.hani-fab{right:8px!important;transform:scale(.92);transform-origin:bottom right}}';document.head.appendChild(s);}catch(e){}}
function sel(){try{if(document.getElementById('rahmaLang')||!document.body)return;var s=document.createElement('select');s.id='rahmaLang';s.setAttribute('aria-label','Language');s.innerHTML='<option value="roman">Roman</option><option value="en">English</option><option value="ur">اردو</option>';s.value=L();s.onchange=function(){try{localStorage.setItem('rahma-lang',s.value);}catch(e){}tr();};var anchor=null,btns=document.querySelectorAll('button,a');for(var i=0;i<btns.length;i++){if(/Install App/.test(btns[i].textContent||'')){anchor=btns[i];break;}}anchor=anchor||document.getElementById('themeBtn');if(anchor&&anchor.parentNode)anchor.parentNode.insertBefore(s,anchor);else{var h=document.querySelector('header');if(h)h.appendChild(s);else{s.style.cssText='position:fixed;top:12px;left:12px;z-index:2147483647';document.body.appendChild(s);}}}catch(e){}}
function off(){try{var els=document.querySelectorAll('body *');for(var i=0;i<els.length;i++){var t=(els[i].textContent||'').trim();if(/You are offline/i.test(t)&&t.length<140){if(navigator.onLine)els[i].style.setProperty('display','none','important');else{els[i].style.setProperty('position','static','important');els[i].style.setProperty('width','100%','important');els[i].style.setProperty('box-sizing','border-box','important');}}}}catch(e){}}
function fab(){try{var f=document.querySelector('.hani-fab');if(!f)return;var extra=0,els=document.querySelectorAll('body *');for(var i=0;i<els.length;i++){var t=els[i].textContent||'';if(els[i].children.length<8&&/Accept|Decline/.test(t)&&/cookies/i.test(t)){var r=els[i].getBoundingClientRect();if(r.height>40&&r.height<320)extra=Math.max(extra,r.height+16);}}f.style.setProperty('bottom','calc(var(--m12-nav,72px) + 12px + '+extra+'px)','important');}catch(e){}}
function seo(){try{var m=document.querySelector('meta[name="keywords"]');if(!m){m=document.createElement('meta');m.name='keywords';document.head.appendChild(m);}m.content='read quran online, quran urdu translation, quran english translation, quran audio, surah yasin, ayatul kursi, namaz timings, qibla direction, online tasbeeh, zakat calculator, daily ayat, dua, hadith, ramadan, hajj umrah guide';var r=document.querySelector('meta[name="robots"]');if(!r){r=document.createElement('meta');r.name='robots';document.head.appendChild(r);}r.content='index,follow,max-image-preview:large,max-snippet:-1';}catch(e){}}
function run(){css();sel();off();fab();seo();tr();}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',run);else run();
window.addEventListener('online',off);window.addEventListener('hashchange',function(){setTimeout(run,350);});
setInterval(function(){sel();off();fab();},1500);
try{var mo=new MutationObserver(function(){if(!busy)setTimeout(tr,250);});if(document.body)mo.observe(document.body,{childList:true,subtree:true});else document.addEventListener('DOMContentLoaded',function(){mo.observe(document.body,{childList:true,subtree:true});});}catch(e){}
}catch(e){}})();
/* v26: English first; cookie in chosen language, Accept only; more languages. */
(function(){try{
if(window.__rahmaV26)return;window.__rahmaV26=1;
var LANGS=[['en','English'],['roman','Roman Urdu'],['ur','اردو'],['ar','العربية'],['hi','हिन्दी'],['bn','বাংলা'],['tr','Türkçe'],['id','Bahasa Indonesia'],['ms','Bahasa Melayu'],['fr','Français'],['es','Español'],['de','Deutsch'],['ps','پښتو'],['fa','فارسی'],['zh','中文'],['ru','Русский'],['pt','Português'],['it','Italiano'],['nl','Nederlands'],['ja','日本語'],['ko','한국어'],['sw','Kiswahili'],['ha','Hausa'],['yo','Yorùbá'],['si','සිංහල'],['ta','தமிழ்'],['te','తెలుగు'],['ml','മലയാളം'],['kn','ಕನ್ನಡ'],['mr','मराठी'],['pa','ਪੰਜਾਬੀ'],['ne','नेपाली'],['am','አማርኛ'],['so','Soomaali'],['uz',"O'zbek"],['az','Azərbaycan'],['kk','Қазақша'],['ky','Кыргызча'],['tg','Тоҷикӣ'],['sq','Shqip'],['bs','Bosanski'],['uk','Українська'],['pl','Polski'],['sv','Svenska'],['th','ไทย'],['vi','Tiếng Việt'],['fil','Filipino'],['my','မြန်မာ'],['km','ខ្មែរ'],['el','Ελληνικά'],['ro','Română'],['hu','Magyar'],['cs','Čeština'],['he','עברית'],['hy','Հայերեն'],['ka','ქართული'],['mn','Монгол'],['gu','ગુજરાતી'],['as','অসমীয়া'],['or','ଓଡ଼ିଆ'],['jv','Basa Jawa'],['su','Basa Sunda']];
var RTL={ur:1,ar:1,ps:1,fa:1,he:1};
var lang=null;try{lang=localStorage.getItem('rahma-lang-v26');}catch(e){}
if(!lang){lang='en';try{localStorage.setItem('rahma-lang-v26','en');localStorage.setItem('rahma-lang','en');}catch(e){}}
try{localStorage.setItem('rahma-lang',lang);}catch(e){}
document.addEventListener('change',function(ev){var t=ev.target;if(t&&t.tagName==='SELECT'&&t.value){for(var i=0;i<LANGS.length;i++){if(LANGS[i][0]===t.value){try{localStorage.setItem('rahma-lang-v26',t.value);localStorage.setItem('rahma-lang',t.value);}catch(e){}break;}}}},true);
var KEYS=['Surah ki fehrist','Audio sunain','Rozana ki duain','Aaj ki Ayat','Sadaqah dein','Quran parhna asaan hai','Abhi parhain','Tafseer parhain','Surah dhoondain','Aaj ka hadaf','Jari rakhain','Hamara mission','Campaigns dekhain','Zakat hisaab karain','Hissa lain','Mazeed parhain','Search','Bookmarks','Home','Prayer','Reminders','Install App','Light','Namaz','Yaad dahani','App install karain'];
var CORE={
en:['List of Surahs','Listen to audio','Daily duas','Verse of the Day','Give Sadaqah','Reading the Quran is easy','Read now','Read commentary','Find a Surah','Goal for today','Continue','Our mission','See campaigns','Calculate Zakat','Take part','Read more','Search','Bookmarks','Home','Prayer','Reminders','Install App','Light','Prayer','Reminders','Install the app'],
ur:['سورتوں کی فہرست','آڈیو سنیں','روزانہ کی دعائیں','آج کی آیت','صدقہ دیں','قرآن پڑھنا آسان ہے','ابھی پڑھیں','تفسیر پڑھیں','سورہ تلاش کریں','آج کا ہدف','جاری رکھیں','ہمارا مشن','مہمات دیکھیں','زکوٰۃ کا حساب کریں','حصہ لیں','مزید پڑھیں','تلاش','بک مارکس','ہوم','نماز','یاد دہانی','ایپ انسٹال کریں','روشنی','نماز','یاد دہانی','ایپ انسٹال کریں'],
ar:['قائمة السور','استمع إلى الصوت','أدعية يومية','آية اليوم','تصدق','قراءة القرآن سهلة','اقرأ الآن','اقرأ التفسير','ابحث عن سورة','هدف اليوم','تابع','رسالتنا','شاهد الحملات','احسب الزكاة','شارك','اقرأ المزيد','بحث','العلامات','الرئيسية','الصلاة','التذكيرات','تثبيت التطبيق','فاتح','الصلاة','التذكيرات','ثبت التطبيق'],
hi:['सूरहों की सूची','ऑडियो सुनें','रोज़ की दुआएं','आज की आयत','सदक़ा दें','कुरआन पढ़ना आसान है','अभी पढ़ें','तफ़सीर पढ़ें','सूरह खोजें','आज का लक्ष्य','जारी रखें','हमारा मिशन','अभियान देखें','ज़कात की गणना करें','भाग लें','और पढ़ें','खोजें','बुकमार्क','होम','नमाज़','याद दिलाना','ऐप इंस्टॉल करें','हल्का','नमाज़','याद दिलाना','ऐप इंस्टॉल करें'],
bn:['সূরার তালিকা','অডিও শুনুন','প্রতিদিনের দোয়া','আজকের আয়াত','সদকা দিন','কুরআন পড়া সহজ','এখন পড়ুন','তাফসীর পড়ুন','সূরা খুঁজুন','আজকের লক্ষ্য','চালিয়ে যান','আমাদের লক্ষ্য','ক্যাম্পেইন দেখুন','যাকাত হিসাব করুন','অংশ নিন','আরও পড়ুন','খুঁজুন','বুকমার্ক','হোম','নামাজ','স্মরণিকা','অ্যাপ ইনস্টল করুন','হালকা','নামাজ','স্মরণিকা','অ্যাপ ইনস্টল করুন'],
tr:['Sure listesi','Ses dinle','Günlük dualar','Günün ayeti','Sadaka ver','Kuran okumak kolaydır','Şimdi oku','Tefsir oku','Sure bul','Bugünün hedefi','Devam et','Misyonumuz','Kampanyaları gör','Zekatı hesapla','Katıl','Daha fazla oku','Ara','Yer imleri','Ana sayfa','Namaz','Hatırlatıcılar','Uygulamayı kur','Açık','Namaz','Hatırlatıcılar','Uygulamayı kur'],
id:['Daftar Surah','Dengarkan audio','Doa harian','Ayat Hari Ini','Beri Sedekah','Membaca Al-Quran itu mudah','Baca sekarang','Baca tafsir','Cari Surah','Target hari ini','Lanjutkan','Misi kami','Lihat kampanye','Hitung Zakat','Ikut serta','Baca selengkapnya','Cari','Markah','Beranda','Salat','Pengingat','Pasang Aplikasi','Terang','Salat','Pengingat','Pasang aplikasi'],
fr:['Liste des sourates','Écouter audio','Invocations quotidiennes','Verset du jour','Donner la Sadaqah','Lire le Coran est facile','Lire maintenant','Lire le commentaire','Trouver une sourate','Objectif du jour','Continuer','Notre mission','Voir les campagnes','Calculer la Zakat','Participer','Lire plus','Rechercher','Signets','Accueil','Prière','Rappels',"Installer l'application",'Clair','Prière','Rappels',"Installer l'application"],
es:['Lista de suras','Escuchar audio','Duas diarias','Versículo del día','Dar Sadaqah','Leer el Corán es fácil','Leer ahora','Leer comentario','Buscar una sura','Meta de hoy','Continuar','Nuestra misión','Ver campañas','Calcular el Zakat','Participar','Leer más','Buscar','Marcadores','Inicio','Oración','Recordatorios','Instalar aplicación','Claro','Oración','Recordatorios','Instalar la aplicación'],
de:['Liste der Suren','Audio anhören','Tägliche Duas','Vers des Tages','Sadaqah geben','Den Koran zu lesen ist einfach','Jetzt lesen','Kommentar lesen','Sure finden','Ziel für heute','Weiter','Unsere Mission','Kampagnen ansehen','Zakat berechnen','Mitmachen','Mehr lesen','Suchen','Lesezeichen','Start','Gebet','Erinnerungen','App installieren','Hell','Gebet','Erinnerungen','App installieren'],
ps:['د سورتونو لړلیک','غږ واورئ','ورځنۍ دعاګانې','د نن ورځې آیت','صدقه ورکړئ','د قرآن لوستل اسانه دي','اوس ولولئ','تفسیر ولولئ','سورت ومومئ','د نن هدف','دوام ورکړئ','زموږ ماموریت','کمپاینونه وګورئ','زکات حساب کړئ','برخه واخلئ','نور ولولئ','لټون','نښې','کور','لمونځ','یادونې','اپ نصب کړئ','روښانه','لمونځ','یادونې','اپ نصب کړئ'],
fa:['فهرست سوره‌ها','گوش دادن به صوت','دعاهای روزانه','آیه امروز','صدقه بدهید','خواندن قرآن آسان است','اکنون بخوانید','تفسیر بخوانید','سوره را پیدا کنید','هدف امروز','ادامه دهید','مأموریت ما','کمپین‌ها را ببینید','زکات را حساب کنید','شرکت کنید','بیشتر بخوانید','جستجو','نشانک‌ها','خانه','نماز','یادآوری‌ها','نصب برنامه','روشن','نماز','یادآوری‌ها','برنامه را نصب کنید'],
zh:['章节列表','收听音频','每日祈祷','今日经文','施舍','阅读古兰经很容易','现在阅读','阅读注释','查找章节','今日目标','继续','我们的使命','查看活动','计算天课','参与','阅读更多','搜索','书签','主页','祈祷','提醒','安装应用','浅色','祈祷','提醒','安装应用'],
ru:['Список сур','Слушать аудио','Ежедневные дуа','Аят дня','Дать садака','Читать Коран легко','Читать сейчас','Читать толкование','Найти суру','Цель на сегодня','Продолжить','Наша миссия','Смотреть кампании','Рассчитать закят','Участвовать','Читать далее','Поиск','Закладки','Главная','Молитва','Напоминания','Установить приложение','Светлая','Молитва','Напоминания','Установить приложение']};
var EN=[['Roz sirf','Just'],['parho - chota goal, rozana.','a day - a small daily goal.'],['Surah ya ayat search karein - maslan Kahf, 2:255','Search a Surah or verse - e.g. Kahf, 2:255'],['parhain — aur','read it — and help'],['masjido','masjids'],['zaruratmandon','the needy'],['ki madad karain.',''],['madad karain.',''],['madad karain','help'],[' ki ',' '],['chota','small'],['sirf','only'],['parho','read'],['Har roz, har jagah — Urdu tarjume, audio aur tafseer ke saath.','Every day, everywhere — with Urdu translation, audio and commentary.'],['Jahan chhoda tha, wahin se aage parhain','Continue reading where you left off'],['Quran Pak dein — neeche dekhein','Gift a Quran — see below'],['Surah, number ya lafz likhain','Type a Surah name, number or word'],['Namaz ka waqt','Prayer time'],['Agli namaz','Next prayer'],['Har ghar tak Quran','The Quran to every home'],['Quran Pak hadiya karain','Gift a copy of the Quran'],['Assalamu alaikum, main Hani hoon','Assalamu alaikum, I am Hani'],['kuch bhi poochain','ask me anything'],['is website ke baare mein','about this website'],['Mazeed jaanain','Learn more'],['Shukriya','Thank you'],['Khush aamdeed','Welcome'],['parhne ki jagah','reading position'],['aapki zaban','your language'],['Theek hai','Accept']];
var WORDS={imdad:'support',madraso:'madrasas',bachon:'children',taleem:'education',paani:'water',saaf:'clean',khana:'food',ilaj:'treatment',yateemon:'orphans',kafalat:'sponsorship',atiya:'donation',haqdaar:'deserving',haqdaaron:'deserving people',asli:'real',pohanchta:'reaches',pohanchate:'deliver',karte:'do',karta:'does',jaari:'ongoing',parhain:'read',parhna:'reading',sunain:'listen',dekhain:'see',karain:'do',aap:'you',aapki:'your',aapko:'you',ke:'of',ki:'of',ka:'of',liye:'for',aur:'and',hai:'is',hain:'are',mein:'in',se:'from',tak:'to',bhi:'also',nahi:'not',rozana:'daily',aaj:'today',kal:'tomorrow',namaz:'prayer',duain:'duas',tarjuma:'translation',tarjume:'translation',tafseer:'commentary',lafz:'word',dhoondain:'search',fehrist:'list',hissa:'part',lain:'take',dein:'give',madad:'help',ghar:'home',log:'people',bachay:'children',muft:'free',asaan:'easy',behtar:'better',zaban:'language',waqt:'time',jagah:'place',yaad:'remember',rakhain:'keep',har:'every',roz:'day',jahan:'where',wahin:'there',aage:'ahead',neeche:'below',upar:'above',pehle:'first',baad:'after',saath:'with',bina:'without',kuch:'something',sab:'all',yeh:'this',woh:'that',hamara:'our',hamari:'our',hum:'we',mera:'my',meri:'my'};
var COOKIE={
en:['We and our partners (such as Google AdSense) use cookies to help the website work better and to show you relevant ads. Please read our Privacy Policy for details.','Accept','Decline','Privacy Policy'],
roman:['Hum aur hamare partners (maslan Google AdSense) cookies use karte hain taake website behtar chale aur aap ko munasib ads dikhaye ja sakein. Tafseel ke liye Privacy Policy parhain.','Accept','Decline','Privacy Policy'],
ur:['ہم اور ہمارے شراکت دار (مثلاً Google AdSense) کوکیز استعمال کرتے ہیں تاکہ ویب سائٹ بہتر چلے اور آپ کو مناسب اشتہارات دکھائے جا سکیں۔ تفصیل کے لیے ہماری پرائیویسی پالیسی پڑھیں۔','قبول کریں','انکار کریں','پرائیویسی پالیسی'],
ar:['نستخدم نحن وشركاؤنا (مثل Google AdSense) ملفات تعريف الارتباط لتحسين عمل الموقع وعرض إعلانات مناسبة لك. يرجى قراءة سياسة الخصوصية لمزيد من التفاصيل.','قبول','رفض','سياسة الخصوصية'],
hi:['हम और हमारे साझेदार (जैसे Google AdSense) वेबसाइट को बेहतर चलाने और आपको उपयुक्त विज्ञापन दिखाने के लिए कुकीज़ का उपयोग करते हैं। विवरण के लिए हमारी गोपनीयता नीति पढ़ें।','स्वीकार करें','अस्वीकार करें','गोपनीयता नीति'],
bn:['আমরা এবং আমাদের অংশীদাররা (যেমন Google AdSense) ওয়েবসাইটটি আরও ভালোভাবে চালাতে এবং আপনাকে প্রাসঙ্গিক বিজ্ঞাপন দেখাতে কুকিজ ব্যবহার করি। বিস্তারিত জানতে আমাদের গোপনীয়তা নীতি পড়ুন।','গ্রহণ করুন','প্রত্যাখ্যান করুন','গোপনীয়তা নীতি'],
tr:['Biz ve ortaklarımız (örneğin Google AdSense), web sitesinin daha iyi çalışması ve size uygun reklamlar göstermek için çerezler kullanırız. Ayrıntılar için Gizlilik Politikamızı okuyun.','Kabul et','Reddet','Gizlilik Politikası'],
id:['Kami dan mitra kami (seperti Google AdSense) menggunakan cookie agar situs web bekerja lebih baik dan menampilkan iklan yang relevan untuk Anda. Baca Kebijakan Privasi kami untuk detailnya.','Terima','Tolak','Kebijakan Privasi'],
ms:['Kami dan rakan kongsi kami (seperti Google AdSense) menggunakan kuki untuk membantu laman web berfungsi dengan lebih baik dan menunjukkan iklan yang berkaitan kepada anda. Sila baca Dasar Privasi kami untuk butiran.','Terima','Tolak','Dasar Privasi'],
fr:["Nous et nos partenaires (comme Google AdSense) utilisons des cookies pour améliorer le fonctionnement du site et vous montrer des publicités pertinentes. Veuillez lire notre Politique de confidentialité pour plus de détails.",'Accepter','Refuser','Politique de confidentialité'],
es:['Nosotros y nuestros socios (como Google AdSense) usamos cookies para que el sitio web funcione mejor y mostrarle anuncios relevantes. Lea nuestra Política de privacidad para más detalles.','Aceptar','Rechazar','Política de privacidad'],
de:['Wir und unsere Partner (wie Google AdSense) verwenden Cookies, damit die Website besser funktioniert und um Ihnen passende Werbung zu zeigen. Bitte lesen Sie unsere Datenschutzerklärung für Details.','Akzeptieren','Ablehnen','Datenschutzerklärung'],
ps:['موږ او زموږ شریکان (لکه Google AdSense) کوکیز کاروو ترڅو ویب پاڼه ښه کار وکړي او تاسو ته مناسب اعلانونه وښيي. د جزیاتو لپاره زموږ د محرمیت تګلاره ولولئ.','منل','ردول','د محرمیت تګلاره'],
fa:['ما و شرکای ما (مانند Google AdSense) از کوکی‌ها استفاده می‌کنیم تا وب‌سایت بهتر کار کند و تبلیغات مرتبط به شما نشان داده شود. برای جزئیات، سیاست حریم خصوصی ما را بخوانید.','پذیرفتن','رد کردن','سیاست حریم خصوصی'],
zh:['我们和我们的合作伙伴（例如 Google AdSense）使用 Cookie，以帮助网站更好地运行并向您展示相关广告。详情请阅读我们的隐私政策。','接受','拒绝','隐私政策'],
ru:['Мы и наши партнёры (например, Google AdSense) используем файлы cookie, чтобы сайт работал лучше и показывал вам подходящую рекламу. Подробности читайте в нашей Политике конфиденциальности.','Принять','Отклонить','Политика конфиденциальности'],
pt:['Nós e nossos parceiros (como o Google AdSense) usamos cookies para que o site funcione melhor e para mostrar anúncios relevantes. Leia nossa Política de Privacidade para mais detalhes.','Aceitar','Recusar','Política de Privacidade'],
it:['Noi e i nostri partner (come Google AdSense) usiamo i cookie per far funzionare meglio il sito e mostrarti annunci pertinenti. Leggi la nostra Informativa sulla privacy per i dettagli.','Accetta','Rifiuta','Informativa sulla privacy'],
nl:['Wij en onze partners (zoals Google AdSense) gebruiken cookies om de website beter te laten werken en u relevante advertenties te tonen. Lees ons Privacybeleid voor details.','Accepteren','Weigeren','Privacybeleid'],
ja:['当社とパートナー（Google AdSenseなど）は、ウェブサイトをより良く機能させ、関連する広告を表示するためにCookieを使用します。詳細はプライバシーポリシーをお読みください。','同意する','拒否する','プライバシーポリシー'],
ko:['저희와 파트너(예: Google AdSense)는 웹사이트가 더 잘 작동하고 관련 광고를 표시하기 위해 쿠키를 사용합니다. 자세한 내용은 개인정보처리방침을 읽어 주세요.','수락','거부','개인정보처리방침'],
sw:['Sisi na washirika wetu (kama Google AdSense) tunatumia vidakuzi kusaidia tovuti kufanya kazi vizuri na kukuonyesha matangazo yanayokufaa. Tafadhali soma Sera yetu ya Faragha kwa maelezo.','Kubali','Kataa','Sera ya Faragha'],
ha:['Mu da abokan hulɗarmu (kamar Google AdSense) muna amfani da kukis don taimakawa gidan yanar gizon ya yi aiki da kyau da nuna muku tallace-tallace masu dacewa. Da fatan za a karanta Manufar Sirrinmu don cikakkun bayanai.','Karɓa','Ƙi','Manufar Sirri'],
yo:['Àwa àti àwọn alábàáṣiṣẹ́ wa (bíi Google AdSense) ń lo cookies láti ran ojú-òpó wẹ́ẹ̀bù lọ́wọ́ láti ṣiṣẹ́ dáadáa àti láti fi ìpolówó tó yẹ hàn ọ́. Jọ̀wọ́ ka Ìlànà Ìpamọ́ wa fún ẹ̀kúnrẹ́rẹ́.','Gbà','Kọ̀','Ìlànà Ìpamọ́'],
si:['අපි සහ අපගේ හවුල්කරුවන් (Google AdSense වැනි) වෙබ් අඩවිය වඩා හොඳින් ක්‍රියා කිරීමට සහ ඔබට අදාළ දැන්වීම් පෙන්වීමට කුකීස් භාවිතා කරමු. විස්තර සඳහා අපගේ රහස්‍යතා ප්‍රතිපත්තිය කියවන්න.','පිළිගන්න','ප්‍රතික්ෂේප කරන්න','රහස්‍යතා ප්‍රතිපත්තිය'],
ta:['நாங்களும் எங்கள் பங்குதாரர்களும் (Google AdSense போன்றவை) இணையதளம் சிறப்பாகச் செயல்படவும் உங்களுக்குப் பொருத்தமான விளம்பரங்களைக் காட்டவும் குக்கீகளைப் பயன்படுத்துகிறோம். விவரங்களுக்கு எங்கள் தனியுரிமைக் கொள்கையைப் படியுங்கள்.','ஏற்கவும்','மறுக்கவும்','தனியுரிமைக் கொள்கை'],
te:['మేము మరియు మా భాగస్వాములు (Google AdSense వంటివి) వెబ్‌సైట్ మెరుగ్గా పనిచేయడానికి మరియు మీకు సంబంధిత ప్రకటనలను చూపించడానికి కుకీలను ఉపయోగిస్తాము. వివరాల కోసం మా గోప్యతా విధానాన్ని చదవండి.','అంగీకరించండి','తిరస్కరించండి','గోప్యతా విధానం'],
ml:['ഞങ്ങളും ഞങ്ങളുടെ പങ്കാളികളും (Google AdSense പോലുള്ളവ) വെബ്‌സൈറ്റ് നന്നായി പ്രവർത്തിക്കാനും നിങ്ങൾക്ക് പ്രസക്തമായ പരസ്യങ്ങൾ കാണിക്കാനും കുക്കികൾ ഉപയോഗിക്കുന്നു. വിശദാംശങ്ങൾക്ക് ഞങ്ങളുടെ സ്വകാര്യതാ നയം വായിക്കുക.','സ്വീകരിക്കുക','നിരസിക്കുക','സ്വകാര്യതാ നയം'],
kn:['ನಾವು ಮತ್ತು ನಮ್ಮ ಪಾಲುದಾರರು (Google AdSense ನಂತಹವರು) ವೆಬ್‌ಸೈಟ್ ಉತ್ತಮವಾಗಿ ಕಾರ್ಯನಿರ್ವಹಿಸಲು ಮತ್ತು ನಿಮಗೆ ಸಂಬಂಧಿತ ಜಾಹೀರಾತುಗಳನ್ನು ತೋರಿಸಲು ಕುಕೀಗಳನ್ನು ಬಳಸುತ್ತೇವೆ. ವಿವರಗಳಿಗಾಗಿ ನಮ್ಮ ಗೌಪ್ಯತಾ ನೀತಿಯನ್ನು ಓದಿ.','ಸ್ವೀಕರಿಸಿ','ತಿರಸ್ಕರಿಸಿ','ಗೌಪ್ಯತಾ ನೀತಿ'],
mr:['आम्ही आणि आमचे भागीदार (जसे की Google AdSense) वेबसाइट अधिक चांगली चालावी आणि तुम्हाला संबंधित जाहिराती दाखवण्यासाठी कुकीज वापरतो. तपशीलांसाठी आमचे गोपनीयता धोरण वाचा.','स्वीकारा','नकारा','गोपनीयता धोरण'],
pa:['ਅਸੀਂ ਅਤੇ ਸਾਡੇ ਸਾਂਝੇਦਾਰ (ਜਿਵੇਂ Google AdSense) ਵੈੱਬਸਾਈਟ ਨੂੰ ਬਿਹਤਰ ਢੰਗ ਨਾਲ ਚਲਾਉਣ ਅਤੇ ਤੁਹਾਨੂੰ ਢੁਕਵੇਂ ਇਸ਼ਤਿਹਾਰ ਦਿਖਾਉਣ ਲਈ ਕੂਕੀਜ਼ ਦੀ ਵਰਤੋਂ ਕਰਦੇ ਹਾਂ। ਵੇਰਵਿਆਂ ਲਈ ਸਾਡੀ ਗੋਪਨੀਯਤਾ ਨੀਤੀ ਪੜ੍ਹੋ।','ਸਵੀਕਾਰ ਕਰੋ','ਇਨਕਾਰ ਕਰੋ','ਗੋਪਨੀਯਤਾ ਨੀਤੀ'],
ne:['हामी र हाम्रा साझेदारहरू (जस्तै Google AdSense) वेबसाइट राम्रोसँग चलाउन र तपाईंलाई उपयुक्त विज्ञापनहरू देखाउन कुकीहरू प्रयोग गर्छौं। विवरणका लागि हाम्रो गोपनीयता नीति पढ्नुहोस्।','स्वीकार गर्नुहोस्','अस्वीकार गर्नुहोस्','गोपनीयता नीति'],
am:['እኛ እና አጋሮቻችን (እንደ Google AdSense) ድረ-ገጹ በተሻለ እንዲሠራ እና ለእርስዎ ተገቢ ማስታወቂያዎችን ለማሳየት ኩኪዎችን እንጠቀማለን። ለዝርዝር የግላዊነት ፖሊሲያችንን ያንብቡ።','ተቀበል','አልቀበልም','የግላዊነት ፖሊሲ'],
so:['Annaga iyo la-hawlgalayaashayadu (sida Google AdSense) waxaan isticmaalnaa cookies si mareegtu si fiican u shaqeyso oo aan ku tuso xayeysiisyo kugu habboon. Fadlan akhri Siyaasadda Qarsoodiga wixii faahfaahin ah.','Aqbal','Diid','Siyaasadda Qarsoodiga'],
uz:['Biz va hamkorlarimiz (masalan, Google AdSense) veb-sayt yaxshiroq ishlashi va sizga mos reklamalarni ko‘rsatish uchun cookie fayllardan foydalanamiz. Tafsilotlar uchun Maxfiylik siyosatimizni o‘qing.','Qabul qilish','Rad etish','Maxfiylik siyosati'],
az:['Biz və tərəfdaşlarımız (məsələn, Google AdSense) vebsaytın daha yaxşı işləməsi və sizə uyğun reklamlar göstərmək üçün kukilərdən istifadə edirik. Təfərrüatlar üçün Məxfilik Siyasətimizi oxuyun.','Qəbul et','Rədd et','Məxfilik Siyasəti'],
kk:['Біз және серіктестеріміз (мысалы, Google AdSense) вебсайт жақсы жұмыс істеуі және сізге сәйкес жарнамалар көрсету үшін cookie файлдарын пайдаланамыз. Толығырақ ақпарат үшін Құпиялық саясатымызды оқыңыз.','Қабылдау','Бас тарту','Құпиялық саясаты'],
ky:['Биз жана өнөктөштөрүбүз (мисалы, Google AdSense) вебсайт жакшы иштеши жана сизге ылайыктуу жарнамаларды көрсөтүү үчүн cookie файлдарын колдонобуз. Толук маалымат үчүн Купуялык саясатыбызды окуңуз.','Кабыл алуу','Баш тартуу','Купуялык саясаты'],
tg:['Мо ва шарикони мо (масалан, Google AdSense) барои беҳтар кор кардани вебсайт ва нишон додани рекламаи мувофиқ ба шумо кукиҳоро истифода мебарем. Барои тафсилот Сиёсати махфияти моро хонед.','Қабул кардан','Рад кардан','Сиёсати махфият'],
sq:['Ne dhe partnerët tanë (si Google AdSense) përdorim cookie për ta bërë faqen të funksionojë më mirë dhe për t’ju treguar reklama të përshtatshme. Ju lutemi lexoni Politikën tonë të Privatësisë për detaje.','Prano','Refuzo','Politika e Privatësisë'],
bs:['Mi i naši partneri (kao što je Google AdSense) koristimo kolačiće kako bi web stranica bolje radila i kako bismo vam prikazali relevantne oglase. Pročitajte našu Politiku privatnosti za detalje.','Prihvati','Odbij','Politika privatnosti'],
uk:['Ми та наші партнери (наприклад, Google AdSense) використовуємо файли cookie, щоб сайт працював краще та показував вам відповідну рекламу. Детальніше читайте в нашій Політиці конфіденційності.','Прийняти','Відхилити','Політика конфіденційності'],
pl:['My i nasi partnerzy (np. Google AdSense) używamy plików cookie, aby witryna działała lepiej i pokazywała Ci odpowiednie reklamy. Przeczytaj naszą Politykę prywatności, aby poznać szczegóły.','Akceptuję','Odrzucam','Polityka prywatności'],
sv:['Vi och våra partner (som Google AdSense) använder cookies för att webbplatsen ska fungera bättre och för att visa relevanta annonser. Läs vår integritetspolicy för detaljer.','Acceptera','Avvisa','Integritetspolicy'],
th:['เราและพันธมิตรของเรา (เช่น Google AdSense) ใช้คุกกี้เพื่อให้เว็บไซต์ทำงานได้ดีขึ้นและแสดงโฆษณาที่เกี่ยวข้องให้คุณ โปรดอ่านนโยบายความเป็นส่วนตัวของเราสำหรับรายละเอียด','ยอมรับ','ปฏิเสธ','นโยบายความเป็นส่วนตัว'],
vi:['Chúng tôi và các đối tác (như Google AdSense) sử dụng cookie để trang web hoạt động tốt hơn và hiển thị quảng cáo phù hợp cho bạn. Vui lòng đọc Chính sách quyền riêng tư của chúng tôi để biết chi tiết.','Chấp nhận','Từ chối','Chính sách quyền riêng tư'],
fil:['Kami at ang aming mga partner (tulad ng Google AdSense) ay gumagamit ng cookies upang gumana nang mas maayos ang website at magpakita ng mga kaugnay na ad. Pakibasa ang aming Patakaran sa Privacy para sa mga detalye.','Tanggapin','Tanggihan','Patakaran sa Privacy'],
my:['ကျွန်ုပ်တို့နှင့် ကျွန်ုပ်တို့၏ မိတ်ဖက်များ (Google AdSense ကဲ့သို့) သည် ဝဘ်ဆိုက်ပိုမိုကောင်းမွန်စွာ အလုပ်လုပ်ရန်နှင့် သင့်အတွက် သက်ဆိုင်သော ကြော်ငြာများ ပြသရန် ကွတ်ကီးများကို အသုံးပြုပါသည်။ အသေးစိတ်အတွက် ကျွန်ုပ်တို့၏ ကိုယ်ရေးကိုယ်တာ မူဝါဒကို ဖတ်ပါ။','လက်ခံပါ','ငြင်းပယ်ပါ','ကိုယ်ရေးကိုယ်တာ မူဝါဒ'],
km:['យើង និងដៃគូរបស់យើង (ដូចជា Google AdSense) ប្រើខូគី ដើម្បីជួយគេហទំព័រដំណើរការបានល្អប្រសើរ និងបង្ហាញការផ្សាយពាណិជ្ជកម្មដែលពាក់ព័ន្ធដល់អ្នក។ សូមអានគោលការណ៍ភាពឯកជនរបស់យើងសម្រាប់ព័ត៌មានលម្អិត។','ទទួលយក','បដិសេធ','គោលការណ៍ភាពឯកជន'],
el:['Εμείς και οι συνεργάτες μας (όπως η Google AdSense) χρησιμοποιούμε cookies για να λειτουργεί καλύτερα ο ιστότοπος και να σας δείχνουμε σχετικές διαφημίσεις. Διαβάστε την Πολιτική Απορρήτου μας για λεπτομέρειες.','Αποδοχή','Απόρριψη','Πολιτική Απορρήτου'],
ro:['Noi și partenerii noștri (cum ar fi Google AdSense) folosim cookie-uri pentru ca site-ul să funcționeze mai bine și pentru a vă afișa reclame relevante. Citiți Politica noastră de confidențialitate pentru detalii.','Accept','Refuz','Politica de confidențialitate'],
hu:['Mi és partnereink (például a Google AdSense) sütiket használunk, hogy a weboldal jobban működjön, és releváns hirdetéseket mutassunk Önnek. Részletekért olvassa el Adatvédelmi szabályzatunkat.','Elfogadom','Elutasítom','Adatvédelmi szabályzat'],
cs:['My a naši partneři (například Google AdSense) používáme soubory cookie, aby web fungoval lépe a zobrazoval vám relevantní reklamy. Podrobnosti najdete v našich Zásadách ochrany osobních údajů.','Přijmout','Odmítnout','Zásady ochrany osobních údajů'],
he:['אנו והשותפים שלנו (כמו Google AdSense) משתמשים בעוגיות כדי שהאתר יפעל טוב יותר ולהציג לך פרסומות רלוונטיות. קרא את מדיניות הפרטיות שלנו לפרטים.','קבל','דחה','מדיניות פרטיות'],
hy:['Մենք և մեր գործընկերները (օրինակ՝ Google AdSense-ը) օգտագործում ենք թխուկներ, որպեսզի կայքն ավելի լավ աշխատի և ձեզ համապատասխան գովազդներ ցուցադրի։ Մանրամասների համար կարդացեք մեր Գաղտնիության քաղաքականությունը։','Ընդունել','Մերժել','Գաղտնիության քաղաքականություն'],
ka:['ჩვენ და ჩვენი პარტნიორები (მაგალითად, Google AdSense) ვიყენებთ ქუქი-ფაილებს, რათა ვებსაიტი უკეთ იმუშაოს და თქვენთვის შესაბამისი რეკლამები გაჩვენოთ. დეტალებისთვის წაიკითხეთ ჩვენი კონფიდენციალურობის პოლიტიკა.','მიღება','უარყოფა','კონფიდენციალურობის პოლიტიკა'],
mn:['Бид болон манай түншүүд (жишээлбэл, Google AdSense) вэбсайт илүү сайн ажиллах, танд тохирсон зар сурталчилгаа харуулахын тулд күүки ашигладаг. Дэлгэрэнгүй мэдээллийг манай Нууцлалын бодлогоос уншина уу.','Зөвшөөрөх','Татгалзах','Нууцлалын бодлого'],
gu:['અમે અને અમારા ભાગીદારો (જેમ કે Google AdSense) વેબસાઇટ વધુ સારી રીતે ચાલે અને તમને સંબંધિત જાહેરાતો બતાવવા માટે કૂકીઝનો ઉપયોગ કરીએ છીએ. વિગતો માટે અમારી ગોપનીયતા નીતિ વાંચો.','સ્વીકારો','નકારો','ગોપનીયતા નીતિ'],
as:['আমি আৰু আমাৰ অংশীদাৰসকলে (যেনে Google AdSense) ৱেবছাইটটো ভালদৰে চলিবলৈ আৰু আপোনাক প্ৰাসংগিক বিজ্ঞাপন দেখুৱাবলৈ কুকী ব্যৱহাৰ কৰোঁ। বিৱৰণৰ বাবে আমাৰ গোপনীয়তা নীতি পঢ়ক।','গ্ৰহণ কৰক','প্ৰত্যাখ্যান কৰক','গোপনীয়তা নীতি'],
or:['ଆମେ ଏବଂ ଆମର ସହଭାଗୀମାନେ (ଯେପରି Google AdSense) ୱେବସାଇଟ୍ ଭଲ ଭାବରେ ଚାଲିବା ପାଇଁ ଏବଂ ଆପଣଙ୍କୁ ପ୍ରାସଙ୍ଗିକ ବିଜ୍ଞାପନ ଦେଖାଇବା ପାଇଁ କୁକିଜ୍ ବ୍ୟବହାର କରୁ। ବିବରଣୀ ପାଇଁ ଆମର ଗୋପନୀୟତା ନୀତି ପଢ଼ନ୍ତୁ।','ଗ୍ରହଣ କରନ୍ତୁ','ପ୍ରତ୍ୟାଖ୍ୟାନ କରନ୍ତୁ','ଗୋପନୀୟତା ନୀତି'],
jv:['Aku lan mitraku (kaya Google AdSense) nggunakake cookie supaya situs web bisa mlaku luwih apik lan nuduhake iklan sing relevan kanggo sampeyan. Waca Kabijakan Privasi kanggo rincian.','Nampa','Nolak','Kabijakan Privasi'],
su:['Abdi sareng mitra kami (sapertos Google AdSense) nganggo cookies supados situs wéb tiasa dianggo langkung saé sareng nunjukkeun iklan anu relevan ka anjeun. Mangga baca Kawijakan Privasi kami pikeun rincianna.','Tarima','Tolak','Kawijakan Privasi']};
function pairs(){if(lang==='roman')return[];var c=CORE[lang]||CORE.en,p=[];for(var i=0;i<KEYS.length;i++)p.push([KEYS[i],c[i]||CORE.en[i]]);if(lang==='en')p=p.concat(EN);p.sort(function(a,b){return b[0].length-a[0].length;});return p;}
var PAIRS=pairs();
function trText(t){if(!t||lang==='roman')return t;var o=t;for(var i=0;i<PAIRS.length;i++){if(o.indexOf(PAIRS[i][0])>-1)o=o.split(PAIRS[i][0]).join(PAIRS[i][1]);}if(lang==='en'){o=o.replace(/[A-Za-z]+/g,function(w){var v=WORDS[w.toLowerCase()];if(!v)return w;return w[0]===w[0].toUpperCase()?v[0].toUpperCase()+v.slice(1):v;});}return o;}
function selector(){var s=document.getElementById('rahmaLang');if(!s)return;if(s.getAttribute('data-v26')!==lang){s.innerHTML='';for(var i=0;i<LANGS.length;i++){var o=document.createElement('option');o.value=LANGS[i][0];o.textContent='🌐 '+LANGS[i][1];s.appendChild(o);}s.setAttribute('data-v26',lang);}s.value=lang;s.onchange=function(){try{localStorage.setItem('rahma-lang-v26',this.value);localStorage.setItem('rahma-lang',this.value);}catch(e){}setTimeout(function(){location.reload();},50);};}
function cookie(){var b=document.getElementById('cookieBanner')||document.querySelector('[id*="cookie" i],[class*="cookie-banner" i]');if(!b||!b.querySelector('button'))return;var c=COOKIE[lang]||COOKIE.en;if(b.getAttribute('data-cookie-lang')===lang)return;var a=b.querySelector('a[href]'),href=a?a.getAttribute('href'):null,p=b.querySelector('p');if(p){p.textContent='🍪 Cookies: '+c[0];if(href&&(!a||p.contains(a))){p.appendChild(document.createTextNode(' '));var na=document.createElement('a');na.href=href;na.textContent=c[3]||'Privacy Policy';p.appendChild(na);}}b.querySelectorAll('button,a').forEach(function(el){var t=(el.textContent||'').toLowerCase();if(el.id==='cookieAccept'||t.indexOf('accept')>-1||t.indexOf('theek')>-1)el.textContent=c[1];else if(el.id==='cookieDecline'||t.indexOf('decline')>-1||t.indexOf('reject')>-1)el.textContent=c[2];else if(t.indexOf('manage')>-1)el.textContent='Manage';else if(t.indexOf('privacy')>-1)el.textContent=c[3]||'Privacy Policy';});b.setAttribute('data-cookie-lang',lang);}
var applying=false;
function apply(){if(applying||!document.body)return;applying=true;try{document.documentElement.lang=(lang==='roman'?'ur-Latn':lang);document.documentElement.dir=RTL[lang]?'rtl':'ltr';selector();cookie();if(lang!=='roman'){var w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT),nodes=[];while(w.nextNode())nodes.push(w.currentNode);nodes.forEach(function(n){var par=n.parentElement;if(!par||par.closest('script,style,select,option,textarea,#cookieBanner'))return;var v=trText(n.nodeValue);if(v!==n.nodeValue)n.nodeValue=v;});document.querySelectorAll('[placeholder],[title],[aria-label]').forEach(function(el){['placeholder','title','aria-label'].forEach(function(at){var v=el.getAttribute(at);if(v){var nv=trText(v);if(nv!==v)el.setAttribute(at,nv);}});});}}catch(e){}applying=false;}
function run(){apply();[300,1000,2500,5000].forEach(function(ms){setTimeout(apply,ms);});setInterval(function(){selector();cookie();apply();},1200);try{var timer=null,mo=new MutationObserver(function(){if(applying)return;clearTimeout(timer);timer=setTimeout(apply,400);});mo.observe(document.body,{childList:true,subtree:true});}catch(e){}}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',run);else run();
}catch(e){}})();

/* Rahma — Hani assistant, audio modes, app polish (v11) */
(function(){
'use strict';
var nav=(performance.getEntriesByType&&performance.getEntriesByType('navigation')[0])||{};
try{if('scrollRestoration' in history)history.scrollRestoration='manual';}catch(e){}
if(nav.type==='reload'&&/#(donate|zakat|sadaqah)/i.test(location.hash)){try{history.replaceState(null,'',location.pathname+location.search);}catch(e){}}
var KEYWORDS='read quran online, quran urdu translation, quran pak urdu tarjuma, quran with urdu translation, quran english translation, quran audio urdu translation, quran mp3 arabic urdu english, listen quran online, surah yaseen urdu tarjuma, surah kahf, surah mulk, surah rahman, ayatul kursi, namaz ka tarika urdu, how to pray salah step by step, wudu ka tarika, prayer times, zakat calculator, ramadan dua, islamic duas urdu english';
var AVATAR='<svg viewBox="0 0 64 64" aria-hidden="true"><defs><linearGradient id="hg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#0f766e"/><stop offset="1" stop-color="#14532d"/></linearGradient></defs><circle cx="32" cy="32" r="30" fill="url(#hg)"/><circle cx="32" cy="32" r="28.5" fill="none" stroke="#f5c542" stroke-width="2"/><path d="M14 50c3-8 10-12 18-12s15 4 18 12c-5 4-11 6-18 6s-13-2-18-6z" fill="#ecfdf5"/><path d="M20 44l12-6 12 6-3 8H23z" fill="#d1fae5"/><circle cx="32" cy="27" r="11" fill="#f2c99a"/><path d="M21 25c1-8 6-12 11-12s10 4 11 12c-3-3-7-4-11-4s-8 1-11 4z" fill="#fff7ed"/><path d="M21 24c3-2 7-3 11-3s8 1 11 3l-1-5c-3-2-6-3-10-3s-7 1-10 3z" fill="#f5c542"/><path d="M24 34c2 5 5 8 8 8s6-3 8-8c-2 2-5 3-8 3s-6-1-8-3z" fill="#3f2d20"/><circle cx="27.5" cy="27" r="1.6" fill="#1f2937"/><circle cx="36.5" cy="27" r="1.6" fill="#1f2937"/><path d="M28 32c2.5 2 5.5 2 8 0" fill="none" stroke="#7c4a21" stroke-width="1.8" stroke-linecap="round"/></svg>';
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
function closeDonateOnReload(){
 if(nav.type!=='reload')return;
 ['donatePage','infoPage'].forEach(function(id){var el=document.getElementById(id);if(el){el.classList.remove('open');el.style.display='none';}});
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

/* Rahma site-wide fixes: English-first labels, no Donate button, clean legacy injections on the new homepage. Injected by Pages workflow into every page. */
(function(){
'use strict';
var MAP={
'Pichli Surah':'Previous Surah','Agli Surah':'Next Surah','Pichla':'Previous','Agla':'Next',
'Yeh page nahi mila':'Page not found','Yeh page nahi mila.':'Page not found.',
'Bismillah Rahman Raheem':'Bismillah ar-Rahman ar-Rahim',
'Aap of pasandeeda Surah':'Your favourite Surah',
'Home Page':'Home','Wapas Home':'Back to Home','Home Wapas':'Back to Home',
'Roz sirf 10 minute parho. 7 din mein bunyadi parhna asaan ho jayega.':'Read for just 10 minutes a day. In 7 days, basic reading will become easier.'
};
function fixText(root){
  if(!root||!root.querySelectorAll)return;
  var walker=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);
  var n;while((n=walker.nextNode())){
    var t=n.nodeValue.trim();
    if(MAP[t])n.nodeValue=n.nodeValue.replace(t,MAP[t]);
  }
}
function removeDonate(root){
  if(!root||!root.querySelectorAll)return;
  root.querySelectorAll('a,button').forEach(function(el){
    var href=(el.getAttribute('href')||'').toLowerCase();
    var txt=(el.textContent||'').trim().toLowerCase();
    if(href.indexOf('/donate')>-1||txt==='donate'||txt==='donate now'){
      var wrap=el.closest('li')||el;wrap.remove();
    }
  });
}
function cleanNewHomepage(){
  if(!document.getElementById('langSelect'))return;   var tb=document.getElementById('themeBtn');if(tb&&tb.textContent.trim()!=='◐')tb.textContent='◐';   document.querySelectorAll('main > *,body > *').forEach(function(el){var x=el.textContent||'';if((x.indexOf('Reading the Quran is easy')>-1||x.indexOf('Quran parhna asaan hai')>-1)&&x.length<800&&!el.id&&el.tagName!=='MAIN')el.remove();});
  document.querySelectorAll('select').forEach(function(el){
    if(el.id!=='langSelect'){(el.closest('label')||el).remove();}
  });
  document.querySelectorAll('button,a').forEach(function(el){
    var txt=(el.textContent||'').trim();
    if(el.id==='themeBtn')return;
    if(txt.length<25&&(txt.indexOf('Light')>-1||txt.indexOf('Dark')>-1||txt.indexOf('Prayer Method')>-1||txt.indexOf('Namaz Method')>-1))el.remove();
  });
}
function cleanShadow(root){if(!root||!root.querySelectorAll)return;root.querySelectorAll('*').forEach(function(el){if(el.shadowRoot)cleanShadow(el.shadowRoot);var x=el.textContent||'';if(x.length>20&&x.length<800&&(x.indexOf('Reading the Quran is easy')>-1||x.indexOf('Quran parhna asaan hai')>-1)&&el.tagName!=='MAIN'&&!el.id&&el.style)el.style.display='none';});} function run(){try{fixText(document.body);removeDonate(document.body);cleanNewHomepage();if(document.getElementById('langSelect'))cleanShadow(document);}catch(e){}} setInterval(run,1500);
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',run);else run();
var queued=false;
new MutationObserver(function(){
  if(queued)return;queued=true;
  setTimeout(function(){queued=false;run();},50);
}).observe(document.documentElement,{childList:true,subtree:true});
})();

/* Pic design v1: mobile full-screen, clean small cards, English search/Surah, bottom nav, Hani girl. */
(function(){
'use strict';
if(window.__picDesign)return;window.__picDesign=1;
function start(){
var css="body.picDesign{padding-bottom:82px!important}"
+"#picBottomNav{position:fixed;left:0;right:0;bottom:0;z-index:9998;display:flex;justify-content:space-around;background:rgba(6,32,24,.98);border-top:1px solid rgba(255,255,255,.16);padding:6px 4px calc(6px + env(safe-area-inset-bottom));box-shadow:0 -8px 28px rgba(0,0,0,.28)}"
+"#picBottomNav a{color:#e7f7ee!important;text-decoration:none!important;font:600 11px system-ui,sans-serif;display:flex;flex-direction:column;align-items:center;gap:2px;min-width:56px;padding:4px 2px;border-radius:12px}"
+"#picBottomNav a b{font-size:20px;line-height:1;font-weight:400}"
+"#picBottomNav a:hover,#picBottomNav a:active{background:rgba(255,255,255,.12)}"
+".picHaniBtn{position:fixed!important;right:14px!important;bottom:92px!important;z-index:9999!important;display:flex!important;align-items:center;gap:8px;background:#0b6b4f!important;color:#fff!important;border:0!important;border-radius:999px!important;padding:7px 16px 7px 7px!important;font:700 15px system-ui,sans-serif!important;box-shadow:0 12px 30px rgba(0,0,0,.38);cursor:pointer;width:auto!important;height:auto!important}"
+".picHaniGirl{width:40px;height:40px;border-radius:50%;background:linear-gradient(135deg,#ffd9e8,#fff1f6);display:inline-flex;align-items:center;justify-content:center;font-size:27px;line-height:1;overflow:hidden;flex:0 0 40px}"
+"@media(max-width:820px){body.picDesign main{padding:12px 12px 22px!important;max-width:100%!important;width:100%!important;box-sizing:border-box}"
+"body.picDesign header nav{display:none!important}"
+"body.picDesign header{padding:10px 12px!important}"
+"body.picDesign h1{font-size:30px!important;line-height:1.15!important;margin:10px 0!important}"
+"body.picDesign main p{font-size:15px!important;line-height:1.45!important}"
+"body.picDesign article,body.picDesign .card{padding:12px!important;border-radius:16px!important;margin:10px 0!important}"
+"body.picDesign main button{padding:10px 12px!important;font-size:14px!important;border-radius:14px!important}"
+"body.picDesign input,body.picDesign select{font-size:14px!important;max-width:100%!important;box-sizing:border-box}}"
+"@media(min-width:821px){#picBottomNav{left:50%;right:auto;transform:translateX(-50%);bottom:14px;border-radius:20px;border:1px solid rgba(255,255,255,.16);padding:6px 12px}}";
var st=document.createElement('style');st.id='picDesignCss';st.textContent=css;document.head.appendChild(st);
document.body.classList.add('picDesign');
if(!document.getElementById('picBottomNav')){
var nav=document.createElement('nav');nav.id='picBottomNav';nav.setAttribute('aria-label','Bottom navigation');
var items=[['\uD83C\uDFE0','Home','/'],['\uD83D\uDCD6','Quran','/read-quran/'],['\uD83D\uDD4C','Prayer','/namaz-times/'],['\uD83E\uDDED','Qibla','/qibla-direction/'],['\uD83E\uDD32','Duas','/dua/']];
nav.innerHTML=items.map(function(i){return '<a href="'+i[2]+'"><b aria-hidden="true">'+i[0]+'</b><span>'+i[1]+'</span></a>';}).join('');
document.body.appendChild(nav);
}
function hani(){
var all=document.querySelectorAll('button,a');var b=null;
for(var i=0;i<all.length;i++){if(/Ask Hani/i.test(all[i].textContent||'')){b=all[i];break;}}
if(!b){b=document.createElement('button');b.type='button';b.textContent='Ask Hani';b.addEventListener('click',function(){var s=document.createElement('script');s.src='/hani.js?v=29';document.body.appendChild(s);});document.body.appendChild(b);}
if(b&&!b.querySelector('.picHaniGirl')){b.classList.add('picHaniBtn');b.innerHTML='<span class="picHaniGirl" aria-hidden="true">\uD83E\uDDD5</span><span>Ask Hani</span>';}
else if(b){b.classList.add('picHaniBtn');}
}
hani();setTimeout(hani,700);setTimeout(hani,1800);
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start);else start();
})();

/* Roman Urdu + Roman Arabic every ayah, language fix, light pink Hani */
(function(){'use strict';if(window.__romanQuran)return;window.__romanQuran=1;var cache={},busy=false;
function css(){if(document.getElementById('romanQuranCss'))return;var s=document.createElement('style');s.id='romanQuranCss';s.textContent="#langSelect{min-width:168px!important;width:auto!important;max-width:52vw!important;flex:0 0 auto!important;font-size:14px!important;padding:8px 30px 8px 12px!important}body.picDesign header{flex-wrap:wrap!important;gap:8px!important}.picHaniBtn{background:linear-gradient(135deg,#f9a8d4,#ec4899)!important;color:#fff!important;border:2px solid #fce7f3!important;box-shadow:0 10px 28px rgba(236,72,153,.35)!important}.picHaniGirl{background:linear-gradient(135deg,#fff5f8,#ffd9e8)!important}.romanArabic,.romanUrdu{margin:10px 0;padding:10px 12px;border-radius:12px;line-height:1.65;font-size:15px;text-align:left}.romanArabic{background:#fff7ed;border:1px solid #fed7aa;color:#7c2d12;font-style:italic}.romanUrdu{background:#fdf2f8;border:1px solid #fbcfe8;color:#831843}.romanArabic b,.romanUrdu b{display:block;font-size:11px;letter-spacing:.08em;text-transform:uppercase;font-style:normal;margin-bottom:3px;opacity:.75}.romanCredit{font-size:12px;opacity:.7;margin:8px 0 14px;text-align:center}";document.head.appendChild(s);}
function plain(h){var d=document.createElement('div');d.innerHTML=h||'';return (d.textContent||'').replace(/\s+/g,' ').trim();}
function surahNo(){var m=location.hash.match(/surah\/(\d+)/);return m?parseInt(m[1],10):0;}
function load(n){if(cache[n])return Promise.resolve(cache[n]);var all=[],page=1;function next(){return fetch('https://api.quran.com/api/v4/verses/by_chapter/'+n+'?translations=57,831&per_page=50&page='+page).then(function(r){if(!r.ok)throw new Error(r.status);return r.json();}).then(function(j){(j.verses||[]).forEach(function(v){var t={};(v.translations||[]).forEach(function(x){t[x.resource_id]=plain(x.text);});all.push({key:v.verse_key,ra:t[57]||'',ru:t[831]||''});});if(j.pagination&&j.pagination.next_page){page=j.pagination.next_page;return next();}cache[n]=all;return all;});}return next();}
function make(cls,label,text){var d=document.createElement('div');d.className=cls;var b=document.createElement('b');b.textContent=label;d.appendChild(b);d.appendChild(document.createTextNode(text));return d;}
function apply(){css();var n=surahNo();if(!n||busy)return;if(!document.querySelector('.ayah'))return;if(document.querySelector('.ayah .romanUrdu'))return;busy=true;load(n).then(function(rows){var by={};rows.forEach(function(r){by[r.key]=r;});document.querySelectorAll('.ayah').forEach(function(card,i){var ref=card.querySelector('.ref');var row=by[ref?(ref.textContent||'').trim():'']||rows[i];if(!row)return;var ar=card.querySelector('.arabic');if(ar&&row.ra&&!card.querySelector('.romanArabic'))ar.after(make('romanArabic','Roman Arabic',row.ra));var ur=card.querySelector('.urdu'),en=card.querySelector('.english');if(row.ru&&!card.querySelector('.romanUrdu')){var node=make('romanUrdu','Roman Urdu',row.ru);if(ur)ur.after(node);else if(en)en.before(node);else card.appendChild(node);}});var main=document.querySelector('main');if(main&&!document.querySelector('.romanCredit')){var c=document.createElement('div');c.className='romanCredit';c.textContent='Arabic - Roman Arabic - Urdu - Roman Urdu - English - Audio';var h=main.querySelector('h2');if(h)h.after(c);}}).catch(function(){}).then(function(){busy=false;});}
var q=false;function queue(){if(q)return;q=true;setTimeout(function(){q=false;apply();},250);}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',queue);else queue();window.addEventListener('hashchange',queue);new MutationObserver(queue).observe(document.documentElement,{childList:true,subtree:true});})();

/* Same pink-hijab Quran Hani everywhere + small text + bug fixes v3. Gmail: set window.RAHMA_GOOGLE_CLIENT_ID to enable sign-in. */
(function(){'use strict';if(window.__haniV3)return;window.__haniV3=1;
var PIC='<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Hani in pink hijab holding Quran"><circle cx="50" cy="50" r="50" fill="#fff1f5"/><path d="M50 4C29 4 17 22 17 43c0 20 7 39 16 49h34c9-10 16-29 16-49C83 22 71 4 50 4Z" fill="#ec4899"/><ellipse cx="50" cy="42" rx="24" ry="27" fill="#fbcfe8"/><ellipse cx="50" cy="44" rx="19" ry="22" fill="#ffdfc4"/><circle cx="43" cy="44" r="2.2" fill="#222"/><circle cx="57" cy="44" r="2.2" fill="#222"/><path d="M44 54Q50 59 56 54" fill="none" stroke="#b45309" stroke-width="2" stroke-linecap="round"/><ellipse cx="38" cy="52" rx="4" ry="2.5" fill="#fda4af"/><ellipse cx="62" cy="52" rx="4" ry="2.5" fill="#fda4af"/><rect x="27" y="68" width="46" height="24" rx="3" fill="#0f766e" stroke="#f5c542" stroke-width="2"/><path d="M50 70v20" stroke="#fff" stroke-width="2"/><circle cx="50" cy="80" r="5" fill="none" stroke="#f5c542" stroke-width="2"/><circle cx="28" cy="80" r="5" fill="#ffdfc4"/><circle cx="72" cy="80" r="5" fill="#ffdfc4"/></svg>';
var CSS='html{font-size:14px!important}body{font-size:13px!important;line-height:1.45!important;padding-bottom:104px!important}h1{font-size:22px!important;line-height:1.2!important}h2{font-size:17px!important}h3{font-size:15px!important}p,li,a{font-size:13px!important}button,input,select,textarea{font-size:13px!important}header a,header button,header select{font-size:12px!important}.pic-hero h1{font-size:22px!important}.pic-hero p{font-size:12px!important}.pic-card{padding:10px!important}.pic-card b{font-size:13px!important}.pic-card span{font-size:11px!important}.pic-ar{font-size:18px!important}#picNav a{font-size:10px!important}#picProfile h3{font-size:16px!important}#picProfile a{font-size:13px!important;padding:10px!important}#haniFab{bottom:104px!important;font-size:12px!important;padding:6px 10px 6px 6px!important}#haniPanel{font-size:13px!important}#haniMsgs .msg{font-size:13px!important;padding:8px 10px!important}.haniPic{display:inline-flex!important;align-items:center;justify-content:center;overflow:hidden;border-radius:50%;background:#fff1f5!important;flex:0 0 auto}.haniPic svg{width:100%;height:100%;display:block}#picHani .face{width:62px!important;height:62px!important}#picNavHani .ic{width:34px!important;height:34px!important}.picHaniGirl{width:36px!important;height:36px!important}.haniAv{width:36px!important;height:36px!important}.gmailBtn{width:100%;padding:10px;border:1px solid #ddd;border-radius:12px;background:#fff;color:#111;font-weight:700;margin-top:10px}.gmailNote{font-size:12px!important;color:#7c2d12}.haniClose{float:right;border:0;background:#ffe4ec;border-radius:999px;padding:6px 10px;font-weight:700}.ayah,.arabic,[lang="ar"]{font-size:22px!important;line-height:1.8!important}';
function css(){if(document.getElementById('haniV3Css'))return;var s=document.createElement('style');s.id='haniV3Css';s.textContent=CSS;(document.head||document.documentElement).appendChild(s);}
function pic(el){if(el&&!el.dataset.haniV3){el.dataset.haniV3='1';el.innerHTML=PIC;el.classList.add('haniPic');}}
function gmail(){var note=document.getElementById('gmailNote');var id=window.RAHMA_GOOGLE_CLIENT_ID||'';if(!id){if(note)note.textContent='Gmail sign-in is not configured yet: add a Google OAuth Client ID for theholyquran.site, then try again.';return;}function init(){google.accounts.id.initialize({client_id:id,callback:function(r){try{var p=JSON.parse(atob(r.credential.split('.')[1].replace(/-/g,'+').replace(/_/g,'/')));localStorage.setItem('rahma_gmail_user',JSON.stringify({name:p.name,email:p.email}));var b=document.getElementById('gmailBtn');if(b)b.textContent='Gmail: '+p.email;if(note)note.textContent='Signed in with Gmail.';}catch(e){if(note)note.textContent='Gmail sign-in failed. Please try again.';}}});google.accounts.id.prompt();}if(window.google&&google.accounts){init();}else{var s=document.createElement('script');s.src='https://accounts.google.com/gsi/client';s.onload=init;s.onerror=function(){if(note)note.textContent='Gmail sign-in could not load. Check connection and try again.';};document.head.appendChild(s);}}
function profile(){var p=document.getElementById('picProfile');if(!p||p.dataset.haniV3)return;p.dataset.haniV3='1';var x=document.createElement('button');x.type='button';x.textContent='Close';x.className='haniClose';x.onclick=function(){p.classList.remove('show');};p.insertBefore(x,p.firstChild);var saved=null;try{saved=JSON.parse(localStorage.getItem('rahma_gmail_user')||'null');}catch(e){}var g=document.createElement('button');g.type='button';g.id='gmailBtn';g.className='gmailBtn';g.textContent=saved?('Gmail: '+(saved.email||saved.name||'Signed in')):'Sign in with Gmail';g.onclick=gmail;var note=document.createElement('p');note.id='gmailNote';note.className='gmailNote';note.textContent=saved?'Signed in with Gmail.':'';p.appendChild(g);p.appendChild(note);}
var readerDone=false;function reader(){if(readerDone)return;var m=location.search.match(/[?&]surah=(\d+)/);if(!m)return;var n=m[1];var btns=document.querySelectorAll('button');for(var i=0;i<btns.length;i++){var t=(btns[i].textContent||'').trim();if(t.indexOf(n+' ')===0){readerDone=true;btns[i].click();break;}}}
function apply(){css();pic(document.querySelector('#picHani .face'));pic(document.querySelector('#picNavHani .ic'));document.querySelectorAll('.picHaniGirl,#haniFab .haniAv,#haniHead .haniAv').forEach(pic);document.querySelectorAll('.pic-card').forEach(function(c){var n=c.querySelector('.pic-num');if(n&&c.tagName==='A'){var num=(n.textContent||'').trim();if(num)c.href='/read-quran/?surah='+encodeURIComponent(num);}});profile();reader();}
document.addEventListener('input',function(e){var el=e.target;if(!el||el.id!=='picSearch')return;var q=(el.value||'').trim().toLowerCase();var map={'yasin':'Yaseen','ya-sin':'Yaseen','ya sin':'Yaseen','fatiha':'Al-Faatiha','al-fatiha':'Al-Faatiha','baqarah':'Al-Baqara','kahf':'Al-Kahf','mulk':'Al-Mulk','rahman':'Ar-Rahmaan','ikhlas':'Al-Ikhlaas'};if(map[q])el.value=map[q];},true);
var t=false;function queue(){if(t)return;t=true;setTimeout(function(){t=false;apply();},200);}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',queue);else queue();
new MutationObserver(queue).observe(document.documentElement,{childList:true,subtree:true});
setTimeout(apply,800);setTimeout(apply,2000);
})();

/* v4: force same pink Hani in chat/floating pill, smaller text, hash surah links */
(function(){'use strict';if(window.__haniV4)return;window.__haniV4=1;
var PIC='<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Hani in pink hijab holding Quran"><circle cx="50" cy="50" r="50" fill="#fff1f5"/><path d="M50 4C29 4 17 22 17 43c0 20 7 39 16 49h34c9-10 16-29 16-49C83 22 71 4 50 4Z" fill="#ec4899"/><ellipse cx="50" cy="42" rx="24" ry="27" fill="#fbcfe8"/><ellipse cx="50" cy="44" rx="19" ry="22" fill="#ffdfc4"/><circle cx="43" cy="44" r="2.2" fill="#222"/><circle cx="57" cy="44" r="2.2" fill="#222"/><path d="M44 54Q50 59 56 54" fill="none" stroke="#b45309" stroke-width="2" stroke-linecap="round"/><ellipse cx="38" cy="52" rx="4" ry="2.5" fill="#fda4af"/><ellipse cx="62" cy="52" rx="4" ry="2.5" fill="#fda4af"/><rect x="27" y="68" width="46" height="24" rx="3" fill="#0f766e" stroke="#f5c542" stroke-width="2"/><path d="M50 70v20" stroke="#fff" stroke-width="2"/><circle cx="50" cy="80" r="5" fill="none" stroke="#f5c542" stroke-width="2"/><circle cx="28" cy="80" r="5" fill="#ffdfc4"/><circle cx="72" cy="80" r="5" fill="#ffdfc4"/></svg>';
function apply(){if(!document.getElementById('haniV4Css')&&document.head){var s=document.createElement('style');s.id='haniV4Css';s.textContent='body{font-size:12px!important}body h1,body .pic-hero h1{font-size:19px!important}body h2{font-size:15px!important}body h3{font-size:13px!important}body p,body li,body a,body button,body input,body select,body textarea{font-size:12px!important}body .pic-card b{font-size:12px!important}body .pic-card span{font-size:10px!important}body #picNav a,body #picBottomNav a{font-size:9px!important}body #haniPanel .msg,body #haniMsgs div{font-size:12px!important}body .ayah{font-size:20px!important;line-height:1.8!important}';document.head.appendChild(s);}document.querySelectorAll('#picHani .face,#picNavHani .ic,.picHaniGirl,.haniAv').forEach(function(el){if(el.innerHTML.indexOf('#ec4899')<0){el.innerHTML=PIC;el.classList.add('haniPic');}});document.querySelectorAll('.pic-card').forEach(function(c){var n=c.querySelector('.pic-num');if(n&&c.tagName==='A'){var num=(n.textContent||'').trim();if(num)c.href='/read-quran/#/surah/'+encodeURIComponent(num);}});var m=location.search.match(/[?&]surah=(\d+)/);if(m&&location.hash.indexOf('/surah/')<0){location.hash='/surah/'+m[1];}}
apply();setInterval(apply,700);
})();

/* v5: any Hani button/avatar gets same pink pic; overall smaller scale */
(function(){'use strict';if(window.__haniV5)return;window.__haniV5=1;
var PIC='<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Hani in pink hijab holding Quran"><circle cx="50" cy="50" r="50" fill="#fff1f5"/><path d="M50 4C29 4 17 22 17 43c0 20 7 39 16 49h34c9-10 16-29 16-49C83 22 71 4 50 4Z" fill="#ec4899"/><ellipse cx="50" cy="42" rx="24" ry="27" fill="#fbcfe8"/><ellipse cx="50" cy="44" rx="19" ry="22" fill="#ffdfc4"/><circle cx="43" cy="44" r="2.2" fill="#222"/><circle cx="57" cy="44" r="2.2" fill="#222"/><path d="M44 54Q50 59 56 54" fill="none" stroke="#b45309" stroke-width="2" stroke-linecap="round"/><ellipse cx="38" cy="52" rx="4" ry="2.5" fill="#fda4af"/><ellipse cx="62" cy="52" rx="4" ry="2.5" fill="#fda4af"/><rect x="27" y="68" width="46" height="24" rx="3" fill="#0f766e" stroke="#f5c542" stroke-width="2"/><path d="M50 70v20" stroke="#fff" stroke-width="2"/><circle cx="50" cy="80" r="5" fill="none" stroke="#f5c542" stroke-width="2"/><circle cx="28" cy="80" r="5" fill="#ffdfc4"/><circle cx="72" cy="80" r="5" fill="#ffdfc4"/></svg>';
function apply(){if(!document.getElementById('haniV5Css')&&document.head){var s=document.createElement('style');s.id='haniV5Css';s.textContent='body{zoom:.86}html body h1,html body .pic-hero h1{font-size:19px!important}html body div,html body span{font-size:12px}html body .ayah,html body [lang="ar"]{font-size:20px!important}';document.head.appendChild(s);}document.querySelectorAll('button').forEach(function(b){var t=((b.getAttribute('aria-label')||'')+' '+(b.textContent||'')).trim();if((t.indexOf('Ask Hani')>-1||t==='Hani'||t==='Hani Hani')&&b.innerHTML.indexOf('#ec4899')<0){var f=b.querySelector('span,svg,img');if(f&&(f.textContent||'').trim()!=='Hani'&&(f.textContent||'').trim()!=='Ask Hani'){f.innerHTML=PIC;f.classList.add('haniPic');f.style.width='36px';f.style.height='36px';}else{b.insertAdjacentHTML('afterbegin','<span class="haniPic" style="width:36px;height:36px">'+PIC+'</span>');}}});document.querySelectorAll('#haniPanel svg,#haniFab svg').forEach(function(svg){if(svg.outerHTML.indexOf('#ec4899')<0){var w=document.createElement('span');w.className='haniPic';w.style.width='36px';w.style.height='36px';w.innerHTML=PIC;svg.replaceWith(w);}});}
apply();setInterval(apply,700);
})();

/* v6: strong small text last in body; replace Hani svg element */
(function(){'use strict';if(window.__haniV6)return;window.__haniV6=1;
var PIC='<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Hani in pink hijab holding Quran"><circle cx="50" cy="50" r="50" fill="#fff1f5"/><path d="M50 4C29 4 17 22 17 43c0 20 7 39 16 49h34c9-10 16-29 16-49C83 22 71 4 50 4Z" fill="#ec4899"/><ellipse cx="50" cy="42" rx="24" ry="27" fill="#fbcfe8"/><ellipse cx="50" cy="44" rx="19" ry="22" fill="#ffdfc4"/><circle cx="43" cy="44" r="2.2" fill="#222"/><circle cx="57" cy="44" r="2.2" fill="#222"/><path d="M44 54Q50 59 56 54" fill="none" stroke="#b45309" stroke-width="2" stroke-linecap="round"/><rect x="27" y="68" width="46" height="24" rx="3" fill="#0f766e" stroke="#f5c542" stroke-width="2"/><path d="M50 70v20" stroke="#fff" stroke-width="2"/><circle cx="50" cy="80" r="5" fill="none" stroke="#f5c542" stroke-width="2"/></svg>';
function apply(){var old=document.getElementById('haniV6Css');if(old)old.remove();if(document.body){var s=document.createElement('style');s.id='haniV6Css';s.textContent='body{zoom:.86!important}html body h1,html body .pic-hero h1{font-size:19px!important}html body h2{font-size:15px!important}html body h3{font-size:13px!important}html body p,html body li,html body a,html body button,html body input,html body select,html body div,html body span{font-size:12px!important}html body .ayah,html body [lang="ar"]{font-size:20px!important}';document.body.appendChild(s);}document.querySelectorAll('#haniBtn svg,#haniFab svg,#haniPanel svg,.picHaniBtn svg').forEach(function(svg){if(svg.outerHTML.indexOf('#ec4899')<0){var w=document.createElement('span');w.className='haniPic';w.style.width='36px';w.style.height='36px';w.innerHTML=PIC;svg.replaceWith(w);}});}
apply();setInterval(apply,900);
})();

/* v7 Gmail sign-in client + pink Hani img */
window.RAHMA_GOOGLE_CLIENT_ID='962003686256-jesqe84oie10474ofcjd5iu10kq9mdpn.apps.googleusercontent.com';
(function(){'use strict';var PIC='<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Hani in pink hijab holding Quran"><circle cx="50" cy="50" r="50" fill="#fff1f5"/><path d="M50 4C29 4 17 22 17 43c0 20 7 39 16 49h34c9-10 16-29 16-49C83 22 71 4 50 4Z" fill="#ec4899"/><ellipse cx="50" cy="42" rx="24" ry="27" fill="#fbcfe8"/><ellipse cx="50" cy="44" rx="19" ry="22" fill="#ffdfc4"/><circle cx="43" cy="44" r="2.2" fill="#222"/><circle cx="57" cy="44" r="2.2" fill="#222"/><path d="M44 54Q50 59 56 54" fill="none" stroke="#b45309" stroke-width="2" stroke-linecap="round"/><rect x="27" y="68" width="46" height="24" rx="3" fill="#0f766e" stroke="#f5c542" stroke-width="2"/><path d="M50 70v20" stroke="#fff" stroke-width="2"/><circle cx="50" cy="80" r="5" fill="none" stroke="#f5c542" stroke-width="2"/></svg>';function a(){document.querySelectorAll('img[alt="Hani"]').forEach(function(im){var w=document.createElement('span');w.className='haniPic';w.style.width='36px';w.style.height='36px';w.innerHTML=PIC;im.replaceWith(w);});}a();setInterval(a,900);})();
/* Gmail sign-in v8 2026-12-18: client ID was stored and gmail() looked for a missing #gmailNote element, so Profile showed no Gmail option. Load Google Identity Services and render the button in the profile panel. Google Cloud Authorized JavaScript origins must include https://www.theholyquran.site and https://theholyquran.site */
(function(){try{
var CID=window.RAHMA_GOOGLE_CLIENT_ID||'962003686256-jesqe84oie10474ofcjd5iu10kq9mdpn.apps.googleusercontent.com';
function savedUser(){try{return JSON.parse(localStorage.getItem('rahmaGmailUser')||'null')}catch(e){return null}}
function decodeJwt(t){try{var p=t.split('.')[1].replace(/-/g,'+').replace(/_/g,'/');return JSON.parse(decodeURIComponent(atob(p).split('').map(function(c){return '%'+('00'+c.charCodeAt(0).toString(16)).slice(-2)}).join('')))}catch(e){return null}}
function onCredential(r){var d=decodeJwt(r.credential||'');if(!d)return;try{localStorage.setItem('rahmaGmailUser',JSON.stringify({name:d.name||'',email:d.email||'',picture:d.picture||''}))}catch(e){}renderAll()}
function loadGsi(cb){if(window.google&&google.accounts&&google.accounts.id)return cb();var s=document.querySelector('script[src="https://accounts.google.com/gsi/client"]');if(s){s.addEventListener('load',cb);return}s=document.createElement('script');s.src='https://accounts.google.com/gsi/client';s.async=true;s.defer=true;s.onload=cb;s.onerror=function(){document.querySelectorAll('.rahma-gmail-status').forEach(function(el){el.textContent='Gmail sign-in could not load. Check your connection and try again.'})};document.head.appendChild(s)}
function mount(box){if(box.dataset.done)return;box.dataset.done='1';var u=savedUser();box.innerHTML='';var st=document.createElement('div');st.className='rahma-gmail-status';st.style.cssText='font-size:13px;margin:4px 0 8px;color:#445';if(u&&u.email){st.textContent='Signed in with Gmail: '+(u.name?u.name+' - ':'')+u.email;box.appendChild(st);var out=document.createElement('button');out.type='button';out.textContent='Sign out of Gmail';out.onclick=function(){try{localStorage.removeItem('rahmaGmailUser')}catch(e){}if(window.google&&google.accounts&&google.accounts.id)google.accounts.id.disableAutoSelect();renderAll()};box.appendChild(out);return}st.textContent='Sign in with Gmail to save your profile on this device.';box.appendChild(st);var btn=document.createElement('div');box.appendChild(btn);loadGsi(function(){try{google.accounts.id.initialize({client_id:CID,callback:onCredential,auto_select:false});google.accounts.id.renderButton(btn,{theme:'outline',size:'large',text:'signin_with',shape:'pill',width:260})}catch(e){st.textContent='Gmail sign-in failed to start. In Google Cloud add https://www.theholyquran.site as an Authorized JavaScript origin.'}})}
function renderAll(){document.querySelectorAll('.rahma-gmail-box').forEach(function(b){delete b.dataset.done;mount(b)})}
function scan(){var nodes=[].slice.call(document.querySelectorAll('div,section,aside'));var matches=nodes.filter(function(el){var t=el.textContent||'';return t.indexOf('Your Rahma profile')>-1&&t.indexOf('My Bookmarks')>-1&&t.length<1500});if(!matches.length)return;matches.sort(function(a,b){return (a.textContent||'').length-(b.textContent||'').length});var el=matches[0];if(el.querySelector('.rahma-gmail-box'))return;document.querySelectorAll('.rahma-gmail-box').forEach(function(b){b.remove()});var box=document.createElement('div');box.className='rahma-gmail-box';box.style.cssText='margin:12px 0;padding:10px;border:1px solid #d8e6dc;border-radius:12px;background:#f4faf5';var links=el.querySelectorAll('a,button');var first=null;for(var i=0;i<links.length;i++){if((links[i].textContent||'').indexOf('My Bookmarks')>-1){first=links[i];break}}if(first&&first.parentNode)first.parentNode.insertBefore(box,first);else el.appendChild(box);mount(box)}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',scan);else scan();
setInterval(scan,1500);document.addEventListener('click',function(){setTimeout(scan,300)},true);
}catch(e){}})();

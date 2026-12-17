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

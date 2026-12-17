/* Rahma Quran layout enhancements: tags existing reader parts for
   quran-layout.css, adds Popular surah shortcuts and a
   Verse-by-Verse / Reading toggle. No content or data is changed. */
(function(){
'use strict';
function txt(el){return (el&&el.textContent||'').replace(/\s+/g,' ').trim();}
function climb(el,stop){var n=el;while(n&&n.parentElement&&n.parentElement!==stop&&n.parentElement!==document.body){if(n.parentElement.children.length>1)break;n=n.parentElement;}return n;}
function tag(){
 var reader=document.querySelector('[aria-label="Quran Majeed reader"]');
 if(!reader)return;
 var h=reader.querySelector('h2');
 if(h){var hero=climb(h,reader);if(hero&&hero!==reader)hero.classList.add('ql-hero');}
 var input=reader.querySelector('input[type="search"],input[placeholder*="Search"],input[placeholder*="surah"]');
 var wrap=null;
 if(input){wrap=climb(input,reader);if(wrap&&wrap!==reader)wrap.classList.add('ql-searchwrap');}
 var toolbar=reader.querySelector('[aria-label="Reader options"]');
 if(toolbar){var bar=climb(toolbar,reader);(bar&&bar!==reader?bar:toolbar).classList.add('ql-toolbar');}
 var stats=reader.querySelector('[aria-label="Our reach so far"]');
 if(stats){stats.classList.add('ql-stats');if(reader.lastElementChild!==stats)reader.appendChild(stats);}
 reader.querySelectorAll('button').forEach(function(b){
   if(/Ayahs/.test(txt(b))&&txt(b).length<90){b.classList.add('ql-surah-card');if(b.parentElement)b.parentElement.classList.add('ql-surah-grid');}
 });
 reader.querySelectorAll('div,article,section').forEach(function(el){
   var t=txt(el);
   if(t.length>40&&t.length<1400&&/URDU TARJUMA/.test(t)&&/ENGLISH/.test(t)){
     var childMatch=false;
     el.querySelectorAll('div,article,section').forEach(function(c){var ct=txt(c);if(ct.length>40&&/URDU TARJUMA/.test(ct)&&/ENGLISH/.test(ct))childMatch=true;});
     if(!childMatch)el.classList.add('ql-verse');
   }
   if(t.length>10&&t.length<700&&/^(URDU TARJUMA|ENGLISH|ROMAN)\b/.test(t))el.classList.add('ql-trans');
 });
 document.querySelectorAll('button').forEach(function(b){if(/Ask Hani/.test(txt(b))){var w=climb(b,document.body);(w||b).classList.add('ql-hani');}});
 var cookie=document.querySelector('[aria-label="Cookie consent"]');
 if(cookie)cookie.classList.add('ql-cookie');
 if(wrap&&!reader.querySelector('.ql-popular')){
   var row=document.createElement('div');row.className='ql-popular';
   row.innerHTML='<span>Mashhoor Suratein:</span>';
   [['Surah Yaseen','Yaseen'],['Surah Al-Kahf','Al-Kahf'],['Surah Al-Mulk','Al-Mulk'],['Surah Al-Ikhlas','Al-Ikhlas'],['Ayatul Kursi','Al-Baqarah']].forEach(function(p){
     var b=document.createElement('button');b.type='button';b.textContent=p[0];
     b.addEventListener('click',function(){
       if(!input)return;
       input.focus();input.value=p[1];
       input.dispatchEvent(new Event('input',{bubbles:true}));
       input.dispatchEvent(new Event('change',{bubbles:true}));
       var go=null;reader.querySelectorAll('button').forEach(function(x){if(txt(x)==='Search')go=x;});
       if(go)go.click();
       wrap.scrollIntoView({behavior:'smooth',block:'center'});
     });
     row.appendChild(b);
   });
   wrap.after(row);
 }
 var barEl=reader.querySelector('.ql-toolbar');
 if(barEl&&!barEl.querySelector('.ql-viewtoggle')){
   var tg=document.createElement('span');tg.className='ql-viewtoggle';tg.setAttribute('role','group');tg.setAttribute('aria-label','Reading view');
   [['Verse by Verse',false],['Reading',true]].forEach(function(p,i){
     var b=document.createElement('button');b.type='button';b.textContent=p[0];
     b.setAttribute('aria-pressed',i===0?'true':'false');
     b.addEventListener('click',function(){
       reader.classList.toggle('ql-reading',p[1]);
       tg.querySelectorAll('button').forEach(function(x){x.setAttribute('aria-pressed',x===b?'true':'false');});
       try{localStorage.setItem('rahma-reading-view',p[1]?'reading':'verse');}catch(e){}
     });
     tg.appendChild(b);
   });
   barEl.appendChild(tg);
   try{if(localStorage.getItem('rahma-reading-view')==='reading')tg.querySelectorAll('button')[1].click();}catch(e){}
 }
}
function start(){tag();var t;new MutationObserver(function(){clearTimeout(t);t=setTimeout(tag,250);}).observe(document.body,{childList:true,subtree:true});}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start);else start();
})();

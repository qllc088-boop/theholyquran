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
function run(){try{fixText(document.body);removeDonate(document.body);cleanNewHomepage();}catch(e){}}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',run);else run();
var queued=false;
new MutationObserver(function(){
  if(queued)return;queued=true;
  setTimeout(function(){queued=false;run();},50);
}).observe(document.documentElement,{childList:true,subtree:true});
})();

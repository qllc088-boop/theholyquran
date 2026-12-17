/* Rahma site-wide fixes: English-first labels, no Donate button. Injected by Pages workflow into every page. */
(function(){
'use strict';
var MAP={
'Pichli Surah':'Previous Surah','Agli Surah':'Next Surah','Pichla':'Previous','Agla':'Next',
'Yeh page nahi mila':'Page not found','Yeh page nahi mila.':'Page not found.',
'Bismillah Rahman Raheem':'Bismillah ar-Rahman ar-Rahim',
'Aap of pasandeeda Surah':'Your favourite Surah',
'Home Page':'Home','Wapas Home':'Back to Home','Home Wapas':'Back to Home'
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
function run(){try{fixText(document.body);removeDonate(document.body);}catch(e){}}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',run);else run();
var queued=false;
new MutationObserver(function(){
  if(queued)return;queued=true;
  setTimeout(function(){queued=false;run();},400);
}).observe(document.documentElement,{childList:true,subtree:true});
})();

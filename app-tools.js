(function(){
var base=window.RAHMA_BASE||'../',path=location.pathname;
function save(k,v){try{localStorage.setItem(k,JSON.stringify(v));}catch(e){}}
function load(k,d){try{var v=JSON.parse(localStorage.getItem(k));return v==null?d:v;}catch(e){return d;}}
if(path!=='/'&&path!=='/index.html')save('rahmaLastRead',{title:document.title,url:location.href,at:Date.now()});
var today=new Date().toISOString().slice(0,10),streak=load('rahmaStreak',{count:0,last:''});
if(streak.last!==today){var y=new Date(Date.now()-864e5).toISOString().slice(0,10);streak.count=streak.last===y?streak.count+1:1;streak.last=today;save('rahmaStreak',streak);}
window.bookmarkPage=function(title,url){var b=load('rahmaBookmarks',[]);if(!b.some(function(x){return x.url===url;}))b.unshift({title:title||document.title,url:url||location.href,at:Date.now()});save('rahmaBookmarks',b.slice(0,100));alert('Bookmark save ho gaya.');};
function init(){
 try{var f=document.querySelector('footer');if(f&&f.textContent.indexOf('438-9542')<0){var c=document.createElement('div');c.style.cssText='margin-top:8px;font-size:.92rem';c.innerHTML='WhatsApp / Phone: <a href="https://wa.me/12724389542" target="_blank" rel="noopener">+1 (272) 438-9542</a> \u00b7 <a href="tel:+12724389542">Call</a>';f.appendChild(c);}if(f&&f.innerHTML.indexOf('play.google.com/store/apps/details?id=shop.jnplaptop.rahma.rahma_namaz_quran')<0){var d=document.createElement('div');d.style.cssText='margin-top:10px';d.innerHTML='<a href="https://play.google.com/store/apps/details?id=shop.jnplaptop.rahma.rahma_namaz_quran" target="_blank" rel="noopener" style="display:inline-block;background:#0b6b4f;color:#fff;text-decoration:none;font-weight:700;padding:10px 20px;border-radius:999px"><svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true" style="vertical-align:-3px;margin-right:6px"><path fill="#00d2ff" d="M3 2v20l11-10z"/><path fill="#ffe900" d="M14 12 3 2l13.5 7.5z"/><path fill="#ff3a44" d="M14 12 3 22l13.5-7.5z"/><path fill="#00f076" d="M16.5 9.5 14 12l2.5 2.5 3.8-2.1c1-.6 1-1.8 0-2.4z"/></svg>Download App on Google Play</a>';f.appendChild(d);}}catch(e){}
 if(document.getElementById('rahmaQuickbar'))return;
 var s=document.createElement('style');
 s.textContent='#rahmaQuickbar{position:fixed;left:50%;transform:translateX(-50%);bottom:0;z-index:9998;display:flex;gap:2px;background:rgba(255,255,255,.96);backdrop-filter:blur(12px);border:1px solid #e3ded2;border-bottom:0;border-radius:18px 18px 0 0;padding:8px 10px calc(8px + env(safe-area-inset-bottom));box-shadow:0 -8px 30px rgba(0,0,0,.12);width:min(560px,100%)}#rahmaQuickbar a{flex:1;text-align:center;color:#43514a;text-decoration:none;font:700 11px system-ui;padding:4px 2px;border-radius:12px}#rahmaQuickbar a span{display:block;font-size:20px;line-height:1.2}#rahmaQuickbar a.active{color:#0b6b4f;background:#e8f3ee}body{padding-bottom:86px}';
 document.head.appendChild(s);
 var items=[['🏠','Home',''],['🕌','Namaz','namaz-times/'],['📖','Quran','read-quran/'],['🔖','Bookmarks','bookmarks/'],['🔔','Reminders','reminders/']];
 var nav=document.createElement('nav');nav.id='rahmaQuickbar';nav.setAttribute('aria-label','Quick navigation');
 nav.innerHTML=items.map(function(x){var href=base+x[2];var active=x[2]&&path.indexOf('/'+x[2])===0?' class="active"':'';return '<a href="'+href+'"'+active+'><span>'+x[0]+'</span>'+x[1]+'</a>';}).join('');
 document.body.appendChild(nav);
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();

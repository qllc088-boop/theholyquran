(function(){
'use strict';
try{localStorage.setItem('rahma-theme','light');}catch(e){}
document.documentElement.setAttribute('data-theme','light');
document.documentElement.classList.remove('dark');
var css='body{background:#fff7e8!important;color:#173b2c!important;font-family:Inter,system-ui,sans-serif!important;padding-bottom:96px!important}'
+'body.pic-on>header,body.pic-on>footer,body.pic-on #haniBtn,body.pic-on .bottomNav,body.pic-on #mobileBottomNav,body.pic-on nav[aria-label="Bottom navigation"]{display:none!important}'
+'body.pic-on main>*:not(#picHome){display:none!important}'
+'#picHome{max-width:560px;margin:0 auto;padding:18px 18px 28px;box-sizing:border-box}'
+'.pic-top{display:flex;align-items:center;justify-content:space-between;margin:2px 0 22px}'
+'.pic-logo{font-size:30px;font-weight:900;color:#0b6b4f}.pic-logo span{color:#e75480}'
+'.pic-icons{display:flex;gap:10px}.pic-icons a{width:42px;height:42px;border-radius:50%;background:#fff;border:1px solid #f0dfc2;display:grid;place-items:center;text-decoration:none;font-size:19px}'
+'.pic-hello>div{flex:1;min-width:0}.pic-hani{display:block!important;width:96px}.pic-hello{display:flex;align-items:center;justify-content:space-between;gap:14px}'
+'.pic-hello h1{font-size:34px;line-height:1.08;margin:0 0 8px;color:#173b2c}.pic-hello p{margin:0;color:#7a6a55;font-size:15px;line-height:1.45}'
+'.pic-hani{flex:0 0 auto;text-align:center;background:none;border:0;cursor:pointer;color:#173b2c;font-weight:800}'
+'.pic-hani .face{display:flex!important;align-items:center;justify-content:center;margin:0 auto;width:88px;height:92px;border-radius:50%;background:radial-gradient(circle at 50% 38%,#ffe3ee 0 34%,#f6a8c1 35% 62%,#e75480 63%);display:grid;place-items:center;font-size:56px;border:4px solid #fff;box-shadow:0 10px 26px rgba(231,84,128,.28)}'
+'.pic-hani small{display:block;margin-top:6px}.pic-hani small b{color:#e75480}'
+'.pic-download{display:flex;align-items:center;justify-content:center;gap:8px;margin:18px 0 0;background:#0b6b4f;color:#fff!important;text-decoration:none;font-weight:900;font-size:17px;padding:15px 18px;border-radius:999px;box-shadow:0 12px 28px rgba(11,107,79,.32)}'
+'.pic-search{margin:22px 0 14px;background:#fff;border:1px solid #f0dfc2;border-radius:999px;display:flex;align-items:center;gap:10px;padding:0 18px;box-shadow:0 6px 20px rgba(120,90,40,.07)}'
+'.pic-search input{border:0;outline:0;background:transparent;width:100%;height:54px;font-size:16px;color:#173b2c}'
+'.pic-tabs{display:flex;gap:9px;overflow:auto;padding:2px 0 14px}'
+'.pic-tabs a,.pic-tabs button{flex:0 0 auto;border:1px solid #ecd9b8;background:#fff;color:#5c4d38;border-radius:999px;padding:10px 18px;font-weight:800;text-decoration:none;font-size:14px;cursor:pointer}'
+'.pic-tabs .on{background:#0b6b4f;color:#fff;border-color:#0b6b4f}'
+'.pic-verse{background:linear-gradient(135deg,#0b6b4f,#12805f);color:#fff;border-radius:26px;padding:22px;box-shadow:0 14px 30px rgba(11,107,79,.22);margin:4px 0 24px}'
+'.pic-verse small{letter-spacing:.14em;text-transform:uppercase;color:#ffe1a8;font-weight:900}'
+'.pic-verse .ar{font-size:30px;line-height:1.9;text-align:right;margin:10px 0 6px}'
+'.pic-verse p{margin:0;color:#eafff5;line-height:1.55}.pic-verse b{color:#ffe1a8}'
+'.pic-head{display:flex;align-items:center;justify-content:space-between;margin:0 0 13px}.pic-head h2{margin:0;font-size:24px}.pic-head a{color:#e75480;font-weight:900;text-decoration:none}'
+'.pic-grid{display:grid;grid-template-columns:1fr 1fr;gap:13px}'
+'.pic-card{display:block;text-decoration:none;background:#fff;border:1px solid #f0dfc2;border-radius:22px;padding:16px;text-align:left;cursor:pointer;box-shadow:0 7px 20px rgba(120,90,40,.06);color:#173b2c;min-height:118px}'
+'.pic-num{width:34px;height:34px;border-radius:12px;background:#fff1d6;color:#0b6b4f;display:grid;place-items:center;font-weight:900;margin-bottom:11px}'
+'.pic-card h3{margin:0 0 4px;font-size:17px}.pic-card p{margin:0;color:#8a795f;font-size:12.5px;line-height:1.45}.pic-card .arname{float:right;font-size:21px;color:#0b6b4f}'
+'#picNav{position:fixed;left:50%;transform:translateX(-50%);bottom:12px;width:min(560px,calc(100% - 20px));background:rgba(255,255,255,.97);border:1px solid #f0dfc2;border-radius:26px;box-shadow:0 16px 38px rgba(90,65,25,.18);display:grid;grid-template-columns:repeat(6,1fr);padding:9px 6px;z-index:9999;box-sizing:border-box}'
+'#picNav a,#picNav button{background:none;border:0;text-decoration:none;color:#7a6a55;display:flex;flex-direction:column;align-items:center;gap:3px;font-size:11px;font-weight:800;cursor:pointer;padding:4px 0}'
+'#picNav .ic{font-size:21px;line-height:1}#picNav .on{color:#0b6b4f}#picNav .haniNav .ic{width:42px;height:42px;margin-top:-24px;border-radius:50%;background:#f6a8c1;border:3px solid #fff;display:grid;place-items:center;font-size:25px;box-shadow:0 8px 18px rgba(231,84,128,.35)}'
+'#picProfile{display:none;position:fixed;left:50%;transform:translateX(-50%);bottom:96px;width:min(420px,calc(100% - 32px));background:#fff;border:1px solid #f0dfc2;border-radius:24px;padding:20px;z-index:10000;box-shadow:0 20px 44px rgba(90,65,25,.22)}'
+'#picProfile a{display:block;padding:11px 0;color:#0b6b4f;font-weight:800;text-decoration:none;border-top:1px solid #f6ead2}';
var st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
function openHani(){var b=document.getElementById('haniBtn');if(b)b.click();}
function build(){
 var main=document.querySelector('main');if(!main||document.getElementById('picHome'))return;
 document.body.classList.add('pic-on');
 var s=document.createElement('section');s.id='picHome';
 s.innerHTML='<div class="pic-top"><div class="pic-logo">☪ Rahma<span>.</span></div><div class="pic-icons"><a href="/reminders/" aria-label="Reminders">🔔</a><a href="/bookmarks/" aria-label="Profile">👤</a></div></div>'
 +'<div class="pic-hello"><div><h1>Hello Friend 👋</h1><p>May Allah bless your day.<br>What would you like to read today?</p></div>'
 +'<button class="pic-hani" id="picHani" type="button"><span class="face">🧕🏽</span><small><b>Hani</b></small></button></div>'
 +'<a class="pic-download" href="https://play.google.com/store/apps/details?id=shop.jnplaptop.rahma.rahma_namaz_quran" target="_blank" rel="noopener">▶ Download App on Google Play</a>'
 +'<label class="pic-search">🔍<input id="picSearch" type="search" placeholder="Search Quran, surah or verse…" aria-label="Search Quran"></label>'
 +'<nav class="pic-tabs"><button class="on" type="button">All</button><a href="/juz/">Juz</a><a href="/bookmarks/">Bookmarks</a><button id="picRecent" type="button">Recently</button></nav>'
 +'<div class="pic-verse"><small>Verse of the Day</small><div class="ar">فَإِنَّ مَعَ الْعُسْرِ يُسْرًا</div><p>“Indeed, with hardship comes ease.” <b>— Surah Ash-Sharh 94:6</b></p></div>'
 +'<div class="pic-head" id="picSurahs"><h2>Surahs</h2><a href="/read-quran/">See all</a></div>'
 +'<div class="pic-grid" id="picGrid"><p>Loading surahs…</p></div>';
 main.insertBefore(s,main.firstChild);
 var nav=document.createElement('nav');nav.id='picNav';
 nav.innerHTML='<a class="on" href="/"><span class="ic">🏠</span>Home</a><a href="/read-quran/"><span class="ic">📖</span>Surahs</a><a href="/bookmarks/"><span class="ic">🔖</span>Bookmarks</a><button class="haniNav" id="picNavHani" type="button"><span class="ic">🧕🏽</span>Hani</button><a href="/quran-audio/"><span class="ic">🎧</span>Audio</a><button id="picNavProfile" type="button"><span class="ic">👤</span>Profile</button>';
 document.body.appendChild(nav);
 var prof=document.createElement('div');prof.id='picProfile';
 prof.innerHTML='<h2 style="margin:0 0 6px">Hello Friend 👋</h2><p style="color:#7a6a55">Your Rahma profile</p><a href="/bookmarks/">🔖 My Bookmarks</a><a href="/reminders/">🔔 Reminders</a><a href="/about-us/">ℹ️ About Rahma</a>';
 document.body.appendChild(prof);
 document.getElementById('picHani').onclick=openHani;
 document.getElementById('picNavHani').onclick=openHani;
 document.getElementById('picNavProfile').onclick=function(){prof.style.display=prof.style.display==='block'?'none':'block';};
 document.getElementById('picRecent').onclick=function(){document.getElementById('picSurahs').scrollIntoView({behavior:'smooth'});};
 loadCards();
 document.getElementById('picSearch').addEventListener('input',function(e){var q=e.target.value.toLowerCase();document.querySelectorAll('.pic-card').forEach(function(c){c.style.display=c.textContent.toLowerCase().indexOf(q)>-1?'':'none';});});
}
function loadCards(){fetch('https://api.alquran.cloud/v1/surah').then(function(r){return r.json();}).then(function(j){var grid=document.getElementById('picGrid');if(!grid)return;grid.innerHTML='';j.data.forEach(function(s){var a=document.createElement('a');a.className='pic-card';a.href='/read-quran/';a.innerHTML='<span class="arname">'+s.name+'</span><span class="pic-num">'+s.number+'</span><h3>'+s.englishName+'</h3><p>'+s.englishNameTranslation+' • '+s.revelationType+' • '+s.numberOfAyahs+' verses</p>';grid.appendChild(a);});}).catch(function(){fillCards();});} function fillCards(){
 var tries=0;
 var iv=setInterval(function(){
  tries++;document.querySelectorAll('button').forEach(function(b){if(b.textContent.trim()==='Ask Hani')b.style.setProperty('display','none','important');});
  var btns=[].slice.call(document.querySelectorAll('button')).filter(function(b){return /verses/.test(b.textContent)&&/^\d/.test(b.textContent.trim())&&!b.closest('#picHome');});
  if(btns.length<10&&tries<150)return;
  clearInterval(iv);
  var grid=document.getElementById('picGrid');if(!grid)return;grid.innerHTML='';
  btns.slice(0,114).forEach(function(b){
   var cl=b.cloneNode(true);cl.querySelectorAll('*').forEach(function(e){e.appendChild(document.createTextNode(' '));});var t=cl.textContent.replace(/\s+/g,' ').trim();
   var m=t.match(/^(\d+)\s+(.+?)\s+([\u0600-\u06FF\s]+?)\s+(.+)$/);
   var card=document.createElement('button');card.type='button';card.className='pic-card';
   if(m)card.innerHTML='<span class="arname">'+m[3]+'</span><span class="pic-num">'+m[1]+'</span><h3>'+m[2]+'</h3><p>'+m[4]+'</p>';
   else card.innerHTML='<h3>'+t+'</h3>';
   card.onclick=function(){document.body.classList.remove('pic-on');var p=document.getElementById('picHome');if(p)p.remove();b.click();window.scrollTo(0,0);};
   grid.appendChild(card);
  });
  if(!btns.length)grid.innerHTML='<p>Open <a href="/read-quran/">Read Quran</a> to browse surahs.</p>';
 },400);
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',build);else build();
})();

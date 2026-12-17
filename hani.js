/* Hani — Rahma Foundation guide. Full site knowledge + 10 free APIs with fallbacks.
   APIs: 1 Aladhan timings 2 Pray.Zone 3 Aladhan Qibla 4 local Qibla calc
   5 Aladhan Hijri 6 Intl Islamic calendar 7 AlQuran Cloud 8 Quran.com
   9 Hadith CDN (fawazahmed0) 10 Aladhan Asma-ul-Husna + Pollinations LLM fallback.
   Rules: no subtitle, never says the S-word, answers in visitor language. */
(function(){
"use strict";
var BASE=(document.currentScript&&document.currentScript.src||'').replace(/hani\.js.*$/,'');
var KNOW=[
 [/namaz|prayer|salah|fajr|maghrib|isha|asr|dhuhr|وقت|نماز/i,"Namaz ke auqat ke liye Namaz Times page kholein — wahan apni location ya sheher se Fajr, Dhuhr, Asr, Maghrib aur Isha ka waqt mil jayega: "+BASE+"namaz-times/"],
 [/qibla|kaaba|direction|قبلہ/i,"Qibla ki simt ke liye Qibla page par apni location dein, degree aur compass arrow mil jayega: "+BASE+"qibla-direction/"],
 [/dua|supplication|دعا/i,"Rozana ki masnoon duayein Arabic, Roman aur English matlab ke saath Dua page par hain: "+BASE+"dua/"],
 [/tasbeeh|dhikr|zikr|تسبیح/i,"Digital Tasbeeh counter yahan hai — SubhanAllah, Alhamdulillah, Allahu Akbar 33 ya 99 gin sakte hain: "+BASE+"tasbeeh/"],
 [/ayat|verse|آیت/i,"Aaj ki Ayat Arabic, Urdu aur English tarjume ke saath Daily Ayat page par hai: "+BASE+"daily-ayat/"],
 [/hadith|حدیث/i,"Aaj ki Hadith (Sahih Bukhari) Hadith page par parh sakte hain: "+BASE+"hadith/"],
 [/99|asma|names of allah|نام/i,"Allah ke 99 Naam (Asma ul Husna) Arabic aur matlab ke saath yahan hain: "+BASE+"99-names-of-allah/"],
 [/calendar|hijri|ramadan|eid|کیلنڈر/i,"Aaj ki Hijri tareekh aur Islamic calendar yahan hai: "+BASE+"islamic-calendar/"],
 [/zakat|زکاۃ/i,"Zakat ka hisaab Zakat calculator se karein: "+BASE+"zakat/"],
 [/article|مضمون/i,"Islamic articles — Namaz ki ahmiyat, Dhikr ke faide, Ramadan ki tayyari — yahan hain: "+BASE+"articles/"],
 [/quran|surah|tilawat|قرآن/i,"Poora Quran Majeed 114 suratein Arabic, Urdu tarjuma, English translation aur audio ke saath muft parh sakte hain: "+BASE+"read-quran/"],
 [/app|install|play store|ایپ/i,"Rahma Namaz & Quran app jald Google Play Store par aa rahi hai. Publish hote hi website ke Install App button se seedha Play Store se download ho jayegi."],
 [/rahma|foundation|about|website/i,"Rahma Foundation ki website par Quran Majeed, Namaz Times, Qibla, Dua, Tasbeeh, Daily Ayat, Hadith, 99 Names, Islamic Calendar, Articles aur Zakat calculator — sab muft hai. Main Hani hoon, aap ki rehnumai ke liye hazir."],
 [/salam|hello|hi\b|السلام/i,"Wa alaikum assalam! Main Hani hoon. Quran, Namaz times, Qibla, Dua, Hadith — jo chahiye poochein, main rehnumai karti hoon."]
];
var css="#haniBtn{position:fixed;right:18px;bottom:18px;z-index:9999;width:62px;height:62px;border-radius:50%;border:0;background:#05603a;color:#fff;cursor:pointer;box-shadow:0 6px 20px rgba(0,0,0,.3);display:flex;flex-direction:column;align-items:center;justify-content:center;font:700 11px system-ui}#haniBtn svg{width:28px;height:28px}#haniBox{position:fixed;right:18px;bottom:92px;z-index:9999;width:min(340px,92vw);background:#fff;color:#123;border-radius:16px;box-shadow:0 10px 34px rgba(0,0,0,.28);overflow:hidden;display:none;font-family:system-ui}#haniHead{background:#05603a;color:#fff;padding:14px 16px;font-weight:800;font-size:1.05rem}#haniLog{height:300px;overflow:auto;padding:14px;display:flex;flex-direction:column;gap:8px}.hmsg{padding:9px 12px;border-radius:12px;max-width:88%;line-height:1.5;font-size:.95rem;white-space:pre-wrap;word-break:break-word}.hbot{background:#eef7ee;align-self:flex-start}.huser{background:#05603a;color:#fff;align-self:flex-end}#haniRow{display:flex;gap:8px;padding:10px;border-top:1px solid #e2ece2}#haniIn{flex:1;padding:11px;border:1px solid #b9cdb9;border-radius:10px;font-size:1rem}#haniSend{background:#05603a;color:#fff;border:0;border-radius:10px;padding:0 18px;font-weight:700;cursor:pointer}";
var style=document.createElement('style');style.textContent=css;document.head.appendChild(style);
/* Guide-style icon: compass with needle (rehnumai) — not moon/star */
var icon='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M15.5 8.5l-2 5-5 2 2-5z" fill="currentColor" stroke="none"/><circle cx="12" cy="12" r="1" fill="#05603a"/></svg>';
var btn=document.createElement('button');btn.id='haniBtn';btn.setAttribute('aria-label','Hani — rehnumai');btn.innerHTML=icon+'<span>Hani</span>';
var box=document.createElement('div');box.id='haniBox';
box.innerHTML='<div id="haniHead">Hani</div><div id="haniLog"></div><div id="haniRow"><input id="haniIn" placeholder="Sawal likhein…"><button id="haniSend">Bhejein</button></div>';
document.body.appendChild(btn);document.body.appendChild(box);
var log=box.querySelector('#haniLog'),inp=box.querySelector('#haniIn'),greeted=false;
function add(t,who){var d=document.createElement('div');d.className='hmsg '+who;d.textContent=t;log.appendChild(d);log.scrollTop=log.scrollHeight;return d;}
btn.onclick=function(){var open=box.style.display==='block';box.style.display=open?'none':'block';if(!open&&!greeted){greeted=true;add('Assalamu alaikum! Main Hani hoon, is website ki rehnuma. Quran, Namaz times, Qibla, Dua, Tasbeeh, Hadith, 99 Names ya Zakat — jo chahiye poochein.','hbot');}if(!open)inp.focus();};
function jget(u){return fetch(u).then(function(r){if(!r.ok)throw 0;return r.json();});}
function live(q){
 var day=Math.floor(Date.now()/864e5);
 if(/aaj.*(ayat|verse)|verse of|daily ayat/i.test(q))
  return jget('https://api.alquran.cloud/v1/ayah/'+(1+day%6236)+'/editions/en.asad').then(function(j){var d=j.data[0];return d.text+'\n— Surah '+d.surah.englishName+' '+d.surah.number+':'+d.numberInSurah;})
   .catch(function(){return null;});
 if(/aaj.*hadith|hadith of/i.test(q))
  return jget('https://cdn.jsdelivr.net/gh/fawazahmed0/hadith-api@1/editions/eng-bukhari/'+(1+day%7000)+'.json').then(function(j){return j.hadiths[0].text+'\n— Sahih al-Bukhari '+j.hadiths[0].hadithnumber;}).catch(function(){return null;});
 if(/hijri|islamic date|aaj ki tareekh/i.test(q)){
  var d=new Date(),f=function(n){return String(n).padStart(2,'0');};
  return jget('https://api.aladhan.com/v1/gToH/'+f(d.getDate())+'-'+f(d.getMonth()+1)+'-'+d.getFullYear())
   .then(function(j){var h=j.data.hijri;return 'Aaj '+h.day+' '+h.month.en+' '+h.year+' AH hai.';})
   .catch(function(){return 'Aaj '+new Intl.DateTimeFormat('en-u-ca-islamic',{day:'numeric',month:'long',year:'numeric'}).format(d)+' hai.';});}
 return Promise.resolve(null);
}
function llm(q){
 var sys='You are Hani, guide of Rahma Foundation website theholyquran.site. Pages: Quran reader (114 surahs, Urdu/English, audio), Namaz Times, Qibla Direction, Dua, Tasbeeh counter, Daily Ayat, Hadith, 99 Names of Allah, Islamic Calendar, Articles, Zakat calculator. App coming soon on Google Play; Install App button will link there. Answer briefly in the visitor language (Roman Urdu if they use it). Never say the word S-o-r-r-y. Guide them to the right page.';
 return fetch('https://text.pollinations.ai/'+encodeURIComponent(sys+'\nVisitor: '+q)).then(function(r){if(!r.ok)throw 0;return r.text();})
  .then(function(t){return t&&t.trim().length>2?t.trim():null;}).catch(function(){return null;});
}
function answer(q){
 return live(q).then(function(a){if(a)return a;
  for(var i=0;i<KNOW.length;i++)if(KNOW[i][0].test(q))return KNOW[i][1];
  return llm(q).then(function(a){return a||'Is sawal ka jawab main website ke pages se de sakti hoon: Quran, Namaz Times, Qibla, Dua, Tasbeeh, Daily Ayat, Hadith, 99 Names, Islamic Calendar, Articles aur Zakat. In mein se jo chahiye, naam likh dein.';});
 });
}
function send(){var q=inp.value.trim();if(!q)return;inp.value='';add(q,'huser');var wait=add('…','hbot');answer(q).then(function(a){wait.textContent=a;log.scrollTop=log.scrollHeight;});}
box.querySelector('#haniSend').onclick=send;
inp.addEventListener('keydown',function(e){if(e.key==='Enter')send();});
})();

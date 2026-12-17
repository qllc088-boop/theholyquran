/* Rahma — English-first Quran reader. Full hand-written UI locales: en (default), ur, roman, ar. No word-by-word auto-translation. Data: free AlQuran Cloud + Aladhan APIs. */
(function(){
'use strict';
var I18N={
en:{skip:"Skip to content",brandSub:"The Holy Quran",navQuran:"Quran",navPrayer:"Prayer Times",navQibla:"Qibla",navDuas:"Duas",navTasbeeh:"Tasbeeh",navTafsir:"Tafsir",language:"Language",heroTitle:"Read, listen to and study the Holy Quran",heroLead:"English first, with Urdu, Roman Urdu and Arabic. All 114 Surahs and 30 Juz, verse by verse, with translation, transliteration and audio — free, with no ads and no account needed.",searchLabel:"Search the Quran",searchPh:"Search a Surah, a verse like 2:255, or a word like mercy",searchBtn:"Search",continueTitle:"Continue reading",continueBtn:"Continue",verseTitle:"Verse of the day",loading:"Loading…",prayerTitle:"Prayer times",prayerLead:"See today’s prayer times for your location, or open the full prayer timetable by city.",locateBtn:"Use my location",prayerOpen:"Open prayer times",playAll:"▶ Play all",translit:"Transliteration",close:"Close",browseTitle:"Browse the Quran",browseLead:"Choose a Surah or a Juz to start reading. Your place is saved on this device.",tabSurah:"Surahs",tabJuz:"Juz",filterLabel:"Filter Surahs",filterPh:"Filter by name, meaning or number",toolsTitle:"Daily worship tools",toolsLead:"Everything you need each day, in one place.",toolPrayer:"Accurate times by city, with countdown",toolQibla:"Find the direction of the Kaaba",toolDuas:"Supplications for every occasion",toolTasbeeh:"Digital counter for dhikr",toolDaily:"Daily Ayah",toolDailySub:"A verse to reflect on each day",toolTafsir:"Understand the meaning in depth",toolBookmarks:"Bookmarks",toolBookmarksSub:"Verses you saved on this device",toolReminders:"Reminders",toolRemindersSub:"Gentle reminders to read and pray",aboutTitle:"About Rahma",aboutP1:"Rahma exists for one purpose: to make the words of Allah easy to read, hear and understand for everyone, wherever they are. The full Quran is here in Arabic, with an English translation first, and Urdu, Roman Urdu and Arabic alongside it.",aboutP2:"There are no ads and no account is needed. Your bookmarks, language and reading place stay on your own device. If this site helps you, please share it with your family and friends so the benefit continues.",sourceNote:"Quran text, translations, transliteration and recitation are provided through the free AlQuran Cloud API. Prayer times are provided through the free Aladhan API. Please verify prayer times with your local mosque.",faqTitle:"Frequently asked questions",faq1Q:"Is Rahma free to use?",faq1A:"Yes. Reading, listening, searching and all the daily tools are completely free, with no ads and no sign-up.",faq2Q:"Which languages are available?",faq2A:"English is the default language. You can switch the whole page to Urdu, Roman Urdu or Arabic from the language menu at the top, and your choice is remembered on this device.",faq3Q:"Can I listen to the recitation?",faq3A:"Yes. Open any Surah and press play on a single verse, or use Play all to listen to the whole Surah.",faq4Q:"How do I find a specific verse?",faq4A:"Type its reference in the search box, for example 2:255 for Ayat al-Kursi, or search for a Surah name or a word.",footerLead:"Read, listen to and study the Holy Quran — free for everyone, everywhere.",footerAbout:"About",footerContact:"Contact",footerPrivacy:"Privacy Policy",footerTerms:"Terms",ayahs:"ayahs",meccan:"Meccan",medinan:"Medinan",surah:"Surah",juz:"Juz",prevSurah:"← Previous Surah",nextSurah:"Next Surah →",prevJuz:"← Previous Juz",nextJuz:"Next Juz →",play:"▶ Play",pause:"⏸ Pause",copy:"Copy",copied:"Copied ✓",share:"Share",bookmark:"Bookmark",bookmarked:"Bookmarked ✓",results:"Search results",noResults:"No results found. Try a Surah name, a verse like 2:255, or another word.",error:"Something could not be loaded. Please check your connection and try again.",locating:"Finding your location…",locationDenied:"Location was not available. Please open the full prayer timetable by city.",translationNote:"English translation · Muhammad Asad",continueText:"You last opened",verseRef:"Surah"},
ur:{skip:"مواد پر جائیں",brandSub:"قرآن مجید",navQuran:"قرآن",navPrayer:"نماز کے اوقات",navQibla:"قبلہ",navDuas:"دعائیں",navTasbeeh:"تسبیح",navTafsir:"تفسیر",language:"زبان",heroTitle:"قرآن مجید پڑھیں، سنیں اور سمجھیں",heroLead:"پہلے انگریزی، ساتھ اردو، رومن اردو اور عربی۔ تمام 114 سورتیں اور 30 پارے، آیت بہ آیت، ترجمے، تلفظ اور آڈیو کے ساتھ — بالکل مفت، بغیر اشتہار اور بغیر اکاؤنٹ کے۔",searchLabel:"قرآن میں تلاش کریں",searchPh:"سورت، آیت جیسے 2:255، یا لفظ جیسے رحمت تلاش کریں",searchBtn:"تلاش کریں",continueTitle:"تلاوت جاری رکھیں",continueBtn:"جاری رکھیں",verseTitle:"آج کی آیت",loading:"لوڈ ہو رہا ہے…",prayerTitle:"نماز کے اوقات",prayerLead:"اپنے مقام کے آج کے نماز کے اوقات دیکھیں، یا شہر کے حساب سے مکمل جدول کھولیں۔",locateBtn:"میرا مقام استعمال کریں",prayerOpen:"نماز کے اوقات کھولیں",playAll:"▶ سب سنیں",translit:"تلفظ",close:"بند کریں",browseTitle:"قرآن دیکھیں",browseLead:"پڑھنا شروع کرنے کے لیے سورت یا پارہ منتخب کریں۔ آپ کی جگہ اسی آلے پر محفوظ رہتی ہے۔",tabSurah:"سورتیں",tabJuz:"پارے",filterLabel:"سورتیں چھانٹیں",filterPh:"نام، معنی یا نمبر سے چھانٹیں",toolsTitle:"روزانہ عبادت کے اوزار",toolsLead:"ہر دن کی ضرورت، ایک ہی جگہ۔",toolPrayer:"شہر کے حساب سے درست اوقات، الٹی گنتی کے ساتھ",toolQibla:"کعبہ کی سمت معلوم کریں",toolDuas:"ہر موقع کی دعائیں",toolTasbeeh:"ذکر کے لیے ڈیجیٹل کاؤنٹر",toolDaily:"روزانہ آیت",toolDailySub:"ہر دن غور کرنے کے لیے ایک آیت",toolTafsir:"معنی گہرائی سے سمجھیں",toolBookmarks:"محفوظ آیات",toolBookmarksSub:"اس آلے پر محفوظ کی گئی آیات",toolReminders:"یاد دہانیاں",toolRemindersSub:"پڑھنے اور نماز کی نرم یاد دہانی",aboutTitle:"رحمہ کے بارے میں",aboutP1:"رحمہ کا ایک ہی مقصد ہے: اللہ کے کلام کو ہر شخص کے لیے، وہ جہاں بھی ہو، پڑھنا، سننا اور سمجھنا آسان بنانا۔ یہاں پورا قرآن عربی میں موجود ہے، پہلے انگریزی ترجمے کے ساتھ، اور اردو، رومن اردو اور عربی بھی ساتھ ہیں۔",aboutP2:"یہاں کوئی اشتہار نہیں اور اکاؤنٹ کی ضرورت نہیں۔ آپ کی محفوظ آیات، زبان اور پڑھنے کی جگہ آپ کے اپنے آلے پر رہتی ہیں۔ اگر یہ ویب سائٹ آپ کے لیے مفید ہے تو اسے اپنے خاندان اور دوستوں کے ساتھ بانٹیں تاکہ فائدہ جاری رہے۔",sourceNote:"قرآن کا متن، تراجم، تلفظ اور تلاوت مفت AlQuran Cloud API کے ذریعے فراہم کیے جاتے ہیں۔ نماز کے اوقات مفت Aladhan API سے آتے ہیں۔ براہ کرم نماز کے اوقات اپنی مقامی مسجد سے بھی تصدیق کر لیں۔",faqTitle:"اکثر پوچھے گئے سوالات",faq1Q:"کیا رحمہ مفت ہے؟",faq1A:"جی ہاں۔ پڑھنا، سننا، تلاش کرنا اور تمام روزانہ اوزار بالکل مفت ہیں، بغیر اشتہار اور بغیر سائن اپ کے۔",faq2Q:"کون سی زبانیں دستیاب ہیں؟",faq2A:"انگریزی طے شدہ زبان ہے۔ آپ اوپر والے زبان مینو سے پورا صفحہ اردو، رومن اردو یا عربی میں بدل سکتے ہیں، اور آپ کا انتخاب اس آلے پر یاد رہتا ہے۔",faq3Q:"کیا میں تلاوت سن سکتا ہوں؟",faq3A:"جی ہاں۔ کوئی بھی سورت کھولیں اور ایک آیت پر پلے دبائیں، یا پوری سورت سننے کے لیے سب سنیں استعمال کریں۔",faq4Q:"میں کوئی خاص آیت کیسے تلاش کروں؟",faq4A:"تلاش خانے میں اس کا حوالہ لکھیں، مثال کے طور پر آیت الکرسی کے لیے 2:255، یا سورت کا نام یا کوئی لفظ تلاش کریں۔",footerLead:"قرآن مجید پڑھیں، سنیں اور سمجھیں — ہر کسی کے لیے، ہر جگہ مفت۔",footerAbout:"تعارف",footerContact:"رابطہ",footerPrivacy:"رازداری کی پالیسی",footerTerms:"شرائط",ayahs:"آیات",meccan:"مکی",medinan:"مدنی",surah:"سورت",juz:"پارہ",prevSurah:"پچھلی سورت",nextSurah:"اگلی سورت",prevJuz:"پچھلا پارہ",nextJuz:"اگلا پارہ",play:"▶ سنیں",pause:"⏸ روکیں",copy:"نقل کریں",copied:"نقل ہو گیا ✓",share:"بانٹیں",bookmark:"محفوظ کریں",bookmarked:"محفوظ ✓",results:"تلاش کے نتائج",noResults:"کوئی نتیجہ نہیں ملا۔ سورت کا نام، آیت جیسے 2:255، یا کوئی اور لفظ آزمائیں۔",error:"کچھ لوڈ نہیں ہو سکا۔ براہ کرم اپنا کنکشن دیکھ کر دوبارہ کوشش کریں۔",locating:"آپ کا مقام تلاش کیا جا رہا ہے…",locationDenied:"مقام دستیاب نہیں تھا۔ براہ کرم شہر کے حساب سے مکمل نماز جدول کھولیں۔",translationNote:"اردو ترجمہ · فتح محمد جالندھری",continueText:"آپ نے آخری بار کھولا تھا",verseRef:"سورت"},
roman:{skip:"Content par jayen",brandSub:"Quran Majeed",navQuran:"Quran",navPrayer:"Namaz ke Auqaat",navQibla:"Qibla",navDuas:"Duayen",navTasbeeh:"Tasbeeh",navTafsir:"Tafseer",language:"Zaban",heroTitle:"Quran Majeed parhen, sunen aur samjhen",heroLead:"Pehle English, saath Urdu, Roman Urdu aur Arabic. Tamam 114 Suraten aur 30 Paaray, ayat ba ayat, tarjume, talaffuz aur audio ke saath — bilkul muft, baghair ishtehaar aur baghair account ke.",searchLabel:"Quran mein talaash karen",searchPh:"Surah, ayat jaisay 2:255, ya lafz jaisay rehmat talaash karen",searchBtn:"Talaash karen",continueTitle:"Tilawat jaari rakhen",continueBtn:"Jaari rakhen",verseTitle:"Aaj ki ayat",loading:"Load ho raha hai…",prayerTitle:"Namaz ke auqaat",prayerLead:"Apne maqaam ke aaj ke namaz ke auqaat dekhen, ya shehar ke hisaab se mukammal jadwal kholen.",locateBtn:"Mera maqaam istemal karen",prayerOpen:"Namaz ke auqaat kholen",playAll:"▶ Sab sunen",translit:"Talaffuz",close:"Band karen",browseTitle:"Quran dekhen",browseLead:"Parhna shuru karne ke liye Surah ya Paara muntakhib karen. Aap ki jagah isi device par mehfooz rehti hai.",tabSurah:"Suraten",tabJuz:"Paaray",filterLabel:"Suraten chhanten",filterPh:"Naam, maani ya number se chhanten",toolsTitle:"Rozana ibadat ke tools",toolsLead:"Har din ki zaroorat, aik hi jagah.",toolPrayer:"Shehar ke hisaab se durust auqaat, countdown ke saath",toolQibla:"Kaaba ki simt maloom karen",toolDuas:"Har mauqe ki duayen",toolTasbeeh:"Zikr ke liye digital counter",toolDaily:"Rozana Ayat",toolDailySub:"Har din ghaur karne ke liye aik ayat",toolTafsir:"Maani gehrai se samjhen",toolBookmarks:"Mehfooz Ayat",toolBookmarksSub:"Is device par mehfooz ki gayi ayat",toolReminders:"Yaad Dehaniyan",toolRemindersSub:"Parhne aur namaz ki narm yaad dehani",aboutTitle:"Rahma ke baare mein",aboutP1:"Rahma ka aik hi maqsad hai: Allah ke kalaam ko har shakhs ke liye, woh jahan bhi ho, parhna, sunna aur samajhna aasan banana. Yahan poora Quran Arabic mein maujood hai, pehle English tarjume ke saath, aur Urdu, Roman Urdu aur Arabic bhi saath hain.",aboutP2:"Yahan koi ishtehaar nahi aur account ki zaroorat nahi. Aap ki mehfooz ayat, zaban aur parhne ki jagah aap ke apne device par rehti hain. Agar yeh website aap ke liye mufeed hai to isay apne khandan aur doston ke saath baanten taake faida jaari rahe.",sourceNote:"Quran ka matan, tarajim, talaffuz aur tilawat muft AlQuran Cloud API ke zariye faraham kiye jatay hain. Namaz ke auqaat muft Aladhan API se aatay hain. Barah-e-karam namaz ke auqaat apni muqami masjid se bhi tasdeeq kar len.",faqTitle:"Aksar poochay gaye sawalat",faq1Q:"Kya Rahma muft hai?",faq1A:"Ji haan. Parhna, sunna, talaash karna aur tamam rozana tools bilkul muft hain, baghair ishtehaar aur baghair sign-up ke.",faq2Q:"Kaun si zabanen dastiyab hain?",faq2A:"English tay shuda zaban hai. Aap oopar walay zaban menu se poora safha Urdu, Roman Urdu ya Arabic mein badal saktay hain, aur aap ka intikhab is device par yaad rehta hai.",faq3Q:"Kya main tilawat sun sakta hoon?",faq3A:"Ji haan. Koi bhi Surah kholen aur aik ayat par play dabayen, ya poori Surah sunne ke liye Sab sunen istemal karen.",faq4Q:"Main koi khaas ayat kaisay talaash karoon?",faq4A:"Talaash khanay mein is ka hawala likhen, misaal ke taur par Ayat al-Kursi ke liye 2:255, ya Surah ka naam ya koi lafz talaash karen.",footerLead:"Quran Majeed parhen, sunen aur samjhen — har kisi ke liye, har jagah muft.",footerAbout:"Taaruf",footerContact:"Raabta",footerPrivacy:"Raazdari Policy",footerTerms:"Sharaait",ayahs:"ayat",meccan:"Makki",medinan:"Madani",surah:"Surah",juz:"Paara",prevSurah:"← Pichli Surah",nextSurah:"Agli Surah →",prevJuz:"← Pichla Paara",nextJuz:"Agla Paara →",play:"▶ Sunen",pause:"⏸ Roken",copy:"Copy karen",copied:"Copy ho gaya ✓",share:"Baanten",bookmark:"Mehfooz karen",bookmarked:"Mehfooz ✓",results:"Talaash ke nataij",noResults:"Koi nateeja nahi mila. Surah ka naam, ayat jaisay 2:255, ya koi aur lafz aazmayen.",error:"Kuch load nahi ho saka. Barah-e-karam apna connection dekh kar dobara koshish karen.",locating:"Aap ka maqaam talaash kiya ja raha hai…",locationDenied:"Maqaam dastiyab nahi tha. Barah-e-karam shehar ke hisaab se mukammal namaz jadwal kholen.",translationNote:"Roman Urdu interface · Arabic talaffuz ke saath English tarjuma dikhaya gaya hai",continueText:"Aap ne aakhri baar khola tha",verseRef:"Surah"},
ar:{skip:"تخطَّ إلى المحتوى",brandSub:"القرآن الكريم",navQuran:"القرآن",navPrayer:"مواقيت الصلاة",navQibla:"القبلة",navDuas:"الأدعية",navTasbeeh:"التسبيح",navTafsir:"التفسير",language:"اللغة",heroTitle:"اقرأ القرآن الكريم واستمع إليه وتدبّره",heroLead:"الإنجليزية أولاً، مع الأردية والرومانية الأردية والعربية. جميع السور الـ114 والأجزاء الـ30، آيةً آية، مع الترجمة والنطق والصوت — مجاناً، بلا إعلانات وبلا حساب.",searchLabel:"ابحث في القرآن",searchPh:"ابحث عن سورة، أو آية مثل 2:255، أو كلمة مثل الرحمة",searchBtn:"ابحث",continueTitle:"تابع القراءة",continueBtn:"تابع",verseTitle:"آية اليوم",loading:"جارٍ التحميل…",prayerTitle:"مواقيت الصلاة",prayerLead:"اطّلع على مواقيت صلاة اليوم لموقعك، أو افتح الجدول الكامل حسب المدينة.",locateBtn:"استخدم موقعي",prayerOpen:"افتح مواقيت الصلاة",playAll:"▶ شغّل الكل",translit:"النطق",close:"إغلاق",browseTitle:"تصفّح القرآن",browseLead:"اختر سورة أو جزءاً لبدء القراءة. يُحفظ موضعك على هذا الجهاز.",tabSurah:"السور",tabJuz:"الأجزاء",filterLabel:"تصفية السور",filterPh:"صفِّ حسب الاسم أو المعنى أو الرقم",toolsTitle:"أدوات العبادة اليومية",toolsLead:"كل ما تحتاجه كل يوم، في مكان واحد.",toolPrayer:"مواقيت دقيقة حسب المدينة مع عدّ تنازلي",toolQibla:"اعرف اتجاه الكعبة",toolDuas:"أدعية لكل مناسبة",toolTasbeeh:"عدّاد رقمي للذكر",toolDaily:"آية اليوم",toolDailySub:"آية للتدبر كل يوم",toolTafsir:"افهم المعنى بعمق",toolBookmarks:"العلامات",toolBookmarksSub:"الآيات التي حفظتها على هذا الجهاز",toolReminders:"التذكيرات",toolRemindersSub:"تذكيرات لطيفة للقراءة والصلاة",aboutTitle:"عن رحمة",aboutP1:"لرحمة هدف واحد: أن تجعل كلام الله سهل القراءة والسماع والفهم لكل إنسان أينما كان. القرآن كامل هنا بالعربية، مع ترجمة إنجليزية أولاً، والأردية والرومانية الأردية والعربية إلى جانبها.",aboutP2:"لا توجد إعلانات ولا حاجة إلى حساب. تبقى علاماتك ولغتك وموضع قراءتك على جهازك. إذا نفعك هذا الموقع فشاطره مع عائلتك وأصدقائك ليستمر النفع.",sourceNote:"يُقدَّم نص القرآن والترجمات والنطق والتلاوة عبر واجهة AlQuran Cloud المجانية، ومواقيت الصلاة عبر واجهة Aladhan المجانية. يُرجى التحقق من مواقيت الصلاة مع مسجدك المحلي.",faqTitle:"الأسئلة الشائعة",faq1Q:"هل رحمة مجاني؟",faq1A:"نعم. القراءة والاستماع والبحث وجميع الأدوات اليومية مجانية تماماً، بلا إعلانات وبلا تسجيل.",faq2Q:"ما اللغات المتاحة؟",faq2A:"الإنجليزية هي اللغة الافتراضية. يمكنك تبديل الصفحة كاملة إلى الأردية أو الرومانية الأردية أو العربية من قائمة اللغة في الأعلى، ويُحفظ اختيارك على هذا الجهاز.",faq3Q:"هل يمكنني الاستماع إلى التلاوة؟",faq3A:"نعم. افتح أي سورة واضغط تشغيل على آية واحدة، أو استخدم شغّل الكل للاستماع إلى السورة كاملة.",faq4Q:"كيف أجد آية محددة؟",faq4A:"اكتب مرجعها في مربع البحث، مثلاً 2:255 لآية الكرسي، أو ابحث عن اسم سورة أو كلمة.",footerLead:"اقرأ القرآن الكريم واستمع إليه وتدبّره — مجاناً للجميع في كل مكان.",footerAbout:"عن الموقع",footerContact:"اتصل بنا",footerPrivacy:"سياسة الخصوصية",footerTerms:"الشروط",ayahs:"آية",meccan:"مكية",medinan:"مدنية",surah:"سورة",juz:"جزء",prevSurah:"السورة السابقة",nextSurah:"السورة التالية",prevJuz:"الجزء السابق",nextJuz:"الجزء التالي",play:"▶ شغّل",pause:"⏸ أوقف",copy:"انسخ",copied:"تم النسخ ✓",share:"شارك",bookmark:"احفظ",bookmarked:"محفوظة ✓",results:"نتائج البحث",noResults:"لا توجد نتائج. جرّب اسم سورة، أو آية مثل 2:255، أو كلمة أخرى.",error:"تعذّر تحميل شيء ما. تحقق من اتصالك وحاول مرة أخرى.",locating:"جارٍ تحديد موقعك…",locationDenied:"الموقع غير متاح. افتح جدول الصلاة الكامل حسب المدينة.",translationNote:"النص العربي",continueText:"آخر ما فتحته",verseRef:"سورة"}
};
var lang="en",surahs=[],current=null,audio=new Audio(),playQueue=[],playIndex=0,arabicSize=2;
function $(id){return document.getElementById(id);}
function t(k){return (I18N[lang]&&I18N[lang][k])||I18N.en[k]||k;}
function store(k,v){try{if(v===undefined)return localStorage.getItem(k);localStorage.setItem(k,v);}catch(e){return null;}}
function esc(s){return String(s==null?"":s).replace(/[&<>"']/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c];});}
function applyLang(next){
  lang=I18N[next]?next:"en";
  document.documentElement.lang=lang==="roman"?"ur-Latn":lang;
  document.documentElement.dir=(lang==="ur"||lang==="ar")?"rtl":"ltr";
  document.querySelectorAll("[data-i18n]").forEach(function(el){el.textContent=t(el.getAttribute("data-i18n"));});
  document.querySelectorAll("[data-i18n-ph]").forEach(function(el){el.placeholder=t(el.getAttribute("data-i18n-ph"));});
  $("langSelect").value=lang;store("rahma-lang-v2",lang);
  try{var u=new URL(location.href);if(lang==="en")u.searchParams.delete("lang");else u.searchParams.set("lang",lang);history.replaceState(null,"",u);}catch(e){}
  renderSurahs($("filterInput").value||"");renderJuz();showContinue();
  if(current)renderReader(current,false);
  loadVerseOfDay();
}
function api(path){return fetch("https://api.alquran.cloud/v1"+path).then(function(r){if(!r.ok)throw new Error(r.status);return r.json();});}
function loadSurahs(){
  api("/surah").then(function(j){surahs=j.data||[];$("listStatus").hidden=true;renderSurahs("");})
  .catch(function(){$("listStatus").textContent=t("error");});
}
function renderSurahs(filter){
  var q=(filter||"").trim().toLowerCase(),grid=$("surahGrid");if(!grid)return;grid.innerHTML="";
  surahs.filter(function(s){return !q||String(s.number)===q||s.englishName.toLowerCase().indexOf(q)>-1||s.englishNameTranslation.toLowerCase().indexOf(q)>-1||s.name.indexOf(filter)>-1;})
  .forEach(function(s){
    var b=document.createElement("button");b.type="button";b.className="surahCard";
    b.innerHTML='<span class="num"><span>'+s.number+'</span></span><span><strong>'+esc(s.englishName)+'</strong><small>'+esc(s.englishNameTranslation)+' · '+s.numberOfAyahs+' '+t("ayahs")+' · '+t(s.revelationType.toLowerCase())+'</small></span><span class="ar" lang="ar">'+esc(s.name)+'</span>';
    b.addEventListener("click",function(){openSurah(s.number);});grid.appendChild(b);
  });
}
function renderJuz(){
  var grid=$("juzGrid");if(!grid)return;grid.innerHTML="";
  for(var i=1;i<=30;i++){(function(n){
    var b=document.createElement("button");b.type="button";b.className="surahCard";
    b.innerHTML='<span class="num"><span>'+n+'</span></span><span><strong>'+t("juz")+' '+n+'</strong></span>';
    b.addEventListener("click",function(){openJuz(n);});grid.appendChild(b);
  })(i);}
}
var EDITIONS="quran-uthmani,en.asad,ur.jalandhry,en.transliteration,ar.alafasy";
function openSurah(n,verse){
  $("reader").hidden=false;$("readerTitle").textContent=t("loading");$("verses").innerHTML="";
  api("/surah/"+n+"/editions/"+EDITIONS).then(function(j){
    var meta=surahs.filter(function(s){return s.number===n;})[0]||{};
    current={kind:"surah",number:n,title:(meta.englishName||t("surah")+" "+n),arabicName:meta.name||"",meta:meta,editions:j.data};
    store("rahma-continue-v2",JSON.stringify({kind:"surah",number:n,title:current.title}));
    renderReader(current,true,verse);
    location.hash="#/surah/"+n+(verse?"/"+verse:"");
  }).catch(function(){$("readerTitle").textContent=t("error");});
}
function openJuz(n){
  $("reader").hidden=false;$("readerTitle").textContent=t("loading");$("verses").innerHTML="";
  api("/juz/"+n+"/editions/"+EDITIONS).then(function(j){
    current={kind:"juz",number:n,title:t("juz")+" "+n,arabicName:"",meta:{},editions:j.data};
    store("rahma-continue-v2",JSON.stringify({kind:"juz",number:n,title:current.title}));
    renderReader(current,true);location.hash="#/juz/"+n;
  }).catch(function(){$("readerTitle").textContent=t("error");});
}
function bookmarks(){try{return JSON.parse(store("rahma-bookmarks-v2")||"[]");}catch(e){return[];}}
function renderReader(data,scroll,verse){
  if(!data||!data.editions)return;
  var ar=data.editions[0],en=data.editions[1],ur=data.editions[2],tr=data.editions[3],au=data.editions[4];
  $("readerTitle").textContent=data.kind==="surah"?(data.number+". "+data.title+(data.arabicName?" · "+data.arabicName:"")):t("juz")+" "+data.number;
  var meta=[];
  if(data.meta&&data.meta.englishNameTranslation)meta.push(data.meta.englishNameTranslation);
  if(data.meta&&data.meta.revelationType)meta.push(t(data.meta.revelationType.toLowerCase()));
  meta.push(ar.ayahs.length+" "+t("ayahs"));meta.push(t("translationNote"));
  $("readerMeta").textContent=meta.join(" · ");
  $("readerBismillah").hidden=(data.kind==="surah"&&(data.number===1||data.number===9));
  var box=$("verses");box.innerHTML="";playQueue=[];
  var saved=bookmarks();
  ar.ayahs.forEach(function(a,i){
    var surahNo=a.surah?a.surah.number:data.number;
    var ref=surahNo+":"+a.numberInSurah;
    var translation=lang==="ur"?ur.ayahs[i].text:en.ayahs[i].text;
    var v=document.createElement("article");v.className="verse";v.id="verse-"+ref.replace(":","-");
    var audioUrl=au.ayahs[i]&&au.ayahs[i].audio?au.ayahs[i].audio:"";
    if(audioUrl)playQueue.push(audioUrl);
    v.innerHTML='<div class="verseTop"><span class="ref">'+ref+'</span><span class="verseActions">'
      +'<button type="button" data-act="play">'+t("play")+'</button>'
      +'<button type="button" data-act="copy">'+t("copy")+'</button>'
      +'<button type="button" data-act="share">'+t("share")+'</button>'
      +'<button type="button" data-act="bookmark">'+(saved.indexOf(ref)>-1?t("bookmarked"):t("bookmark"))+'</button></span></div>'
      +'<p class="verseArabic" lang="ar" dir="rtl">'+esc(a.text)+'</p>'
      +($("showTranslit").checked&&lang!=="ar"?'<p class="translit">'+esc(tr.ayahs[i].text)+'</p>':"")
      +(lang!=="ar"?'<p class="translation" '+(lang==="ur"?'lang="ur" dir="rtl"':"")+'>'+esc(translation)+'</p>':"");
    v.querySelectorAll("button").forEach(function(btn){
      btn.addEventListener("click",function(){
        var act=btn.getAttribute("data-act");
        if(act==="play")playOne(audioUrl,btn);
        if(act==="copy")copyText(a.text+"\n"+translation+"\n— Quran "+ref,btn);
        if(act==="share")shareVerse(ref,a.text,translation);
        if(act==="bookmark")toggleBookmark(ref,btn);
      });
    });
    box.appendChild(v);
  });
  var prev=$("prevSurah"),next=$("nextSurah");
  prev.textContent=data.kind==="surah"?t("prevSurah"):t("prevJuz");
  next.textContent=data.kind==="surah"?t("nextSurah"):t("nextJuz");
  prev.disabled=data.number<=1;next.disabled=data.number>=(data.kind==="surah"?114:30);
  prev.onclick=function(){if(data.kind==="surah")openSurah(data.number-1);else openJuz(data.number-1);};
  next.onclick=function(){if(data.kind==="surah")openSurah(data.number+1);else openJuz(data.number+1);};
  if(scroll)$("reader").scrollIntoView({behavior:"smooth"});
  if(verse){var el=document.getElementById("verse-"+data.number+"-"+verse);if(el)setTimeout(function(){el.scrollIntoView({behavior:"smooth",block:"center"});},350);}
}
function playOne(url,btn){
  if(!url)return;
  if(!audio.paused&&audio.src===url){audio.pause();if(btn)btn.textContent=t("play");return;}
  audio.src=url;audio.play();if(btn){btn.textContent=t("pause");audio.onended=function(){btn.textContent=t("play");};}
}
function playAll(){
  if(!playQueue.length)return;
  if(!audio.paused){audio.pause();$("playAllBtn").textContent=t("playAll");return;}
  playIndex=0;$("playAllBtn").textContent=t("pause");
  function step(){
    if(playIndex>=playQueue.length){$("playAllBtn").textContent=t("playAll");return;}
    audio.src=playQueue[playIndex++];audio.onended=step;audio.play();
  }
  step();
}
function copyText(text,btn){
  function done(){if(btn){var old=btn.textContent;btn.textContent=t("copied");setTimeout(function(){btn.textContent=old;},1600);}}
  if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(text).then(done).catch(done);else done();
}
function shareVerse(ref,arabic,translation){
  var url=location.origin+location.pathname+"#/surah/"+ref.replace(":","/");
  var text=arabic+"\n"+translation+"\n— Quran "+ref;
  if(navigator.share)navigator.share({title:"Quran "+ref,text:text,url:url}).catch(function(){});
  else copyText(text+"\n"+url,null);
}
function toggleBookmark(ref,btn){
  var list=bookmarks(),i=list.indexOf(ref);
  if(i>-1)list.splice(i,1);else list.push(ref);
  store("rahma-bookmarks-v2",JSON.stringify(list));
  btn.textContent=i>-1?t("bookmark"):t("bookmarked");
}
function loadVerseOfDay(){
  var now=new Date(),start=new Date(now.getFullYear(),0,0);
  var day=Math.floor((now-start)/86400000);
  var refs=["2:152","13:28","94:5","94:6","2:286","65:3","3:139","40:60","14:7","2:153","93:5","55:13","8:46","3:200"];var n=refs[day%refs.length];
  api("/ayah/"+n+"/editions/quran-uthmani,en.asad,ur.jalandhry").then(function(j){
    var ar=j.data[0],tx=lang==="ur"?j.data[2]:j.data[1];
    $("verseArabic").textContent=ar.text;
    $("verseText").textContent=lang==="ar"?"":tx.text;
    $("verseText").dir=lang==="ur"?"rtl":"ltr";
    $("verseRef").textContent=t("verseRef")+" "+(ar.surah?ar.surah.englishName:"")+" "+ar.surah.number+":"+ar.numberInSurah;
  }).catch(function(){$("verseText").textContent=t("error");});
}
function showContinue(){
  try{
    var saved=JSON.parse(store("rahma-continue-v2")||"null");
    if(!saved)return;
    $("continueCard").hidden=false;
    $("continueText").textContent=t("continueText")+" "+(saved.kind==="juz"?t("juz")+" "+saved.number:saved.title+" ("+saved.number+")");
    $("continueBtn").onclick=function(){if(saved.kind==="juz")openJuz(saved.number);else openSurah(saved.number);};
  }catch(e){}
}
function doSearch(q){
  q=(q||"").trim();if(!q)return;
  var box=$("searchResults");box.hidden=false;box.innerHTML="<strong>"+t("results")+"</strong><p>"+t("loading")+"</p>";
  var ref=q.match(/^(\d{1,3})\s*[:.]\s*(\d{1,3})$/);
  if(ref){box.hidden=true;openSurah(parseInt(ref[1],10),parseInt(ref[2],10));return;}
  var byName=surahs.filter(function(s){return String(s.number)===q||s.englishName.toLowerCase()===q.toLowerCase()||s.englishName.toLowerCase().indexOf(q.toLowerCase())>-1;});
  if(byName.length&&q.length>2){
    box.innerHTML="<strong>"+t("results")+"</strong>";
    byName.slice(0,8).forEach(function(s){
      var b=document.createElement("button");b.type="button";
      b.textContent=s.number+". "+s.englishName+" — "+s.englishNameTranslation;
      b.addEventListener("click",function(){box.hidden=true;openSurah(s.number);});box.appendChild(b);
    });
    return;
  }
  api("/search/"+encodeURIComponent(q)+"/all/en.asad").then(function(j){
    var matches=(j.data&&j.data.matches)||[];
    box.innerHTML="<strong>"+t("results")+" ("+matches.length+")</strong>";
    if(!matches.length){box.innerHTML+="<p>"+t("noResults")+"</p>";return;}
    matches.slice(0,20).forEach(function(m){
      var b=document.createElement("button");b.type="button";
      b.textContent=m.surah.number+":"+m.numberInSurah+" · "+m.surah.englishName+" — "+m.text;
      b.addEventListener("click",function(){box.hidden=true;openSurah(m.surah.number,m.numberInSurah);});box.appendChild(b);
    });
  }).catch(function(){box.innerHTML="<p>"+t("noResults")+"</p>";});
}
function prayerByLocation(){
  var txt=$("prayerText");txt.textContent=t("locating");
  if(!navigator.geolocation){txt.textContent=t("locationDenied");return;}
  navigator.geolocation.getCurrentPosition(function(pos){
    var ts=Math.floor(Date.now()/1000);
    fetch("https://api.aladhan.com/v1/timings/"+ts+"?latitude="+pos.coords.latitude+"&longitude="+pos.coords.longitude+"&method=2")
    .then(function(r){return r.json();}).then(function(j){
      var tm=j.data.timings,list=$("prayerList");list.innerHTML="";
      txt.textContent=(j.data.date&&j.data.date.readable?j.data.date.readable:"")+" · "+(j.data.meta&&j.data.meta.timezone?j.data.meta.timezone:"");
      ["Fajr","Sunrise","Dhuhr","Asr","Maghrib","Isha"].forEach(function(name){
        var li=document.createElement("li");li.innerHTML="<span>"+name+"</span><strong>"+esc(tm[name])+"</strong>";list.appendChild(li);
      });
    }).catch(function(){txt.textContent=t("error");});
  },function(){txt.textContent=t("locationDenied");},{timeout:10000});
}
function init(){
  $("year").textContent=new Date().getFullYear();
  var savedTheme=store("rahma-theme-v2");
  if(savedTheme==="dark"||(!savedTheme&&window.matchMedia&&matchMedia("(prefers-color-scheme: dark)").matches))document.body.classList.add("dark");
  $("themeBtn").addEventListener("click",function(){document.body.classList.toggle("dark");store("rahma-theme-v2",document.body.classList.contains("dark")?"dark":"light");});
  var params=new URLSearchParams(location.search);
  var initial=params.get("lang")||store("rahma-lang-v2")||"en";
  $("langSelect").addEventListener("change",function(){store("rahma-lang-v2",this.value);var u=new URL(location.href);if(this.value==="en")u.searchParams.delete("lang");else u.searchParams.set("lang",this.value);location.href=u.toString();});
  $("filterInput").addEventListener("input",function(){renderSurahs(this.value);});
  $("tabSurah").addEventListener("click",function(){$("tabSurah").setAttribute("aria-selected","true");$("tabJuz").setAttribute("aria-selected","false");$("surahGrid").hidden=false;$("juzGrid").hidden=true;$("filterInput").hidden=false;});
  $("tabJuz").addEventListener("click",function(){$("tabJuz").setAttribute("aria-selected","true");$("tabSurah").setAttribute("aria-selected","false");$("surahGrid").hidden=true;$("juzGrid").hidden=false;$("filterInput").hidden=true;});
  $("searchForm").addEventListener("submit",function(e){e.preventDefault();doSearch($("searchInput").value);});
  document.querySelectorAll("[data-open-surah]").forEach(function(b){b.addEventListener("click",function(){openSurah(parseInt(b.getAttribute("data-open-surah"),10));});});
  document.querySelectorAll("[data-open-verse]").forEach(function(b){b.addEventListener("click",function(){var p=b.getAttribute("data-open-verse").split(":");openSurah(parseInt(p[0],10),parseInt(p[1],10));});});
  $("playAllBtn").addEventListener("click",playAll);
  $("closeReader").addEventListener("click",function(){audio.pause();$("reader").hidden=true;history.replaceState(null,"",location.pathname+location.search);});
  $("showTranslit").addEventListener("change",function(){if(current)renderReader(current,false);});
  $("fontPlus").addEventListener("click",function(){arabicSize=Math.min(3,arabicSize+0.15);document.documentElement.style.setProperty("--arabic-size",arabicSize+"rem");});
  $("fontMinus").addEventListener("click",function(){arabicSize=Math.max(1.4,arabicSize-0.15);document.documentElement.style.setProperty("--arabic-size",arabicSize+"rem");});
  $("locateBtn").addEventListener("click",prayerByLocation);
  loadSurahs();
  applyLang(initial);
  var q=params.get("q");if(q){$("searchInput").value=q;setTimeout(function(){doSearch(q);},600);}
  var m=location.hash.match(/^#\/(surah|juz)\/(\d{1,3})(?:\/(\d{1,3}))?/);
  if(m){if(m[1]==="juz")openJuz(parseInt(m[2],10));else openSurah(parseInt(m[2],10),m[3]?parseInt(m[3],10):null);}
}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",init);else init();
})();

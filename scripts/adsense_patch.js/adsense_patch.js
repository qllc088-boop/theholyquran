/* AdSense-ready patch 2026-12-18. Sab zaroori add, submit nahi:
   - ADSENSE_PUB_ID stays EMPTY until AdSense approval. Do not submit yet.
   - When approved, set env ADSENSE_PUB_ID=ca-pub-XXXXXXXXXXXXXXXX (or edit below)
     and redeploy: meta google-adsense-account, adsbygoogle script and
     a real ads.txt line are then injected automatically.
   - Until then only an HTML comment placeholder is added, no fake ID, no ads.
   - Privacy/Cookie pages get Google AdSense + Gmail sign-in disclosures. */
const fs = require('fs');
const path = require('path');
const ROOT = fs.existsSync('_site') ? '_site' : '.';
const EMAIL = 'mujahidbusinesssolutions@gmail.com';
const ADSENSE_PUB_ID = (process.env.ADSENSE_PUB_ID || '').trim(); // e.g. ca-pub-1234567890123456, empty = not submitted
const pubNum = ADSENSE_PUB_ID.replace(/^ca-/, '');

function walk(dir, out) {
  for (const name of fs.readdirSync(dir)) {
    if (name === '.git' || name === 'node_modules') continue;
    const p = path.join(dir, name);
    const st = fs.statSync(p);
    if (st.isDirectory()) walk(p, out);
    else if (name.endsWith('.html')) out.push(p);
  }
  return out;
}

const headInsert = ADSENSE_PUB_ID
  ? '<meta name="google-adsense-account" content="' + ADSENSE_PUB_ID + '">' +
    '<script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=' + ADSENSE_PUB_ID + '" crossorigin="anonymous"></script>'
  : '<!-- AdSense PLACEHOLDER (not submitted): after approval set ADSENSE_PUB_ID=ca-pub-XXXX and redeploy. ' +
    'Meta google-adsense-account, adsbygoogle.js and ads.txt line are injected by scripts/adsense_patch.js/adsense_patch.js. Contact: ' + EMAIL + ' -->';

let patched = 0;
for (const file of walk(ROOT, [])) {
  let html = fs.readFileSync(file, 'utf8');
  if (html.includes('google-adsense-account') || html.includes('AdSense PLACEHOLDER (not submitted)')) continue;
  if (!html.includes('</head>')) continue;
  html = html.replace('</head>', headInsert + '</head>');
  fs.writeFileSync(file, html);
  patched++;
}

// ads.txt: real line only with a real publisher ID, otherwise clear placeholder.
const adsTxt = ADSENSE_PUB_ID
  ? 'google.com, ' + pubNum + ', DIRECT, f08c47fec0942fa0\n'
  : '# theholyquran.site ads.txt\n# AdSense NOT submitted yet - placeholder only, no publisher ID yet.\n' +
    '# After approval replace with: google.com, pub-XXXXXXXXXXXXXXXX, DIRECT, f08c47fec0942fa0\n' +
    '# Contact: ' + EMAIL + '\n';
fs.writeFileSync(path.join(ROOT, 'ads.txt'), adsTxt);

// robots.txt: keep Mediapartners-Google (AdSense crawler) allowed.
const robotsPath = path.join(ROOT, 'robots.txt');
let robots = fs.existsSync(robotsPath) ? fs.readFileSync(robotsPath, 'utf8') : 'User-agent: *\nAllow: /\n';
if (!robots.includes('Mediapartners-Google')) {
  robots += '\nUser-agent: Mediapartners-Google\nAllow: /\n';
  fs.writeFileSync(robotsPath, robots);
}

// Privacy + Cookie disclosure: Google AdSense and Gmail sign-in.
const disclosure =
  '<section><h2>Google AdSense and advertising cookies</h2>' +
  '<p>This site is prepared for Google AdSense. AdSense is not submitted yet and no ads are shown until approval. ' +
  'When ads are enabled, third-party vendors, including Google, may use cookies to serve ads based on a user\'s prior visits to this and other websites. ' +
  'Google\'s use of advertising cookies enables it and its partners to serve ads based on visits to this site and/or other sites on the Internet. ' +
  'Users may opt out of personalized advertising by visiting <a href="https://adssettings.google.com">Google Ads Settings</a>, ' +
  'and can learn more at <a href="https://policies.google.com/technologies/ads">Google advertising technologies</a>. ' +
  'Users may also opt out of third-party vendor cookies at <a href="https://www.aboutads.info/choices/">aboutads.info</a>.</p>' +
  '<h2>Sign in with Gmail</h2>' +
  '<p>If you choose Sign in with Gmail, Google shares your name, email address and profile picture with this site. ' +
  'Rahma stores that profile only in your own browser (localStorage) to show your profile on this device. ' +
  'We never see or store your Gmail password. Signing out of Gmail in your profile removes the saved profile from this browser. ' +
  'Questions: <a href="mailto:' + EMAIL + '">' + EMAIL + '</a>.</p></section>';

for (const rel of ['privacy-policy/index.html', 'cookie-policy/index.html']) {
  const p = path.join(ROOT, rel);
  if (!fs.existsSync(p)) continue;
  let html = fs.readFileSync(p, 'utf8');
  if (html.includes('Google AdSense and advertising cookies')) continue;
  html = html.includes('</main>') ? html.replace('</main>', disclosure + '</main>')
       : html.replace('</body>', disclosure + '</body>');
  fs.writeFileSync(p, html);
}

console.log('AdSense patch done. pubId=' + (ADSENSE_PUB_ID || '(empty, not submitted)') + ' htmlPatched=' + patched);

// Sitemap completion: seo_patch uses a fixed URL list, so daily articles were missing.
// Add every articles/*/index.html and top-level */index.html not already in sitemap.xml.
try {
  const smPath = path.join(ROOT, 'sitemap.xml');
  if (fs.existsSync(smPath)) {
    let sm = fs.readFileSync(smPath, 'utf8');
    const today = new Date().toISOString().slice(0, 10);
    const addUrl = (urlPath, priority) => {
      const loc = 'https://www.theholyquran.site' + urlPath;
      if (sm.includes('<loc>' + loc + '</loc>')) return;
      const entry = '<url><loc>' + loc + '</loc><lastmod>' + today + '</lastmod>' +
        '<changefreq>weekly</changefreq><priority>' + priority + '</priority></url>';
      sm = sm.replace('</urlset>', entry + '</urlset>');
      console.log('Sitemap added ' + loc);
    };
    const articlesDir = path.join(ROOT, 'articles');
    if (fs.existsSync(articlesDir)) {
      for (const slug of fs.readdirSync(articlesDir)) {
        if (fs.existsSync(path.join(articlesDir, slug, 'index.html'))) addUrl('/articles/' + slug + '/', '0.7');
      }
    }
    for (const name of fs.readdirSync(ROOT)) {
      if (['donate', 'offline', 'zakat-calculator'].includes(name)) continue;
      const p = path.join(ROOT, name);
      if (fs.statSync(p).isDirectory() && fs.existsSync(path.join(p, 'index.html'))) addUrl('/' + name + '/', '0.7');
    }
    fs.writeFileSync(smPath, sm);
  }
} catch (e) { console.log('Sitemap completion skipped: ' + e.message); }

// Copies the public files to dist/ and writes the runtime settings there.
// Settings come from environment variables, so none of them live in the repository.
const fs = require('fs');
const path = require('path');
const root = path.join(__dirname, '..');
const out = path.join(root, 'dist');
const DEFAULT_URL = 'https://land-of-islam.netlify.app';
const env = process.env;
// The address and publishable key of the Supabase project are public by design: row level security
// (supabase/migrations) protects the data. Never put a secret or service_role key here.
const SUPABASE_URL = 'https://gvfdklqlwnsrhynylhcn.supabase.co';
const SUPABASE_KEY = 'sb_publishable_kcrYFVsnzGs75XAsPcvbjA_-L8ydKvd';
const site = (env.SITE_URL || (env.VERCEL_PROJECT_PRODUCTION_URL && 'https://' + env.VERCEL_PROJECT_PRODUCTION_URL) || DEFAULT_URL).replace(/\/+$/, '');

fs.rmSync(out, { recursive: true, force: true });
fs.mkdirSync(out, { recursive: true });
['assets', 'icons'].forEach((d) => fs.cpSync(path.join(root, d), path.join(out, d), { recursive: true }));
['service-worker.js', 'offline-db.js', 'offline-manager.js', 'manifest.webmanifest'].forEach((f) => fs.copyFileSync(path.join(root, f), path.join(out, f)));

// One HTML file per page: same markup, with that page's address, title and visible sections.
const routes = require('../assets/js/routes.js');
const legal = require('../assets/js/legal.js');
const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8').split(DEFAULT_URL).join(site);
const attr = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
const put = (s, re, v) => { if (!re.test(s)) throw new Error('Not found in index.html: ' + re); return s.replace(re, v); };
function page(id) {
  const r = routes[id], url = site + r.path, title = attr(id === 'home' ? r.title[0] : r.title[0] + ' | Land of Islam'), desc = attr(r.desc);
  let p = html.replace(/<section([^>]*?) data-route="([^"]*)"/g, (m, a, list) => m + (list.split(' ').includes(id) ? '' : ' hidden'));
  p = put(p, /<title>[^<]*<\/title>/, '<title>' + title + '</title>');
  p = put(p, /(<meta name="description" content=")[^"]*/, '$1' + desc);
  p = put(p, /(<link rel="canonical" href=")[^"]*/, '$1' + url);
  p = put(p, /(<meta property="og:url" content=")[^"]*/, '$1' + url);
  ['property="og:title"', 'name="twitter:title"'].forEach((k) => { p = put(p, new RegExp('(<meta ' + k + ' content=")[^"]*'), '$1' + title); });
  ['property="og:description"', 'name="twitter:description"'].forEach((k) => { p = put(p, new RegExp('(<meta ' + k + ' content=")[^"]*'), '$1' + desc); });
  if (id === 'privacy' || id === 'terms') p = put(p, new RegExp('<div id="' + id + 'Root">'), (m) => m + legal.html(id, 0));
  if (r.own) p = put(p, /(<meta name="robots" content=")[^"]*/, '$1noindex');
  if (id !== 'home') p = put(p, /<link rel="preload"[^>]*noto-serif-bengali[^>]*>\n/, ''); // only the home headline uses this font
  return put(p, /<body /, '<body data-page="' + id + '" ');
}
Object.keys(routes).forEach((id) => fs.writeFileSync(path.join(out, (id === 'home' ? 'index' : id) + '.html'), page(id)));
// Unknown addresses: the home page's menu with a short message.
fs.writeFileSync(path.join(out, '404.html'), page('home').replace('<head>', '<head><base href="/"><meta name="robots" content="noindex">').replace(/<body data-page="home"/, '<body data-missing data-page="home"'));
fs.writeFileSync(path.join(out, 'sitemap.xml'), '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
  Object.values(routes).filter((r) => !r.own).map((r) => '  <url><loc>' + site + r.path + '</loc></url>').join('\n') + '\n</urlset>\n');
fs.writeFileSync(path.join(out, 'robots.txt'), 'User-agent: *\nAllow: /\nSitemap: ' + site + '/sitemap.xml\n');

fs.writeFileSync(path.join(out, 'assets/js/env.js'), 'window.LOI_ENV = ' + JSON.stringify({
  SITE_URL: site,
  WHATSAPP_NUMBER: (env.WHATSAPP_NUMBER || '').replace(/\D/g, ''),
  SUPABASE_URL: env.SUPABASE_URL || SUPABASE_URL,
  SUPABASE_ANON_KEY: env.SUPABASE_ANON_KEY || SUPABASE_KEY,
  EMAIL_ACCOUNTS: env.EMAIL_ACCOUNTS === 'true' ? 'true' : 'false'
}, null, 2) + ';\n');
// Offline support: list every file and name the cache after their contents.
const files = [];
(function walk(dir) { fs.readdirSync(path.join(out, dir), { withFileTypes: true }).forEach((e) => { const p = dir + e.name; if (e.isDirectory()) walk(p + '/'); else files.push(p); }); })('');
const shell = files.filter((f) => /^(assets|icons)\/|^offline-|^manifest/.test(f) && !/^assets\/(scene|vendor\/supabase)/.test(f)).sort();
const hash = require('crypto').createHash('sha256');
shell.concat('index.html', files.filter((f) => /^assets\/(scene|vendor\/supabase)/.test(f))).forEach((f) => hash.update(f).update(fs.readFileSync(path.join(out, f))));
const sw = path.join(out, 'service-worker.js');
fs.writeFileSync(sw, put(put(fs.readFileSync(sw, 'utf8'), /const VERSION = 'dev'/, "const VERSION = '" + hash.digest('hex').slice(0, 12) + "'"), /\/\*FILES\*\//, [''].concat(shell).map((f) => JSON.stringify(f)).join(', ')));
console.log('Built dist/ for ' + site);

// Copies the public files to dist/ and writes the runtime settings there.
// Settings come from environment variables, so none of them live in the repository.
const fs = require('fs');
const path = require('path');
const root = path.join(__dirname, '..');
const out = path.join(root, 'dist');
const DEFAULT_URL = 'https://land-of-islam.netlify.app';
const env = process.env;
const site = (env.SITE_URL || (env.VERCEL_PROJECT_PRODUCTION_URL && 'https://' + env.VERCEL_PROJECT_PRODUCTION_URL) || DEFAULT_URL).replace(/\/+$/, '');

fs.mkdirSync(out, { recursive: true });
['assets', 'icons'].forEach((d) => fs.cpSync(path.join(root, d), path.join(out, d), { recursive: true }));
fs.readdirSync(root).filter((f) => /\.(html|webmanifest)$/.test(f) || ['service-worker.js', 'offline-db.js', 'offline-manager.js', 'robots.txt'].includes(f))
  .forEach((f) => {
    if (!f.endsWith('.html')) return fs.copyFileSync(path.join(root, f), path.join(out, f));
    fs.writeFileSync(path.join(out, f), fs.readFileSync(path.join(root, f), 'utf8').split(DEFAULT_URL).join(site));
  });
fs.writeFileSync(path.join(out, 'assets/js/env.js'), 'window.LOI_ENV = ' + JSON.stringify({
  SITE_URL: site,
  WHATSAPP_NUMBER: (env.WHATSAPP_NUMBER || '').replace(/\D/g, ''),
  SUPABASE_URL: env.SUPABASE_URL || '',
  SUPABASE_ANON_KEY: env.SUPABASE_ANON_KEY || '',
  GOOGLE_OAUTH_ENABLED: env.GOOGLE_OAUTH_ENABLED === 'true' ? 'true' : 'false'
}, null, 2) + ';\n');
console.log('Built dist/ for ' + site);

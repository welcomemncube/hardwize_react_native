// One-time local migration: moves existing ignored client keys into ignored .env.
const fs = require('fs');
const path = require('path');
const root = path.resolve(__dirname, '..');
const configPath = path.join(root, 'src', 'services', 'config.js');
const envPath = path.join(root, '.env');
if (!fs.existsSync(configPath) || fs.existsSync(envPath)) process.exit(0);
const config = fs.readFileSync(configPath, 'utf8');
const key = (name) => (config.match(new RegExp(`${name}\\s*=\\s*['\"]([^'\"]+)`)) || [])[1];
const groq = key('GROQ_API_KEY');
const serp = key('SERPAPI_KEY');
if (!groq || !serp) throw new Error('Existing Groq and SerpApi keys were not found. Copy .env.example to .env and fill in the keys.');
fs.writeFileSync(envPath, `PORT=3001\nGROQ_API_KEY=${groq}\nSERPAPI_KEY=${serp}\nEXPO_PUBLIC_API_URL=http://192.168.0.247:3001\n`);
console.log('Created ignored .env for the local API server.');

// Descarga noticias de vino y aceite (RSS) y genera news.json. Lo ejecuta GitHub Actions cada día.
import { writeFileSync } from 'node:fs';

const FEEDS = [
  { url: 'https://news.google.com/rss/search?q=vino+OR+bodega+OR+vendimia+when:14d&hl=es&gl=ES&ceid=ES:es', topic: 'vino' },
  { url: 'https://news.google.com/rss/search?q=%22aceite+de+oliva%22+when:14d&hl=es&gl=ES&ceid=ES:es', topic: 'aceite' },
  { url: 'https://www.tecnovino.com/feed/', topic: 'vino' },
  { url: 'https://www.decanter.com/feed/', topic: 'vino' },
  { url: 'https://www.oliveoiltimes.com/feed', topic: 'aceite' },
];

const decode = s => String(s || '')
  .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, '$1')
  .replace(/<[^>]+>/g, '')
  .replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#39;|&apos;/g, "'")
  .replace(/&#(\d+);/g, (m, n) => String.fromCharCode(+n))
  .replace(/\s+/g, ' ').trim();
const tag = (xml, name) => { const m = xml.match(new RegExp(`<${name}[^>]*>([\\s\\S]*?)</${name}>`, 'i')); return m ? decode(m[1]) : ''; };

async function read({ url, topic }) {
  try {
    const r = await fetch(url, { headers: { 'User-Agent': 'bodega-news/1.0' }, signal: AbortSignal.timeout(20000) });
    if (!r.ok) throw new Error('HTTP ' + r.status);
    const xml = await r.text();
    const items = [...xml.matchAll(/<item[\s>][\s\S]*?<\/item>/gi)].map(m => m[0]);
    return items.slice(0, 25).map(it => {
      let title = tag(it, 'title');
      let source = tag(it, 'source');
      if (!source) { try { source = new URL(url).hostname.replace(/^www\./, ''); } catch {} }
      // Google News añade " - Medio" al final del título
      if (source && title.endsWith(' - ' + source)) title = title.slice(0, -(source.length + 3));
      const link = tag(it, 'link');
      const d = new Date(tag(it, 'pubDate'));
      return { title, link, source, date: isNaN(d) ? null : d.toISOString(), topic };
    }).filter(x => x.title && /^https?:\/\//.test(x.link));
  } catch (e) {
    console.error('Fallo en', url, e.message);
    return [];
  }
}

const all = (await Promise.all(FEEDS.map(read))).flat();
const seen = new Set();
const items = all
  .filter(x => { const k = x.title.toLowerCase().slice(0, 70); if (seen.has(k)) return false; seen.add(k); return true; })
  .filter(x => !x.date || Date.now() - new Date(x.date) < 30 * 864e5)
  .sort((a, b) => String(b.date).localeCompare(String(a.date)))
  .slice(0, 60);

if (!items.length) { console.error('No se obtuvo ninguna noticia; se mantiene el archivo anterior.'); process.exit(0); }
writeFileSync('news.json', JSON.stringify({ updated: new Date().toISOString(), items }, null, 1));
console.log('news.json con', items.length, 'noticias');

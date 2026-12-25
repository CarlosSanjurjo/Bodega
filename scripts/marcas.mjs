// Genera datos/marcas.json con los vinos y aceites de oliva de Open Food Facts
// (base de datos abierta, licencia ODbL: https://world.openfoodfacts.org).
// Uso: node scripts/marcas.mjs                 -> descarga el volcado completo (1,5 GB) y lo filtra
//      node scripts/marcas.mjs filtrado.tsv    -> usa un fichero ya filtrado (con la cabecera en la 1.ª línea)
import {createReadStream,writeFileSync,readFileSync} from 'node:fs';
import {createGunzip} from 'node:zlib';
import {createInterface} from 'node:readline';
import {Readable} from 'node:stream';
import vm from 'node:vm';

const DUMP='https://openfoodfacts-ds.s3.eu-west-3.amazonaws.com/en.openfoodfacts.org.products.csv.gz';
const ctx={window:{}};vm.createContext(ctx);
vm.runInContext(readFileSync(new URL('../catalogo.js',import.meta.url),'utf8'),ctx);
const CAT=ctx.window.CAT;const norm=CAT.norm;
let mundo=[];try{mundo=JSON.parse(readFileSync(new URL('../datos/mundo.json',import.meta.url),'utf8')).zones||[]}catch(e){}
CAT.addZones(mundo);
const regionOf=(txt,kind)=>{const z=CAT.findZone(txt,kind);return z?z.name:''};

const COUNTRY={spain:'España',france:'Francia',italy:'Italia',portugal:'Portugal',germany:'Alemania',greece:'Grecia',tunisia:'Túnez',
 argentina:'Argentina',chile:'Chile','united-states':'Estados Unidos',california:'Estados Unidos','south-africa':'Sudáfrica',australia:'Australia',
 austria:'Austria',morocco:'Marruecos',hungary:'Hungría','new-zealand':'Nueva Zelanda',switzerland:'Suiza',turkey:'Turquía',
 croatia:'Croacia',slovenia:'Eslovenia',romania:'Rumanía',bulgaria:'Bulgaria',moldova:'Moldavia',georgia:'Georgia',lebanon:'Líbano',
 israel:'Israel',uruguay:'Uruguay',canada:'Canadá',slovakia:'Eslovaquia','czech-republic':'Chequia',luxembourg:'Luxemburgo',cyprus:'Chipre',
 corsica:'Francia',provence:'Francia',burgundy:'Francia',bordeaux:'Francia',alsace:'Francia',champagne:'Francia',sicily:'Italia',tuscany:'Italia',
 'provence-alpes-cote-d-azur':'Francia',occitania:'Francia','languedoc-roussillon':'Francia','auvergne-rhone-alpes':'Francia',andalusia:'España',catalonia:'España'};
const GENERIC=new Set(('vin vino vinho wine wein wijn rouge blanc rose rosado tinto blanco red white rot weiss weisswein rotwein roséwein '+
 'aceite oliva olivas virgen extra olive oil oils huile d de di del olio extravergine extra-vergine natives olivenol olivenöl vierge vergine azeite '+
 'bio organic ecologico organico biologico premium classic clasico 75cl 75 cl 1l 1 l 500ml ml litre litro pure puro first cold pressed '+
 'the of and y et e la le el il des du aop aoc doc docg igp dop pdo pgi sec seco dry brut semi demi moelleux doux dulce sweet cuvee reserve reserva').split(' '));
const isGeneric=n=>{const w=norm(n).split(' ').filter(Boolean);return !w.length||w.every(x=>GENERIC.has(x)||/^\d+$/.test(x))};
const cleanName=n=>String(n).replace(/\s+/g,' ').replace(/\b\d+(?:[.,]\d+)?\s?(?:cl|ml|l|litre|litros?|liters?)\b\.?/gi,'').replace(/\s*[-–,]\s*$/,'').replace(/\s{2,}/g,' ').trim();
const typeOf=c=>/en:sparkling-wines|en:champagnes|en:prosecco|es:cava|en:sekt|en:cavas|cremant|mousseux|petillant/.test(c)?'E'
 :/en:rose-wines|rose-d-anjou|cabernet-d-anjou|roséwijn/.test(c)?'R':/en:fortified-wines|en:sherr|porto|en:ports|pineau|mistelle/.test(c)?'G'
 :/en:sweet-wines|en:dessert-wines|moelleux|monbazillac|muscat|sauternes/.test(c)?'D':/en:red-wines|red-wine/.test(c)?'T':/en:white-wines|white-wine/.test(c)?'B':'';

async function* lines(){
  const arg=process.argv[2];
  if(arg){yield* createInterface({input:createReadStream(arg),crlfDelay:Infinity});return}
  const r=await fetch(DUMP);if(!r.ok)throw new Error('Descarga fallida '+r.status);
  yield* createInterface({input:Readable.fromWeb(r.body).pipe(createGunzip()),crlfDelay:Infinity});
}
let H=null,ix={};const map=new Map();let seen=0;
for await(const line of lines()){
  if(!H){H=line.split('\t');H.forEach((k,i)=>ix[k]=i);continue}
  if(!/en:[a-z-]*wines|olive-oils/.test(line))continue;
  const p=line.split('\t');if(p.length!==H.length)continue;
  const cats=p[ix.categories_tags]||'';const cl=cats.split(',');
  const wine=cl.includes('en:wines')&&!cl.includes('en:non-alcoholic-wines')&&!cl.includes('en:cooking-wines')&&!cl.includes('en:mulled-wines');
  const oil=!wine&&cl.includes('en:olive-oils')&&!/flavoured|truffle|pomace|refined/.test(cats);
  if(!wine&&!oil)continue;seen++;
  const name=cleanName(p[ix.product_name]||'');
  const brand=String(p[ix.brands]||'').split(',')[0].replace(/\s+/g,' ').trim();
  const code=String(p[ix.code]||'').replace(/\D/g,'');
  const okCode=/^\d{8,14}$/.test(code);
  if(!brand&&isGeneric(name))continue;           // sin marca ni nombre propio: no aporta
  if(!name&&!brand)continue;
  let country='';const fromCat=cats.match(/en:(?:wines|olive-oils)-from-([a-z-]+)/);
  if(fromCat&&COUNTRY[fromCat[1]])country=COUNTRY[fromCat[1]];
  if(!country)for(const t of String(p[ix.origins_tags]||'').split(',')){const k=t.replace(/^[a-z]{2}:/,'');if(COUNTRY[k]){country=COUNTRY[k];break}}
  const region=regionOf(cats.replace(/[a-z]{2}:/g,' ').replace(/-/g,' ')+' '+(p[ix.origins]||'')+' '+name,wine?'vino':'aceite');
  const nm=isGeneric(name)?'':name;
  const key=(wine?'v':'a')+'|'+norm(nm.replace(/\b(19|20)\d\d\b/g,''))+'|'+norm(brand);
  let e=map.get(key);
  if(!e){e={n:nm,b:brand,k:wine?'v':'a',t:wine?typeOf(cats):'',c:country,r:region,codes:new Set()};map.set(key,e)}
  if(!e.c&&country)e.c=country;if(!e.r&&region)e.r=region;if(!e.t&&wine)e.t=typeOf(cats);
  if(okCode)e.codes.add(code.replace(/^0+(?=\d{8,13}$)/,''));
}
const items=[...map.values()].filter(e=>e.n||e.codes.size)
  .sort((a,b)=>(a.k+norm(a.b)+norm(a.n)).localeCompare(b.k+norm(b.b)+norm(b.n)))
  .map(e=>[e.n,e.b,e.k,e.t,e.c,e.r,[...e.codes].join(' ')]);
const out={updated:new Date().toISOString().slice(0,10),source:'Open Food Facts (openfoodfacts.org)',license:'ODbL 1.0',
  fields:['nombre','marca','v=vino a=aceite','tipo T/B/R/E/D/G','país','zona','códigos de barras'],items};
/* si la descarga llega cortada (muchas menos fichas que antes), se mantiene el archivo anterior */
let before=0;try{before=JSON.parse(readFileSync(new URL('../datos/marcas.json',import.meta.url),'utf8')).items.length}catch(e){}
if(items.length<before*0.8){console.error(`Solo ${items.length} fichas (antes ${before}); se mantiene datos/marcas.json.`);process.exit(0)}
writeFileSync(new URL('../datos/marcas.json',import.meta.url),JSON.stringify(out));
console.log('productos leídos',seen,'fichas',items.length,'vinos',items.filter(i=>i[2]==='v').length,'aceites',items.filter(i=>i[2]==='a').length);

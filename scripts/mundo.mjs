// Genera datos/mundo.json con denominaciones oficiales de fuera de España.
// - Unión Europea: registro oficial eAmbrosia de la Comisión Europea (vinos y aceites de oliva D.O.P. e I.G.P.,
//   incluidas las de terceros países registradas en la UE). Las de España ya están en catalogo.js (listado del MAPA).
// - Estados Unidos: AVA (American Viticultural Areas, 27 CFR parte 9), según el proyecto AVA de la Biblioteca de UC Davis.
// Uso: node scripts/mundo.mjs [avas.geojson] [eambrosia.json]
import {readFileSync,writeFileSync} from 'node:fs';
const AVA_URL='https://raw.githubusercontent.com/UCDavisLibrary/ava/master/avas_aggregated_files/avas.geojson';
const STATES={AL:'Alabama',AZ:'Arizona',AR:'Arkansas',CA:'California',CO:'Colorado',CT:'Connecticut',GA:'Georgia',ID:'Idaho',IL:'Illinois',IN:'Indiana',IA:'Iowa',KS:'Kansas',KY:'Kentucky',LA:'Luisiana',MD:'Maryland',MA:'Massachusetts',MI:'Míchigan',MN:'Minnesota',MS:'Misisipi',MO:'Misuri',NE:'Nebraska',NV:'Nevada',NJ:'Nueva Jersey',NM:'Nuevo México',NY:'Nueva York',NC:'Carolina del Norte',OH:'Ohio',OK:'Oklahoma',OR:'Oregón',PA:'Pensilvania',RI:'Rhode Island',SC:'Carolina del Sur',TN:'Tennessee',TX:'Texas',VA:'Virginia',WA:'Washington',WV:'Virginia Occidental',WI:'Wisconsin',DE:'Delaware',MT:'Montana',UT:'Utah',VT:'Vermont',NH:'Nuevo Hampshire',ME:'Maine',HI:'Hawái'};
async function avas(){
  const arg=process.argv[2];
  const gj=arg?JSON.parse(readFileSync(arg,'utf8')):await (await fetch(AVA_URL)).json();
  const m=new Map();
  for(const f of gj.features){const p=f.properties;if(p.removed||p.valid_end)continue;m.set(p.ava_id,p)}
  return [...m.values()].sort((a,b)=>a.name.localeCompare(b.name)).map(p=>{
    const st=String(p.state||'').split('|').filter(Boolean).map(s=>STATES[s]||s).join(', ');
    const note=[p.created?'Reconocida en '+p.created.slice(0,4):'',p.within?'Dentro de: '+p.within.split('|').join(', '):''].filter(Boolean).join('. ');
    // [nombre, país, categoría, zona, nota, alias, fuente]
    return [String(p.name).trim(),'Estados Unidos','AVA',st,note,p.aka?String(p.aka).split('|').join('|'):'','27 CFR '+(p.cfr_index||'parte 9')];
  });
}
const EAMB='https://webgate.ec.europa.eu/eambrosia-api/api/geographical-indications';
const PAIS={fr:'Francia',it:'Italia',pt:'Portugal',de:'Alemania',at:'Austria',gr:'Grecia',hu:'Hungría',ro:'Rumanía',bg:'Bulgaria',hr:'Croacia',
 si:'Eslovenia',sk:'Eslovaquia',cz:'Chequia',cy:'Chipre',mt:'Malta',lu:'Luxemburgo',be:'Bélgica',nl:'Países Bajos',dk:'Dinamarca',se:'Suecia',
 pl:'Polonia',ie:'Irlanda',lt:'Lituania',lv:'Letonia',ee:'Estonia',fi:'Finlandia',gb:'Reino Unido',us:'Estados Unidos',cn:'China',br:'Brasil',
 tr:'Turquía',ch:'Suiza',me:'Montenegro',rs:'Serbia',md:'Moldavia',ge:'Georgia',ua:'Ucrania',ar:'Argentina',cl:'Chile',za:'Sudáfrica',
 au:'Australia',nz:'Nueva Zelanda',ca:'Canadá',mx:'México',co:'Colombia',pe:'Perú',ma:'Marruecos',tn:'Túnez',in:'India',th:'Tailandia',vn:'Vietnam',jp:'Japón',kr:'Corea del Sur'};
const latin=t=>/^[\u0000-\u024F\u1E00-\u1EFF\s]+$/.test(t);
async function eambrosia(){
  const arg=process.argv[3];let all=[];
  if(arg)all=JSON.parse(readFileSync(arg,'utf8'));
  else for(let page=0;page<20;page++){
    const r=await fetch(`${EAMB}?page=${page}&size=1000`);if(!r.ok)throw new Error('eAmbrosia '+r.status);
    const d=await r.json();all.push(...d.content);if(d.last||!d.content.length)break}
  const out=[];
  for(const x of all){
    const reg=x.registration||{};if(reg.status!=='REGISTERED'||x.removedFlag)continue;
    const cs=(x.countries||[]).map(c=>String(c).toLowerCase());if(cs.includes('es'))continue;   // España: listado del MAPA
    const cn=(x.cnClassification||[]).map(c=>String(c.cnText||'').replace(/\s/g,''));
    const names=[...(x.protectedNames||[]),...(x.transcriptions||[])].map(t=>String(t).trim()).filter(Boolean);
    let kind=null;
    if(x.productType==='Wine')kind='vino';
    else if(x.productType==='Food'&&cn.some(c=>c==='15'||c.startsWith('1509'))&&!/beurre|manteiga|sviest|butter|k[üu]rbis|bu[čc]n|bu[čc]in|t[öo]kmag|noix|lein[öo]l/i.test(names.join(' ')))kind='aceite';
    if(!kind)continue;
    const name=names.find(latin)||names[0];if(!name)continue;
    const alias=[...new Set(names.filter(n=>n!==name))].join('|');
    const country=cs.map(c=>PAIS[c]||c.toUpperCase());
    const cat=(x.giType==='PGI'?'PGI':'PDO')+(kind==='aceite'?'o':'');
    const yr=String(reg.registrationDate||'').slice(-4);
    out.push([name,country[0],cat,country.length>1?country.join(', '):'',yr&&kind==='aceite'?'Registrada en '+yr+'.':'',alias,'eAmbrosia '+(reg.fileNumber||x.giIdentifier),kind==='aceite'?'aceite':'']);
  }
  return out.sort((a,b)=>(a[1]+a[0]).localeCompare(b[1]+b[0]));
}
const zones=[...(await avas())];
let eu=[];try{eu=await eambrosia()}catch(e){console.error('eAmbrosia no disponible:',e.message)}
/* si el registro europeo falla o llega incompleto, se mantiene el archivo anterior */
if(eu.length<1000){console.error(`eAmbrosia devolvió ${eu.length} zonas; se mantiene datos/mundo.json.`);process.exit(0)}
for(const z of eu){const dup=zones.find(o=>o[1]===z[1]&&(o[7]||'')===(z[7]||'')&&o[0].toLowerCase()===z[0].toLowerCase());if(dup){dup[6]+=' · también '+z[6];continue}zones.push(z)}
const out={updated:new Date().toISOString().slice(0,10),
  sources:{EU:'Comisión Europea, registro eAmbrosia de indicaciones geográficas',AVA:'TTB, 27 CFR parte 9, vía el proyecto AVA de la Biblioteca de UC Davis (github.com/UCDavisLibrary/ava)'},
  fields:['nombre','país','categoría','zona','nota','alias','referencia'],zones};
writeFileSync(new URL('../datos/mundo.json',import.meta.url),JSON.stringify(out));
console.log('zonas',zones.length,'UE',eu.length,'vino UE',eu.filter(z=>!z[7]).length,'aceite UE',eu.filter(z=>z[7]).length);

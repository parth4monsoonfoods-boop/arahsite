import {readFileSync,writeFileSync,mkdirSync,copyFileSync} from 'node:fs';
import {transform} from 'esbuild';
const {code}=await transform(readFileSync('src/lib/content.ts','utf8'),{loader:'ts',format:'esm'});
const {BRAND}=await import('data:text/javascript;base64,'+Buffer.from(code).toString('base64'));
writeFileSync('reports/brand.json',JSON.stringify(BRAND));
mkdirSync('public/fonts',{recursive:true});
const fonts=[...['400','500','600','700','800'].map(w=>['inter',w,'normal']),['plus-jakarta-sans','800','italic'],['jetbrains-mono','500','normal'],['jetbrains-mono','600','normal']];
let css='';
for(const [family,weight,style] of fonts){const file=`${family}-latin-${weight}-${style}.woff2`;copyFileSync(`node_modules/@fontsource/${family}/files/${file}`,`public/fonts/${file}`);css+=`@font-face{font-family:'${family==='plus-jakarta-sans'?'Plus Jakarta Sans':family==='inter'?'Inter':'JetBrains Mono'}';font-style:${style};font-weight:${weight};font-display:swap;src:url('/fonts/${file}') format('woff2');}\n`;}
writeFileSync('src/fonts.css',css);
for(const family of ['inter','plus-jakarta-sans','jetbrains-mono'])copyFileSync(`node_modules/@fontsource/${family}/LICENSE`,`public/fonts/${family}-LICENSE.txt`);

// Preview the prerendered output with clean URLs and genuine 404 responses.
import http from 'node:http';
import {readFileSync,existsSync,statSync} from 'node:fs';
import {resolve,extname,sep} from 'node:path';
const root=resolve('dist');
const port=Number(process.env.PORT||4173);
const aliases=Object.fromEntries(readFileSync(resolve(root,'_redirects'),'utf8').trim().split('\n').map(line=>line.split(' ').slice(0,2)));
const mime={'.html':'text/html; charset=utf-8','.css':'text/css; charset=utf-8','.js':'text/javascript; charset=utf-8','.json':'application/json','.xml':'application/xml','.svg':'image/svg+xml','.png':'image/png','.woff2':'font/woff2','.txt':'text/plain; charset=utf-8'};
http.createServer((req,res)=>{
 let path;
 try {path=decodeURIComponent(new URL(req.url,'http://localhost').pathname);}catch{res.writeHead(400).end();return;}
 const clean=path.replace(/\/+$/,'')||'/';
 if(aliases[clean]){res.writeHead(301,{Location:aliases[clean]}).end();return;}
 let file=resolve(root,'.'+path);
 if(file!==root&&!file.startsWith(root+sep)){res.writeHead(403).end();return;}
 if(existsSync(file)&&statSync(file).isDirectory())file=resolve(file,'index.html');
 const exists=existsSync(file)&&statSync(file).isFile();
 if(!exists)file=resolve(root,'404.html');
 res.writeHead(exists?200:404,{'Content-Type':mime[extname(file)]||'application/octet-stream','Cache-Control':path.startsWith('/assets/')?'public, max-age=31536000, immutable':'no-cache','X-Content-Type-Options':'nosniff'});
 res.end(req.method==='HEAD'?undefined:readFileSync(file));
}).listen(port,'127.0.0.1',()=>console.log(`Local production preview: http://127.0.0.1:${port}/`));

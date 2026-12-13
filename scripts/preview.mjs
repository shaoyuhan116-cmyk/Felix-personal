import { createServer } from 'node:http';
import { createReadStream, statSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { resolve, sep, extname } from 'node:path';
const root=fileURLToPath(new URL('../out/', import.meta.url));
const mime={'.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8','.css':'text/css; charset=utf-8','.json':'application/json','.txt':'text/plain; charset=utf-8','.ico':'image/x-icon','.svg':'image/svg+xml','.woff2':'font/woff2'};
const port=Number(process.env.PORT||4173);
const server=createServer((req,res)=>{
 try{
  const path=decodeURIComponent(new URL(req.url,'http://localhost').pathname);
  let file=resolve(root,'.'+path);
  if(file!==resolve(root)&&!file.startsWith(resolve(root)+sep)){res.writeHead(403).end('Forbidden');return;}
  if(statSync(file).isDirectory())file=resolve(file,'index.html');
  res.setHeader('Content-Type',mime[extname(file)]||'application/octet-stream');
  createReadStream(file).on('error',()=>res.destroy()).pipe(res);
 }catch{res.writeHead(404).end('Not found');}
});
server.listen(port,'127.0.0.1',()=>console.log('ZF Personal OS: http://127.0.0.1:'+port));

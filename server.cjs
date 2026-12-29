'use strict';
// Only loopback, static public files; private drafts and dotfiles are never served.
const http=require('node:http'),fs=require('node:fs'),path=require('node:path');
const root=__dirname,types={'.html':'text/html; charset=UTF-8','.css':'text/css; charset=UTF-8','.js':'application/javascript; charset=UTF-8','.json':'application/json; charset=UTF-8','.svg':'image/svg+xml','.jpg':'image/jpeg','.jpeg':'image/jpeg','.png':'image/png','.webp':'image/webp','.pdf':'application/pdf'};
const allowed=new Set(['index.html','styles.css','app.js','data/profile.json']);
function publicPath(p){if(allowed.has(p)||p==='assets/mark.svg'||p==='assets/portrait-placeholder.svg'||p==='assets/databricks-genai-badge.png')return true;try{const profile=JSON.parse(fs.readFileSync(path.join(root,'data/profile.json'),'utf8'));return p===profile.portrait&&/^assets\/[A-Za-z0-9][A-Za-z0-9_.-]*\.(?:jpe?g|png|webp)$/i.test(p)&&!/(?:private|secret|resume)/i.test(p)}catch{return false}}
const server=http.createServer((req,res)=>{if(!['GET','HEAD'].includes(req.method)){res.writeHead(405);return res.end()}
 let name;try{name=decodeURIComponent(new URL(req.url,'http://localhost').pathname).replace(/^\/+/, '')||'index.html'}catch{res.writeHead(400);return res.end()}
 if(!publicPath(name)){res.writeHead(404);return res.end('Not found')}
 const file=path.resolve(root,name);if(!file.startsWith(root+path.sep)){res.writeHead(403);return res.end()}
 fs.stat(file,(err,stats)=>{if(err||!stats.isFile()){res.writeHead(404);return res.end('Not found')}res.writeHead(200,{'Content-Type':types[path.extname(file).toLowerCase()]||'application/octet-stream','Content-Length':stats.size,'Cache-Control':'no-cache','X-Content-Type-Options':'nosniff','Referrer-Policy':'no-referrer'});if(req.method==='HEAD')return res.end();fs.createReadStream(file).pipe(res)});
});
const port=Number(process.env.PORT||4173);server.listen(port,'127.0.0.1',()=>console.log('Portfolio preview: http://127.0.0.1:'+server.address().port));
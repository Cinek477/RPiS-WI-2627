// Minimalny serwer statyczny do podglądu stron kursu (tylko localhost).
const http=require('http'),fs=require('fs'),path=require('path');
const root=path.resolve(__dirname,'..');const port=+process.argv[2]||5177;
const types={'.html':'text/html; charset=utf-8','.js':'text/javascript','.css':'text/css','.svg':'image/svg+xml','.png':'image/png','.woff2':'font/woff2','.json':'application/json'};
http.createServer((req,res)=>{let p=decodeURIComponent(req.url.split('?')[0]);if(p==='/')p='/Kurs-Przyspieszony-RPiS-2-9.html';
 const f=path.join(root,p);if(!f.startsWith(root)){res.writeHead(403);return res.end();}
 fs.readFile(f,(e,d)=>{if(e){res.writeHead(404);return res.end('404');}res.writeHead(200,{'Content-Type':types[path.extname(f)]||'application/octet-stream'});res.end(d);});
}).listen(port,'127.0.0.1',()=>console.log('http://127.0.0.1:'+port));

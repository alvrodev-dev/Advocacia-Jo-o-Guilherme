const http=require('http'),fs=require('fs'),path=require('path')
const root=path.resolve('publico')
http.createServer((req,res)=>{
 const url=new URL(req.url,'http://localhost').pathname
 const file=path.resolve(root,'.'+(url==='/'?'/index.html':url))
 if(!file.startsWith(root+path.sep)||!fs.statSync(file,{throwIfNoEntry:false})?.isFile())return res.writeHead(404).end()
 res.setHeader('Content-Type',({html:'text/html',js:'text/javascript',css:'text/css',woff2:'font/woff2',svg:'image/svg+xml',webp:'image/webp',txt:'text/plain'})[path.extname(file).slice(1)]||'application/octet-stream')
 fs.createReadStream(file).pipe(res)
}).listen(8173,'127.0.0.1')

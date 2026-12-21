const fs=require('fs'),s=require('./assets/js/config').site
const dir='publico/'
fs.mkdirSync(dir,{recursive:true})
for(const name of ['assets/css','assets/fonts','assets/images','assets/icons','branding','assets/js/main.js'])
 fs.cpSync(name,dir+name,{recursive:true})
for(const prefix of ['',dir]){
 fs.writeFileSync(prefix+'assets/js/site.js','const site='+JSON.stringify(s,null,2))
 fs.writeFileSync(prefix+'robots.txt','User-agent: *\nDisallow: '+(s.demo?'/':'')+'\n')
 for(const privacy of [false,true]){
 const title=(privacy?'Privacidade | ':'')+s.nome+' '+s.ramo+' | '+s.cidade
 const esc=v=>v.replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;')
 fs.writeFileSync(prefix+(privacy?'privacidade':'index')+'.html',`<!doctype html>
<html lang="pt-BR"><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(title)}</title><meta name="robots" content="${s.demo?'noindex,nofollow':'index,follow'}">
<meta name="description" content="${esc(s.resumo)}">
<meta property="og:title" content="${esc(title)}"><meta property="og:description" content="${esc(s.resumo)}">
<meta property="og:type" content="website"><meta property="og:image" content="${esc(s.foto)}">
<link rel="icon" href="${s.favicon}"><link rel="stylesheet" href="assets/css/style.css"><link rel="stylesheet" href="assets/css/responsive.css">
<script defer src="assets/js/site.js"></script><script defer src="assets/js/main.js"></script>
</head><body class="${privacy?'privacy':''}"><main>Para visualizar esta página, ative o JavaScript e recarregue. Se o problema persistir, consulte os arquivos locais.</main></body></html>`)
 }
}

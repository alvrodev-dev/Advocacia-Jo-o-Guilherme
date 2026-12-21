const s=site, privacy=document.body.classList.contains('privacy')
for(const [k,v] of Object.entries(s.cores)) document.documentElement.style.setProperty('--'+k,v)
const icon=k=>`<img class="icon" alt="" src="assets/icons/${k}.svg">`
const brand=`<a class="brand" href="index.html">${'<img alt="" src="'+s.logo+'">'}<span>${s.nome}<small>${s.ramo}</small></span></a>`
const nav=['Início','O escritório','Áreas de atuação','Dúvidas frequentes','Contato'].map((n,i)=>`<a href="${privacy?'index.html':''}#${['inicio','escritorio','areas','duvidas','contato'][i]}">${n}</a>`).join('')
const pending=v=>v||'A confirmar'
const address=s.endereco+' · '+s.cidade
const wa=`<button class="wa outline">${icon('message-circle')} WhatsApp</button>`
const faq=[['Como agendar um atendimento?',s.agenda],['Quais documentos devo apresentar?',s.documentos],['Existe atendimento online?',s.online],['Onde está localizado o escritório?',address],['Qual é o horário de atendimento?',pending(s.horario)]]
const demo=t=>s.demo?`<p class="note">${t}</p>`:''
document.body.innerHTML=`<a class="skip" href="#conteudo">Ir ao conteúdo</a>
<header><div class="wrap bar">${brand}<nav id="links">${nav}${wa}</nav>
<button id="menu" aria-label="Menu" aria-controls="links" aria-expanded="false">${icon('menu')}</button></div></header>
<main id="conteudo">${privacy?`<section class="wrap"><h1>Política de privacidade</h1>
<p>O formulário é uma simulação local. Use dados fictícios. O site não envia nem salva os campos, não instala cookies e não usa ferramentas de análise. Fontes e imagens são locais.</p>
<p>O servidor pode registrar acessos conforme sua configuração. Ao abrir serviços externos, como Google Maps, aplicam-se as respectivas políticas de privacidade.</p>
<p>Responsável e canal para solicitações de acesso, correção ou exclusão de dados em eventual operação oficial: ${pending(s.profissional)} · ${pending(s.email)}.</p><a href="index.html">Voltar ao início</a></section>`:`
<section id="inicio"><img class="cover" fetchpriority="high" alt="" src="${s.foto}">
<div class="wrap intro"><small>${s.cidade}</small><h1>${s.titulo} <em>${s.destaque}</em></h1>
<p>${s.resumo}</p><div class="actions"><a class="btn" href="#contato">Entrar em contato ${icon('arrow-right')}</a><a class="outline" href="#escritorio">Conhecer o escritório</a></div></div>
<a class="down" href="#escritorio" aria-label="Ir ao escritório">${icon('arrow-down')}</a></section>
<section id="escritorio" class="wrap split"><div class="portrait">${s.retrato?`<img loading="lazy" alt="Retrato profissional" src="${s.retrato}">`:`<img loading="lazy" src="${s.logo}" alt=""><small>Retrato profissional pendente</small>`}</div>
<div><small>O escritório</small><h2>${s.nome} ${s.ramo}</h2>${demo('Apresentação ilustrativa · fotografia da sala meramente ilustrativa.')}<p>${s.sobre}</p>
<p>Profissional · ${pending(s.profissional)}<br>Formação · ${pending(s.formacao)}<br>OAB · ${pending(s.registro)}</p></div></section>
<section id="areas"><div class="wrap"><small>Atuação jurídica</small><h2>Áreas de atuação</h2>${demo('Exemplos sujeitos à confirmação pelo profissional.')}
<div class="grid">${s.areas.map(([i,t,d,m])=>`<article>${icon(i)}<h3>${t}</h3><p>${d}</p><details><summary>Saiba mais</summary><p>${m}</p></details></article>`).join('')}</div></div></section>
<section class="dark" id="atendimento"><div class="wrap"><small>Etapas${s.demo?' ilustrativas':''}</small><h2>Como funciona o atendimento</h2><div class="steps">${s.etapas.map(([t,d],i)=>`<article><em>0${i+1}</em><h3>${t}</h3><p>${d}</p></article>`).join('')}</div></div></section>
<section id="duvidas" class="wrap split"><h2>Dúvidas frequentes</h2><div>${faq.map(([q,a])=>`<details name="faq"><summary>${q}</summary><p>${a}</p></details>`).join('')}</div></section>
<section id="contato"><div class="wrap split"><div><small>${s.demo?'Dados de referência':'Atendimento'}</small><h2>Contato</h2>
<p>${s.telefone} &nbsp; ${wa}</p><p>${address}<br><a target="_blank" rel="noopener noreferrer" href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}">Ver no Google Maps ↗</a></p>
<p>Horário · ${pending(s.horario)}<br>E-mail · ${pending(s.email)}</p>${Object.entries(s.redes).map(([k,v])=>`<a href="${v}">${k}</a> `).join('')}</div>
<form autocomplete="off"><h3>Simular mensagem</h3><p>Use dados fictícios. Nada será enviado ou salvo.</p>
<label>Nome<input required maxlength="80" pattern=".*\\S.*"></label><label>E-mail<input type="email" required maxlength="140"></label><label>Mensagem<textarea required maxlength="500"></textarea></label>
<button>Validar mensagem</button><p role="status"></p></form></div></section>`}</main>
<footer><div class="wrap">${brand}<p>${s.cidade} · ${s.telefone}<br>${pending(s.profissional)} · OAB ${pending(s.registro)}</p><div class="quick">${nav}<a href="privacidade.html">Política de privacidade</a></div><p>© ${new Date().getFullYear()} ${s.nome} ${s.ramo}. Todos os direitos reservados.</p></div></footer>
${s.demo?'<span class="badge">Protótipo não oficial</span>':''}
<button class="float wa" aria-label="WhatsApp">${icon('message-circle')}</button>
<dialog><h3>WhatsApp · demonstração</h3><p>Contato simulado. Nenhuma conversa foi iniciada.</p><button>Fechar</button></dialog>`
const $=q=>document.querySelector(q)
const header=$('header'), toggle=$('#menu')
function menu(open){
 header.classList.toggle('open',open)
 toggle.setAttribute('aria-expanded',open)
 toggle.innerHTML=icon(open?'x':'menu')
}
toggle.onclick=()=>menu(!header.classList.contains('open'))
$('nav').onclick=()=>menu(false)
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&header.classList.contains('open')){menu(false);toggle.focus()}})
const scrollState=()=>header.classList.toggle('solid',scrollY>30)
addEventListener('scroll',scrollState,{passive:true})
scrollState()
document.querySelectorAll('.wa').forEach(b=>b.onclick=()=>s.demo?$('dialog').showModal():location.assign('https://wa.me/'+s.whatsapp))
$('dialog button').onclick=()=>$('dialog').close()
if($('form')){
 $('textarea').oninput=e=>e.target.setCustomValidity(e.target.value.trim()?'':'Escreva uma mensagem.')
 $('form').onsubmit=e=>{
  e.preventDefault()
  e.target.reset()
  $('[role=status]').textContent='Campos válidos. Nenhuma mensagem enviada.'
 }
}
if('IntersectionObserver' in window){
 const observer=new IntersectionObserver(entries=>entries.forEach(e=>{
  if(e.isIntersecting){e.target.classList.add('seen');observer.unobserve(e.target)}
 }))
 document.querySelectorAll('h2').forEach(h=>observer.observe(h))
}

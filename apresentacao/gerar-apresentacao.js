const PPTX=require('pptxgenjs'),p=new PPTX()
const {site:s,comercial:c}=require('../assets/js/config')
process.chdir(__dirname)
p.layout='LAYOUT_WIDE'
p.author=c.autor
const [navy,blue,gold,light,white,paper,gray]=['navy','blue','gold','light','white','paper','gray'].map(k=>s.cores[k].slice(1))
const name=s.nome+' '+s.ramo
let slide,ink,accent,num=0
function t(str,x,y,w,h,size,serif=false,color=ink,align='left',bold=false){
 slide.addText(str,{x,y,w,h,fontFace:serif?'Georgia':'Calibri',fontSize:size,color,align,bold,margin:0,paraSpaceAfter:0,valign:'middle',lang:'pt-BR'})
}
function rect(x,y,w,h,color,round=false){
 slide.addShape(round?'roundRect':'rect',{x,y,w,h,rectRadius:.1,fill:{color},line:{transparency:100}})
}
function start(label,dark=false){
 slide=p.addSlide();num++
 ink=dark?white:navy;accent=dark?light:'835F20'
 slide.background={color:dark?navy:paper}
 rect(.75,.62,.56,.025,gold)
 t(label.toUpperCase(),1.48,.46,10,.32,12,false,accent,'left',true)
 t(String(num).padStart(2,'0')+'    /    10',11.2,.46,1.35,.32,12,false,accent,'right')
}
function device(id,x,y,w,type='phone'){
 const h=w*(type==='phone'?844/390:type==='tablet'?4/3:9/16)
 rect(x-.1,y-.1,w+.2,h+.2,'364052',true)
 rect(x-.07,y-.07,w+.14,h+.14,'0A0D12',true)
 slide.addImage({path:'screenshots/'+id+'.png',x,y,w,h})
 if(type==='laptop'){
 rect(x-.38,y+h+.07,w+.76,.11,'C8CDD4',true)
 rect(x+w*.4,y+h+.07,w*.2,.05,'818994')
 }
}
function rows(list,x,y,w,step){
 list.forEach((v,i)=>{
 const a=y+i*step
 rect(x,a,w,.012,'B9A67F')
 t('0'+(i+1),x,a,.52,step,14,false,accent)
 t(v,x+.65,a,w-.65,step,19)
 })
}
start('Proposta de presença digital',true)
t(s.nome+'\n'+s.ramo,.75,1.65,5.4,1.65,39,true)
t('Desenvolvimento de site institucional',.75,3.65,5.25,.8,19,false,light)
t('Apresentado por '+c.autor,.75,5.78,6,.42,18,false,white,'left',true)
t(c.cargo,.75,6.24,6,.35,15,false,light)
device('desktop',6.1,1.96,6.42,'laptop')
start('Oportunidade')
t('O que alguém procura ao buscar o escritório?',.75,1.48,5.25,2.65,36,true)
t('Uma página com informações verificadas pode responder às primeiras dúvidas antes do contato.',.75,4.62,4.85,1.5,19)
rows(['Dados profissionais em um só lugar','Endereço e rota até o escritório','Canais de atendimento','Apresentação do escritório','Informações para pesquisas locais'],6.35,1.57,6.15,.94)
start('A solução',true)
t('Um site para '+name,.75,1.24,6.25,1.65,33,true)
rows(['Identidade visual personalizada','Layout para celular, tablet e computador','WhatsApp e localização no mapa','Estrutura para buscas locais (SEO)'],.75,3.25,6.65,.75)
t('Protótipo privado com WhatsApp simulado.',.75,6.53,7,.37,14,false,light)
device('tablet',8.38,1.25,4,'tablet')
start('Demonstração   /   Computador')
device('desktop',.95,1.62,8.15,'laptop')
t('Página inicial',9.65,1.75,3.25,1,27,true)
t('O monograma e a paleta identificam o escritório.\n\nO menu organiza as informações por assunto.\n\nDois botões levam à apresentação e ao contato.',9.65,2.95,3.02,3.5,17)
start('Demonstração   /   Celular',true)
;['menu','atendimento','areas','contato'].forEach((id,i)=>{
 const x=1.02+i*3
 device(id,x,1.33,2.27)
 t(['Menu responsivo','Atendimento','Áreas de atuação','Localização'][i],x-.25,6.48,2.77,.42,16,false,light,'center')
})
start('Funcionalidades')
t('Como o site orienta o visitante',.75,1.13,12,.8,34,true)
;[['Áreas expansíveis','O visitante escolhe um tema e lê os detalhes sem sair da página.'],['Perguntas frequentes','Respostas aprovadas podem esclarecer dúvidas antes da conversa.'],['Mapa e contato','O endereço abre no Google Maps. O WhatsApp pode ser ativado após a aprovação.'],['Acessibilidade','O menu e as perguntas funcionam por teclado e respeitam a preferência por menos movimento.'],['Conteúdo centralizado','Telefone, fotos e horários podem ser atualizados no mesmo arquivo.']].forEach(([a,b],i)=>{
 const y=2.23+i*.92
 rect(.75,y,11.8,.012,gold);t(a,.75,y,4,.92,19,true);t(b,4.9,y,7.65,.92,16)
})
start('Investimento   /   Serviços de tecnologia',true)
t('Proposta comercial',.75,1,12,.9,33,true)
;['Site institucional personalizado','Configuração de Instagram profissional','Configuração do Google Perfil da Empresa','Pacote completo promocional','Manutenção mensal opcional'].forEach((a,i)=>{
 const y=2.1+i*.69
 if(i===3)rect(.65,y,12,.69,blue)
 const color=i===3?light:white
 t(a,.84,y,8.6,.69,19,false,color,'left',i===3)
 t(c.valores[i].toLocaleString('pt-BR',{style:'currency',currency:'BRL'}),9.6,y,2.8,.69,19,false,color,'right',true)
})
t('Domínio, hospedagem e serviços de terceiros serão orçados separadamente.',.84,5.88,11.6,.4,15,false,light)
t('A manutenção inclui pequenas alterações de conteúdo, verificações periódicas e suporte técnico, com limites definidos em contrato.',.84,6.36,11.6,.7,15)
start('Cronograma')
t('Estimativa de 7 dias úteis',.75,1.12,12,.8,34,true)
t('O prazo começa após o recebimento dos materiais necessários.',.75,2,12,.5,19)
;['Levantamento de informações','Definição da identidade visual','Desenvolvimento e personalização','Revisão do conteúdo','Testes e ajustes','Publicação após aprovação'].forEach((a,i)=>{
 const x=.78+(i%3)*4.05,y=3.1+Math.floor(i/3)*1.94
 rect(x,y,3.58,.026,gold)
 t(['Dia 1','Dia 2','Dias 3 e 4','Dia 5','Dia 6','Dia 7'][i],x,y+.16,3.65,.55,21,true,accent)
 t(a,x,y+.77,3.55,.81,18)
})
start('Próximos passos')
t('Da aprovação à publicação',.75,1.55,4.98,1.85,37,true)
t('Antes de colocar o site no ar, o profissional confere a identificação, o registro na OAB, as áreas de atuação e os canais de contato.',.75,3.95,4.66,2,18)
rows(['Aprovação da proposta','Formalização da contratação','Envio de informações e fotografias','Personalização do site','Aprovação final','Publicação'],6.12,1.4,6.42,.85)
start(name,true)
t('Uma presença digital à altura da sua atuação profissional.',.75,1.55,11.55,2.36,43,true)
rect(.78,4.42,11.73,.018,gold)
t(c.autor,.78,5,5.85,.7,28,true)
t(c.cargo,.78,5.81,5.85,.5,18,false,light)
;['Telefone','E-mail','Portfólio'].forEach((a,i)=>{
 t(a,7,5+i*.57,1.45,.47,16,false,light)
 t([c.telefone,c.email,c.portfolio][i],8.6,5+i*.57,4,.47,16)
})
p.writeFile({fileName:'Proposta_Comercial_JG.pptx'})


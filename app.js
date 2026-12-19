/* Beleza Pessoal — versão de teste no navegador.
   Conta, perfil e acompanhamentos ficam só no localStorage deste navegador.
   Nenhuma senha é enviada ou guardada. Próximo passo: ligar no Databricks. */
const produtos=[
{id:"lola01",foto:"https://paguemenos.vteximg.com.br/arquivos/ids/1256566/17909955430142.jpg?v=639305105950600000",nome:"Kit Lola Ondulados shampoo, condicionador e creme texturizador",marca:"Lola Cosmetics",loja:"Pague Menos",link:"https://www.paguemenos.com.br/kit-lola-cosmetics-ondulados-%E2%80%93-shampoo-500ml---creme-texturizador-500g---condicionador-500g-kit-194739/p",emoji:"🧴",preco:109.90,menor:109.90,anterior:119.90,meses:4,nota:4.6,avaliacoes:1284,indicacao:"Frizz",vegano:true,categoria:"Cabelo",descricao:"Rotina completa para ondulados: limpeza, condicionamento e definição sem pesar.",historico:[119.90,114.90,112.90,109.90]},
{id:"darrow01",foto:"https://drogariaspacheco.vteximg.com.br/arquivos/ids/2569195-500-500/702773---sabonete-em-barra-facial-darrow-pele-acneica-70g-1.jpg?v=639240540765730000",nome:"Sabonete Darrow Actine antiacne 70g",marca:"Darrow",loja:"Drogarias Pacheco",link:"https://www.drogariaspacheco.com.br/sabonete-em-barra-facial-darrow-pele-acneica-70g/p?idsku=702773&utm_source=facebook&utm_medium=ads",emoji:"🧼",preco:29.59,menor:29.59,anterior:42.99,meses:2,nota:4.7,avaliacoes:932,indicacao:"Acne",vegano:false,categoria:"Skincare",descricao:"Limpeza facial para pele acneica, com ótimo rendimento no dia a dia.",historico:[42.99,36.90,32.90,29.59]},
{id:"cicaplast01",foto:"https://paguemenos.vteximg.com.br/arquivos/ids/826961/7908615000244---La-Roche-Posay-Cicaplast-Baume-Multirreparador-B5-Plus-40-ml---1.jpg?v=638469859457430000",nome:"Cicaplast Baume B5+ 40ml",marca:"La Roche-Posay",loja:"Pague Menos",link:"https://bula.com.br/pague-menos/p/cicaplast-baume-b5-la-roche-posay-creme-multirreparador-calmante-40ml-7908615000244",emoji:"🫙",preco:78.99,menor:78.99,anterior:84.90,meses:2,nota:4.9,avaliacoes:2103,indicacao:"Ressecamento",vegano:false,categoria:"Skincare",descricao:"Bálsamo reparador calmante para pele sensibilizada e ressecada.",historico:[84.90,82.90,80.90,78.99]},
{id:"principia01",foto:"https://epocacosmeticos.vteximg.com.br/arquivos/ids/743890-450-450/EAN-0609963220694.jpg.jpg?v=638742774115470000",nome:"Protetor Solar Principia PS-01 FPS 60 antioleosidade 40ml",marca:"Principia",loja:"Época Cosméticos",link:"https://www.epocacosmeticos.com.br/protetor-solar-facial-principia-ps01-fps60/p",emoji:"☀️",preco:49.00,menor:49.00,anterior:54.90,meses:1.5,nota:4.8,avaliacoes:1542,indicacao:"Oleosidade",vegano:false,categoria:"Skincare",descricao:"Proteção diária FPS 60 com toque seco, pensado para pele oleosa.",historico:[54.90,52.90,50.90,49.90]},
{id:"epoca-principia-kit-gel-ps01",foto:"https://epocacosmeticos.vteximg.com.br/arquivos/ids/939003-450-450/principia-kit-gel-de-limpeza-protetor-solar-fps60.jpg?v=638894854844900000",nome:"Kit Principia Gel de Limpeza GL-01 e Protetor PS-01",marca:"Principia",loja:"Época Cosméticos",link:"https://www.epocacosmeticos.com.br/principia-kit-gel-de-limpeza-protetor-solar-fps60/p",emoji:"🧴",preco:87.55,menor:87.55,anterior:94.90,meses:3,nota:4.7,avaliacoes:756,indicacao:"Oleosidade",vegano:false,categoria:"Skincare",descricao:"Limpeza suave e proteção antioleosidade na mesma rotina.",historico:[94.90,91.90,89.90,87.55]},
{id:"epoca-garnier-kit-vitc01",foto:"https://epocacosmeticos.vteximg.com.br/arquivos/ids/864879-450-450/garnier-skin-vitamina-c-kit-serum-hidratante-facial-gel-de-limpeza-facial--1-.jpg?v=638865472500100000",nome:"Kit Garnier Vitamina C Sérum Hidratante e Gel",marca:"Garnier",loja:"Época Cosméticos",link:"https://www.epocacosmeticos.com.br/garnier-skin-vitamina-c-kit-serum-hidratante-facial-gel-de-limpeza-facial/p?idsku=130201&utm_content=130201",emoji:"🍊",preco:128.20,menor:128.20,anterior:139.90,meses:3,nota:4.6,avaliacoes:689,indicacao:"Manchas",vegano:false,categoria:"Skincare",descricao:"Vitamina C para uniformizar o tom e cuidar das manchas aos poucos.",historico:[139.90,134.90,131.90,128.20]},
{id:"lola-morte-shampoo01",foto:"https://paguemenos.vteximg.com.br/arquivos/ids/646212/shampoo-lola-hidratante-morte-subita-250ml-principal.jpg?v=638008095528030000",nome:"Lola Morte Súbita Shampoo 250ml",marca:"Lola Cosmetics",loja:"Beleza na Web",link:"https://www.belezanaweb.com.br/produto/lola-from-rio-morte-subita-shampoo-250ml/",emoji:"🧴",preco:29.90,menor:29.90,anterior:54.90,meses:2,nota:4.7,avaliacoes:3471,indicacao:"Frizz",vegano:true,categoria:"Cabelo",descricao:"Shampoo hidratante para fios macios, alinhados e com menos frizz.",historico:[54.90,44.90,36.90,29.90]},
{id:"epoca-siliconmix01",foto:"https://epocacosmeticos.vteximg.com.br/arquivos/ids/4479609-450-450/17962970078036.jpg?v=639320029799670000",nome:"Duo Silicon Mix Avanti Shampoo e Máscara",marca:"Silicon Mix",loja:"Época Cosméticos",link:"https://www.epocacosmeticos.com.br/duo-shampoo-e-mascara-hidratante-silicon-mix-avanti-370635/p",emoji:"🫙",preco:159.90,menor:159.90,anterior:174.90,meses:4,nota:4.8,avaliacoes:418,indicacao:"Ressecamento",vegano:false,categoria:"Cabelo",descricao:"Shampoo e máscara de tratamento intensivo para cabelos secos e danificados.",historico:[174.90,169.90,164.90,159.90]}
];
const SKIN_TYPES=["Oleosa","Mista","Seca","Sensível","Normal"];
const HAIR_TYPES=["Liso","Ondulado","Cacheado","Crespo"];
const CONCERNS=["Acne","Manchas","Ressecamento","Frizz","Oleosidade","Linhas finas","Poros"];
const STEPS=["Sobre você","Seus cuidados","Seu orçamento","Suas preferências"];
const BRANDS=[...new Set(produtos.map(p=>p.marca))];

let usuario=JSON.parse(localStorage.getItem("usuario")||"null");
let perfil=migrarPerfil(JSON.parse(localStorage.getItem("perfil")||"null"));
let acompanhando=migrarAcompanhando(JSON.parse(localStorage.getItem("acompanhando")||"[]"));
let authMode="signup";
let perfilStep=0;
let formPerfil=perfil?JSON.parse(JSON.stringify(perfil)):{nome:usuario?usuario.nome:"",skinType:"",hairType:"",concerns:[],monthlyBudget:200,lovedBrands:[],avoidedBrands:[],veganOnly:false};
let categoriaFiltro="Todos";
let chatIniciado=false;

function migrarPerfil(p){
  if(!p)return null;
  if(p.skinType!==undefined)return p;
  return {nome:p.nome||"",skinType:p.tipo_pele||"",hairType:p.tipo_cabelo||"",concerns:String(p.queixas||"").split(/[,;]/).map(s=>s.trim()).filter(Boolean).map(s=>s.charAt(0).toUpperCase()+s.slice(1).toLowerCase()),monthlyBudget:Number(p.orcamento||200),lovedBrands:String(p.marcas_ama||"").split(/[,;]/).map(s=>s.trim()).filter(Boolean),avoidedBrands:String(p.marcas_evita||"").split(/[,;]/).map(s=>s.trim()).filter(Boolean),veganOnly:!!p.vegano};
}
function migrarAcompanhando(a){
  if(!Array.isArray(a))return [];
  return a.map(item=>{
    if(typeof item==="string"){const p=produtos.find(x=>x.id===item);return p?{id:item,targetPrice:p.menor}:null;}
    return item&&item.id?item:null;
  }).filter(Boolean);
}
function esc(v){return String(v??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]))}
function norm(v){return String(v||"").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"")}
function formatPrice(v){return new Intl.NumberFormat("pt-BR",{style:"currency",currency:"BRL"}).format(v)}
function custoMes(p){return p.preco/p.meses}
function toast(msg){const t=document.getElementById("toast");t.textContent=msg;t.classList.add("show");clearTimeout(t._h);t._h=setTimeout(()=>t.classList.remove("show"),3400);}

/* marca */
const LOGO_SVG=`<svg viewBox="0 0 40 40" fill="none" aria-hidden="true"><path d="M20 30.5c-5.7 0-10.2-3.2-10.2-8.3 0-3.2 1.9-5.4 4.3-5.4-.2-3 1.8-5.2 4.5-4.4 1.2-2.7 5-2.6 6 0 2.9-.8 4.9 1.6 4.4 4.5 2.5.2 4.1 2.4 4.1 5.3 0 5.1-4.8 8.3-13.1 8.3Z" fill="currentColor" opacity=".95"/><path d="M20 27c-3.3 0-6-2-6-4.8 0-1.8 1.1-3.1 2.6-3.1-.1-1.8 1.1-3 2.6-2.6.8-1.6 2.9-1.5 3.5 0 1.7-.4 2.9.9 2.6 2.6 1.5.1 2.4 1.4 2.4 3.1 0 2.8-2.4 4.8-7.7 4.8Z" fill="oklch(0.61 0.16 350)"/><path d="m13.5 9.5 1.1-4 4 2.2 1.4-4 1.4 4 4-2.2 1.1 4" stroke="oklch(0.69 0.095 79)" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/><path d="M20 30.5v4M16.5 34.5h7" stroke="oklch(0.69 0.095 79)" stroke-width="1.5" stroke-linecap="round"/></svg>`;
const GOOGLE_SVG=`<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="#4285F4" d="M23.49 12.27c0-.79-.07-1.54-.19-2.27H12v4.51h6.47c-.29 1.48-1.14 2.73-2.4 3.58v3h3.86c2.26-2.09 3.56-5.17 3.56-8.82z"/><path fill="#34A853" d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.86-3c-1.08.72-2.45 1.16-4.07 1.16-3.13 0-5.78-2.11-6.73-4.96H1.29v3.09C3.26 21.3 7.31 24 12 24z"/><path fill="#FBBC05" d="M5.27 14.29c-.25-.72-.38-1.49-.38-2.29s.14-1.57.38-2.29V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.98-3.09z"/><path fill="#EA4335" d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.98 3.09c.95-2.85 3.6-4.96 6.73-4.96z"/></svg>`;
const LUMA_SVG=`<svg viewBox="0 0 32 32" fill="none" aria-hidden="true"><path d="M16 25c-5.5 0-9-2.7-9-6.7 0-2.4 1.4-4.2 3.5-4.5-.3-2.3 1.4-4 3.5-3.5 1.1-2.1 4.1-2 5 0 2.2-.5 4 1.2 3.6 3.5 2 .3 3.4 2.1 3.4 4.5 0 4-3.8 6.7-10 6.7Z" fill="currentColor" opacity=".18"/><path d="M16 25c-5.5 0-9-2.7-9-6.7 0-2.4 1.4-4.2 3.5-4.5-.3-2.3 1.4-4 3.5-3.5 1.1-2.1 4.1-2 5 0 2.2-.5 4 1.2 3.6 3.5 2 .3 3.4 2.1 3.4 4.5 0 4-3.8 6.7-10 6.7Z" stroke="currentColor" stroke-width="1.4"/><path d="M12 8 13 4l3 1.5L17.5 3 19 5.5 22 4l.7 4" stroke="oklch(0.69 0.095 79)" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
function montarMarca(){
  document.querySelectorAll(".logo").forEach(el=>{el.innerHTML=`<span class="logo-mark">${LOGO_SVG}</span><span class="logo-name">Beleza Pessoal</span>`;});
  document.querySelectorAll(".google-mark").forEach(el=>{el.innerHTML=GOOGLE_SVG;});
  document.querySelectorAll(".luma-avatar").forEach(el=>{el.innerHTML='<img src="luma.webp" alt="Luma" style="width:100%;height:100%;object-fit:cover;object-position:center 18%;border-radius:999px">';});
}

/* navegação */
const TELAS_INTERNAS=["perfil","indicacoes","acompanhamentos","luma"];
function show(tela){
  if(TELAS_INTERNAS.includes(tela)&&!usuario){tela="entrar";}
  document.getElementById("tela-inicio").hidden=tela!=="inicio";
  document.getElementById("tela-entrar").hidden=tela!=="entrar";
  document.getElementById("app-shell").hidden=!TELAS_INTERNAS.includes(tela);
  TELAS_INTERNAS.forEach(t=>{document.getElementById("tela-"+t).hidden=t!==tela;});
  document.querySelectorAll("[data-tela]").forEach(b=>b.classList.toggle("ativo",b.dataset.tela===tela));
  document.getElementById("home-entrar").innerHTML=(usuario?"Meu espaço":"Entrar")+' <span aria-hidden="true">→</span>';
  document.getElementById("user-chip").textContent=usuario?(usuario.nome||usuario.email.split("@")[0]):"Meu espaço";
  if(tela==="perfil")renderPerfil();
  if(tela==="indicacoes")renderIndicacoes();
  if(tela==="acompanhamentos")renderAcompanhamentos();
  if(tela==="luma")iniciarChat();
  window.scrollTo(0,0);
}
function irEntrar(){if(usuario){show("perfil");}else{setAuthMode("signup");show("entrar");}}
function sair(){usuario=null;localStorage.removeItem("usuario");toast("Você saiu da sua conta. Até logo!");show("inicio");}

/* entrar */
function setAuthMode(mode){
  authMode=mode;
  const titles={signup:"Crie sua conta",login:"Que bom ver você!",forgot:"Recuperar senha"};
  const subs={signup:"Só alguns dados para guardar suas escolhas.",login:"Entre para continuar seu ritual personalizado.",forgot:"Vamos enviar um link seguro para seu e-mail."};
  document.getElementById("auth-title").textContent=titles[mode];
  document.getElementById("auth-sub").textContent=subs[mode];
  document.getElementById("auth-social").hidden=mode==="forgot";
  document.getElementById("field-nome").hidden=mode!=="signup";
  document.getElementById("field-senha").hidden=mode==="forgot";
  document.getElementById("forgot-btn").hidden=mode!=="login";
  document.getElementById("auth-senha").required=mode!=="forgot";
  document.getElementById("auth-nome").required=mode==="signup";
  document.getElementById("auth-submit").innerHTML=(mode==="signup"?"Criar minha conta":mode==="login"?"Entrar":"Enviar link de recuperação")+' <span aria-hidden="true">→</span>';
  const sw=document.getElementById("auth-switch");
  if(mode==="signup")sw.innerHTML='Já tem uma conta? <button type="button" onclick="setAuthMode(\'login\')">Entrar</button>';
  else if(mode==="login")sw.innerHTML='Ainda não tem conta? <button type="button" onclick="setAuthMode(\'signup\')">Criar conta</button>';
  else sw.innerHTML='Lembrou da senha? <button type="button" onclick="setAuthMode(\'login\')">Entrar</button>';
}
function googleVisual(){toast("Nesta versão de teste, entre com seu e-mail aqui mesmo. O Google entra na versão com banco seguro.");}
document.getElementById("form-auth").addEventListener("submit",e=>{
  e.preventDefault();
  const nome=document.getElementById("auth-nome").value.trim();
  const email=document.getElementById("auth-email").value.trim();
  if(authMode==="forgot"){toast("Olha só seu e-mail! Na versão final, enviamos um link para "+email+".");setAuthMode("login");return;}
  usuario={nome:authMode==="signup"&&nome?nome:email.split("@")[0],email:email};
  localStorage.setItem("usuario",JSON.stringify(usuario));
  if(!formPerfil.nome)formPerfil.nome=usuario.nome;
  toast("Que bom ter você por aqui!");
  show("perfil");
});

/* perfil em 4 etapas */
function choiceBtn(label,selected,onclick){
  return `<button type="button" aria-pressed="${selected}" class="choice-btn${selected?" selected":""}" onclick="${onclick}">${selected?"✓ ":""}${esc(label)}</button>`;
}
function renderPerfil(){
  document.getElementById("perfil-title").textContent=perfilStep===0?("Vamos conhecer você"+(formPerfil.nome?", "+formPerfil.nome:"")):"Cada detalhe conta sobre você";
  document.getElementById("progress-grid").innerHTML=STEPS.map((label,i)=>
    `<div><div class="progress-bar${i<=perfilStep?" on":""}"></div><p class="progress-label${i===perfilStep?" on":""}">${i+1}. ${label}</p></div>`).join("");
  document.getElementById("progress-grid").setAttribute("aria-label",`Etapa ${perfilStep+1} de 4`);
  const el=document.getElementById("perfil-step");
  if(perfilStep===0){
    el.innerHTML=`<div class="step-title"><h2>Primeiro, o essencial</h2><p>Como você é e como sua pele costuma se comportar?</p></div>
    <div class="name-field"><label class="form-label" for="profile-name">Seu nome</label>
    <input id="profile-name" value="${esc(formPerfil.nome)}" placeholder="Como gosta de ser chamada?" oninput="formPerfil.nome=this.value"></div>
    <div class="choice-block"><span class="form-label">Qual é o seu tipo de pele?</span>
    <div class="choice-grid cols5">${SKIN_TYPES.map(t=>choiceBtn(t,formPerfil.skinType===t,`formPerfil.skinType='${t}';renderPerfil()`)).join("")}</div></div>`;
  }else if(perfilStep===1){
    el.innerHTML=`<div class="step-title"><h2>Cabelo e principais queixas</h2><p>Pode escolher todas as queixas que fizerem sentido para você.</p></div>
    <div class="choice-block"><span class="form-label">Seu tipo de cabelo</span>
    <div class="choice-grid cols4">${HAIR_TYPES.map(t=>choiceBtn(t,formPerfil.hairType===t,`formPerfil.hairType='${t}';renderPerfil()`)).join("")}</div></div>
    <div class="choice-block"><span class="form-label">O que você mais quer cuidar?</span>
    <div class="choice-grid cols4">${CONCERNS.map(c=>choiceBtn(c,formPerfil.concerns.includes(c),`toggleConcern('${c}')`)).join("")}</div></div>`;
  }else if(perfilStep===2){
    el.innerHTML=`<div class="step-title"><h2>Um cuidado que cabe no bolso</h2><p>Quanto você pretende investir por mês na sua rotina de beleza?</p></div>
    <div class="budget-box"><p class="lbl">Meu orçamento mensal</p>
    <p class="budget-value" id="budget-value">${formatPrice(formPerfil.monthlyBudget)}</p>
    <input type="range" min="50" max="600" step="10" value="${formPerfil.monthlyBudget}" aria-label="Orçamento mensal em reais"
      oninput="formPerfil.monthlyBudget=Number(this.value);document.getElementById('budget-value').textContent=formatPrice(formPerfil.monthlyBudget)">
    <div class="budget-range"><span>R$ 50</span><span>R$ 600</span></div></div>
    <p class="budget-note">Usamos esse valor para equilibrar preço, duração e custo por mês de uso.</p>`;
  }else{
    el.innerHTML=`<div class="step-title"><h2>Do seu jeitinho até nas marcas</h2><p>Essas escolhas são opcionais, mas deixam tudo ainda mais personalizado.</p></div>
    <div class="choice-block"><span class="form-label">Marcas que eu amo</span>
    <div class="choice-grid cols4">${BRANDS.map(b=>choiceBtn(b,formPerfil.lovedBrands.includes(b),`toggleBrand('lovedBrands','${esc(b)}')`)).join("")}</div></div>
    <div class="choice-block"><span class="form-label">Marcas que eu evito</span>
    <div class="choice-grid cols4">${BRANDS.map(b=>choiceBtn(b,formPerfil.avoidedBrands.includes(b),`toggleBrand('avoidedBrands','${esc(b)}')`)).join("")}</div></div>
    <div class="vegan-box"><div class="vegan-left"><span class="vegan-icon">🌿</span>
    <div><label for="vegan">Prefiro produtos veganos</label><p>Mostrar somente produtos sem ingredientes de origem animal.</p></div></div>
    <label class="switch"><input type="checkbox" id="vegan" ${formPerfil.veganOnly?"checked":""} onchange="formPerfil.veganOnly=this.checked"><span class="switch-track"></span></label></div>`;
  }
  document.getElementById("perfil-voltar").disabled=perfilStep===0;
  document.getElementById("perfil-continuar").innerHTML=perfilStep<3?"Continuar →":"Ver minhas indicações ♥";
}
function toggleConcern(c){
  formPerfil.concerns=formPerfil.concerns.includes(c)?formPerfil.concerns.filter(x=>x!==c):[...formPerfil.concerns,c];
  renderPerfil();
}
function toggleBrand(key,brand){
  const other=key==="lovedBrands"?"avoidedBrands":"lovedBrands";
  formPerfil[key]=formPerfil[key].includes(brand)?formPerfil[key].filter(x=>x!==brand):[...formPerfil[key],brand];
  formPerfil[other]=formPerfil[other].filter(x=>x!==brand);
  renderPerfil();
}
function perfilVoltar(){perfilStep=Math.max(0,perfilStep-1);renderPerfil();}
function perfilContinuar(){
  if(perfilStep===0&&(!formPerfil.nome.trim()||!formPerfil.skinType)){toast("Preencha seu nome e escolha seu tipo de pele.");return;}
  if(perfilStep===1&&(!formPerfil.hairType||formPerfil.concerns.length===0)){toast("Escolha seu cabelo e pelo menos uma queixa.");return;}
  if(perfilStep<3){perfilStep++;renderPerfil();return;}
  perfil=JSON.parse(JSON.stringify(formPerfil));
  localStorage.setItem("perfil",JSON.stringify(perfil));
  toast("Seu perfil ficou lindo! As indicações já estão prontas.");
  show("indicacoes");
}

/* indicações */
function motivo(p){
  if(!perfil)return "Um cuidado complementar para sua rotina, com avaliações altas e bom rendimento mensal.";
  const matches=[p.indicacao].filter(c=>perfil.concerns.map(norm).includes(norm(c)));
  if(matches.length)return `Combina com sua queixa de ${matches[0].toLowerCase()} e foi escolhido para ${p.categoria==="Cabelo"?"cabelo "+(perfil.hairType||"").toLowerCase():"pele "+(perfil.skinType||"").toLowerCase()}.`;
  if(p.categoria==="Cabelo"&&perfil.hairType)return `Uma boa escolha para finalizar sua rotina de cabelo ${perfil.hairType.toLowerCase()}, com ótimo rendimento.`;
  return "Um cuidado complementar para sua rotina, com avaliações altas e bom rendimento mensal.";
}
function recomendados(){
  let lista=[...produtos];
  if(perfil){
    lista=lista.filter(p=>!perfil.avoidedBrands.includes(p.marca));
    if(perfil.veganOnly)lista=lista.filter(p=>p.vegano);
  }
  const score=p=>{
    if(!perfil)return p.nota;
    const concern=perfil.concerns.map(norm).includes(norm(p.indicacao))?22:0;
    const affordable=custoMes(p)<=perfil.monthlyBudget*0.4?10:0;
    const loved=perfil.lovedBrands.includes(p.marca)?12:0;
    return 20+concern+affordable+loved+(p.nota-4.5)*10;
  };
  return lista.sort((a,b)=>score(b)-score(a)||b.nota-a.nota);
}
function setCategoria(c){categoriaFiltro=c;renderIndicacoes();}
function renderIndicacoes(){
  const el=document.getElementById("indicacoes-content");
  if(!perfil||!perfil.nome||!perfil.skinType||!perfil.hairType){
    el.innerHTML=`<div class="card-dream empty-card"><span class="flower">🌸</span><h1>Vamos personalizar suas escolhas?</h1>
    <p>Complete seu perfil para descobrir produtos que realmente combinam com você.</p>
    <button class="btn-primary" onclick="show('perfil')">Criar meu perfil →</button></div>`;
    return;
  }
  const todos=recomendados();
  const visible=todos.filter(p=>categoriaFiltro==="Todos"||p.categoria===categoriaFiltro);
  const trackedIds=new Set(acompanhando.map(a=>a.id));
  el.innerHTML=`
  <div class="page-heading"><p class="eyebrow">Escolhidos para você</p><h1>${esc(perfil.nome)}, sua seleção está pronta!</h1>
  <p>Produtos que conversam com sua pele, cabelo, queixas e orçamento — sempre com o porquê de cada escolha.</p></div>
  <div class="summary-row">
    <div class="card-dream summary-card">
      <div class="summary-budget"><span class="summary-icon">⬡</span><div><p>Seu orçamento mensal</p><strong>${formatPrice(perfil.monthlyBudget)}</strong></div></div>
      <div class="v-divider"></div>
      <div class="chips"><span class="chip">Pele ${esc(perfil.skinType.toLowerCase())}</span><span class="chip">Cabelo ${esc(perfil.hairType.toLowerCase())}</span>
      ${perfil.veganOnly?'<span class="chip vegan">🌿 Veganos</span>':""}</div>
    </div>
    <button class="btn-outline" onclick="show('perfil')">Editar perfil →</button>
  </div>
  <div class="filter-row">
    <div class="filter-pills">${["Todos","Skincare","Cabelo"].map(c=>`<button class="${categoriaFiltro===c?"ativo":""}" onclick="setCategoria('${c}')">${c}</button>`).join("")}</div>
    <p class="count-note">${visible.length} ${visible.length===1?"indicação":"indicações"}</p>
  </div>
  <div class="products-grid">${visible.map(p=>productCard(p,trackedIds.has(p.id))).join("")||'<p class="muted">Nenhum produto dos cadastrados combina com os filtros do seu perfil ainda. Ajuste marcas que evita ou a preferência vegana.</p>'}</div>
  <p class="fineprint" style="max-width:42rem;margin-inline:auto">Fotos ilustrativas, preços e disponibilidade demonstrativos. Confirme as informações na loja antes de comprar. Em caso de sensibilidade ou condição de pele, consulte um dermatologista.</p>`;
}
function productCard(p,tracked){
  const costBenefit=custoMes(p)<=35&&p.nota>=4.6;
  return `<article class="card-dream product-card">
    <div class="product-photo"><span class="emoji" aria-hidden="true">${p.foto?`<img src="${esc(p.foto)}" alt="${esc(p.nome)}" loading="lazy">`:esc(p.emoji)}</span>
      <div class="badges"><span class="badge">${esc(p.categoria)}</span>${p.vegano?'<span class="badge vegan">Vegano</span>':""}</div>
      ${costBenefit?'<span class="badge cost">♕ Ótimo custo-benefício</span>':""}
    </div>
    <div class="product-body">
      <p class="product-brand">${esc(p.marca)}</p>
      <h2>${esc(p.nome)}</h2>
      <div class="rating"><span class="star">★</span><strong>${p.nota.toFixed(1)}</strong><span>(${p.avaliacoes.toLocaleString("pt-BR")} avaliações)</span></div>
      <p class="product-desc">${esc(p.descricao)}</p>
      <div class="price-grid">
        <div><p class="lbl">Preço atual</p><p class="val">${formatPrice(p.preco)}</p><p class="sub">🏬 ${esc(p.loja)}</p></div>
        <div><p class="lbl">Custo por mês</p><p class="val primary">${formatPrice(custoMes(p))}</p><p class="sub">◷ Dura cerca de ${p.meses} ${p.meses===1?"mês":"meses"}</p></div>
      </div>
      <div class="reason"><p><span class="heart">♥</span><strong>Por que combina com você?</strong><br>${esc(motivo(p))}</p></div>
      <div class="product-actions">
        <button class="btn-primary btn-track${tracked?" tracked":""}" ${tracked?"disabled":""} onclick="acompanhar('${p.id}')">${tracked?"✓ Acompanhando preço":"🔔 Acompanhar preço"}</button>
        <a class="btn-store" href="${p.link}" target="_blank" rel="noopener noreferrer">Ver na loja ↗</a>
      </div>
    </div>
  </article>`;
}
function acompanhar(id){
  const p=produtos.find(x=>x.id===id);
  if(!p)return;
  if(!acompanhando.some(a=>a.id===id))acompanhando.push({id:id,targetPrice:p.menor});
  localStorage.setItem("acompanhando",JSON.stringify(acompanhando));
  toast("Produto adicionado aos seus acompanhamentos!");
  renderIndicacoes();
}

/* acompanhamentos */
function renderAcompanhamentos(){
  const el=document.getElementById("acompanhamentos-content");
  const items=acompanhando.map(a=>({a:a,p:produtos.find(x=>x.id===a.id)})).filter(x=>x.p);
  if(!items.length){
    el.innerHTML=`<div class="card-dream empty-card"><span class="empty-icon">🔔</span><h2>Seus favoritos ficam aqui</h2>
    <p>Nas suas indicações, toque em “Acompanhar preço” para montar sua listinha especial.</p>
    <button class="btn-primary" onclick="show('indicacoes')">Ver minhas indicações →</button></div>`;
    return;
  }
  const alerts=items.filter(({a,p})=>p.preco<=a.targetPrice||p.preco<p.anterior).length;
  el.innerHTML=`
  <div class="track-summary">
    <div class="summary-box"><p>Produtos</p><strong>${items.length}</strong></div>
    <div class="summary-box highlight"><p>Alertas de queda</p><strong>${alerts}</strong></div>
    <div class="summary-alert"><span>🔔</span><p>Você define a meta. O alerta aparece quando o preço chega nela.</p></div>
  </div>
  <div class="track-list">${items.map(({a,p})=>trackCard(a,p)).join("")}</div>`;
}
function trackCard(a,p){
  const dropped=p.preco<p.anterior;
  const reached=p.preco<=a.targetPrice;
  const max=Math.max(...p.historico);
  const bars=p.historico.map((v,i)=>`<div class="history-bar${i===p.historico.length-1?" last":""}" style="height:${Math.max(18,Math.round(v/max*100))}%" title="${formatPrice(v)}"></div>`).join("");
  const labels=p.historico.map((v,i)=>`<span>${i===p.historico.length-1?"hoje":formatPrice(v)}</span>`).join("");
  return `<article class="card-dream track-card">
    ${(dropped||reached)?`<div class="track-banner">↘ ${reached?"Seu preço-alvo foi alcançado!":`O preço caiu ${formatPrice(p.anterior-p.preco)} desde a última leitura.`}</div>`:""}
    <div class="track-in">
      <div class="track-photo" aria-hidden="true">${p.foto?`<img src="${esc(p.foto)}" alt="${esc(p.nome)}" loading="lazy">`:esc(p.emoji)}</div>
      <div>
        <div class="track-head"><div><p class="brand">${esc(p.marca)}</p><h2>${esc(p.nome)}</h2></div>
        <button class="icon-btn" aria-label="Remover ${esc(p.nome)}" title="Remover" onclick="removerAcompanhamento('${p.id}')">🗑</button></div>
        <div class="price-boxes">
          <div class="price-box"><p>Preço atual</p><strong class="primary">${formatPrice(p.preco)}</strong></div>
          <div class="price-box"><p>Menor preço já visto</p><strong>${formatPrice(p.menor)}</strong></div>
          <div class="price-box"><p>Loja</p><strong>🏬 ${esc(p.loja)}</strong></div>
        </div>
        <div class="history"><p>Histórico de preço</p><div class="history-bars">${bars}</div><div class="history-labels">${labels}</div></div>
        <div class="target-row">
          <div class="target-field"><label for="target-${p.id}">Meu preço-alvo</label>
          <div class="target-input"><span>R$</span><input id="target-${p.id}" inputmode="decimal" value="${a.targetPrice}"></div></div>
          <button class="btn-primary" style="height:2.75rem;border-radius:.75rem" onclick="salvarMeta('${p.id}')">✓ Salvar meta</button>
        </div>
        <div class="track-actions"><a class="btn-store" style="padding-inline:1.2rem" href="${p.link}" target="_blank" rel="noopener noreferrer">Ver na loja ↗</a></div>
      </div>
    </div>
  </article>`;
}
function salvarMeta(id){
  const input=document.getElementById("target-"+id);
  const value=Number(String(input.value).replace(/\./g,"").replace(",","."));
  if(!Number.isFinite(value)||value<=0){toast("Digite um preço-alvo válido.");return;}
  const item=acompanhando.find(a=>a.id===id);
  if(item)item.targetPrice=value;
  localStorage.setItem("acompanhando",JSON.stringify(acompanhando));
  toast("Preço-alvo atualizado!");
  renderAcompanhamentos();
}
function removerAcompanhamento(id){
  acompanhando=acompanhando.filter(a=>a.id!==id);
  localStorage.setItem("acompanhando",JSON.stringify(acompanhando));
  toast("Produto removido dos acompanhamentos.");
  renderAcompanhamentos();
}

/* Luma */
function iniciarChat(){
  if(chatIniciado)return;
  chatIniciado=true;
  const nome=perfil&&perfil.nome?perfil.nome:(usuario?usuario.nome:"");
  addMsg("luma",`Oi${nome?", "+esc(nome):""}! Eu sou a Luma, sua assistente de beleza. Posso indicar produtos pelo seu perfil, comparar custo por mês e olhar seus acompanhamentos. O que você quer cuidar hoje?`);
}
function addMsg(who,html){
  const chat=document.getElementById("chat");
  const div=document.createElement("div");
  div.className="msg "+who;
  div.innerHTML=(who==="luma"?`<span class="msg-avatar"><img src="luma.webp" alt="Luma" style="width:100%;height:100%;object-fit:cover;object-position:center 18%;border-radius:999px"></span>`:"")+`<div class="msg-bubble">${html}</div>`;
  chat.appendChild(div);
  chat.scrollTop=chat.scrollHeight;
}
function perguntarSugestao(btn){responderLuma(btn.textContent.trim());}
function responderLuma(q){
  addMsg("user",esc(q));
  const texto=norm(q);
  let lista=recomendados();
  let intro="Para o seu perfil, minha indicação é";
  if(texto.includes("acompanhando")||texto.includes("acompanhamento")||texto.includes("favorito")){
    if(!acompanhando.length){addMsg("luma","Você ainda não está acompanhando nenhum produto. Nas suas indicações, toque em <strong>Acompanhar preço</strong> que eu fico de olho e te aviso quando cair.");return;}
    const linhas=acompanhando.map(a=>{const p=produtos.find(x=>x.id===a.id);return p?`<strong>${esc(p.nome)}</strong> na ${esc(p.loja)}: ${formatPrice(p.preco)} hoje, menor preço ${formatPrice(p.menor)}, sua meta ${formatPrice(a.targetPrice)}${p.preco<=a.targetPrice?" — meta alcançada, bom momento!":""}. <a href="${p.link}" target="_blank" rel="noopener noreferrer">Ver na loja</a>`:"";}).filter(Boolean);
    addMsg("luma","Estou acompanhando para você:<br><br>"+linhas.join("<br><br>"));
    return;
  }
  if(texto.includes("shampoo")||texto.includes("cabelo")||texto.includes("ondulad")||texto.includes("cachead")||texto.includes("frizz")){lista=lista.filter(p=>p.categoria==="Cabelo");intro="Para o seu cabelo, o melhor custo-benefício que encontrei é";}
  else if(texto.includes("protetor")||texto.includes("solar")||texto.includes("fps")){lista=lista.filter(p=>norm(p.nome).includes("protetor"));intro="Para proteção diária, eu indicaria";}
  else if(texto.includes("acne")||texto.includes("sabonete")||texto.includes("espinha")){lista=lista.filter(p=>p.indicacao==="Acne");intro="Para acne, sem pesar no bolso, eu começaria por";}
  else if(texto.includes("mancha")||texto.includes("vitamina")){lista=lista.filter(p=>p.indicacao==="Manchas");intro="Para manchas, minha indicação é";}
  else if(texto.includes("ressec")||texto.includes("hidrat")){lista=lista.filter(p=>p.indicacao==="Ressecamento");intro="Para ressecamento, eu indicaria";}
  else if(texto.includes("oleos")||texto.includes("poro")){lista=lista.filter(p=>p.indicacao==="Oleosidade");intro="Para oleosidade, eu indicaria";}
  else if(texto.includes("vegan")){lista=lista.filter(p=>p.vegano);intro="Entre os veganos, minha indicação é";}
  else if(texto.includes("barato")||texto.includes("econom")||texto.includes("custo")){lista=[...lista].sort((a,b)=>custoMes(a)-custoMes(b));intro="Pelo menor custo por mês de uso, o campeão é";}
  const top=lista[0]||recomendados()[0];
  if(!top){addMsg("luma","Com os filtros do seu perfil, nenhum produto cadastrado sobrou ainda. Que tal ajustar as marcas que você evita ou a preferência vegana no perfil?");return;}
  const segundo=lista[1];
  let html=`${intro} <strong>${esc(top.nome)}</strong> na ${esc(top.loja)}: ${formatPrice(top.preco)}, ou <strong>${formatPrice(custoMes(top))} por mês</strong> de uso (dura cerca de ${top.meses} ${top.meses===1?"mês":"meses"}), nota ${top.nota.toFixed(1)}.<br><br>Motivo: ${esc(motivo(top))}<br><br><a href="${top.link}" target="_blank" rel="noopener noreferrer">Ver na loja ↗</a> — e se quiser, toque em <strong>Acompanhar preço</strong> nas indicações que eu te aviso quando cair.`;
  if(segundo)html+=`<br><br>Outra opção boa: <strong>${esc(segundo.nome)}</strong>, ${formatPrice(custoMes(segundo))} por mês na ${esc(segundo.loja)}.`;
  addMsg("luma",html);
}
document.getElementById("form-luma").addEventListener("submit",e=>{
  e.preventDefault();
  const input=e.target.querySelector("input[name=pergunta]");
  const q=input.value.trim();
  if(!q)return;
  input.value="";
  responderLuma(q);
});

montarMarca();
setAuthMode("signup");
show("inicio");

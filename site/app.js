const produtos=[
{id:"lola01",nome:"Kit Lola Ondulados shampoo, condicionador e creme texturizador",marca:"Lola Cosmetics",loja:"Pague Menos",link:"https://www.paguemenos.com.br/kit-lola-cosmetics-ondulados-%E2%80%93-shampoo-500ml---creme-texturizador-500g---condicionador-500g-kit-194739/p",emoji:"🧴",preco:109.90,menor:109.90,meses:4,nota:4.6,indicacao:"frizz",vegano:true,categoria:"cabelo"},
{id:"darrow01",nome:"Sabonete Darrow Actine antiacne 70g",marca:"Darrow",loja:"Drogarias Pacheco",link:"https://www.drogariaspacheco.com.br/sabonete-em-barra-facial-darrow-pele-acneica-70g/p?idsku=702773&utm_source=facebook&utm_medium=ads",emoji:"🧼",preco:29.59,menor:29.59,meses:2,nota:4.7,indicacao:"acne",vegano:false,categoria:"skincare"},
{id:"cicaplast01",nome:"Cicaplast Baume B5+ 40ml",marca:"La Roche-Posay",loja:"Pague Menos",link:"https://bula.com.br/pague-menos/p/cicaplast-baume-b5-la-roche-posay-creme-multirreparador-calmante-40ml-7908615000244",emoji:"🫙",preco:78.99,menor:78.99,meses:2,nota:4.9,indicacao:"ressecamento",vegano:false,categoria:"skincare"},
{id:"principia01",nome:"Protetor Solar Principia PS-01 FPS 60 antioleosidade 40ml",marca:"Principia",loja:"Farmácias Nissei",link:"https://www.farmaciasnissei.com.br/princi-agr",emoji:"☀️",preco:49.90,menor:49.90,meses:1.5,nota:4.8,indicacao:"oleosidade",vegano:false,categoria:"skincare"},{"id": "epoca-principia-kit-gel-ps01", "nome": "Kit Principia Gel de Limpeza GL-01 e Protetor PS-01", "marca": "Principia", "loja": "Época Cosméticos", "link": "https://www.epocacosmeticos.com.br/principia-kit-gel-de-limpeza-protetor-solar-fps60/p", "emoji": "🧴", "preco": 87.55, "menor": 87.55, "meses": 3, "nota": 4.7, "indicacao": "oleosidade", "vegano": false, "categoria": "skincare"},{"id": "epoca-garnier-kit-vitc01", "nome": "Kit Garnier Vitamina C Sérum Hidratante e Gel", "marca": "Garnier", "loja": "Época Cosméticos", "link": "https://www.epocacosmeticos.com.br/garnier-skin-vitamina-c-kit-serum-hidratante-facial-gel-de-limpeza-facial/p?idsku=130201&utm_content=130201", "emoji": "🍊", "preco": 128.2, "menor": 128.2, "meses": 3, "nota": 4.6, "indicacao": "manchas", "vegano": false, "categoria": "skincare"},{"id": "lola-morte-shampoo01", "nome": "Lola Morte Súbita Shampoo 250ml", "marca": "Lola Cosmetics", "loja": "Beleza na Web", "link": "https://www.belezanaweb.com.br/produto/lola-from-rio-morte-subita-shampoo-250ml/", "emoji": "🧴", "preco": 29.9, "menor": 29.9, "meses": 2, "nota": 4.7, "indicacao": "frizz", "vegano": true, "categoria": "cabelo"},{"id": "epoca-siliconmix01", "nome": "Duo Silicon Mix Avanti Shampoo e Máscara", "marca": "Silicon Mix", "loja": "Época Cosméticos", "link": "https://www.epocacosmeticos.com.br/duo-shampoo-e-mascara-hidratante-silicon-mix-avanti-370635/p", "emoji": "🫙", "preco": 159.9, "menor": 159.9, "meses": 4, "nota": 4.8, "indicacao": "ressecamento", "vegano": false, "categoria": "cabelo"}];
let usuario=JSON.parse(localStorage.getItem("usuario")||"null");
let perfil=JSON.parse(localStorage.getItem("perfil")||"null");
let acompanhando=JSON.parse(localStorage.getItem("acompanhando")||"[]");
function esc(v){return String(v??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]))}
function norm(v){return String(v||"").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"")}
function motivos(p){
  if(!perfil) return ["custo por mês e nota"];
  const m=[], queixas=norm(perfil.queixas), pele=norm(perfil.tipo_pele), cabelo=norm(perfil.tipo_cabelo);
  if(queixas.includes(norm(p.indicacao))) m.push("combina com sua queixa: "+p.indicacao);
  if(p.id==="lola01"&&cabelo==="ondulado") m.push("pensado para cabelo ondulado");
  if((p.id==="principia01"||p.id==="darrow01")&&(pele==="oleosa"||pele==="mista")) m.push("combina com pele "+perfil.tipo_pele.toLowerCase());
  if(p.id==="cicaplast01"&&(pele==="seca"||pele==="sensivel")) m.push("combina com pele "+perfil.tipo_pele.toLowerCase());
  const orc=Number(perfil.orcamento||0);
  if(orc&&custoMes(p)<=orc) m.push("cabe no seu orçamento mensal");
  if(perfil.vegano&&p.vegano) m.push("é vegano, como você prefere");
  return m.length?m:["bom custo por mês para o seu perfil"];
}
function recomendados(){
  let lista=[...produtos];
  if(perfil){
    const evita=norm(perfil.marcas_evita).split(/[,;]/).map(x=>x.trim()).filter(Boolean);
    lista=lista.filter(p=>!evita.some(m=>norm(p.marca).includes(m)||m.includes(norm(p.marca))));
    if(perfil.vegano) lista=lista.filter(p=>p.vegano);
  }
  return lista.sort((a,b)=>(motivos(b).length-motivos(a).length)||(score(b)-score(a)));
}
function show(tela){
  if(["perfil","indicacoes","acompanhamentos","luma"].includes(tela)&&!usuario){tela="cadastro";}
  else if(tela==="indicacoes"&&!perfil){tela="perfil";}
  document.querySelectorAll(".tela").forEach(s=>s.hidden=true);
  document.getElementById("tela-"+tela).hidden=false;
  document.querySelectorAll("nav button").forEach(b=>b.classList.toggle("ativo",b.dataset.tela===tela));
  window.scrollTo(0,0); renderAuth();
}
function renderAuth(){
  document.getElementById("auth-area").innerHTML=usuario?
  `<strong>Olá, ${esc(usuario.nome)}</strong> <button class="claro" onclick="sair()">Sair</button>`:
  `<button class="primario" onclick="show('login')">Entrar</button>`;
}
function sair(){usuario=null;localStorage.removeItem("usuario");show("inicio");}
function custoMes(p){return p.preco/p.meses}
function score(p){return (p.nota*10-custoMes(p)/5).toFixed(1)}
function renderProdutos(){
  document.getElementById("titulo-indicacoes").textContent="Indicações para você"+(usuario?", "+usuario.nome:"");
  const lista=recomendados();
  document.getElementById("lista-produtos").innerHTML=lista.length?lista.map(p=>`
  <article class="card"><div class="foto-produto">${p.emoji||"🧴"}</div><span class="badge">custo-benefício ${score(p)}</span><h3>${esc(p.nome)}</h3>
  <p>${esc(p.marca)} · ${esc(p.loja)}</p><p>R$ ${p.preco.toFixed(2)} · dura ${p.meses} meses<br>
  <strong>R$ ${custoMes(p).toFixed(2)} por mês</strong> · nota ${p.nota} ⭐</p>
  <p>Por que para você: ${esc(motivos(p).join("; "))}.</p>
  <a class="botao-loja" href="${p.link}" target="_blank" rel="noopener noreferrer">Ver na loja</a> <button onclick="acompanhar('${p.id}')">Acompanhar preço</button></article>`).join("")
  :"<p>Nenhum produto dos cadastrados combina com os filtros do seu perfil ainda. Ajuste marcas que evita ou a preferência vegana para ver indicações.</p>";
}
function acompanhar(id){if(!acompanhando.includes(id))acompanhando.push(id);
localStorage.setItem("acompanhando",JSON.stringify(acompanhando));renderAcompanhamentos();show("acompanhamentos");}
function renderAcompanhamentos(){
  const itens=produtos.filter(p=>acompanhando.includes(p.id));
  document.getElementById("lista-acompanhamentos").innerHTML=itens.length?itens.map(p=>`
  <article class="card"><strong>${esc(p.nome)}</strong><p>Preço atual R$ ${p.preco.toFixed(2)}<br>
  Menor preço R$ ${p.menor.toFixed(2)}</p><p>${p.preco<=p.menor?"Está no menor preço, bom momento.":"Ainda vale esperar."}</p></article>`).join("")
  :"<p>Nenhum produto ainda. Veja suas indicações e clique em acompanhar.</p>";
}
document.getElementById("form-cadastro").addEventListener("submit",e=>{e.preventDefault();
const d=Object.fromEntries(new FormData(e.target));usuario={nome:d.nome,email:d.email};
localStorage.setItem("usuario",JSON.stringify(usuario));show("perfil");});
document.getElementById("form-login").addEventListener("submit",e=>{e.preventDefault();
const d=Object.fromEntries(new FormData(e.target));usuario={nome:d.email.split("@")[0],email:d.email};
localStorage.setItem("usuario",JSON.stringify(usuario));show(perfil?"indicacoes":"perfil");});
document.getElementById("form-perfil").addEventListener("submit",e=>{e.preventDefault();
perfil=Object.fromEntries(new FormData(e.target));localStorage.setItem("perfil",JSON.stringify(perfil));
renderProdutos();show("indicacoes");});
document.getElementById("form-luma").addEventListener("submit",e=>{e.preventDefault();
const q=new FormData(e.target).get("pergunta");
const texto=norm(q);let lista=recomendados();
if(texto.includes("shampoo")||texto.includes("cabelo")||texto.includes("ondulad")||texto.includes("frizz"))lista=lista.filter(p=>p.categoria==="cabelo");
if(texto.includes("protetor")||texto.includes("solar"))lista=lista.filter(p=>norm(p.nome).includes("protetor"));
if(texto.includes("acne")||texto.includes("sabonete"))lista=lista.filter(p=>p.indicacao==="acne");
if(texto.includes("mancha")||texto.includes("vitamina"))lista=lista.filter(p=>p.indicacao==="manchas");
const top=lista[0]||recomendados()[0];
document.getElementById("chat").innerHTML+=`<p><strong>Você:</strong> ${esc(q)}</p><p><strong>Luma:</strong> ${top?`Para o seu perfil, minha indicação é ${esc(top.nome)} na ${esc(top.loja)}: R$ ${top.preco.toFixed(2)}, ou R$ ${custoMes(top).toFixed(2)} por mês de uso, nota ${top.nota}. Motivo: ${esc(motivos(top).join("; "))}. <a href="${top.link}" target="_blank" rel="noopener noreferrer">Ver na loja</a> e, se quiser, clique em acompanhar preço nas indicações que eu te aviso quando cair.`:"Com os filtros do seu perfil, nenhum produto cadastrado sobrou ainda."}</p>`;
e.target.reset();});
renderProdutos();renderAcompanhamentos();show("inicio");

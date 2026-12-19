const produtos=[
{id:"lola01",nome:"Kit Lola Ondulados shampoo, condicionador e creme texturizador",marca:"Lola Cosmetics",loja:"Pague Menos",link:"https://www.paguemenos.com.br/kit-lola-cosmetics-ondulados-%E2%80%93-shampoo-500ml---creme-texturizador-500g---condicionador-500g-kit-194739/p",emoji:"🧴",preco:109.90,menor:109.90,meses:4,nota:4.6,indicacao:"frizz"},
{id:"darrow01",nome:"Sabonete Darrow Actine antiacne 70g",marca:"Darrow",loja:"Drogarias Pacheco",link:"https://www.drogariaspacheco.com.br/sabonete-em-barra-facial-darrow-pele-acneica-70g/p?idsku=702773&utm_source=facebook&utm_medium=ads",emoji:"🧼",preco:29.59,menor:29.59,meses:2,nota:4.7,indicacao:"acne"},
{id:"cicaplast01",nome:"Cicaplast Baume B5+ 40ml",marca:"La Roche-Posay",loja:"Pague Menos",link:"https://bula.com.br/pague-menos/p/cicaplast-baume-b5-la-roche-posay-creme-multirreparador-calmante-40ml-7908615000244",emoji:"🫙",preco:78.99,menor:78.99,meses:2,nota:4.9,indicacao:"ressecamento"},
{id:"principia01",nome:"Protetor Solar Principia PS-01 FPS 60 antioleosidade 40ml",marca:"Principia",loja:"Farmácias Nissei",link:"https://www.farmaciasnissei.com.br/princi-agr",emoji:"☀️",preco:49.90,menor:49.90,meses:1.5,nota:4.8,indicacao:"oleosidade"}];
let usuario=JSON.parse(localStorage.getItem("usuario")||"null");
let perfil=JSON.parse(localStorage.getItem("perfil")||"null");
let acompanhando=JSON.parse(localStorage.getItem("acompanhando")||"[]");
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
  `<strong>Olá, ${usuario.nome}</strong> <button class="claro" onclick="sair()">Sair</button>`:
  `<button class="primario" onclick="show('login')">Entrar</button>`;
}
function sair(){usuario=null;localStorage.removeItem("usuario");show("inicio");}
function custoMes(p){return p.preco/p.meses}
function score(p){return (p.nota*10-custoMes(p)/5).toFixed(1)}
function renderProdutos(){
  document.getElementById("titulo-indicacoes").textContent="Indicações para você"+(usuario?", "+usuario.nome:"");
  document.getElementById("lista-produtos").innerHTML=[...produtos].sort((a,b)=>score(b)-score(a)).map(p=>`
  <article class="card"><div class="foto-produto">${p.emoji||"🧴"}</div><span class="badge">custo-benefício ${score(p)}</span><h3>${p.nome}</h3>
  <p>${p.marca} · ${p.loja}</p><p>R$ ${p.preco.toFixed(2)} · dura ${p.meses} meses<br>
  <strong>R$ ${custoMes(p).toFixed(2)} por mês</strong> · nota ${p.nota} ⭐</p>
  <p>Combina com seu perfil para ${p.indicacao}.</p>
  <a class="botao-loja" href="${p.link}" target="_blank" rel="noopener noreferrer">Ver na loja</a> <button onclick="acompanhar('${p.id}')">Acompanhar preço</button></article>`).join("");
}
function acompanhar(id){if(!acompanhando.includes(id))acompanhando.push(id);
localStorage.setItem("acompanhando",JSON.stringify(acompanhando));renderAcompanhamentos();show("acompanhamentos");}
function renderAcompanhamentos(){
  const itens=produtos.filter(p=>acompanhando.includes(p.id));
  document.getElementById("lista-acompanhamentos").innerHTML=itens.length?itens.map(p=>`
  <article class="card"><strong>${p.nome}</strong><p>Preço atual R$ ${p.preco.toFixed(2)}<br>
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
document.getElementById("chat").innerHTML+=`<p><strong>Você:</strong> ${q}</p><p><strong>Luma:</strong> Pelo seu perfil${usuario?", "+usuario.nome:""}, eu priorizo custo por mês, nota e preço perto do menor já visto.</p>`;
e.target.reset();});
renderProdutos();renderAcompanhamentos();show("inicio");

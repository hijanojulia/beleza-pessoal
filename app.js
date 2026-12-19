// Beleza Pessoal, site da Júlia
// Hoje os produtos vêm daqui para testar o fluxo.
// Próximo passo: trocar esta lista pela consulta ao Databricks,
// na view beleza_pessoal.recomendacoes.
const produtos = [
  {id:"lola01",nome:"Kit Lola Ondulados shampoo, condicionador e creme texturizador",marca:"Lola Cosmetics",loja:"Pague Menos",preco:109.90,menor:109.90,meses:4,nota:4.6,indicacao:"frizz"},
  {id:"darrow01",nome:"Sabonete Darrow Actine antiacne 70g",marca:"Darrow",loja:"Drogarias Pacheco",preco:29.59,menor:29.59,meses:2,nota:4.7,indicacao:"acne"},
  {id:"cicaplast01",nome:"Cicaplast Baume B5+ 40ml",marca:"La Roche-Posay",loja:"Pague Menos",preco:78.99,menor:78.99,meses:2,nota:4.9,indicacao:"ressecamento"},
  {id:"principia01",nome:"Protetor Solar Principia PS-01 FPS 60 antioleosidade 40ml",marca:"Principia",loja:"Farmácias Nissei",preco:49.90,menor:49.90,meses:1.5,nota:4.8,indicacao:"oleosidade"}
];
let acompanhando = JSON.parse(localStorage.getItem("acompanhando") || "[]");
function custoMes(p){ return p.preco / p.meses; }
function score(p){ return (p.nota * 10 - custoMes(p) / 5).toFixed(1); }
function renderProdutos(){
  const lista = document.getElementById("lista-produtos");
  lista.innerHTML = [...produtos].sort((a,b)=>score(b)-score(a)).map(p => `
    <article class="card">
      <span class="selo">custo-benefício ${score(p)}</span>
      <h3>${p.nome}</h3>
      <p>${p.marca} · ${p.loja}</p>
      <p>R$ ${p.preco.toFixed(2)} · dura ${p.meses} meses · <strong>R$ ${custoMes(p).toFixed(2)} por mês</strong> · nota ${p.nota}</p>
      <button onclick="acompanhar('${p.id}')">Acompanhar preço</button>
    </article>`).join("");
}
function acompanhar(id){
  if(!acompanhando.includes(id)) acompanhando.push(id);
  localStorage.setItem("acompanhando", JSON.stringify(acompanhando));
  renderAcompanhamentos();
  alert("Produto adicionado aos acompanhamentos.");
}
function renderAcompanhamentos(){
  const lista = document.getElementById("lista-acompanhamentos");
  const itens = produtos.filter(p => acompanhando.includes(p.id));
  lista.innerHTML = itens.length ? itens.map(p => `
    <article class="card"><strong>${p.nome}</strong><br>
    Preço atual R$ ${p.preco.toFixed(2)} · menor preço R$ ${p.menor.toFixed(2)}<br>
    ${p.preco <= p.menor ? "Está no menor preço, bom momento." : "Ainda vale esperar."}
    </article>`).join("") : "<p>Nenhum produto ainda. Vá em Indicações e clique em acompanhar.</p>";
}
document.getElementById("form-perfil").addEventListener("submit", e => {
  e.preventDefault();
  const dados = Object.fromEntries(new FormData(e.target));
  localStorage.setItem("perfil", JSON.stringify(dados));
  alert("Perfil salvo, " + (dados.nome || "princesa") + ". Veja suas indicações.");
  location.hash = "#indicacoes";
});
document.getElementById("form-luma").addEventListener("submit", e => {
  e.preventDefault();
  const pergunta = new FormData(e.target).get("pergunta");
  const perfil = JSON.parse(localStorage.getItem("perfil") || "{}");
  document.getElementById("chat").innerHTML += `<p><strong>Você:</strong> ${pergunta}</p><p><strong>Luma:</strong> Pelo seu perfil${perfil.nome ? ", " + perfil.nome : ""}, eu priorizo custo por mês, nota e preço perto do menor já visto. Assim você compra bem sem gastar à toa.</p>`;
  e.target.reset();
});
renderProdutos();
renderAcompanhamentos();

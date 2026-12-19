import streamlit as st
st.set_page_config(page_title="Beleza Pessoal", page_icon="👑", layout="centered")
st.markdown("""
<style>
.stApp{background:#fff7fb !important;}
h1,h2,h3{color:#8e2f5c !important;font-family:Georgia,serif;}
p,label,.stMarkdown,span{color:#5b233c !important;}
input,[data-baseweb="select"]>div{background:white !important;color:#5b233c !important;}
button{background:#e88bb0 !important;color:white !important;border-radius:999px !important;border:none !important;}
.card{background:white;border:1px solid #f3c6da;border-radius:20px;padding:16px;margin:10px 0;color:#5b233c;box-shadow:0 4px 18px rgba(176,74,122,.08);}
.badge{background:#ffe3ef;color:#8e2f5c;border-radius:999px;padding:2px 10px;font-size:.85em;}
</style>
""",unsafe_allow_html=True)
st.title("👑 Beleza Pessoal")
st.write("Beleza que combina com você, sem gastar à toa.")
aba=st.radio("Navegação",["Perfil","Indicações","Acompanhamentos","Assistente"],horizontal=True)
produtos=[
 ("Sérum Vitamina C","Marca A","Época Cosméticos",89.90,79.90,3,4.8,"Manchas e luminosidade"),
 ("Hidratante Facial","Marca B","Amazon",59.90,54.90,2,4.7,"Ressecamento e pele macia"),
 ("Máscara Capilar","Marca C","Beleza na Web",74.90,69.90,4,4.9,"Frizz e hidratação do cabelo"),
 ("Protetor Solar Facial","Marca D","Amazon",69.90,62.90,2,4.8,"Proteção diária sem pesar"),
]
if "acompanhando" not in st.session_state: st.session_state.acompanhando=[]
if aba=="Perfil":
    with st.form("perfil"):
        nome=st.text_input("Seu nome")
        pele=st.selectbox("Tipo de pele",["Oleosa","Mista","Seca","Sensível","Normal"])
        cabelo=st.selectbox("Tipo de cabelo",["Liso","Ondulado","Cacheado","Crespo"])
        queixas=st.multiselect("Principais queixas",["Acne","Manchas","Ressecamento","Frizz","Oleosidade","Linhas finas","Poros"])
        orcamento=st.slider("Orçamento mensal sem culpa (R$)",50,500,150)
        ama=st.text_input("Marcas que você ama")
        evita=st.text_input("Marcas que você evita")
        vegano=st.checkbox("Prefiro produtos veganos")
        if st.form_submit_button("Criar meu perfil ✨"):
            st.session_state.perfil={"nome":nome,"pele":pele,"cabelo":cabelo,"queixas":queixas,"orcamento":orcamento}
            st.success(f"Perfil criado, {nome or 'princesa'}! Vá para Indicações.")
elif aba=="Indicações":
    perfil=st.session_state.get("perfil",{})
    st.subheader(f"Indicações para você{', '+perfil.get('nome','') if perfil.get('nome') else ''}")
    for nome_p,marca,loja,preco,menor,meses,nota,motivo in produtos:
        st.markdown(f"<div class='card'><span class='badge'>custo-benefício</span><br><b>{nome_p}</b> · {marca}<br>{motivo}<br>{loja} · R$ {preco:.2f} · menor preço R$ {menor:.2f}<br>Dura {meses} meses · <b>R$ {preco/meses:.2f}/mês</b> · nota {nota} ⭐</div>",unsafe_allow_html=True)
        if st.button(f"Acompanhar preço de {nome_p}",key=nome_p):
            if nome_p not in st.session_state.acompanhando: st.session_state.acompanhando.append(nome_p)
            st.success("Adicionado aos acompanhamentos.")
elif aba=="Acompanhamentos":
    st.subheader("Meus acompanhamentos")
    if not st.session_state.acompanhando: st.write("Nenhum produto ainda. Vá em Indicações e clique em acompanhar.")
    for nome_p,marca,loja,preco,menor,meses,nota,motivo in produtos:
        if nome_p in st.session_state.acompanhando:
            st.markdown(f"<div class='card'><b>{nome_p}</b><br>Preço atual R$ {preco:.2f} · menor preço R$ {menor:.2f}<br>{'Preço caiu, bom momento.' if preco<=menor*1.05 else 'Ainda vale esperar.'}</div>",unsafe_allow_html=True)
else:
    st.subheader("Assistente Luma")
    pergunta=st.text_input("Pergunte sobre seus produtos")
    if pergunta: st.write("Pelo seu perfil, eu priorizo custo por mês de uso, nota e preço perto do menor já visto. Assim você compra bem sem gastar à toa.")

import streamlit as st
st.set_page_config(page_title="Beleza Pessoal", page_icon="👑", layout="centered")
st.markdown("""
<style>
.stApp {background:#fff7fb;}
h1 {color:#8e2f5c !important; font-family:Georgia,serif;}
p, label, .stMarkdown {color:#5b233c !important;}
input, [data-baseweb="select"] > div {background:white !important; color:#5b233c !important;}
.stButton>button, [data-testid="stFormSubmitButton"] button {background:#e88bb0 !important;color:white !important;border-radius:999px;border:none;padding:.6rem 1.4rem;}
.card {background:white;border:1px solid #f3c6da;border-radius:20px;padding:16px;margin:10px 0;color:#5b233c;}
</style>
""", unsafe_allow_html=True)
st.title("👑 Beleza Pessoal")
st.write("Seu sistema de beleza, feito para o seu perfil.")
with st.form("perfil"):
    nome=st.text_input("Seu nome")
    pele=st.selectbox("Tipo de pele",["Oleosa","Mista","Seca","Sensível","Normal"])
    cabelo=st.selectbox("Tipo de cabelo",["Liso","Ondulado","Cacheado","Crespo"])
    queixas=st.multiselect("Suas principais queixas",["Acne","Manchas","Ressecamento","Frizz","Oleosidade","Linhas finas","Poros"])
    orcamento=st.slider("Orçamento mensal sem culpa (R$)",50,500,150)
    marcas=st.text_input("Marcas que você ama")
    vegano=st.checkbox("Prefiro produtos veganos")
    enviar=st.form_submit_button("Criar meu perfil ✨")
if enviar:
    st.success(f"Perfil criado, {nome or 'princesa'}! Agora suas indicações:")
    for nome_p,marca,preco,meses,nota in [("Sérum Vitamina C","Marca A",89.90,3,4.8),("Hidratante Facial","Marca B",59.90,2,4.7),("Máscara Capilar","Marca C",74.90,4,4.9)]:
        st.markdown(f"<div class='card'><b>{nome_p}</b> · {marca}<br>R$ {preco:.2f} · dura {meses} meses · <b>R$ {preco/meses:.2f}/mês</b> · nota {nota} ⭐</div>",unsafe_allow_html=True)
        st.button(f"Acompanhar preço de {nome_p}",key=nome_p)

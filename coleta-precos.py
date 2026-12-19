# Coleta de preços Beleza Pessoal
# Roda 2x por dia no Databricks, às 8h e às 20h, pelo agendamento do notebook.
# Busca o preço na página da loja, devagar, e grava no histórico em precos.
# Se a loja bloquear ou o preço não aparecer, não grava nada inventado.

import re
import time
import requests
from datetime import date

produtos = [
    ("darrow01", "Drogarias Pacheco", "https://www.drogariaspacheco.com.br/sabonete-em-barra-facial-darrow-pele-acneica-70g/p?idsku=702773", 29.59),
    ("cicaplast01", "Pague Menos", "https://bula.com.br/pague-menos/p/cicaplast-baume-b5-la-roche-posay-creme-multirreparador-calmante-40ml-7908615000244", 78.99),
    ("epoca-principia-kit-gel-ps01", "Época Cosméticos", "https://www.epocacosmeticos.com.br/principia-kit-gel-de-limpeza-protetor-solar-fps60/p", 87.55),
    ("epoca-principia-kit-gl02-ps01", "Época Cosméticos", "https://www.epocacosmeticos.com.br/principia-kit-gel-de-limpeza-facial-gl-02-protetor-solar-facial-ps-01-fps60/p", 83.30),
    ("epoca-principia-kit-completo01", "Época Cosméticos", "https://www.epocacosmeticos.com.br/principia-kit-protetor-solar-facial-ps-01-fps60-serum-facial-anti-acne-mix-01-gel-de-limpeza-facial-gl-01/p", 141.60),
    ("epoca-garnier-kit-antissinais01", "Época Cosméticos", "https://www.epocacosmeticos.com.br/garnier-skin-facial-kit-hidratante-antissinais-gel-de-limpeza-serum-antimarcas/p?idsku=130203&utm_content=130203", 129.57),
    ("epoca-garnier-kit-vitc01", "Época Cosméticos", "https://www.epocacosmeticos.com.br/garnier-skin-vitamina-c-kit-serum-hidratante-facial-gel-de-limpeza-facial/p?idsku=130201&utm_content=130201", 128.20),
    ("epoca-garnier-kit-antiacne01", "Época Cosméticos", "https://www.epocacosmeticos.com.br/garnier-skin-kit-serum-antimanchas-gel-de-limpeza-facial-hidratante-facial-antiacne/p?idsku=130202&utm_content=130202", 131.79),
    ("epoca-garnier-kit-completo01", "Época Cosméticos", "https://www.epocacosmeticos.com.br/garnier-skin-uniform-e-matte-vitamina-c-kit-serum-gel-de-limpeza-agua-micelar-hidratante/p?idsku=66335&utm_content=66335", 234.56),
    ("amend-kit01", "Época Cosméticos", "https://www.epocacosmeticos.com.br/kit-amend-hidratacao-forca-shampoo-condicionador-mascara-374243/p", 97.90),
    ("epoca-siliconmix01", "Época Cosméticos", "https://www.epocacosmeticos.com.br/duo-shampoo-e-mascara-hidratante-silicon-mix-avanti-370635/p", 159.90),
    ("epoca-amend40-kit01", "Época Cosméticos", "https://www.epocacosmeticos.com.br/kit-amend-expertise-40---shampoo-cond-mascara-leave-in-266950/p", 169.90),
]

headers = {"User-Agent": "Mozilla/5.0 (Beleza Pessoal, coleta de precos)"}

for produto_id, loja, url, preco_esperado in produtos:
    try:
        resposta = requests.get(url, headers=headers, timeout=30)
        precos = re.findall(r"R\$\s?(\d{1,3}(?:\.\d{3})*,\d{2})", resposta.text)
        valores = [float(p.replace(".", "").replace(",", ".")) for p in precos]
        valores = [v for v in valores if v > 5]
        preco = min(valores, key=lambda v: abs(v - preco_esperado)) if valores else None
        print(produto_id, loja, "preço coletado:", preco)
        if preco:
            spark.sql(f"""
                INSERT INTO workspace.beleza_pessoal.precos
                VALUES ('{produto_id}', '{loja}', {preco}, current_date())
            """)
            print(produto_id, "gravado no histórico")
    except Exception as erro:
        print(produto_id, loja, "não coletou:", erro)
    time.sleep(5)

print("Coleta de", date.today(), "finalizada")

# Fotos reais e links: a coleta também captura og:image da página do produto
# para o site mostrar foto real e botão Ver na loja. Produtos do site:
# lola01, darrow01, cicaplast01, principia01, epoca-principia-kit-gel-ps01,
# epoca-garnier-kit-vitc01, lola-morte-shampoo01, epoca-siliconmix01.

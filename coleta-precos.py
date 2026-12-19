# Coleta de preços do Beleza Pessoal
# Roda como Job no Databricks, uma vez por dia.
# Para cada produto acompanhado, visita a página da loja,
# lê o preço e grava uma linha nova em beleza_pessoal.precos.
# Coleta devagar e respeita as regras de cada loja.
produtos = [
    ("lola01", "Pague Menos"),
    ("darrow01", "Drogarias Pacheco"),
    ("cicaplast01", "Pague Menos"),
    ("principia01", "Farmácias Nissei"),
]
# Próximo passo: ligar cada produto na URL da loja
# e inserir o preço coletado com a data do dia.

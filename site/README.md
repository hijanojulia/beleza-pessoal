# Site Beleza Pessoal

Frente bonita do sistema, código da Júlia.
O Databricks alimenta os dados: perfil, produtos, preços, recomendações e acompanhamentos.
A coleta automática diária grava preços novos na tabela precos.

## Telas
- Início
- Perfil da cliente
- Indicações por custo-benefício
- Meus acompanhamentos
- Assistente Luma

## Ligação com o Databricks
Cada tela chama uma consulta:
- Perfil salva em beleza_pessoal.perfil_cliente
- Indicações leem beleza_pessoal.recomendacoes
- Acompanhar grava em beleza_pessoal.acompanhando
- Luma responde usando perfil, recomendações e acompanhamentos

# Lumma - Sua assistente de beleza

Eu fiz esse sistema para recomendar beleza por custo-benefício, do meu jeitinho. É um estudo pessoal meu em dados, com Databricks por trás.

Site: https://hijanojulia.github.io/beleza-pessoal/

## Como funciona

Você responde perguntas sobre sua pele, seu cabelo, suas queixas, seu orçamento e suas marcas. Eu monto seu perfil a partir disso, indico produtos pelo custo por mês de uso e deixo você acompanhar o preço, com histórico coletado automaticamente no Databricks.

Comecei com 50 produtos acompanhados, coletados 2x por dia. Quero chegar a cerca de 50 por loja, mas preferi começar com um número que eu consigo manter de verdade, sem inventar preço de loja que bloqueia a coleta.

Eu também criei a seção **Minha rotina**, para a Lumma montar uma rotina de skincare de manhã e noite usando seu perfil e os produtos que eu acompanho, com preço, loja, link e o porquê de cada escolha. Enquanto eu não publico meu backend, essa rotina funciona localmente no seu navegador, para você já conseguir testar.

## Melhorias em breve

- Vou incluir mais produtos acompanhados, rumo a cerca de 50 por loja, com coleta automática 2x por dia e histórico de preços.
- Quero acompanhar a evolução da sua pele e do seu cabelo, por exemplo se melhorou a acne, o frizz e as manchas, para ajustar sua rotina.
- Vou ligar a Lumma na Gemini gratuita por um backend seguro que eu já preparei em [backend](backend/README.md), para ela montar rotina e responder com seu perfil, suas indicações e seus acompanhamentos, sem inventar resenha.
- Quero criar uma seção para comparar preços do mesmo produto em lojas diferentes, para você decidir onde comprar.

## Decisões que eu tomei

Por que eu renomeei para Lumma, por que comecei com 50 produtos, por que ainda não conectei o site ao Databricks e como eu criei a Lumma: eu contei tudo em [DECISOES.md](DECISOES.md).

## Segurança

Eu penso em segurança desde o começo, porque beleza é pessoal e dado pessoal merece respeito. Minha chave da Gemini nunca vai ficar no site nem no GitHub: eu preparei um Cloudflare Worker para guardar essa chave como segredo e chamar a inteligência por mim. Contei como eu cuido disso em [SECURITY.md](SECURITY.md) e em [backend/README.md](backend/README.md).

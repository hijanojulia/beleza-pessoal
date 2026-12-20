# Segurança da Lumma

Eu pensei esse projeto com cuidado desde o começo. Beleza é pessoal, e dado pessoal merece respeito.

## O que eu protejo

- Nenhuma senha, token ou chave fica no código. O repositório é público, então segredo nenhum mora aqui.
- Minha chave da Gemini fica só como segredo no meu Cloudflare Worker, que é quem chama a inteligência. Para a Gemini eu mando só perfil de beleza, produtos e acompanhamentos, nunca senha nem e-mail.
- Eu vou ligar meu site ao Databricks por conexão segura, com a chave guardada fora do código.
- Seu perfil, com nome, tipo de pele, cabelo, queixas, orçamento e marcas, não fica exposto no meu site.
- Eu fiz para cada pessoa só ver o próprio perfil e os próprios acompanhamentos.
- Nenhum dado pessoal de verdade é publicado neste repositório. Os produtos e preços aqui são de lojas públicas, coletados com data registrada.

## Coleta de preços

- Minha coleta automática roda 2x por dia, devagar, respeitando as regras de cada loja.
- Minha ideia é acompanhar preço para você, sem sobrecarregar o site de ninguém.
- Cada preço gravado guarda loja e data da coleta, para o histórico ser honesto.

## Antes de virar produto

- Se um dia eu oferecer a Lumma para outras pessoas, vou revisar termos de uso, privacidade e LGPD antes de qualquer cobrança.
- Vou pedir seu consentimento de forma clara para guardar seu perfil e acompanhar produtos.
- Você vai poder apagar seu perfil e seus acompanhamentos quando quiser.

## Como reportar um problema

Se você encontrar algum problema de segurança no meu projeto, abre uma issue no repositório sem incluir dado pessoal, senha ou chave. Eu corrijo com prioridade.

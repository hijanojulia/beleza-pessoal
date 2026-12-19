# Decisões que eu tomei na Lumma

Eu registrei aqui as decisões que tomei construindo esse projeto, em 19/12/2026, para quem chegar no repositório entender o porquê de cada escolha.

## O que é

Eu fiz um sistema pessoal de beleza por custo-benefício: você responde um perfil de pele, cabelo, queixas, orçamento e marcas, recebe indicações pelo custo por mês de uso, acompanha preço com histórico e conversa com minha assistente Lumma.

Site: https://hijanojulia.github.io/beleza-pessoal/
Repositório: https://github.com/hijanojulia/beleza-pessoal

## Por que eu renomeei para Lumma

Em 19/12/2026 eu renomeei meu projeto de Beleza Pessoal para Lumma - Sua assistente de beleza. Fiz isso porque achei Beleza Pessoal genérico demais para o que eu estou construindo. Eu me inspirei em nomes internacionais curtos de apps de beleza, que viram marca fácil de lembrar, e escolhi Lumma porque ela já é a minha personagem e a minha assistente, então o nome do sistema e o nome dela ficam consistentes.

Por enquanto eu mantive o endereço do site e o nome do repositório como estavam, para não quebrar os links que eu já compartilhei. Eu troquei o nome que aparece no site e nos documentos.

Nesse mesmo dia, uma amiga minha sugeriu eu incluir uma seção de comparar preços, com o mesmo produto e os preços dele em lojas diferentes, para ela decidir onde comprar. Eu gostei da ideia e deixei registrada aqui como melhoria futura, porque comparar o mesmo produto entre lojas é o coração do custo-benefício que eu quero entregar.

## Por que 50 produtos inicialmente

Eu decidi começar a divulgação com automação de 50 produtos acompanhados, coletados 2x por dia, com histórico de preços gravado no Databricks.

Fiz assim porque 50 é um número honesto para eu divulgar no início, já mostra automação real sem eu prometer um catálogo que ainda não coleta. Minha meta maior é chegar a cerca de 50 produtos por loja, começando por Época Cosméticos, Beleza na Web, Amazon e Mercado Livre, mas Amazon e Mercado Livre bloquearam meu acesso automatizado nos testes de 19/12/2026, então eu concentrei a base inicial onde minha coleta funciona de verdade, sem inventar preço.

Em 19/12/2026 eu fechei 50 produtos coletados no Databricks, em `workspace.beleza_pessoal.produtos` e `workspace.beleza_pessoal.precos`, pelo notebook `coleta-precos-beleza-pessoal`, com agendamento 2x por dia às 08:00 e 20:00 America/Sao_Paulo. Um produto que eu cadastrei não retornou preço na primeira rodada e eu deixei ele na lista para as próximas coletas.

Minha regra de coleta: eu verifico link exato, loja, variante e preço esperado antes de cadastrar, testo a coleta, gravo só preço correto e nunca invento preço de loja bloqueada.

## Por que o site ainda não está conectado ao Databricks

Eu decidi publicar primeiro meu site de teste e minha coleta automática, e conectar depois com backend seguro.

Fiz assim porque meu site público não pode guardar token do Databricks, chave de API, senha ou qualquer segredo no código, porque qualquer pessoa veria no GitHub. Se eu conectasse direto do navegador, eu exporia minha conta e os dados de quem usa.

Hoje, na minha versão de teste, sua conta, seu perfil e seus acompanhamentos ficam só no seu navegador, em localStorage, e minhas indicações vêm de uma lista no próprio site. Eu avisei isso na tela de cadastro.

Meu próximo passo para conectar de verdade: vou criar um backend seguro com autenticação, salvar seu perfil em `perfil_cliente`, ler suas indicações da view `recomendacoes`, gravar seu acompanhar em `acompanhando` com preço alvo, mostrar preço atual, menor preço e histórico real, e fazer a Lumma responder com seu perfil, suas indicações e seus acompanhamentos. Antes de eu vender qualquer coisa, vou revisar termos, privacidade, LGPD, consentimento, exclusão de conta e retenção de dados.

Veja também [SECURITY.md](SECURITY.md).

## Por que eu escolhi a Gemini gratuita para a Lumma

Em 19/12/2026 eu decidi deixar a Lumma mais inteligente com a Gemini gratuita, porque eu quero que ela monte opções de skincare e uma rotina de manhã e noite usando o que a pessoa escreveu no perfil e os produtos que eu acompanho, sem tirar informação do nada.

Eu preparei um backend em Cloudflare Worker, na pasta `backend`, com as rotas `POST /rotina` e `POST /chat`. Eu não coloquei nenhuma chave real no código. Quando eu criar minha chave no Google AI Studio, eu vou guardar essa chave somente como segredo `GEMINI_API_KEY` no Cloudflare. Meu site público nunca vai guardar chave, senha ou token, porque qualquer pessoa veria no GitHub e poderia usar na minha conta.

Eu limitei o backend para aceitar chamadas do meu site em `https://hijanojulia.github.io` e coloquei um limite básico de pedidos por IP para o teste com minhas amigas. Eu sei que CORS não é login e que esse limite em memória é só o começo. Antes de abrir para muita gente, eu quero reforçar com autenticação, Turnstile ou limite durável.

Eu também deixei uma regra clara para a Lumma: ela só pode usar perfil e produtos fornecidos, precisa citar preço, loja e link como foram fornecidos, não pode inventar resenha, avaliação, ingrediente ou resultado, e precisa avisar que não substitui dermatologista. Eu não envio senha nem e-mail para a Gemini, só perfil de beleza, produtos e acompanhamentos necessários para responder. Como eu vou usar o plano gratuito, eu preciso conferir as condições atuais do Google sobre o conteúdo enviado e mandar o mínimo necessário.

Enquanto eu não publico o backend e não preencho `LUMMA_API_URL` no site, a seção **Minha rotina** já funciona localmente no navegador, montando manhã e noite com perfil e produtos acompanhados. Fiz assim para minhas amigas testarem agora, sem eu fingir que a inteligência já está ligada antes de estar.

## Criação da Lumma

Eu decidi que a Lumma é uma personagem ilustrada inspirada em mim, não uma foto de mulher real.

Eu peguei uma foto minha em 19/12/2026 e criei um personagem em desenho, como se fosse eu. Mantive meu cabelo longo ondulado, minha tatuagem de folhinhas no braço e minha unha preta, em estilo aquarela delicado, e coloquei ela como avatar da assistente no meu site, no topo da conversa e ao lado de cada mensagem dela, no arquivo `luma.webp`.

Fiz assim para dar rosto e identidade própria ao meu sistema, com a minha cara, sem expor minha foto real no produto.

## Visual

Eu decidi que o visual do meu site segue o protótipo que eu fiz no Lovable, página por página, incluindo a capa com foto de produtos. Eu despubliquei o protótipo público do Lovable em 19/12/2026 e guardei o projeto na minha conta. Meu site oficial é este, no GitHub Pages, alimentado pelo meu trabalho no Databricks.

## Divulgação

Eu decidi divulgar como meu estudo pessoal de dados em beleza, um sistema de dados de ponta a ponta para recomendar por custo-benefício, e não só como um site. Meu núcleo é ingestão de dados, organização no Databricks, regras de decisão e ranking, análise de histórico de preços no tempo, recomendação por perfil, IA aplicada na Lumma, qualidade de dados, segurança e governança.

Planejei meu post de lançamento para quarta-feira, 23/12/2026, com vídeo gravado da tela real do meu site funcionando.

## Melhorias em breve

- Vou incluir mais produtos acompanhados, rumo a cerca de 50 por loja.
- Quero criar uma seção de comparar preços do mesmo produto em lojas diferentes, para você decidir onde comprar, como minha amiga sugeriu.
- Quero acompanhar a evolução da sua pele e do seu cabelo para ajustar sua rotina.
- Vou publicar meu backend seguro e ligar a Lumma na Gemini gratuita para ela montar rotina e responder com seu perfil, suas indicações e seus acompanhamentos.
- Vou conectar meu site ao Databricks de forma segura.

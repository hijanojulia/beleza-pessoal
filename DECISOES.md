# Decisões do Beleza Pessoal

Registro das decisões tomadas pela Júlia na construção do projeto, em 19/12/2026.

## O que é

Sistema pessoal de beleza por custo-benefício: a cliente responde um perfil de pele, cabelo, queixas, orçamento e marcas, recebe indicações pelo custo por mês de uso, acompanha preço com histórico e conversa com a assistente Luma.

Site: https://hijanojulia.github.io/beleza-pessoal/
Repositório: https://github.com/hijanojulia/beleza-pessoal

## Por que 50 produtos inicialmente

Decisão: começar a divulgação com automação de 50 produtos acompanhados, coletados 2x por dia, com histórico de preços gravado no Databricks.

Motivo: 50 é um número honesto para divulgar no início, já mostra automação real sem prometer um catálogo que ainda não coleta. A meta maior é chegar a cerca de 50 produtos por loja, começando por Época Cosméticos, Beleza na Web, Amazon e Mercado Livre, mas Amazon e Mercado Livre bloquearam acesso automatizado nos testes de 19/12/2026, então a base inicial ficou concentrada onde a coleta funciona de verdade, sem inventar preço.

Em 19/12/2026 a coleta fechou 50 produtos no Databricks, em `workspace.beleza_pessoal.produtos` e `workspace.beleza_pessoal.precos`, pelo notebook `coleta-precos-beleza-pessoal`, com agendamento 2x por dia às 08:00 e 20:00 America/Sao_Paulo. Um produto cadastrado não retornou preço na primeira rodada e segue na lista para as próximas coletas.

Regra de coleta: verificar link exato, loja, variante e preço esperado antes de cadastrar, testar a coleta, gravar só preço correto e nunca inventar preço de loja bloqueada.

## Por que o site ainda não está conectado ao Databricks

Decisão: publicar primeiro o site de teste e a coleta automática, e conectar depois com backend seguro.

Motivo: o site público não pode guardar token do Databricks, chave de API, senha ou qualquer segredo no código, porque qualquer pessoa veria no GitHub. Conectar direto do navegador exporia a conta e os dados das clientes.

Hoje, na versão de teste, conta, perfil e acompanhamentos ficam só no navegador da pessoa, em localStorage, e as indicações vêm de uma lista no próprio site. Isso está avisado na tela de cadastro.

Próximo passo para conectar de verdade: criar backend seguro com autenticação, salvar perfil em `perfil_cliente`, ler indicações da view `recomendacoes`, gravar acompanhar em `acompanhando` com preço alvo, mostrar preço atual, menor preço e histórico real, e fazer a Luma responder com perfil, indicações e acompanhamentos. Antes de vender, revisar termos, privacidade, LGPD, consentimento, exclusão de conta e retenção de dados.

Veja também [SECURITY.md](SECURITY.md).

## Criação da Luma

Decisão: a Luma é uma personagem ilustrada inspirada na Júlia, não uma foto de mulher real.

A Júlia enviou uma foto dela em 19/12/2026 e pediu um personagem em desenho, como se fosse ela. A imagem gerada manteve cabelo longo ondulado, tatuagem de folhinhas no braço e unha preta, em estilo aquarela delicado, e virou o avatar da assistente no site, no topo da conversa e ao lado de cada mensagem dela, no arquivo `luma.webp`.

Motivo: dar rosto e identidade própria ao sistema, com a cara da criadora, sem expor foto real dela no produto.

## Visual

Decisão: o visual do site segue o protótipo que a Júlia fez no Lovable, página por página, incluindo a capa com foto de produtos. O protótipo público do Lovable foi despublicado em 19/12/2026 e o projeto ficou guardado na conta dela. O site oficial é este, no GitHub Pages, alimentado pelo trabalho no Databricks.

## Divulgação

Decisão: divulgar como estudo pessoal de dados em beleza, sistema de dados de ponta a ponta para recomendar por custo-benefício, e não só como um site. O núcleo é ingestão de dados, organização no Databricks, regras de decisão e ranking, análise de histórico de preços no tempo, recomendação por perfil, IA aplicada na Luma, qualidade de dados, segurança e governança.

Post de lançamento previsto para quarta-feira, 23/12/2026, só depois de aprovação da Júlia do texto exato, com vídeo gravado da tela real do site funcionando.

## Melhorias em breve

- Mais produtos acompanhados, rumo a cerca de 50 por loja.
- Rotina de uso personalizada, manhã e noite, a partir do perfil.
- Acompanhamento da evolução da pele e do cabelo para ajustar a rotina.
- Aprimoramento da Luma com perfil, indicações e acompanhamentos.
- Conexão segura do site ao Databricks.

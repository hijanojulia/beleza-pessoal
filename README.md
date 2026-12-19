# beleza-pessoal

Um projeto pessoal para organizar minha rotina de beleza sem depender de mil abas abertas e prints perdidos no celular. A ideia é ter um lugar só para guardar meu perfil, receber indicações que façam sentido para o meu bolso e acompanhar o preço dos produtos que eu realmente quero comprar.

Este repositório também é um estudo meu em Databricks. Estou usando o projeto para aprender na prática, com um tema que eu uso no dia a dia e que me dá vontade de continuar mexendo.

## Onde o projeto está agora

O protótipo visual já foi aprovado e eu gostei do caminho que ele tomou. Entre as opções que eu estava avaliando, escolhi ficar com uma frente bonita e gostosa de usar, com o Databricks cuidando da parte de dados por trás. Assim a experiência continua leve para mim, mas a base fica organizada do jeito que eu quero estudar.

Agora esse front end é meu mesmo e mora na pasta `site/`, do jeitinho que eu quero usar. O Databricks continua alimentando os dados por trás. O próximo passo é automatizar a coleta de preços para ela rodar todo dia.

Também saí dos produtos de exemplo e coloquei produtos reais que fazem parte da minha rotina. Os preços abaixo foram coletados em 19/12/2026.

1. Kit Lola para cabelos ondulados por R$ 109,90 na Pague Menos. Ele dura cerca de 4 meses para mim, então sai por mais ou menos R$ 27,48 por mês.
2. Darrow Actine por R$ 29,59 na Pacheco. Dura cerca de 2 meses, ou seja, uns R$ 14,80 por mês.
3. Cicaplast por R$ 78,99 na Pague Menos. Dura cerca de 2 meses e fica em torno de R$ 39,50 por mês.
4. Principia PS-01 por R$ 49,90 na Nissei. Dura cerca de um mês e meio, o que dá uns R$ 33,27 por mês.

Olhar o custo por mês mudou um pouco a minha leitura dos preços. O kit da Lola é o mais caro na prateleira, mas como dura bastante, ele não é o mais pesado no mês. Quem pesa mais é o Cicaplast, mesmo custando menos na hora da compra. E o Darrow Actine, que já parecia barato, continua sendo o mais tranquilo para o bolso quando eu faço essa conta.

## A ideia

Toda vez que eu vou comprar um produto de beleza, acabo refazendo o mesmo caminho. Tento lembrar o que funcionou para a minha pele, comparo preços em várias lojas e fico na dúvida se vale a pena esperar uma promoção. No fim, muita coisa fica só na minha cabeça.

O beleza-pessoal nasce para guardar essas informações de um jeito simples. Com o meu perfil registrado, as indicações deixam de ser genéricas e passam a considerar o que eu gosto, o que eu evito e quanto eu estou disposta a gastar. E quando um produto entra na minha lista de acompanhamento, eu consigo olhar o preço com calma, sem pressa de comprar na primeira oferta que aparece.

## Como funciona

### Perfil

No perfil ficam as informações que ajudam a filtrar as escolhas. Coisas como tipo de pele e de cabelo, preferências de textura e fragrância, ingredientes que eu prefiro evitar e a faixa de preço que costuma caber no meu orçamento. É a base de tudo, porque uma indicação boa para outra pessoa nem sempre é boa para mim.

### Indicações

Com o perfil preenchido, o sistema sugere produtos pensando em custo-benefício. Não é só procurar o item mais barato. A graça está em cruzar o preço com o quanto aquele produto combina com o meu perfil e com o tempo que ele dura, para eu gastar melhor e não só gastar menos.

### Acompanhar preços

Quando encontro algo que quero, coloco o produto em acompanhamento. Assim eu consigo ver como o preço se comporta ao longo do tempo e decidir a hora de comprar com mais segurança. Se o valor cair para perto do que eu esperava, fica bem mais fácil fechar a compra sem arrependimento.

## Estrutura no Databricks

Estou organizando os dados em tabelas no Databricks, separando bem o que é perfil, o que é catálogo e o que é histórico de preço. Hoje o projeto trabalha com estas tabelas:

1. `perfil_cliente` guarda as informações do meu perfil e das minhas preferências.
2. `produtos` reúne os produtos cadastrados, com nome, marca, categoria e as características que importam na hora de indicar.
3. `precos` guarda o histórico de preços, com a loja, o valor encontrado e a data da coleta.
4. `acompanhando` lista os produtos que estou monitorando, junto com o preço que eu gostaria de pagar.

Separar as tabelas assim facilita tanto a consulta no app quanto as análises que quero fazer depois, como comparar o custo por mês de cada produto da minha rotina.

## Arquivos

1. `app.py` é o código do aplicativo, onde ficam as telas de perfil, indicações e acompanhamento.
2. `app.yaml` traz a configuração para publicar o app no Databricks.
3. `dados-reais.sql` tem o cadastro dos produtos reais e dos preços que coletei.
4. `coleta-precos.py` é o começo da coleta de preços que eu quero automatizar.
5. `requirements.txt` lista as dependências em Python que o projeto usa.
6. `site/` guarda o site que eu fiz, com a página, o estilo e o comportamento dela.

## Próximos passos

O próximo passo é deixar a coleta de preços rodando todo dia, com um job diário no Databricks. Hoje esse registro ainda depende de mim, e a ideia é que o histórico se forme sozinho, um pouquinho a cada dia.

## Segurança

Se você encontrar algum problema de segurança por aqui, dá uma olhada no [SECURITY.md](SECURITY.md). Lá eu explico como me avisar de um jeito reservado, sem expor detalhes em público antes da hora.

## Quer testar?

Se você chegou aqui pelo meu currículo, pode testar a página em https://hijanojulia.github.io/beleza-pessoal/ . É só criar uma conta de teste e passear um pouco por lá. Essa conta fica guardada só no seu navegador, e nenhuma senha é enviada para mim nem para outro servidor. Os produtos e os preços que aparecem são reais, com a data da coleta e o link da loja para você conferir. Meu próximo passo é ligar essa frente ao Databricks e deixar a coleta de preços rodando todo dia.

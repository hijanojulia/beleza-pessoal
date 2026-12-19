# beleza-pessoal

Um projeto pessoal para organizar minha rotina de beleza sem depender de mil abas abertas e prints perdidos no celular. A ideia é ter um lugar só para guardar meu perfil, receber indicações que façam sentido para o meu bolso e acompanhar o preço dos produtos que eu realmente quero comprar.

Este repositório também é um estudo meu em Databricks. Estou usando o projeto para aprender na prática, com um tema que eu uso no dia a dia e que me dá vontade de continuar mexendo.

## A ideia

Toda vez que eu vou comprar um produto de beleza, acabo refazendo o mesmo caminho. Tento lembrar o que funcionou para a minha pele, comparo preços em várias lojas e fico na dúvida se vale a pena esperar uma promoção. No fim, muita coisa fica só na minha cabeça.

O beleza-pessoal nasce para guardar essas informações de um jeito simples. Com o meu perfil registrado, as indicações deixam de ser genéricas e passam a considerar o que eu gosto, o que eu evito e quanto eu estou disposta a gastar. E quando um produto entra na minha lista de acompanhamento, eu consigo olhar o preço com calma, sem pressa de comprar na primeira oferta que aparece.

## Como funciona

### Perfil

No perfil ficam as informações que ajudam a filtrar as escolhas. Coisas como tipo de pele e de cabelo, preferências de textura e fragrância, ingredientes que eu prefiro evitar e a faixa de preço que costuma caber no meu orçamento. É a base de tudo, porque uma indicação boa para outra pessoa nem sempre é boa para mim.

### Indicações

Com o perfil preenchido, o sistema sugere produtos pensando em custo-benefício. Não é só procurar o item mais barato. A graça está em cruzar o preço com o quanto aquele produto combina com o meu perfil, para eu gastar melhor e não só gastar menos.

### Acompanhar preços

Quando encontro algo que quero, coloco o produto em acompanhamento. Assim eu consigo ver como o preço se comporta ao longo do tempo e decidir a hora de comprar com mais segurança. Se o valor cair para perto do que eu esperava, fica bem mais fácil fechar a compra sem arrependimento.

## Estrutura no Databricks

Estou organizando os dados em tabelas no Databricks, separando bem o que é perfil, o que é catálogo e o que é histórico de preço. Hoje a estrutura pensada é esta:

1. `perfil_cliente` guarda as informações do meu perfil e das minhas preferências.
2. `produtos` reúne os produtos cadastrados, com nome, marca, categoria e as características que importam na hora de indicar.
3. `precos` guarda o histórico de preços, com a loja, o valor encontrado e a data da coleta.
4. `acompanhando` lista os produtos que estou monitorando, junto com o preço que eu gostaria de pagar.

Separar as tabelas assim facilita tanto a consulta no app quanto as análises que quero fazer depois, como entender em quais épocas do ano certos produtos ficam mais baratos.

## Arquivos

1. `app.py` é o código do aplicativo, onde ficam as telas de perfil, indicações e acompanhamento.
2. `app.yaml` traz a configuração para publicar o app no Databricks.
3. `requirements.txt` lista as dependências em Python que o projeto usa.

## Próximos passos

O próximo passo é automatizar a coleta de preços. Hoje esse registro ainda depende de mim, e a ideia é que os valores sejam atualizados com frequência para o histórico ficar confiável de verdade.

Depois disso, quero testar um agente que me ajude no acompanhamento. Algo que observe os produtos da minha lista, perceba quando o preço cai e me avise na hora certa, sem eu precisar ficar conferindo loja por loja. Também quero que ele ajude a comparar opções parecidas e explique, em linguagem simples, por que uma indicação vale mais a pena que outra.

É um projeto em andamento, feito com calma e por curiosidade. Conforme eu for aprendendo, vou atualizando este repositório.

/* Lumma - Sua assistente de beleza, versão de teste no navegador.
   Conta, perfil e acompanhamentos ficam só no localStorage deste navegador.
   Nenhuma senha é enviada ou guardada.
   Quando eu publicar meu backend seguro, coloco a URL dele aqui.
   Enquanto estiver vazio, Minha rotina e o chat usam a versão local. */
const LUMMA_API_URL="https://lumma-api.hijanojulia701.workers.dev";
const produtos=[
{id:"darrow01",foto:"https://drogariaspacheco.vteximg.com.br/arquivos/ids/2569195-500-500/702773---sabonete-em-barra-facial-darrow-pele-acneica-70g-1.jpg?v=639240540765730000",nome:"Sabonete Darrow Actine antiacne 70g",marca:"Darrow",loja:"Drogarias Pacheco",link:"https://www.drogariaspacheco.com.br/sabonete-em-barra-facial-darrow-pele-acneica-70g/p?idsku=702773&utm_source=facebook&utm_medium=ads",emoji:"🧼",preco:29.59,menor:29.59,anterior:42.99,meses:2,nota:4.7,avaliacoes:932,indicacao:"Acne",vegano:false,categoria:"Skincare",descricao:"Limpeza facial para pele acneica, com ótimo rendimento no dia a dia.",historico:[42.99,36.90,32.90,29.59]},
{id:"cicaplast01",foto:"https://paguemenos.vteximg.com.br/arquivos/ids/826961/7908615000244---La-Roche-Posay-Cicaplast-Baume-Multirreparador-B5-Plus-40-ml---1.jpg?v=638469859457430000",nome:"Cicaplast Baume B5+ 40ml",marca:"La Roche-Posay",loja:"Pague Menos",link:"https://bula.com.br/pague-menos/p/cicaplast-baume-b5-la-roche-posay-creme-multirreparador-calmante-40ml-7908615000244",emoji:"🫙",preco:78.99,menor:78.99,anterior:84.90,meses:2,nota:4.9,avaliacoes:2103,indicacao:"Ressecamento",vegano:false,categoria:"Skincare",descricao:"Bálsamo reparador calmante para pele sensibilizada e ressecada.",historico:[84.90,82.90,80.90,78.99]},
{id:"principia01",foto:"https://epocacosmeticos.vteximg.com.br/arquivos/ids/743890-450-450/EAN-0609963220694.jpg.jpg?v=638742774115470000",nome:"Protetor Solar Principia PS-01 FPS 60 antioleosidade 40ml",marca:"Principia",loja:"Época Cosméticos",link:"https://www.epocacosmeticos.com.br/protetor-solar-facial-principia-ps01-fps60/p",emoji:"☀️",preco:49.00,menor:49.00,anterior:54.90,meses:1.5,nota:4.8,avaliacoes:1542,indicacao:"Oleosidade",vegano:false,categoria:"Skincare",descricao:"Proteção diária FPS 60 com toque seco, pensado para pele oleosa.",historico:[54.90,52.90,50.90,49.90]},
{id:"epoca-principia-kit-gel-ps01",foto:"https://epocacosmeticos.vteximg.com.br/arquivos/ids/939003-450-450/principia-kit-gel-de-limpeza-protetor-solar-fps60.jpg?v=638894854844900000",nome:"Kit Principia Gel de Limpeza GL-01 e Protetor PS-01",marca:"Principia",loja:"Época Cosméticos",link:"https://www.epocacosmeticos.com.br/principia-kit-gel-de-limpeza-protetor-solar-fps60/p",emoji:"🧴",preco:87.55,menor:87.55,anterior:94.90,meses:3,nota:4.7,avaliacoes:756,indicacao:"Oleosidade",vegano:false,categoria:"Skincare",descricao:"Limpeza suave e proteção antioleosidade na mesma rotina.",historico:[94.90,91.90,89.90,87.55]},
{id:"epoca-garnier-kit-vitc01",foto:"https://epocacosmeticos.vteximg.com.br/arquivos/ids/864879-450-450/garnier-skin-vitamina-c-kit-serum-hidratante-facial-gel-de-limpeza-facial--1-.jpg?v=638865472500100000",nome:"Kit Garnier Vitamina C Sérum Hidratante e Gel",marca:"Garnier",loja:"Época Cosméticos",link:"https://www.epocacosmeticos.com.br/garnier-skin-vitamina-c-kit-serum-hidratante-facial-gel-de-limpeza-facial/p?idsku=130201&utm_content=130201",emoji:"🍊",preco:128.20,menor:128.20,anterior:139.90,meses:3,nota:4.6,avaliacoes:689,indicacao:"Manchas",vegano:false,categoria:"Skincare",descricao:"Vitamina C para uniformizar o tom e cuidar das manchas aos poucos.",historico:[139.90,134.90,131.90,128.20]},
{id:"epoca-siliconmix01",foto:"https://epocacosmeticos.vteximg.com.br/arquivos/ids/4479609-450-450/17962970078036.jpg?v=639320029799670000",nome:"Duo Silicon Mix Avanti Shampoo e Máscara",marca:"Silicon Mix",loja:"Época Cosméticos",link:"https://www.epocacosmeticos.com.br/duo-shampoo-e-mascara-hidratante-silicon-mix-avanti-370635/p",emoji:"🫙",preco:159.90,menor:159.90,anterior:174.90,meses:4,nota:4.8,avaliacoes:418,indicacao:"Ressecamento",vegano:false,categoria:"Cabelo",descricao:"Shampoo e máscara de tratamento intensivo para cabelos secos e danificados.",historico:[174.90,169.90,164.90,159.90]},
{id:"epoca-principia-kit-gl02-ps01",foto:"https://epocacosmeticos.vteximg.com.br/arquivos/ids/1008821-450-450/Kit-85-03.png?v=638932207593570000",nome:"Kit Principia Gel de Limpeza GL-02 e Protetor PS-01",marca:"Principia",loja:"Época Cosméticos",link:"https://www.epocacosmeticos.com.br/principia-kit-gel-de-limpeza-facial-gl-02-protetor-solar-facial-ps-01-fps60/p",emoji:"🫙",preco:83.30,menor:83.30,anterior:83.30,meses:3,nota:4.7,avaliacoes:0,indicacao:"Oleosidade",vegano:false,categoria:"Skincare",descricao:"Limpeza suave para pele sensível e proteção FPS 60 na mesma rotina.",historico:[83.30]},
{id:"epoca-principia-kit-completo01",foto:"https://epocacosmeticos.vteximg.com.br/arquivos/ids/1006031-450-450/Kit-84-03.png?v=638932146846500000",nome:"Kit Principia Completo PS-01, Mix-01 e GL-01",marca:"Principia",loja:"Época Cosméticos",link:"https://www.epocacosmeticos.com.br/principia-kit-protetor-solar-facial-ps-01-fps60-serum-facial-anti-acne-mix-01-gel-de-limpeza-facial-gl-01/p",emoji:"🫙",preco:141.60,menor:141.60,anterior:141.60,meses:3,nota:4.7,avaliacoes:0,indicacao:"Acne",vegano:false,categoria:"Skincare",descricao:"Limpeza, sérum antiacne e proteção solar para pele oleosa e acneica.",historico:[141.60]},
{id:"epoca-garnier-kit-antissinais01",foto:"https://epocacosmeticos.vteximg.com.br/arquivos/ids/864902-450-450/garnier-skin-facial-kit-hidratante-antissinais-gel-de-limpeza-serum-antimarcas--1-.jpg?v=638865482829330000",nome:"Kit Garnier Hidratante Antissinais, Gel e Sérum Antimarcas",marca:"Garnier",loja:"Época Cosméticos",link:"https://www.epocacosmeticos.com.br/garnier-skin-facial-kit-hidratante-antissinais-gel-de-limpeza-serum-antimarcas/p?idsku=130203&utm_content=130203",emoji:"🫙",preco:140.22,menor:140.22,anterior:140.22,meses:3,nota:4.6,avaliacoes:0,indicacao:"Linhas finas",vegano:false,categoria:"Skincare",descricao:"Rotina Garnier para hidratar, limpar e cuidar dos sinais e marcas.",historico:[140.22]},
{id:"epoca-garnier-kit-antiacne01",foto:"https://epocacosmeticos.vteximg.com.br/arquivos/ids/864889-450-450/garnier-skin-kit-serum-antimanchas-gel-de-limpeza-facial-hidratante-facial-antiacne--1-.jpg?v=638865475563130000",nome:"Kit Garnier Sérum, Gel e Hidratante Antiacne",marca:"Garnier",loja:"Época Cosméticos",link:"https://www.epocacosmeticos.com.br/garnier-skin-kit-serum-antimanchas-gel-de-limpeza-facial-hidratante-facial-antiacne/p?idsku=130202&utm_content=130202",emoji:"🫙",preco:131.79,menor:131.79,anterior:131.79,meses:3,nota:4.6,avaliacoes:0,indicacao:"Acne",vegano:false,categoria:"Skincare",descricao:"Limpeza, sérum antimanchas e hidratação matte para pele acneica.",historico:[131.79]},
{id:"epoca-garnier-kit-completo01",foto:"https://epocacosmeticos.vteximg.com.br/arquivos/ids/473429-450-450/garnier-skin-uniform-e-matte-vitamina-c-kit-serum-gel-de-limpeza-agua-micelar-hidratante.jpg?v=637786491039130000",nome:"Kit Garnier Uniform & Matte Vitamina C Completo",marca:"Garnier",loja:"Época Cosméticos",link:"https://www.epocacosmeticos.com.br/garnier-skin-uniform-e-matte-vitamina-c-kit-serum-gel-de-limpeza-agua-micelar-hidratante/p?idsku=66335&utm_content=66335",emoji:"🫙",preco:246.90,menor:246.90,anterior:246.90,meses:3,nota:4.6,avaliacoes:0,indicacao:"Manchas",vegano:false,categoria:"Skincare",descricao:"Sérum, gel, água micelar e hidratante com vitamina C para uniformizar o tom.",historico:[246.90]},
{id:"amend-kit01",foto:"https://epocacosmeticos.vteximg.com.br/arquivos/ids/2212045-450-450/17781805663284.jpg?v=639154257553830000",nome:"Kit Amend Hidratação e Força Shampoo, Condicionador e Máscara",marca:"Amend",loja:"Época Cosméticos",link:"https://www.epocacosmeticos.com.br/kit-amend-hidratacao-forca-shampoo-condicionador-mascara-235247/p",emoji:"🧴",preco:107.90,menor:107.90,anterior:107.90,meses:3,nota:4.7,avaliacoes:0,indicacao:"Ressecamento",vegano:false,categoria:"Cabelo",descricao:"Limpeza, condicionamento e máscara para hidratar e fortalecer os fios.",historico:[107.90]},
{id:"epoca-amend40-kit01",foto:"https://epocacosmeticos.vteximg.com.br/arquivos/ids/2871754-450-450/17830839555961.jpg?v=639215572386530000",nome:"Kit Amend Expertise 40+ Shampoo, Condicionador, Máscara e Leave-in",marca:"Amend",loja:"Época Cosméticos",link:"https://www.epocacosmeticos.com.br/kit-amend-expertise-40---shampoo-cond-mascara-leave-in-266950/p",emoji:"🧴",preco:169.90,menor:169.90,anterior:169.90,meses:3,nota:4.7,avaliacoes:0,indicacao:"Ressecamento",vegano:false,categoria:"Cabelo",descricao:"Rotina completa Amend para cabelos maduros, com hidratação e força.",historico:[169.90]},
{id:"epoca-lola-morte-kit01",foto:"https://epocacosmeticos.vteximg.com.br/arquivos/ids/2857488-450-450/7899572816569_1.jpg?v=639213867938530000",nome:"Kit Lola Morte Súbita Shampoo e Máscara",marca:"Lola Cosmetics",loja:"Época Cosméticos",link:"https://www.epocacosmeticos.com.br/kit-lola-from-rio-morte-subita-shampoo-e-mascara-edicao-comemorativa/p?idsku=260042&utm_content=260042",emoji:"🧴",preco:59.40,menor:59.40,anterior:59.40,meses:2,nota:4.7,avaliacoes:0,indicacao:"Frizz",vegano:true,categoria:"Cabelo",descricao:"Shampoo e máscara hidratantes para fios macios e com menos frizz.",historico:[59.40]},
{id:"epoca-lola-ghee-banana100-kit01",foto:"https://epocacosmeticos.vteximg.com.br/arquivos/ids/602100-450-450/Kit-75.jpg?v=638479484384630000",nome:"Kit Lola Be(m)dita Ghee Banana Shampoo e Máscara 100g",marca:"Lola Cosmetics",loja:"Época Cosméticos",link:"https://www.epocacosmeticos.com.br/lola-cosmetics-bemdita-ghee-banana-e-aloe-vera-kit-shampoo-mascara/p?idsku=85040&utm_content=85040",emoji:"🧴",preco:51.11,menor:51.11,anterior:51.11,meses:2,nota:4.7,avaliacoes:0,indicacao:"Ressecamento",vegano:true,categoria:"Cabelo",descricao:"Hidratação com banana e aloe vera para cabelos ressecados.",historico:[51.11]},
{id:"epoca-lola-ghee-banana350-kit01",foto:"https://epocacosmeticos.vteximg.com.br/arquivos/ids/602094-450-450/Kit-78.jpg?v=638479482136500000",nome:"Kit Lola Be(m)dita Ghee Banana Shampoo e Máscara 350g",marca:"Lola Cosmetics",loja:"Época Cosméticos",link:"https://www.epocacosmeticos.com.br/lola-cosmetics-bemdita-ghee-banana-e-aloe-vera-kit-shampoo-mascara-350g/p?idsku=85043&utm_content=85043",emoji:"🧴",preco:67.64,menor:67.64,anterior:67.64,meses:3,nota:4.7,avaliacoes:0,indicacao:"Ressecamento",vegano:true,categoria:"Cabelo",descricao:"Hidratação com banana e aloe vera em tamanho maior, para render mais.",historico:[67.64]},
{id:"epoca-lola-argan-papaya-kit01",foto:"https://epocacosmeticos.vteximg.com.br/arquivos/ids/1881562-450-450/Kits-21503.jpg?v=639126470585230000",nome:"Kit Lola Argan Oil e Ghee Papaya Reconstrução",marca:"Lola Cosmetics",loja:"Época Cosméticos",link:"https://www.epocacosmeticos.com.br/kit-lola-cosmetics-argan-oil-bemdita-ghee-papaya-e-queratina-vegetal-oleo-shampoo-mascara/p?idsku=233240&utm_content=233240",emoji:"🧴",preco:75.72,menor:75.72,anterior:75.72,meses:2,nota:4.7,avaliacoes:0,indicacao:"Ressecamento",vegano:true,categoria:"Cabelo",descricao:"Óleo de argan, shampoo e máscara de reconstrução para fios danificados.",historico:[75.72]},
{id:"epoca-cerave-gel01",foto:"https://epocacosmeticos.vteximg.com.br/arquivos/ids/376008-450-450/gel-de-limpeza-cerave-foaming-facial-cleanser-60g.jpg?v=637189473416270000",nome:"Gel de Limpeza Facial CeraVe Pele Normal a Oleosa",marca:"CeraVe",loja:"Época Cosméticos",link:"https://www.epocacosmeticos.com.br/gel-de-limpeza-cerave-foaming-facial-cleanser/p?idsku=51734",emoji:"🫙",preco:43.90,menor:43.90,anterior:43.90,meses:2,nota:4.8,avaliacoes:0,indicacao:"Oleosidade",vegano:false,categoria:"Skincare",descricao:"Limpeza facial suave que remove oleosidade sem ressecar a pele.",historico:[43.90]},
{id:"epoca-sallve-antissinais01",foto:"https://epocacosmeticos.vteximg.com.br/arquivos/ids/556659-450-450/serum-hidratante-facial-sallve-antissinais.jpg?v=638224559604900000",nome:"Sérum Hidratante Facial Sallve Antissinais 30g",marca:"Sallve",loja:"Época Cosméticos",link:"http://epocacosmeticos.com.br/serum-hidratante-facial-sallve-antissinais/p?gad_campaignid=22274294761&idsku=78277&utmi_cp=pla",emoji:"🫙",preco:58.70,menor:58.70,anterior:58.70,meses:2,nota:4.7,avaliacoes:0,indicacao:"Linhas finas",vegano:true,categoria:"Skincare",descricao:"Sérum noturno com retinol para linhas finas, textura e viço da pele.",historico:[58.70]},
{id:"epoca-sallve-reparador01",foto:"https://epocacosmeticos.vteximg.com.br/arquivos/ids/2246686-450-450/07798320315949.jpg?v=639156606330500000",nome:"Hidratante Sallve Reparador 40g",marca:"Sallve",loja:"Época Cosméticos",link:"https://www.epocacosmeticos.com.br/hidratante-sallve-reparador-40g-237455/p",emoji:"🫙",preco:64.52,menor:64.52,anterior:64.52,meses:2,nota:4.7,avaliacoes:0,indicacao:"Ressecamento",vegano:true,categoria:"Skincare",descricao:"Hidratante reparador para pele ressecada e sensibilizada.",historico:[64.52]},
{id:"epoca-sallve-glicolico01",foto:"https://epocacosmeticos.vteximg.com.br/arquivos/ids/1191866-450-450/17585503180294.jpg?v=638978839602000000",nome:"Sérum Sallve Super Ácido Glicólico 30ml",marca:"Sallve",loja:"Época Cosméticos",link:"https://www.epocacosmeticos.com.br/serum-facial-noturno-sallve-super-acido-glicolico-10--com-peptideo-antioleosidade-30ml-164109/p?idsku=190211",emoji:"🫙",preco:54.94,menor:54.94,anterior:54.94,meses:2,nota:4.7,avaliacoes:0,indicacao:"Poros",vegano:true,categoria:"Skincare",descricao:"Sérum noturno com ácido glicólico para textura, poros e oleosidade.",historico:[54.94]},
{id:"epoca-vichy-mineral89-30ml01",foto:"https://epocacosmeticos.vteximg.com.br/arquivos/ids/4203191-450-450/hidratante-facial-vichy-mineral-891.jpg?v=639304567639000000",nome:"Vichy Minéral 89 Sérum 30ml",marca:"Vichy",loja:"Época Cosméticos",link:"https://www.epocacosmeticos.com.br/hidratante-facial-vichy-mineral-89/p",emoji:"🫙",preco:140.17,menor:140.17,anterior:140.17,meses:2,nota:4.8,avaliacoes:0,indicacao:"Ressecamento",vegano:false,categoria:"Skincare",descricao:"Sérum hidratante fortalecedor com ácido hialurônico para todos os tipos de pele.",historico:[140.17]},
{id:"epoca-arvensis-cachos-kit01",foto:"https://epocacosmeticos.vteximg.com.br/arquivos/ids/4309134-450-450/17949999355926.jpg?v=639307149694070000",nome:"Kit Arvensis Cachos Naturais Shampoo e Máscara",marca:"Arvensis",loja:"Época Cosméticos",link:"https://www.epocacosmeticos.com.br/kit-arvensis-cachos-naturais---shampoo-300ml---mascara-cold-300g-358144/p",emoji:"🧴",preco:141.80,menor:141.80,anterior:141.80,meses:3,nota:4.7,avaliacoes:0,indicacao:"Frizz",vegano:true,categoria:"Cabelo",descricao:"Limpeza suave e máscara nutritiva para cachos definidos e sem frizz.",historico:[141.80]},
{id:"epoca-principia-kit-am10",foto:"https://epocacosmeticos.vteximg.com.br/arquivos/ids/938997-450-450/principia-kit-protetor-solar-fps60-gel-de-limpeza-serum-am-10.jpg?v=638894837109130000",nome:"Kit Principia PS-01 GL-01 AM-10",marca:"Principia",loja:"Época Cosméticos",link:"https://www.epocacosmeticos.com.br/principia-kit-protetor-solar-fps60-gel-de-limpeza-serum-am-10/p",emoji:"🫙",preco:137.60,menor:137.60,anterior:137.60,meses:3,nota:4.7,avaliacoes:0,indicacao:"Manchas",vegano:true,categoria:"Skincare",descricao:"Kit Principia PS-01 GL-01 AM-10, indicado para manchas e renovação. Preço acompanhado automaticamente na Época Cosméticos.",historico:[137.60]},
{id:"epoca-principia-kit-antiidade",foto:"https://epocacosmeticos.vteximg.com.br/arquivos/ids/818063-450-450/principia-kit-serum-anti-idade-gel-de-limpeza-facial-serum-acido-mandelico-protetor-solar-facial.jpg?v=638790339763370000",nome:"Kit Principia Anti-idade NC-10 AM-10",marca:"Principia",loja:"Época Cosméticos",link:"https://www.epocacosmeticos.com.br/principia-kit-serum-anti-idade-gel-de-limpeza-facial-serum-acido-mandelico-protetor-solar-facial/p",emoji:"🫙",preco:184.80,menor:184.80,anterior:184.80,meses:3,nota:4.7,avaliacoes:0,indicacao:"Linhas finas",vegano:true,categoria:"Skincare",descricao:"Kit Principia Anti-idade NC-10 AM-10, indicado para antissinais. Preço acompanhado automaticamente na Época Cosméticos.",historico:[184.80]},
{id:"epoca-amend-oleos-arabes-kit2",foto:"https://epocacosmeticos.vteximg.com.br/arquivos/ids/4549803-450-450/17967104702361.jpg?v=639330255882570000",nome:"Kit Amend Óleos Árabes Shampoo Máscara",marca:"Amend",loja:"Época Cosméticos",link:"https://www.epocacosmeticos.com.br/kit-amend-oleos-arabes-hidratacao-shampoo-mascara-300-ml-374252/p",emoji:"🧴",preco:86.90,menor:86.90,anterior:86.90,meses:3,nota:4.7,avaliacoes:0,indicacao:"Frizz",vegano:false,categoria:"Cabelo",descricao:"Kit Amend Óleos Árabes Shampoo Máscara, indicado para nutrição e frizz. Preço acompanhado automaticamente na Época Cosméticos.",historico:[86.90]},
{id:"epoca-amend-oleos-arabes-kit4",foto:"https://epocacosmeticos.vteximg.com.br/arquivos/ids/4549765-450-450/17967105574024.jpg?v=639330255870100000",nome:"Kit Amend Óleos Árabes Completo",marca:"Amend",loja:"Época Cosméticos",link:"https://www.epocacosmeticos.com.br/kit-amend-oleos-arabes-shampoo-condicionador-mascara-leave-in-374232/p",emoji:"🧴",preco:160.90,menor:160.90,anterior:160.90,meses:3,nota:4.7,avaliacoes:0,indicacao:"Ressecamento",vegano:false,categoria:"Cabelo",descricao:"Kit Amend Óleos Árabes Completo, indicado para nutrição completa. Preço acompanhado automaticamente na Época Cosméticos.",historico:[160.90]},
{id:"epoca-garnier-kit-fps30",foto:"https://epocacosmeticos.vteximg.com.br/arquivos/ids/511638-450-450/garnier-kit-gel-de-limpeza-facial-serum-facial-agua-micelar-protetor-hidratante-facial-fps30--1-.jpg?v=637998375460470000",nome:"Kit Garnier Gel Sérum Micelar FPS30",marca:"Garnier",loja:"Época Cosméticos",link:"https://www.epocacosmeticos.com.br/garnier-kit-gel-de-limpeza-facial-serum-facial-agua-micelar-protetor-hidratante-facial-fps30/p",emoji:"🫙",preco:195.58,menor:195.58,anterior:195.58,meses:3,nota:4.6,avaliacoes:0,indicacao:"Manchas",vegano:true,categoria:"Skincare",descricao:"Kit Garnier Gel Sérum Micelar FPS30, indicado para oleosidade e manchas. Preço acompanhado automaticamente na Época Cosméticos.",historico:[195.58]},
{id:"epoca-garnier-kit-skinactive",foto:"https://epocacosmeticos.vteximg.com.br/arquivos/ids/589047-450-450/Kit-5.jpg?v=638406812715970000",nome:"Kit Garnier SkinActive Micelar Gel Sérum",marca:"Garnier",loja:"Época Cosméticos",link:"https://www.epocacosmeticos.com.br/garnier-skinactive-kit-agua-micelar-gel-de-limpeza-facial-serum-vitamina-c/p",emoji:"🫙",preco:140.50,menor:140.50,anterior:140.50,meses:3,nota:4.6,avaliacoes:0,indicacao:"Manchas",vegano:true,categoria:"Skincare",descricao:"Kit Garnier SkinActive Micelar Gel Sérum, indicado para oleosidade e manchas. Preço acompanhado automaticamente na Época Cosméticos.",historico:[140.50]},
{id:"epoca-garnier-kit-antioleosidade",foto:"https://epocacosmeticos.vteximg.com.br/arquivos/ids/708050-450-450/kit-garnier-skin.jpg?v=638681386516370000",nome:"Kit Garnier Micelar Hidratante Matte",marca:"Garnier",loja:"Época Cosméticos",link:"https://www.epocacosmeticos.com.br/garnier-skin-cuidados-faciais-anti-oleosidade-kit-agua-micelar-hidratante-facial-matte/p",emoji:"🫙",preco:108.33,menor:108.33,anterior:108.33,meses:2,nota:4.6,avaliacoes:0,indicacao:"Oleosidade",vegano:true,categoria:"Skincare",descricao:"Kit Garnier Micelar Hidratante Matte, indicado para antioleosidade. Preço acompanhado automaticamente na Época Cosméticos.",historico:[108.33]},
{id:"epoca-lola-banana-oleo-kit3",foto:"https://epocacosmeticos.vteximg.com.br/arquivos/ids/1402558-450-450/lola-cosmetics-kit-shampoo-mascara-oleo-capilar-kittt--1-.jpg?v=639052891729570000",nome:"Kit Lola Ghee Banana Shampoo Máscara Óleo",marca:"Lola Cosmetics",loja:"Época Cosméticos",link:"https://www.epocacosmeticos.com.br/lola-cosmetics-kit-shampoo-mascara-oleo-capilar-kittt/p?idsku=212689&utm_content=212689",emoji:"🧴",preco:119.70,menor:119.70,anterior:119.70,meses:2,nota:4.7,avaliacoes:0,indicacao:"Ressecamento",vegano:true,categoria:"Cabelo",descricao:"Kit Lola Ghee Banana Shampoo Máscara Óleo, indicado para hidratação. Preço acompanhado automaticamente na Época Cosméticos.",historico:[119.70]},
{id:"epoca-lola-abacaxi-oleo-kit3",foto:"https://epocacosmeticos.vteximg.com.br/arquivos/ids/1402552-450-450/lola-cosmetics-kit-shampoo-mascara-oleo-capilar-kitt -1-.jpg?v=639052890872570000",nome:"Kit Lola Ghee Abacaxi Shampoo Máscara Óleo",marca:"Lola Cosmetics",loja:"Época Cosméticos",link:"https://www.epocacosmeticos.com.br/lola-cosmetics-kit-shampoo-mascara-oleo-capilar-kitt/p?idsku=212687&utm_content=212687",emoji:"🧴",preco:75.34,menor:75.34,anterior:75.34,meses:2,nota:4.7,avaliacoes:0,indicacao:"Ressecamento",vegano:true,categoria:"Cabelo",descricao:"Kit Lola Ghee Abacaxi Shampoo Máscara Óleo, indicado para nutrição. Preço acompanhado automaticamente na Época Cosméticos.",historico:[75.34]},
{id:"epoca-lola-papaya-oleo-kit3",foto:"https://epocacosmeticos.vteximg.com.br/arquivos/ids/1402555-450-450/lola-cosmetics-kit-shampoo-mascara-oleo-capilar-be-m-dita -1-.jpg?v=639052891339770000",nome:"Kit Lola Ghee Papaya Shampoo Máscara Óleo",marca:"Lola Cosmetics",loja:"Época Cosméticos",link:"https://www.epocacosmeticos.com.br/lola-cosmetics-kit-shampoo-mascara-oleo-capilar-be-m-dita/p?idsku=212688&utm_content=212688",emoji:"🧴",preco:75.72,menor:75.72,anterior:75.72,meses:2,nota:4.7,avaliacoes:0,indicacao:"Ressecamento",vegano:true,categoria:"Cabelo",descricao:"Kit Lola Ghee Papaya Shampoo Máscara Óleo, indicado para reconstrução. Preço acompanhado automaticamente na Época Cosméticos.",historico:[75.72]},
{id:"epoca-lola-morte-completo-kit5",foto:"https://epocacosmeticos.vteximg.com.br/arquivos/ids/1402561-450-450/kitt-lola-cosmetics-kit-shampoo-condicionador-mascara-spray-hidratante-oleo-capilar-kitt -2-.jpg?v=639052892208400000",nome:"Kit Lola Morte Súbita Completo 5 produtos",marca:"Lola Cosmetics",loja:"Época Cosméticos",link:"https://www.epocacosmeticos.com.br/kitt-lola-cosmetics-kit-shampoo-condicionador-mascara-spray-hidratante-oleo-capilar-kitt/p?idsku=212690&utm_content=212690",emoji:"🧴",preco:176.23,menor:176.23,anterior:176.23,meses:4,nota:4.7,avaliacoes:0,indicacao:"Ressecamento",vegano:true,categoria:"Cabelo",descricao:"Kit Lola Morte Súbita Completo 5 produtos, indicado para hidratação completa. Preço acompanhado automaticamente na Época Cosméticos.",historico:[176.23]},
{id:"epoca-lola-morte-kit4",foto:"https://epocacosmeticos.vteximg.com.br/arquivos/ids/1402563-450-450/lola-cosmetics-kit-shampoo-condicionador-mascara-oleo-capilar -1-.jpg?v=639052892610200000",nome:"Kit Lola Morte Súbita Shampoo Condicionador Máscara Óleo",marca:"Lola Cosmetics",loja:"Época Cosméticos",link:"https://www.epocacosmeticos.com.br/lola-cosmetics-kit-shampoo-condicionador-mascara-oleo-capilar/p",emoji:"🧴",preco:66.78,menor:66.78,anterior:66.78,meses:3,nota:4.7,avaliacoes:0,indicacao:"Ressecamento",vegano:true,categoria:"Cabelo",descricao:"Kit Lola Morte Súbita Shampoo Condicionador Máscara Óleo, indicado para hidratação. Preço acompanhado automaticamente na Época Cosméticos.",historico:[66.78]},
{id:"epoca-arvensis-tecoil-kit3",foto:"https://epocacosmeticos.vteximg.com.br/arquivos/ids/2824561-450-450/17842939356339.jpg?v=639210158343300000",nome:"Kit Arvensis Tec Oil",marca:"Arvensis",loja:"Época Cosméticos",link:"https://www.epocacosmeticos.com.br/kit-arvensis-tec-oil---shampoo-300ml----condicionador-300ml----mascara-300g-263532/p",emoji:"🧴",preco:213.83,menor:213.83,anterior:213.83,meses:3,nota:4.7,avaliacoes:0,indicacao:"Ressecamento",vegano:true,categoria:"Cabelo",descricao:"Kit Arvensis Tec Oil, indicado para nutrição seco. Preço acompanhado automaticamente na Época Cosméticos.",historico:[213.83]},
{id:"epoca-cerave-kit-acneicas",foto:"https://epocacosmeticos.vteximg.com.br/arquivos/ids/628564-450-450/cerave-kit-hidratante-facial-gel-de-limpeza-facial-para-peles-normais-a-acneicas.jpg?v=638605610516730000",nome:"Kit CeraVe Hidratante Gel Acneicas",marca:"CeraVe",loja:"Época Cosméticos",link:"https://www.epocacosmeticos.com.br/cerave-kit-hidratante-facial-gel-de-limpeza-facial-para-peles-normais-a-acneicas/p",emoji:"🫙",preco:202.86,menor:202.86,anterior:202.86,meses:3,nota:4.8,avaliacoes:0,indicacao:"Acne",vegano:false,categoria:"Skincare",descricao:"Kit CeraVe Hidratante Gel Acneicas, indicado para acne e hidratação. Preço acompanhado automaticamente na Época Cosméticos.",historico:[202.86]},
{id:"epoca-cerave-kit-locao-gel150",foto:"https://epocacosmeticos.vteximg.com.br/arquivos/ids/459513-450-450/cerave-kit-locao-facial-hidratante-gel-de-limpeza.jpg?v=637708649516770000",nome:"Kit CeraVe Loção Gel 150g",marca:"CeraVe",loja:"Época Cosméticos",link:"https://www.epocacosmeticos.com.br/cerave-kit-locao-facial-hidratante-gel-de-limpeza/p?idsku=64855&utm_content=64855",emoji:"🫙",preco:170.08,menor:170.08,anterior:170.08,meses:2,nota:4.8,avaliacoes:0,indicacao:"Ressecamento",vegano:false,categoria:"Skincare",descricao:"Kit CeraVe Loção Gel 150g, indicado para limpeza e hidratação. Preço acompanhado automaticamente na Época Cosméticos.",historico:[170.08]},
{id:"epoca-sallve-kit-reparador-retexturizador",foto:"https://epocacosmeticos.vteximg.com.br/arquivos/ids/1156513-450-450/sallve-kit-hidratante-reparador-creme-facial-retexturizador-noturno -1-.png?v=638969191448870000",nome:"Kit Sallve Reparador Retexturizador",marca:"Sallve",loja:"Época Cosméticos",link:"https://www.epocacosmeticos.com.br/sallve-kit-hidratante-reparador-creme-facial-retexturizador-noturno/p?idsku=180704",emoji:"🫙",preco:113.10,menor:113.10,anterior:113.10,meses:2,nota:4.7,avaliacoes:0,indicacao:"Linhas finas",vegano:true,categoria:"Skincare",descricao:"Kit Sallve Reparador Retexturizador, indicado para renovação. Preço acompanhado automaticamente na Época Cosméticos.",historico:[113.10]},
{id:"epoca-sallve-kit-reparador-antiolheiras",foto:"https://epocacosmeticos.vteximg.com.br/arquivos/ids/1555688-450-450/17703181436860.jpg?v=639086859514970000",nome:"Kit Sallve Reparador Antiolheiras",marca:"Sallve",loja:"Época Cosméticos",link:"https://www.epocacosmeticos.com.br/kit-sallve-hidratante-reparador-40g-e-serum-antiolheiras-15g-193554/p",emoji:"🫙",preco:166.52,menor:166.52,anterior:166.52,meses:2,nota:4.7,avaliacoes:0,indicacao:"Linhas finas",vegano:true,categoria:"Skincare",descricao:"Kit Sallve Reparador Antiolheiras, indicado para olheiras e reparo. Preço acompanhado automaticamente na Época Cosméticos.",historico:[166.52]},
{id:"epoca-vichy-kit-liftactiv-mineral89",foto:"https://epocacosmeticos.vteximg.com.br/arquivos/ids/1657489-450-450/Kits-166-03.jpg?v=639100725185400000",nome:"Kit Vichy Liftactiv Minéral 89",marca:"Vichy",loja:"Época Cosméticos",link:"https://www.epocacosmeticos.com.br/kit-vichy-antirrugas-e-hidratacao-serum-liftactiv-peptideos-de-colageno-mineral-89/p",emoji:"🫙",preco:379.21,menor:379.21,anterior:379.21,meses:2,nota:4.8,avaliacoes:0,indicacao:"Linhas finas",vegano:false,categoria:"Skincare",descricao:"Kit Vichy Liftactiv Minéral 89, indicado para firmeza e hidratação. Preço acompanhado automaticamente na Época Cosméticos.",historico:[379.21]},
{id:"epoca-vichy-kit-fps60-mineral89",foto:"https://epocacosmeticos.vteximg.com.br/arquivos/ids/997826-450-450/vichy-kit-protetor-solar-facial-sem-cor-fps60-serum-facial-fortalecedor--1-.png?v=639239570077870000",nome:"Kit Vichy FPS60 Minéral 89",marca:"Vichy",loja:"Época Cosméticos",link:"https://www.epocacosmeticos.com.br/vichy-kit-protetor-solar-facial-sem-cor-fps60-serum-facial-fortalecedor/p?idsku=157256",emoji:"🫙",preco:282.10,menor:282.10,anterior:282.10,meses:2,nota:4.8,avaliacoes:0,indicacao:"Ressecamento",vegano:false,categoria:"Skincare",descricao:"Kit Vichy FPS60 Minéral 89, indicado para proteção e hidratação. Preço acompanhado automaticamente na Época Cosméticos.",historico:[282.10]},
{id:"epoca-vichy-cerave-kit",foto:"https://epocacosmeticos.vteximg.com.br/arquivos/ids/399562-450-450/vichy-mineral-89-e-cerave-kit-serum-facial-espuma-de-limpeza--3-.jpg?v=637327464773700000",nome:"Kit Vichy Minéral 89 CeraVe Gel",marca:"Vichy",loja:"Época Cosméticos",link:"https://www.epocacosmeticos.com.br/vichy-mineral-89-e-cerave-kit-serum-facial-espuma-de-limpeza/p?idsku=54723&utm_content=54723",emoji:"🫙",preco:260.06,menor:260.06,anterior:260.06,meses:2,nota:4.8,avaliacoes:0,indicacao:"Ressecamento",vegano:false,categoria:"Skincare",descricao:"Kit Vichy Minéral 89 CeraVe Gel, indicado para limpeza e hidratação. Preço acompanhado automaticamente na Época Cosméticos.",historico:[260.06]},
{id:"epoca-vichy-kit-antimanchas-fps60",foto:"https://epocacosmeticos.vteximg.com.br/arquivos/ids/853248-450-450/vichy-kit-serum-antimanchas-protetor-solar-morena-fps-60.jpg?v=638838643290700000",nome:"Kit Vichy Antimanchas FPS60",marca:"Vichy",loja:"Época Cosméticos",link:"https://www.epocacosmeticos.com.br/vichy-kit-serum-antimanchas-protetor-solar-morena-fps-60/p",emoji:"🫙",preco:384.18,menor:384.18,anterior:384.18,meses:2,nota:4.8,avaliacoes:0,indicacao:"Manchas",vegano:false,categoria:"Skincare",descricao:"Kit Vichy Antimanchas FPS60, indicado para manchas. Preço acompanhado automaticamente na Época Cosméticos.",historico:[384.18]},
{id:"epoca-laroche-kit-mela-cor30",foto:"https://epocacosmeticos.vteximg.com.br/arquivos/ids/698997-450-450/la-roche-posay-kit-protetor-solar-facial-com-cor-3-0-serum-facial-mela-b3-para-reducao-de-marcas.jpg?v=638666681376800000",nome:"Kit La Roche Mela B3 Cor 3.0",marca:"La Roche-Posay",loja:"Época Cosméticos",link:"https://www.epocacosmeticos.com.br/la-roche-posay-kit-protetor-solar-facial-com-cor-3-0-serum-facial-mela-b3-para-reducao-de-marcas/p",emoji:"🫙",preco:369.81,menor:369.81,anterior:369.81,meses:2,nota:4.8,avaliacoes:0,indicacao:"Manchas",vegano:false,categoria:"Skincare",descricao:"Kit La Roche Mela B3 Cor 3.0, indicado para manchas. Preço acompanhado automaticamente na Época Cosméticos.",historico:[369.81]},
{id:"epoca-laroche-kit-mela-cor20",foto:"https://epocacosmeticos.vteximg.com.br/arquivos/ids/631996-450-450/la-roche-posay-kit-serum-facial-protetor-solar-facial-com-fps60-para-rejuvenescimento-facial-1.jpg?v=638609932361970000",nome:"Kit La Roche Mela B3 Cor 2.0",marca:"La Roche-Posay",loja:"Época Cosméticos",link:"https://www.epocacosmeticos.com.br/la-roche-posay-kit-serum-facial-protetor-solar-facial-com-fps60-para-rejuvenescimento-facial-1/p?idsku=90450&utm_content=90450",emoji:"🫙",preco:371.55,menor:371.55,anterior:371.55,meses:2,nota:4.8,avaliacoes:0,indicacao:"Manchas",vegano:false,categoria:"Skincare",descricao:"Kit La Roche Mela B3 Cor 2.0, indicado para manchas. Preço acompanhado automaticamente na Época Cosméticos.",historico:[371.55]},
{id:"epoca-siliconmix-bambu-kit3",foto:"https://epocacosmeticos.vteximg.com.br/arquivos/ids/4489893-450-450/17962116103421.jpg?v=639322489206730000",nome:"Kit Silicon Mix Bambu Completo",marca:"Silicon Mix",loja:"Época Cosméticos",link:"https://www.epocacosmeticos.com.br/kit-de-shampoo-mascara-de-tratamento-capilar-e-leave-in-nutritivo-silicon-mix-bambu-370758/p",emoji:"🧴",preco:229.90,menor:229.90,anterior:229.90,meses:4,nota:4.7,avaliacoes:0,indicacao:"Ressecamento",vegano:false,categoria:"Cabelo",descricao:"Kit Silicon Mix Bambu Completo, indicado para nutrição e força. Preço acompanhado automaticamente na Época Cosméticos.",historico:[229.90]},
{id:"epoca-siliconmix-avanti-kit2-225",foto:"https://epocacosmeticos.vteximg.com.br/arquivos/ids/2981455-450-450/17863848901111.jpg?v=639228357193330000",nome:"Kit Silicon Mix Avanti 225g",marca:"Silicon Mix",loja:"Época Cosméticos",link:"https://www.epocacosmeticos.com.br/kit-shampoo-e-mascara-de-tratamento-capilar-intensivo-silicon-mix-avanti--shampoo-473ml---mascara-225g--275782/p",emoji:"🧴",preco:109.90,menor:109.90,anterior:109.90,meses:3,nota:4.7,avaliacoes:0,indicacao:"Ressecamento",vegano:false,categoria:"Cabelo",descricao:"Kit Silicon Mix Avanti 225g, indicado para hidratação intensiva. Preço acompanhado automaticamente na Época Cosméticos.",historico:[109.90]},
{id:"epoca-siliconmix-bambu-kit2",foto:"https://epocacosmeticos.vteximg.com.br/arquivos/ids/2981454-450-450/17863845635361.jpg?v=639228357192730000",nome:"Kit Silicon Mix Bambu Shampoo Máscara",marca:"Silicon Mix",loja:"Época Cosméticos",link:"https://www.epocacosmeticos.com.br/kit-de-shampoo-e-mascara-de-tratamento-capilar-nutritivo-silicon-mix-bambu--shampoo-473ml---mascara-450g--275780/p",emoji:"🧴",preco:121.90,menor:121.90,anterior:121.90,meses:4,nota:4.7,avaliacoes:0,indicacao:"Ressecamento",vegano:false,categoria:"Cabelo",descricao:"Kit Silicon Mix Bambu Shampoo Máscara, indicado para nutrição. Preço acompanhado automaticamente na Época Cosméticos.",historico:[121.90]},
{id:"epoca-siliconmix-perla-kit2b",foto:"https://epocacosmeticos.vteximg.com.br/arquivos/ids/3164526-450-450/17863847744838.jpg?v=639251016860770000",nome:"Kit Silicon Mix Perla Fortificante",marca:"Silicon Mix",loja:"Época Cosméticos",link:"https://www.epocacosmeticos.com.br/kit-shampoo-473ml---masc--fortific--silicon-mix-perla-450g-287256/p?idsku=298454",emoji:"🧴",preco:121.90,menor:121.90,anterior:121.90,meses:4,nota:4.7,avaliacoes:0,indicacao:"Ressecamento",vegano:false,categoria:"Cabelo",descricao:"Kit Silicon Mix Perla Fortificante, indicado para fortificação. Preço acompanhado automaticamente na Época Cosméticos.",historico:[121.90]}
];
const SKIN_TYPES=["Oleosa","Mista","Seca","Sensível","Normal"];
const HAIR_TYPES=["Liso","Ondulado","Cacheado","Crespo"];
const CONCERNS=["Acne","Manchas","Ressecamento","Frizz","Oleosidade","Linhas finas","Poros"];
const STEPS=["Sobre você","Seus cuidados","Seu orçamento","Suas preferências"];
const BRANDS=[...new Set(produtos.map(p=>p.marca))];

let usuario=JSON.parse(localStorage.getItem("usuario")||"null");
let perfil=migrarPerfil(JSON.parse(localStorage.getItem("perfil")||"null"));
let acompanhando=migrarAcompanhando(JSON.parse(localStorage.getItem("acompanhando")||"[]"));
let authMode="signup";
let perfilStep=0;
let formPerfil=perfil?JSON.parse(JSON.stringify(perfil)):{nome:usuario?usuario.nome:"",skinType:"",hairType:"",concerns:[],monthlyBudget:200,lovedBrands:[],avoidedBrands:[],veganOnly:false};
let categoriaFiltro="Todos";
let chatIniciado=false;

function migrarPerfil(p){
  if(!p)return null;
  if(p.skinType!==undefined)return p;
  return {nome:p.nome||"",skinType:p.tipo_pele||"",hairType:p.tipo_cabelo||"",concerns:String(p.queixas||"").split(/[,;]/).map(s=>s.trim()).filter(Boolean).map(s=>s.charAt(0).toUpperCase()+s.slice(1).toLowerCase()),monthlyBudget:Number(p.orcamento||200),lovedBrands:String(p.marcas_ama||"").split(/[,;]/).map(s=>s.trim()).filter(Boolean),avoidedBrands:String(p.marcas_evita||"").split(/[,;]/).map(s=>s.trim()).filter(Boolean),veganOnly:!!p.vegano};
}
function migrarAcompanhando(a){
  if(!Array.isArray(a))return [];
  return a.map(item=>{
    if(typeof item==="string"){const p=produtos.find(x=>x.id===item);return p?{id:item,targetPrice:p.menor}:null;}
    return item&&item.id?item:null;
  }).filter(Boolean);
}
function esc(v){return String(v??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]))}
function norm(v){return String(v||"").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"")}
function formatPrice(v){return new Intl.NumberFormat("pt-BR",{style:"currency",currency:"BRL"}).format(v)}
function custoMes(p){return p.preco/p.meses}
function toast(msg){const t=document.getElementById("toast");t.textContent=msg;t.classList.add("show");clearTimeout(t._h);t._h=setTimeout(()=>t.classList.remove("show"),3400);}

/* marca */
const LOGO_SVG=`<svg viewBox="0 0 40 40" fill="none" aria-hidden="true"><path d="M20 30.5c-5.7 0-10.2-3.2-10.2-8.3 0-3.2 1.9-5.4 4.3-5.4-.2-3 1.8-5.2 4.5-4.4 1.2-2.7 5-2.6 6 0 2.9-.8 4.9 1.6 4.4 4.5 2.5.2 4.1 2.4 4.1 5.3 0 5.1-4.8 8.3-13.1 8.3Z" fill="currentColor" opacity=".95"/><path d="M20 27c-3.3 0-6-2-6-4.8 0-1.8 1.1-3.1 2.6-3.1-.1-1.8 1.1-3 2.6-2.6.8-1.6 2.9-1.5 3.5 0 1.7-.4 2.9.9 2.6 2.6 1.5.1 2.4 1.4 2.4 3.1 0 2.8-2.4 4.8-7.7 4.8Z" fill="oklch(0.61 0.16 350)"/><path d="m13.5 9.5 1.1-4 4 2.2 1.4-4 1.4 4 4-2.2 1.1 4" stroke="oklch(0.69 0.095 79)" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/><path d="M20 30.5v4M16.5 34.5h7" stroke="oklch(0.69 0.095 79)" stroke-width="1.5" stroke-linecap="round"/></svg>`;
const GOOGLE_SVG=`<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="#4285F4" d="M23.49 12.27c0-.79-.07-1.54-.19-2.27H12v4.51h6.47c-.29 1.48-1.14 2.73-2.4 3.58v3h3.86c2.26-2.09 3.56-5.17 3.56-8.82z"/><path fill="#34A853" d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.86-3c-1.08.72-2.45 1.16-4.07 1.16-3.13 0-5.78-2.11-6.73-4.96H1.29v3.09C3.26 21.3 7.31 24 12 24z"/><path fill="#FBBC05" d="M5.27 14.29c-.25-.72-.38-1.49-.38-2.29s.14-1.57.38-2.29V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.98-3.09z"/><path fill="#EA4335" d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.98 3.09c.95-2.85 3.6-4.96 6.73-4.96z"/></svg>`;
const LUMA_SVG=`<svg viewBox="0 0 32 32" fill="none" aria-hidden="true"><path d="M16 25c-5.5 0-9-2.7-9-6.7 0-2.4 1.4-4.2 3.5-4.5-.3-2.3 1.4-4 3.5-3.5 1.1-2.1 4.1-2 5 0 2.2-.5 4 1.2 3.6 3.5 2 .3 3.4 2.1 3.4 4.5 0 4-3.8 6.7-10 6.7Z" fill="currentColor" opacity=".18"/><path d="M16 25c-5.5 0-9-2.7-9-6.7 0-2.4 1.4-4.2 3.5-4.5-.3-2.3 1.4-4 3.5-3.5 1.1-2.1 4.1-2 5 0 2.2-.5 4 1.2 3.6 3.5 2 .3 3.4 2.1 3.4 4.5 0 4-3.8 6.7-10 6.7Z" stroke="currentColor" stroke-width="1.4"/><path d="M12 8 13 4l3 1.5L17.5 3 19 5.5 22 4l.7 4" stroke="oklch(0.69 0.095 79)" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
function montarMarca(){
  document.querySelectorAll(".logo").forEach(el=>{el.innerHTML=`<span class="logo-mark">${LOGO_SVG}</span><span class="logo-name">Lumma</span>`;});
  document.querySelectorAll(".google-mark").forEach(el=>{el.innerHTML=GOOGLE_SVG;});
  document.querySelectorAll(".luma-avatar").forEach(el=>{el.innerHTML='<img src="luma.webp" alt="Lumma" style="width:100%;height:100%;object-fit:cover;object-position:center 18%;border-radius:999px">';});
}

/* navegação */
const TELAS_INTERNAS=["perfil","indicacoes","rotina","acompanhamentos","luma"];
function show(tela){
  if(TELAS_INTERNAS.includes(tela)&&!usuario){tela="entrar";}
  document.getElementById("tela-inicio").hidden=tela!=="inicio";
  document.getElementById("tela-entrar").hidden=tela!=="entrar";
  document.getElementById("app-shell").hidden=!TELAS_INTERNAS.includes(tela);
  TELAS_INTERNAS.forEach(t=>{document.getElementById("tela-"+t).hidden=t!==tela;});
  document.querySelectorAll("[data-tela]").forEach(b=>b.classList.toggle("ativo",b.dataset.tela===tela));
  document.getElementById("home-entrar").innerHTML=(usuario?"Meu espaço":"Entrar")+' <span aria-hidden="true">→</span>';
  document.getElementById("user-chip").textContent=usuario?(usuario.nome||usuario.email.split("@")[0]):"Meu espaço";
  if(tela==="perfil")renderPerfil();
  if(tela==="indicacoes")renderIndicacoes();
  if(tela==="rotina")renderRotina();
  if(tela==="acompanhamentos")renderAcompanhamentos();
  if(tela==="luma")iniciarChat();
  window.scrollTo(0,0);
}
function irEntrar(){if(usuario){show("perfil");}else{setAuthMode("signup");show("entrar");}}
function sair(){usuario=null;localStorage.removeItem("usuario");toast("Você saiu da sua conta. Até logo!");show("inicio");}

/* entrar */
function setAuthMode(mode){
  authMode=mode;
  const titles={signup:"Crie sua conta",login:"Que bom ver você!",forgot:"Recuperar senha"};
  const subs={signup:"Só alguns dados para guardar suas escolhas.",login:"Entre para continuar seu ritual personalizado.",forgot:"Vamos enviar um link seguro para seu e-mail."};
  document.getElementById("auth-title").textContent=titles[mode];
  document.getElementById("auth-sub").textContent=subs[mode];
  document.getElementById("auth-social").hidden=mode==="forgot";
  document.getElementById("field-nome").hidden=mode!=="signup";
  document.getElementById("field-senha").hidden=mode==="forgot";
  document.getElementById("forgot-btn").hidden=mode!=="login";
  document.getElementById("auth-senha").required=mode!=="forgot";
  document.getElementById("auth-nome").required=mode==="signup";
  document.getElementById("auth-submit").innerHTML=(mode==="signup"?"Criar minha conta":mode==="login"?"Entrar":"Enviar link de recuperação")+' <span aria-hidden="true">→</span>';
  const sw=document.getElementById("auth-switch");
  if(mode==="signup")sw.innerHTML='Já tem uma conta? <button type="button" onclick="setAuthMode(\'login\')">Entrar</button>';
  else if(mode==="login")sw.innerHTML='Ainda não tem conta? <button type="button" onclick="setAuthMode(\'signup\')">Criar conta</button>';
  else sw.innerHTML='Lembrou da senha? <button type="button" onclick="setAuthMode(\'login\')">Entrar</button>';
}
function googleVisual(){toast("Nesta versão de teste, entre com seu e-mail aqui mesmo. O Google entra na versão com banco seguro.");}
document.getElementById("form-auth").addEventListener("submit",e=>{
  e.preventDefault();
  const nome=document.getElementById("auth-nome").value.trim();
  const email=document.getElementById("auth-email").value.trim();
  if(authMode==="forgot"){toast("Olha só seu e-mail! Na versão final, enviamos um link para "+email+".");setAuthMode("login");return;}
  usuario={nome:authMode==="signup"&&nome?nome:email.split("@")[0],email:email};
  localStorage.setItem("usuario",JSON.stringify(usuario));
  if(!formPerfil.nome)formPerfil.nome=usuario.nome;
  toast("Que bom ter você por aqui!");
  show("perfil");
});

/* perfil em 4 etapas */
function choiceBtn(label,selected,onclick){
  return `<button type="button" aria-pressed="${selected}" class="choice-btn${selected?" selected":""}" onclick="${onclick}">${selected?"✓ ":""}${esc(label)}</button>`;
}
function renderPerfil(){
  document.getElementById("perfil-title").textContent=perfilStep===0?("Vamos conhecer você"+(formPerfil.nome?", "+formPerfil.nome:"")):"Cada detalhe conta sobre você";
  document.getElementById("progress-grid").innerHTML=STEPS.map((label,i)=>
    `<div><div class="progress-bar${i<=perfilStep?" on":""}"></div><p class="progress-label${i===perfilStep?" on":""}">${i+1}. ${label}</p></div>`).join("");
  document.getElementById("progress-grid").setAttribute("aria-label",`Etapa ${perfilStep+1} de 4`);
  const el=document.getElementById("perfil-step");
  if(perfilStep===0){
    el.innerHTML=`<div class="step-title"><h2>Primeiro, o essencial</h2><p>Como você é e como sua pele costuma se comportar?</p></div>
    <div class="name-field"><label class="form-label" for="profile-name">Seu nome</label>
    <input id="profile-name" value="${esc(formPerfil.nome)}" placeholder="Como gosta de ser chamada?" oninput="formPerfil.nome=this.value"></div>
    <div class="choice-block"><span class="form-label">Qual é o seu tipo de pele?</span>
    <div class="choice-grid cols5">${SKIN_TYPES.map(t=>choiceBtn(t,formPerfil.skinType===t,`formPerfil.skinType='${t}';renderPerfil()`)).join("")}</div></div>`;
  }else if(perfilStep===1){
    el.innerHTML=`<div class="step-title"><h2>Cabelo e principais queixas</h2><p>Pode escolher todas as queixas que fizerem sentido para você.</p></div>
    <div class="choice-block"><span class="form-label">Seu tipo de cabelo</span>
    <div class="choice-grid cols4">${HAIR_TYPES.map(t=>choiceBtn(t,formPerfil.hairType===t,`formPerfil.hairType='${t}';renderPerfil()`)).join("")}</div></div>
    <div class="choice-block"><span class="form-label">O que você mais quer cuidar?</span>
    <div class="choice-grid cols4">${CONCERNS.map(c=>choiceBtn(c,formPerfil.concerns.includes(c),`toggleConcern('${c}')`)).join("")}</div></div>`;
  }else if(perfilStep===2){
    el.innerHTML=`<div class="step-title"><h2>Um cuidado que cabe no bolso</h2><p>Quanto você pretende investir por mês na sua rotina de beleza?</p></div>
    <div class="budget-box"><p class="lbl">Meu orçamento mensal</p>
    <p class="budget-value" id="budget-value">${formatPrice(formPerfil.monthlyBudget)}</p>
    <input type="range" min="50" max="600" step="10" value="${formPerfil.monthlyBudget}" aria-label="Orçamento mensal em reais"
      oninput="formPerfil.monthlyBudget=Number(this.value);document.getElementById('budget-value').textContent=formatPrice(formPerfil.monthlyBudget)">
    <div class="budget-range"><span>R$ 50</span><span>R$ 600</span></div></div>
    <p class="budget-note">Usamos esse valor para equilibrar preço, duração e custo por mês de uso.</p>`;
  }else{
    el.innerHTML=`<div class="step-title"><h2>Do seu jeitinho até nas marcas</h2><p>Essas escolhas são opcionais, mas deixam tudo ainda mais personalizado.</p></div>
    <div class="choice-block"><span class="form-label">Marcas que eu amo</span>
    <div class="choice-grid cols4">${BRANDS.map(b=>choiceBtn(b,formPerfil.lovedBrands.includes(b),`toggleBrand('lovedBrands','${esc(b)}')`)).join("")}</div></div>
    <div class="choice-block"><span class="form-label">Marcas que eu evito</span>
    <div class="choice-grid cols4">${BRANDS.map(b=>choiceBtn(b,formPerfil.avoidedBrands.includes(b),`toggleBrand('avoidedBrands','${esc(b)}')`)).join("")}</div></div>
    <div class="vegan-box"><div class="vegan-left"><span class="vegan-icon">🌿</span>
    <div><label for="vegan">Prefiro produtos veganos</label><p>Mostrar somente produtos sem ingredientes de origem animal.</p></div></div>
    <label class="switch"><input type="checkbox" id="vegan" ${formPerfil.veganOnly?"checked":""} onchange="formPerfil.veganOnly=this.checked"><span class="switch-track"></span></label></div>`;
  }
  document.getElementById("perfil-voltar").disabled=perfilStep===0;
  document.getElementById("perfil-continuar").innerHTML=perfilStep<3?"Continuar →":"Ver minhas indicações ♥";
}
function toggleConcern(c){
  formPerfil.concerns=formPerfil.concerns.includes(c)?formPerfil.concerns.filter(x=>x!==c):[...formPerfil.concerns,c];
  renderPerfil();
}
function toggleBrand(key,brand){
  const other=key==="lovedBrands"?"avoidedBrands":"lovedBrands";
  formPerfil[key]=formPerfil[key].includes(brand)?formPerfil[key].filter(x=>x!==brand):[...formPerfil[key],brand];
  formPerfil[other]=formPerfil[other].filter(x=>x!==brand);
  renderPerfil();
}
function perfilVoltar(){perfilStep=Math.max(0,perfilStep-1);renderPerfil();}
function perfilContinuar(){
  if(perfilStep===0&&(!formPerfil.nome.trim()||!formPerfil.skinType)){toast("Preencha seu nome e escolha seu tipo de pele.");return;}
  if(perfilStep===1&&(!formPerfil.hairType||formPerfil.concerns.length===0)){toast("Escolha seu cabelo e pelo menos uma queixa.");return;}
  if(perfilStep<3){perfilStep++;renderPerfil();return;}
  perfil=JSON.parse(JSON.stringify(formPerfil));
  localStorage.setItem("perfil",JSON.stringify(perfil));
  toast("Seu perfil ficou lindo! As indicações já estão prontas.");
  show("indicacoes");
}

/* indicações */
function motivo(p){
  if(!perfil)return "Um cuidado complementar para sua rotina, com avaliações altas e bom rendimento mensal.";
  const matches=[p.indicacao].filter(c=>perfil.concerns.map(norm).includes(norm(c)));
  if(matches.length)return `Combina com sua queixa de ${matches[0].toLowerCase()} e foi escolhido para ${p.categoria==="Cabelo"?"cabelo "+(perfil.hairType||"").toLowerCase():"pele "+(perfil.skinType||"").toLowerCase()}.`;
  if(p.categoria==="Cabelo"&&perfil.hairType)return `Uma boa escolha para finalizar sua rotina de cabelo ${perfil.hairType.toLowerCase()}, com ótimo rendimento.`;
  return "Um cuidado complementar para sua rotina, com avaliações altas e bom rendimento mensal.";
}
function recomendados(){
  let lista=[...produtos];
  if(perfil){
    lista=lista.filter(p=>!perfil.avoidedBrands.includes(p.marca));
    if(perfil.veganOnly)lista=lista.filter(p=>p.vegano);
  }
  const score=p=>{
    if(!perfil)return p.nota;
    const concern=perfil.concerns.map(norm).includes(norm(p.indicacao))?22:0;
    const affordable=custoMes(p)<=perfil.monthlyBudget*0.4?10:0;
    const loved=perfil.lovedBrands.includes(p.marca)?12:0;
    return 20+concern+affordable+loved+(p.nota-4.5)*10;
  };
  return lista.sort((a,b)=>score(b)-score(a)||b.nota-a.nota);
}
function setCategoria(c){categoriaFiltro=c;renderIndicacoes();}
function renderIndicacoes(){
  const el=document.getElementById("indicacoes-content");
  if(!perfil||!perfil.nome||!perfil.skinType||!perfil.hairType){
    el.innerHTML=`<div class="card-dream empty-card"><span class="flower">🌸</span><h1>Vamos personalizar suas escolhas?</h1>
    <p>Complete seu perfil para descobrir produtos que realmente combinam com você.</p>
    <button class="btn-primary" onclick="show('perfil')">Criar meu perfil →</button></div>`;
    return;
  }
  const todos=recomendados();
  const visible=todos.filter(p=>categoriaFiltro==="Todos"||p.categoria===categoriaFiltro);
  const trackedIds=new Set(acompanhando.map(a=>a.id));
  el.innerHTML=`
  <div class="page-heading"><p class="eyebrow">Escolhidos para você</p><h1>${esc(perfil.nome)}, sua seleção está pronta!</h1>
  <p>Produtos que conversam com sua pele, cabelo, queixas e orçamento — sempre com o porquê de cada escolha.</p></div>
  <div class="summary-row">
    <div class="card-dream summary-card">
      <div class="summary-budget"><span class="summary-icon">⬡</span><div><p>Seu orçamento mensal</p><strong>${formatPrice(perfil.monthlyBudget)}</strong></div></div>
      <div class="v-divider"></div>
      <div class="chips"><span class="chip">Pele ${esc(perfil.skinType.toLowerCase())}</span><span class="chip">Cabelo ${esc(perfil.hairType.toLowerCase())}</span>
      ${perfil.veganOnly?'<span class="chip vegan">🌿 Veganos</span>':""}</div>
    </div>
    <button class="btn-outline" onclick="show('perfil')">Editar perfil →</button>
  </div>
  <div class="filter-row">
    <div class="filter-pills">${["Todos","Skincare","Cabelo"].map(c=>`<button class="${categoriaFiltro===c?"ativo":""}" onclick="setCategoria('${c}')">${c}</button>`).join("")}</div>
    <p class="count-note">${visible.length} ${visible.length===1?"indicação":"indicações"}</p>
  </div>
  <div class="products-grid">${visible.map(p=>productCard(p,trackedIds.has(p.id))).join("")||'<p class="muted">Nenhum produto dos cadastrados combina com os filtros do seu perfil ainda. Ajuste marcas que evita ou a preferência vegana.</p>'}</div>
  <p class="fineprint" style="max-width:42rem;margin-inline:auto">Fotos ilustrativas, preços e disponibilidade demonstrativos. Confirme as informações na loja antes de comprar. Em caso de sensibilidade ou condição de pele, consulte um dermatologista.</p>`;
}
function productCard(p,tracked){
  const costBenefit=custoMes(p)<=35&&p.nota>=4.6;
  return `<article class="card-dream product-card">
    <div class="product-photo"><span class="emoji" aria-hidden="true">${p.foto?`<img src="${esc(p.foto)}" alt="${esc(p.nome)}" loading="lazy">`:esc(p.emoji)}</span>
      <div class="badges"><span class="badge">${esc(p.categoria)}</span>${p.vegano?'<span class="badge vegan">Vegano</span>':""}</div>
      ${costBenefit?'<span class="badge cost">♕ Ótimo custo-benefício</span>':""}
    </div>
    <div class="product-body">
      <p class="product-brand">${esc(p.marca)}</p>
      <h2>${esc(p.nome)}</h2>
      <div class="rating"><span class="star">★</span><strong>${p.nota.toFixed(1)}</strong>${p.avaliacoes?`<span>(${p.avaliacoes.toLocaleString("pt-BR")} avaliações)</span>`:""}</div>
      <p class="product-desc">${esc(p.descricao)}</p>
      <div class="price-grid">
        <div><p class="lbl">Preço atual</p><p class="val">${formatPrice(p.preco)}</p><p class="sub">🏬 ${esc(p.loja)}</p></div>
        <div><p class="lbl">Custo por mês</p><p class="val primary">${formatPrice(custoMes(p))}</p><p class="sub">◷ Dura cerca de ${p.meses} ${p.meses===1?"mês":"meses"}</p></div>
      </div>
      <div class="reason"><p><span class="heart">♥</span><strong>Por que combina com você?</strong><br>${esc(motivo(p))}</p></div>
      <div class="product-actions">
        <button class="btn-primary btn-track${tracked?" tracked":""}" ${tracked?"disabled":""} onclick="acompanhar('${p.id}')">${tracked?"✓ Acompanhando preço":"🔔 Acompanhar preço"}</button>
        <a class="btn-store" href="${p.link}" target="_blank" rel="noopener noreferrer">Ver na loja ↗</a>
      </div>
    </div>
  </article>`;
}
function acompanhar(id){
  const p=produtos.find(x=>x.id===id);
  if(!p)return;
  if(!acompanhando.some(a=>a.id===id))acompanhando.push({id:id,targetPrice:p.menor});
  localStorage.setItem("acompanhando",JSON.stringify(acompanhando));
  toast("Produto adicionado aos seus acompanhamentos!");
  renderIndicacoes();
}

/* acompanhamentos */
function renderAcompanhamentos(){
  const el=document.getElementById("acompanhamentos-content");
  const items=acompanhando.map(a=>({a:a,p:produtos.find(x=>x.id===a.id)})).filter(x=>x.p);
  if(!items.length){
    el.innerHTML=`<div class="card-dream empty-card"><span class="empty-icon">🔔</span><h2>Seus favoritos ficam aqui</h2>
    <p>Nas suas indicações, toque em “Acompanhar preço” para montar sua listinha especial.</p>
    <button class="btn-primary" onclick="show('indicacoes')">Ver minhas indicações →</button></div>`;
    return;
  }
  const alerts=items.filter(({a,p})=>p.preco<=a.targetPrice||p.preco<p.anterior).length;
  el.innerHTML=`
  <div class="track-summary">
    <div class="summary-box"><p>Produtos</p><strong>${items.length}</strong></div>
    <div class="summary-box highlight"><p>Alertas de queda</p><strong>${alerts}</strong></div>
    <div class="summary-alert"><span>🔔</span><p>Você define a meta. O alerta aparece quando o preço chega nela.</p></div>
  </div>
  <div class="track-list">${items.map(({a,p})=>trackCard(a,p)).join("")}</div>`;
}
function trackCard(a,p){
  const dropped=p.preco<p.anterior;
  const reached=p.preco<=a.targetPrice;
  const max=Math.max(...p.historico);
  const bars=p.historico.map((v,i)=>`<div class="history-bar${i===p.historico.length-1?" last":""}" style="height:${Math.max(18,Math.round(v/max*100))}%" title="${formatPrice(v)}"></div>`).join("");
  const labels=p.historico.map((v,i)=>`<span>${i===p.historico.length-1?"hoje":formatPrice(v)}</span>`).join("");
  return `<article class="card-dream track-card">
    ${(dropped||reached)?`<div class="track-banner">↘ ${reached?"Seu preço-alvo foi alcançado!":`O preço caiu ${formatPrice(p.anterior-p.preco)} desde a última leitura.`}</div>`:""}
    <div class="track-in">
      <div class="track-photo" aria-hidden="true">${p.foto?`<img src="${esc(p.foto)}" alt="${esc(p.nome)}" loading="lazy">`:esc(p.emoji)}</div>
      <div>
        <div class="track-head"><div><p class="brand">${esc(p.marca)}</p><h2>${esc(p.nome)}</h2></div>
        <button class="icon-btn" aria-label="Remover ${esc(p.nome)}" title="Remover" onclick="removerAcompanhamento('${p.id}')">🗑</button></div>
        <div class="price-boxes">
          <div class="price-box"><p>Preço atual</p><strong class="primary">${formatPrice(p.preco)}</strong></div>
          <div class="price-box"><p>Menor preço já visto</p><strong>${formatPrice(p.menor)}</strong></div>
          <div class="price-box"><p>Loja</p><strong>🏬 ${esc(p.loja)}</strong></div>
        </div>
        <div class="history"><p>Histórico de preço</p><div class="history-bars">${bars}</div><div class="history-labels">${labels}</div></div>
        <div class="target-row">
          <div class="target-field"><label for="target-${p.id}">Meu preço-alvo</label>
          <div class="target-input"><span>R$</span><input id="target-${p.id}" inputmode="decimal" value="${a.targetPrice}"></div></div>
          <button class="btn-primary" style="height:2.75rem;border-radius:.75rem" onclick="salvarMeta('${p.id}')">✓ Salvar meta</button>
        </div>
        <div class="track-actions"><a class="btn-store" style="padding-inline:1.2rem" href="${p.link}" target="_blank" rel="noopener noreferrer">Ver na loja ↗</a></div>
      </div>
    </div>
  </article>`;
}
function salvarMeta(id){
  const input=document.getElementById("target-"+id);
  const value=Number(String(input.value).replace(/\./g,"").replace(",","."));
  if(!Number.isFinite(value)||value<=0){toast("Digite um preço-alvo válido.");return;}
  const item=acompanhando.find(a=>a.id===id);
  if(item)item.targetPrice=value;
  localStorage.setItem("acompanhando",JSON.stringify(acompanhando));
  toast("Preço-alvo atualizado!");
  renderAcompanhamentos();
}
function removerAcompanhamento(id){
  acompanhando=acompanhando.filter(a=>a.id!==id);
  localStorage.setItem("acompanhando",JSON.stringify(acompanhando));
  toast("Produto removido dos acompanhamentos.");
  renderAcompanhamentos();
}


/* minha rotina */
function perfilParaLumma(){
  if(!perfil)return {};
  return {
    nome:perfil.nome||"",
    skinType:perfil.skinType||"",
    hairType:perfil.hairType||"",
    concerns:perfil.concerns||[],
    monthlyBudget:perfil.monthlyBudget||null,
    lovedBrands:perfil.lovedBrands||[],
    avoidedBrands:perfil.avoidedBrands||[],
    veganOnly:Boolean(perfil.veganOnly)
  };
}
function produtoParaLumma(p){
  return {
    id:p.id,nome:p.nome,marca:p.marca,loja:p.loja,link:p.link,preco:p.preco,
    custoPorMes:Number(custoMes(p).toFixed(2)),meses:p.meses,categoria:p.categoria,
    indicacao:p.indicacao,descricao:p.descricao,nota:p.nota,avaliacoes:p.avaliacoes,vegano:Boolean(p.vegano)
  };
}
function dadosParaLumma(limite){
  const lista=recomendados().slice(0,Math.min(limite||12,12));
  const ids=new Set(lista.map(p=>p.id));
  acompanhando.forEach(a=>{
    const p=produtos.find(x=>x.id===a.id);
    if(p&&!ids.has(p.id)){lista.push(p);ids.add(p.id);}
  });
  return {perfil:perfilParaLumma(),produtos:lista.slice(0,12).map(produtoParaLumma),acompanhando:acompanhando};
}
async function chamarLumma(rota,dados){
  const ctrl=new AbortController();
  const timer=setTimeout(()=>ctrl.abort(),90000);
  try{
    const resposta=await fetch(LUMMA_API_URL.replace(/\/$/,"")+rota,{
      method:"POST",
      headers:{"Content-Type":"application/json"},
      body:JSON.stringify(dados),
      signal:ctrl.signal
    });
    const json=await resposta.json().catch(()=>null);
    const texto=json&&(json.texto||json.rotina||json.resposta||json.mensagem||(json.dados&&(json.dados.texto||json.dados.rotina)));
    if(!resposta.ok||!texto)throw new Error((json&&(json.erro||json.error))||"A Lumma não respondeu agora.");
    return typeof texto==="string"?texto:JSON.stringify(texto);
  }finally{clearTimeout(timer);}
}
function renderTextoSeguro(texto){
  const linhas=String(texto||"").split(/\n/);
  let html="";let emLista=false;
  const inline=t=>esc(t)
    .replace(/\*\*([^*]+)\*\*/g,"<strong>$1</strong>")
    .replace(/\[([^\]]+)\]\((https:\/\/[^)\s]+)\)/g,'<a href="$2" target="_blank" rel="noopener noreferrer">$1</a>');
  linhas.forEach(linha=>{
    const t=linha.trim();
    if(!t){if(emLista){html+="</ul>";emLista=false;}return;}
    if(/^#{1,3}\s+/.test(t)){
      if(emLista){html+="</ul>";emLista=false;}
      html+=`<h3 style="margin:1.4rem 0 .6rem">${inline(t.replace(/^#{1,3}\s+/,""))}</h3>`;return;
    }
    if(/^[-*]\s+/.test(t)||/^\d+[.)]\s+/.test(t)){
      if(!emLista){html+='<ul style="margin:.4rem 0 .8rem 1.2rem;line-height:1.7">';emLista=true;}
      html+=`<li>${inline(t.replace(/^[-*]\s+/,"").replace(/^\d+[.)]\s+/,""))}</li>`;return;
    }
    if(emLista){html+="</ul>";emLista=false;}
    html+=`<p style="margin:.55rem 0;line-height:1.7">${inline(t)}</p>`;
  });
  if(emLista)html+="</ul>";
  return html;
}
function nomeProduto(p){return norm(p.nome+" "+p.descricao+" "+p.indicacao);}
function escolherRotina(candidatos,termos,usados,excluir){
  const ordenados=candidatos.filter(p=>!usados.has(p.id)&&!(excluir||[]).some(t=>nomeProduto(p).includes(t))).map((p,i)=>{
    const texto=nomeProduto(p);
    const combina=termos.some(t=>texto.includes(t));
    const kit=norm(p.nome).startsWith("kit ")||norm(p.nome).startsWith("duo ")?18:0;
    return {p:p,pontos:(combina?100:0)-kit-i-Math.min(25,custoMes(p)/4)};
  }).sort((a,b)=>b.pontos-a.pontos);
  const escolhido=ordenados[0]&&ordenados[0].pontos>0?ordenados[0].p:null;
  if(escolhido)usados.add(escolhido.id);
  return escolhido;
}
function passoRotina(titulo,p,explicacao){
  if(!p)return "";
  return `<li style="margin-bottom:1rem"><strong>${esc(titulo)}: ${esc(p.nome)}</strong><br>
  ${formatPrice(p.preco)} na ${esc(p.loja)}, cerca de ${formatPrice(custoMes(p))} por mês de uso.
  <a href="${esc(p.link)}" target="_blank" rel="noopener noreferrer">Ver na loja ↗</a><br>
  <span class="muted">${esc(explicacao)} ${esc(motivo(p))}</span></li>`;
}
function rotinaLocalHtml(aviso){
  const lista=recomendados();
  const skincare=lista.filter(p=>p.categoria==="Skincare");
  const cabelo=lista.filter(p=>p.categoria==="Cabelo");
  const usados=new Set();
  const limpeza=escolherRotina(skincare,["gel de limpeza","sabonete","limpeza facial","micelar"],usados);
  const tratamento=escolherRotina(skincare,["serum","vitamina c","antiacne","antissinais","glicolico","mineral 89","antimanchas","retexturizador"],usados,["sabonete","gel de limpeza","protetor solar"]);
  const hidratacao=escolherRotina(skincare,["hidratante","reparador","cicaplast","locao","baume"],usados,["sabonete","gel de limpeza","protetor solar"]);
  const protetor=escolherRotina(skincare,["protetor solar","fps"],usados);
  const produtoCabelo=escolherRotina(cabelo,["shampoo","mascara","cachos","frizz","hidratacao"],usados);
  const escolhidos=[limpeza,tratamento,hidratacao,protetor].filter(Boolean);
  const totalMes=escolhidos.reduce((soma,p)=>soma+custoMes(p),0);
  const orcamento=perfil&&perfil.monthlyBudget?perfil.monthlyBudget:null;
  const peleSecaOuSensivel=perfil&&["seca","sensivel"].includes(norm(perfil.skinType));
  const manhaLimpeza=peleSecaOuSensivel
    ? "De manhã, se sua pele acordar confortável, você pode só enxaguar com água e guardar a limpeza para a noite. Se preferir limpar, use este passo com delicadeza."
    : "Comece removendo oleosidade e resíduo da noite sem esfregar.";
  return `<div class="card-dream" style="padding:1.5rem">
    ${aviso?`<p class="muted">${esc(aviso)}</p>`:""}
    <h2 style="margin:.4rem 0 .6rem">Sua rotina montada pela Lumma</h2>
    <p style="line-height:1.7">Eu usei seu perfil${perfil&&perfil.skinType?` de pele ${esc(perfil.skinType.toLowerCase())}`:""}${perfil&&perfil.concerns&&perfil.concerns.length?`, suas queixas de ${esc(perfil.concerns.join(", ").toLowerCase())}`:""} e os produtos que eu acompanho. Não inventei resenha nem produto fora da lista.</p>
    <h3 style="margin:1.4rem 0 .6rem">Manhã</h3>
    <ol style="margin-left:1.2rem;line-height:1.65">
      ${passoRotina("Limpeza",limpeza,manhaLimpeza)}
      ${passoRotina("Tratamento",tratamento,"Use depois da limpeza e antes do hidratante, seguindo o rótulo. Se for um ativo novo para você, comece em dias alternados.")}
      ${passoRotina("Hidratação",hidratacao,"Ajuda a manter conforto antes do protetor, principalmente se sua pele repuxa.")}
      ${passoRotina("Proteção solar",protetor,"É o último passo da manhã. Reaplique conforme o rótulo, principalmente se ficar ao ar livre.")}
    </ol>
    <h3 style="margin:1.4rem 0 .6rem">Noite</h3>
    <ol style="margin-left:1.2rem;line-height:1.65">
      ${passoRotina("Limpeza",limpeza,"Retire protetor, maquiagem e o dia da pele com calma, sem água muito quente.")}
      ${passoRotina("Tratamento",tratamento,"É o passo focado nas suas queixas. Não misture com outro ativo forte na mesma noite sem orientação.")}
      ${passoRotina("Reparo e hidratação",hidratacao,"Feche a rotina para sua pele descansar confortável.")}
    </ol>
    ${produtoCabelo?`<h3 style="margin:1.4rem 0 .6rem">Cabelo</h3><ul style="margin-left:1.2rem;line-height:1.65">${passoRotina("Cuidado capilar",produtoCabelo,"Use na frequência indicada no rótulo, ajustando pela resposta do seu cabelo.")}</ul>`:""}
    <h3 style="margin:1.4rem 0 .6rem">Resumo de custo</h3>
    <p style="line-height:1.7">Os produtos de skincare escolhidos somam cerca de <strong>${formatPrice(totalMes)} por mês</strong> de uso${orcamento?`, e seu orçamento informado é ${formatPrice(orcamento)} por mês`:""}. ${orcamento&&totalMes>orcamento?"Isso passa do seu orçamento, então vale começar pelo básico, limpeza, hidratação e protetor, e acompanhar preço antes de comprar tudo.":"Isso conversa com o orçamento que você me contou."}</p>
    <p class="muted" style="line-height:1.7">A Lumma não substitui dermatologista. Se arder, irritar ou piorar, pause e procure orientação profissional.</p>
  </div>`;
}
function renderRotina(){
  const el=document.getElementById("rotina-content");
  if(!perfil||!perfil.nome||!perfil.skinType||!perfil.hairType){
    el.innerHTML=`<div class="card-dream empty-card"><span class="flower">☀️</span><h2>Vamos montar sua rotina?</h2>
    <p>Complete seu perfil para a Lumma usar sua pele, cabelo, queixas e orçamento.</p>
    <button class="btn-primary" onclick="show('perfil')">Criar meu perfil →</button></div>`;
    return;
  }
  el.innerHTML=`<div class="card-dream empty-card"><span class="flower">✦</span><h2>${esc(perfil.nome)}, sua rotina está a um toque</h2>
  <p>${LUMMA_API_URL?"A Lumma vai usar seu perfil e os produtos acompanhados para montar manhã e noite. Eu não envio sua senha nem seu e-mail.":"Nesta versão de teste, a Lumma monta sua rotina aqui no seu navegador, com seu perfil e os produtos acompanhados."}</p>
  <button class="btn-primary" id="btn-gerar-rotina" onclick="gerarRotina()">Montar minha rotina com a Lumma →</button></div>`;
}
async function gerarRotina(){
  const el=document.getElementById("rotina-content");
  const btn=document.getElementById("btn-gerar-rotina");
  if(btn){btn.disabled=true;btn.textContent="A Lumma está montando sua rotina...";}
  if(!LUMMA_API_URL){
    el.innerHTML=rotinaLocalHtml("Versão local de teste, feita só com seu perfil e os produtos acompanhados.");
    return;
  }
  try{
    const texto=await chamarLumma("/rotina",dadosParaLumma(12));
    el.innerHTML=`<div class="card-dream" style="padding:1.5rem">${renderTextoSeguro(texto)}</div>`;
  }catch(e){
    el.innerHTML=rotinaLocalHtml("Não consegui falar com a inteligência da Lumma agora, então montei sua rotina local para você não ficar esperando.");
  }
}

/* Lumma */
function iniciarChat(){
  if(chatIniciado)return;
  chatIniciado=true;
  const nome=perfil&&perfil.nome?perfil.nome:(usuario?usuario.nome:"");
  addMsg("luma",`Oi${nome?", "+esc(nome):""}! Eu sou a Lumma, sua assistente de beleza. Posso indicar produtos pelo seu perfil, comparar custo por mês e olhar seus acompanhamentos. O que você quer cuidar hoje?`);
}
function addMsg(who,html){
  const chat=document.getElementById("chat");
  const div=document.createElement("div");
  div.className="msg "+who;
  div.innerHTML=(who==="luma"?`<span class="msg-avatar"><img src="luma.webp" alt="Lumma" style="width:100%;height:100%;object-fit:cover;object-position:center 18%;border-radius:999px"></span>`:"")+`<div class="msg-bubble">${html}</div>`;
  chat.appendChild(div);
  chat.scrollTop=chat.scrollHeight;
  return div;
}
function perguntarSugestao(btn){responderLuma(btn.textContent.trim());}
async function responderLuma(q){
  if(!LUMMA_API_URL){responderLumaLocal(q);return;}
  addMsg("user",esc(q));
  const pensando=addMsg("luma","Estou pensando com seu perfil e seus produtos...");
  try{
    const dados=dadosParaLumma(12);dados.pergunta=q;dados.mensagem=q;
    const texto=await chamarLumma("/chat",dados);
    if(pensando)pensando.remove();
    addMsg("luma",renderTextoSeguro(texto));
  }catch(e){
    if(pensando)pensando.remove();
    responderLumaLocal(q,true);
  }
}
function responderLumaLocal(q,jaMostrouPergunta){
  if(!jaMostrouPergunta)addMsg("user",esc(q));
  const texto=norm(q);
  let lista=recomendados();
  let intro="Para o seu perfil, minha indicação é";
  if(texto.includes("rotina")||texto.includes("skincare")){
    addMsg("luma","Montei uma rotina para você com seu perfil. Toque em <strong>Rotina</strong> aqui embaixo para ver manhã e noite completas, ou olha esse resumo:<br><br>"+rotinaLocalHtml("").replace(/<[^>]+>/g," ").replace(/\s+/g," ").slice(0,900)+"...");
    return;
  }
  if(texto.includes("acompanhando")||texto.includes("acompanhamento")||texto.includes("favorito")){
    if(!acompanhando.length){addMsg("luma","Você ainda não está acompanhando nenhum produto. Nas suas indicações, toque em <strong>Acompanhar preço</strong> que eu fico de olho e te aviso quando cair.");return;}
    const linhas=acompanhando.map(a=>{const p=produtos.find(x=>x.id===a.id);return p?`<strong>${esc(p.nome)}</strong> na ${esc(p.loja)}: ${formatPrice(p.preco)} hoje, menor preço ${formatPrice(p.menor)}, sua meta ${formatPrice(a.targetPrice)}${p.preco<=a.targetPrice?" — meta alcançada, bom momento!":""}. <a href="${p.link}" target="_blank" rel="noopener noreferrer">Ver na loja</a>`:"";}).filter(Boolean);
    addMsg("luma","Estou acompanhando para você:<br><br>"+linhas.join("<br><br>"));
    return;
  }
  if(texto.includes("shampoo")||texto.includes("cabelo")||texto.includes("ondulad")||texto.includes("cachead")||texto.includes("frizz")){lista=lista.filter(p=>p.categoria==="Cabelo");intro="Para o seu cabelo, o melhor custo-benefício que encontrei é";}
  else if(texto.includes("protetor")||texto.includes("solar")||texto.includes("fps")){lista=lista.filter(p=>norm(p.nome).includes("protetor"));intro="Para proteção diária, eu indicaria";}
  else if(texto.includes("acne")||texto.includes("sabonete")||texto.includes("espinha")){lista=lista.filter(p=>p.indicacao==="Acne");intro="Para acne, sem pesar no bolso, eu começaria por";}
  else if(texto.includes("mancha")||texto.includes("vitamina")){lista=lista.filter(p=>p.indicacao==="Manchas");intro="Para manchas, minha indicação é";}
  else if(texto.includes("ressec")||texto.includes("hidrat")){lista=lista.filter(p=>p.indicacao==="Ressecamento");intro="Para ressecamento, eu indicaria";}
  else if(texto.includes("oleos")||texto.includes("poro")){lista=lista.filter(p=>p.indicacao==="Oleosidade");intro="Para oleosidade, eu indicaria";}
  else if(texto.includes("vegan")){lista=lista.filter(p=>p.vegano);intro="Entre os veganos, minha indicação é";}
  else if(texto.includes("barato")||texto.includes("econom")||texto.includes("custo")){lista=[...lista].sort((a,b)=>custoMes(a)-custoMes(b));intro="Pelo menor custo por mês de uso, o campeão é";}
  const top=lista[0]||recomendados()[0];
  if(!top){addMsg("luma","Com os filtros do seu perfil, nenhum produto cadastrado sobrou ainda. Que tal ajustar as marcas que você evita ou a preferência vegana no perfil?");return;}
  const segundo=lista[1];
  let html=`${intro} <strong>${esc(top.nome)}</strong> na ${esc(top.loja)}: ${formatPrice(top.preco)}, ou <strong>${formatPrice(custoMes(top))} por mês</strong> de uso (dura cerca de ${top.meses} ${top.meses===1?"mês":"meses"}), nota ${top.nota.toFixed(1)}.<br><br>Motivo: ${esc(motivo(top))}<br><br><a href="${top.link}" target="_blank" rel="noopener noreferrer">Ver na loja ↗</a> — e se quiser, toque em <strong>Acompanhar preço</strong> nas indicações que eu te aviso quando cair.`;
  if(segundo)html+=`<br><br>Outra opção boa: <strong>${esc(segundo.nome)}</strong>, ${formatPrice(custoMes(segundo))} por mês na ${esc(segundo.loja)}.`;
  addMsg("luma",html);
}
document.getElementById("form-luma").addEventListener("submit",e=>{
  e.preventDefault();
  const input=e.target.querySelector("input[name=pergunta]");
  const q=input.value.trim();
  if(!q)return;
  input.value="";
  responderLuma(q);
});

montarMarca();
setAuthMode("signup");
show("inicio");

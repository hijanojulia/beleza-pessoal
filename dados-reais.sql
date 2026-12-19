-- Beleza Pessoal, produtos reais da Júlia, preços coletados em 19/12/2026
INSERT INTO workspace.beleza_pessoal.produtos VALUES
('lola01','Kit Lola Ondulados shampoo, condicionador e creme texturizador','Lola Cosmetics','cabelo','frizz',1500,4,4.6,true),
('darrow01','Sabonete Darrow Actine antiacne 70g','Darrow','skincare','acne',70,2,4.7,false),
('cicaplast01','Cicaplast Baume B5+ 40ml','La Roche-Posay','skincare','ressecamento',40,2,4.9,false),
('principia01','Protetor Solar Principia PS-01 FPS 60 antioleosidade 40ml','Principia','skincare','oleosidade',40,1.5,4.8,false);

INSERT INTO workspace.beleza_pessoal.precos VALUES
('lola01','Pague Menos',109.90,current_date()),
('darrow01','Drogarias Pacheco',29.59,current_date()),
('cicaplast01','Pague Menos',78.99,current_date()),
('principia01','Farmácias Nissei',49.90,current_date());

CREATE OR REPLACE VIEW workspace.beleza_pessoal.recomendacoes AS
SELECT p.produto_id,p.nome,p.marca,p.categoria,p.indicacao,p.avaliacao,
 pr.loja,pr.preco AS preco_atual,
 ROUND(pr.preco/p.duracao_meses,2) AS custo_por_mes,
 ROUND(p.avaliacao*10-(pr.preco/p.duracao_meses)/5,1) AS score_custo_beneficio
FROM workspace.beleza_pessoal.produtos p
JOIN workspace.beleza_pessoal.precos pr ON pr.produto_id=p.produto_id
WHERE pr.data_coleta=(SELECT MAX(data_coleta) FROM workspace.beleza_pessoal.precos);

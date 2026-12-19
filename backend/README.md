# Backend da Lumma

Eu fiz este backend para deixar a Lumma mais inteligente sem expor minha chave da Gemini no site.

O site continua público no GitHub Pages. Quando eu publicar este Cloudflare Worker, o navegador vai chamar o Worker, e só o Worker vai chamar a Gemini usando meu segredo `GEMINI_API_KEY`.

## O que eu construí aqui

- `POST /rotina`: eu envio perfil e produtos, e a Lumma monta uma rotina de skincare de manhã e noite.
- `POST /chat`: eu envio pergunta, perfil, produtos e acompanhamentos, e a Lumma responde usando somente esses dados.
- Eu limito o CORS para `https://hijanojulia.github.io`, que é onde meu site fica.
- Eu coloquei um limite básico de pedidos por IP para o teste não virar bagunça.
- Eu mando a Lumma citar preço, loja e link somente como foram fornecidos, sem inventar resenha, avaliação, ingrediente ou resultado.
- Eu deixo claro que a Lumma não substitui dermatologista.

## Como eu publico quando eu tiver minha chave

Eu ainda não coloquei nenhuma chave real neste repositório. Quando eu criar minha chave gratuita no Google AI Studio, eu faço assim na minha máquina:

```bash
cd backend
npx wrangler login
npx wrangler secret put GEMINI_API_KEY
npx wrangler deploy
```

Quando o Wrangler pedir o valor do segredo, eu colo a chave no terminal. Eu não coloco a chave em `wrangler.toml`, `worker.js`, `app.js`, README ou qualquer arquivo do GitHub.

Depois do deploy, eu pego a URL que o Cloudflare mostrar e coloco essa URL em `LUMMA_API_URL`, no começo do `app.js` do site. Enquanto `LUMMA_API_URL` estiver vazio, minha seção **Minha rotina** usa a rotina local que eu montei com perfil e produtos, para minhas amigas já conseguirem testar.

## Segurança do jeito que eu penso

- Minha chave fica só como segredo do Cloudflare Worker.
- Eu não envio senha nem e-mail para a Gemini. Eu envio somente perfil de beleza, produtos e acompanhamentos necessários para responder.
- CORS não é login. Ele só diz quais sites o navegador pode deixar chamar meu backend. Antes de abrir para muita gente, eu quero adicionar uma proteção mais forte, como autenticação, Turnstile ou limite durável.
- Meu limite atual fica na memória do Worker. Ele é básico e serve para teste pequeno, não para escala.
- No plano gratuito da Gemini, eu preciso conferir as condições atuais do Google sobre uso do conteúdo enviado. Por isso eu envio o mínimo necessário e nunca mando senha ou dado sensível.

## Modelo

Eu deixei o modelo em `GEMINI_MODEL`, dentro de `wrangler.toml`, começando com `gemini-2.5-flash`. Se o Google mudar os modelos gratuitos, eu troco essa variável sem reescrever o Worker.

# Backend da Lumma

Eu fiz este backend para deixar a Lumma mais inteligente sem expor minha chave da Gemini no site.

O site continua público no GitHub Pages. Eu publiquei este Cloudflare Worker em 19/12/2026: o navegador chama o Worker, e só o Worker chama a Gemini usando meu segredo `GEMINI_API_KEY`.

## O que eu construí aqui

- `POST /rotina`: eu envio perfil e produtos, e a Lumma monta uma rotina de skincare de manhã e noite.
- `POST /chat`: eu envio pergunta, perfil, produtos e acompanhamentos, e a Lumma responde usando somente esses dados.
- Eu limito o CORS para `https://hijanojulia.github.io`, que é onde meu site fica.
- Eu coloquei um limite básico de pedidos por IP para o teste não virar bagunça.
- Eu mando a Lumma citar preço, loja e link somente como foram fornecidos, sem inventar resenha, avaliação, ingrediente ou resultado.
- Eu deixo claro que a Lumma não substitui dermatologista.

## Como eu publiquei

Eu não coloquei nenhuma chave real neste repositório. Eu criei minha chave gratuita no Google AI Studio e publiquei assim:

```bash
cd backend
npx wrangler login
npx wrangler secret put GEMINI_API_KEY
npx wrangler deploy
```

Quando o Wrangler pediu o valor do segredo, eu colei a chave no terminal. Eu não coloco a chave em `wrangler.toml`, `worker.js`, `app.js`, README ou qualquer arquivo do GitHub.

Depois do deploy, eu peguei a URL que o Cloudflare mostrou e coloquei essa URL em `LUMMA_API_URL`, no começo do `app.js` do site. Se a inteligência demorar mais de 90 segundos, minha seção **Minha rotina** mostra a rotina local de reserva que eu montei com perfil e produtos, para ninguém ficar travado esperando.

## Segurança do jeito que eu penso

- Minha chave fica só como segredo do Cloudflare Worker.
- Eu não envio senha nem e-mail para a Gemini. Eu envio somente perfil de beleza, produtos e acompanhamentos necessários para responder.
- CORS não é login. Ele só diz quais sites o navegador pode deixar chamar meu backend. Antes de abrir para muita gente, eu quero adicionar uma proteção mais forte, como autenticação, Turnstile ou limite durável.
- Meu limite atual fica na memória do Worker. Ele é básico e serve para teste pequeno, não para escala.
- No plano gratuito da Gemini, eu preciso conferir as condições atuais do Google sobre uso do conteúdo enviado. Por isso eu envio o mínimo necessário e nunca mando senha ou dado sensível.

## Modelo

Eu deixei o modelo em `GEMINI_MODEL`, dentro de `wrangler.toml`, como `gemini-flash-latest`. Se o Google mudar os modelos gratuitos, eu troco essa variável sem reescrever o Worker. Em 20/12/2026 eu ajustei as respostas para ficarem mais curtas e rápidas, com no máximo 3 passos de manhã e 3 à noite.

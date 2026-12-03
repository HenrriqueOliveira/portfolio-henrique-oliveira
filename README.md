# Portfólio — Luiz Henrique Silva Horta de Oliveira

Experiência **Silver Futuristic** em React, TypeScript, Tailwind CSS, Three.js, React Three Fiber e GSAP ScrollTrigger — otimizada para máquinas com 8 GB de RAM.

- **LinkedIn:** https://www.linkedin.com/in/henrique-oliveira-041483207/
- **GitHub:** https://github.com/HenrriqueOliveira
- **Currículo PDF:** `public/curriculo-henrique-oliveira.pdf`

## Destaques Técnicos
- **Favicon personalizado (`HO`) + Open Graph / Twitter Card** (`public/og-preview.png`) + Schema JSON-LD (`Person`).
- **Bilíngue (PT-BR / EN)** com alternância instantânea na Intro e na Navbar.
- **ScrollSpy + Barra de Progresso** no topo, **Selo de Disponibilidade** e atalho rápido para download do **CV (PDF)**.
- **Deep Linking por projeto**: compartilhe links diretos como `#projeto=runflow-lumina-health` pelo botão *Copiar Link* no modal.
- **Contato sem atrito**: envio real de formulário via FormSubmit (ou Web3Forms configurando `VITE_WEB3FORMS_ACCESS_KEY`) com fallback automático `mailto:` + botão direto de **WhatsApp**.
- **Vercel Web Analytics** (`@vercel/analytics`) com eventos para cliques no CV, WhatsApp, projetos e envio de formulário.
- **Imagens otimizadas em WebP** em `public/projects/` e `public/demos/projeto-apple/img/`.

## Rodar localmente

Use Node.js v20+ ou v22+:

```bash
npm install
npm run dev
```

## Formulário de Contato (Opcional: Web3Forms)

O formulário já envia diretamente via **FormSubmit** (na primeira mensagem recebida, basta clicar no link de ativação enviado para `henriqueoliveira312@gmail.com`). Se preferir usar **Web3Forms**, defina a variável de ambiente no painel da Vercel ou em `.env`:

```env
VITE_WEB3FORMS_ACCESS_KEY=sua_chave_aqui
```

## Publicação Online (Deploy Gratuito)

O projeto já está configurado para **Vercel** (`vercel.json`), **Netlify** (`netlify.toml`) e **Firebase Hosting** (`firebase.json`).

### 1. Subir para o GitHub
```bash
git init
git add .
git commit -m "feat: portfólio Silver Futuristic 3D - Henrique Oliveira"
git branch -M main
git remote add origin https://github.com/HenrriqueOliveira/portfolio-henrique-oliveira.git
git push -u origin main
```

### 2. Deploy na Vercel (recomendado — ativa Vercel Analytics automaticamente)
1. Acesse https://vercel.com e faça login com seu GitHub (`HenrriqueOliveira`).
2. Clique em **Add New Project** → selecione `portfolio-henrique-oliveira` → clique em **Deploy**.
3. No painel do projeto na Vercel, abra a aba **Analytics** e clique em **Enable** para visualizar visitas e eventos em tempo real.
4. Ou via CLI: `npx vercel --prod`.

### 3. Deploy na Netlify (alternativa gratuita)
- Arraste a pasta `dist/` em https://app.netlify.com/drop ou conecte o repositório GitHub (`netlify.toml` já configurado).

### 4. Deploy no Firebase Hosting (alternativa gratuita)
```bash
npm run build
npx firebase-tools deploy --only hosting
```

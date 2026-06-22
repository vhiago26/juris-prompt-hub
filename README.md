# JurisPrompt Hub v4.1

Plataforma privada para consulta, montagem, auditoria e governanca de prompts juridicos a partir de `data/library.v4.json`.

## Escopo

- React/Vite/TypeScript em `apps/web`.
- Micro API Express/TypeScript em `apps/api`.
- Nucleo compartilhado em `packages/core`.
- Persistencia apenas em arquivos JSON/Markdown sob `data/`.
- Cloudflare Access como protecao externa.

Nao ha banco de dados, login proprio, PJe, WhatsApp, Google Drive, n8n, API de IA, upload de autos reais ou historico de uso.

## Fonte oficial

- Biblioteca inicial: `data/library.v4.json`
- Copia operacional: `data/library.json`
- Checksum esperado da base v4: `2d02da24de497bb547848c1f41cc774fd2bca3f8570c90b219f5ea1acc141be5`
- Conteudo esperado: 26 capitulos e 228 blocos.

## Rodar localmente

```bash
npm install
npm run dev
```

Com Node portatil neste workspace Windows:

```powershell
$env:Path = "$(Resolve-Path .\.tools\node);$env:Path"
.\.tools\node\npm.cmd install
.\.tools\node\npm.cmd run dev
```

Servicos locais:

- Web: `http://localhost:5173`
- API: `http://localhost:4174/api/health`

## Validacao

```bash
npm run lint
npm test
npm run build
docker compose config
```

## Deploy Docker/VPS

```bash
git clone <repo> juris-prompt-hub
cd juris-prompt-hub
cp .env.example .env
# edite ADMIN_WRITE_TOKEN obrigatoriamente e demais variaveis
mkdir -p data/drafts data/imports data/snapshots
cp data/library.v4.json data/library.json
docker compose up -d --build
```

No proxy reverso, aponte o dominio para o servico `web` na porta `80` ou para `localhost:8080` se publicar a porta do Compose.

## Administracao

Rotas de escrita da API exigem `ADMIN_WRITE_TOKEN` em producao. Envie o token pelo header `x-admin-token` ou `Authorization: Bearer <token>`. Sem esse token configurado, a API falha fechada para escrita em producao. A interface `/admin` permite salvar rascunho, comparar texto antigo/novo, descartar rascunho, criar snapshot e importar JSON validado.

## Seguranca

A tela `Auditar minuta` opera em memoria do navegador. O conteudo colado nao e enviado para a API e nao e salvo em `localStorage`. `localStorage` e usado somente para tema, favoritos e checklists. Importacoes JSON invalidas retornam erro de schema sem gravar arquivo em `data/imports`.

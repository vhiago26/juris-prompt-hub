# JurisPrompt Hub v4.1

> Documentação operacional para desenvolvimento via Codex.
> Base editorial: `Sistema_Prompts_Juridicos_Operacional_v4_Estrutura_Revisada.json`.
> Data de consolidação: 2026-06-22.


## 1. Objetivo

Publicar o JurisPrompt Hub v4.1 em VPS com Docker, protegido por Cloudflare Access e exposto por subdomínio.

Subdomínio planejado:

```text
jurisprompt.seudominio.com.br
```

## 2. Pré-requisitos

- VPS Ubuntu com Docker e Docker Compose.
- Cloudflare gerenciando DNS.
- Nginx Proxy Manager ou proxy reverso equivalente.
- Cloudflare Access configurável.
- Repositório `juris-prompt-hub` na VPS.

## 3. Variáveis de ambiente sugeridas

```env
NODE_ENV=production
APP_NAME=JurisPrompt Hub
DATA_DIR=/data
ADMIN_EMAIL=seu-email-autorizado@example.com
ADMIN_WRITE_TOKEN=trocar-por-token-forte
```

## 4. Docker Compose esperado

O Codex deve criar `docker-compose.yml` com serviços:

- `api`;
- `web`;
- volume persistente `jurisprompt_data` ou bind mount `./data:/data`.

## 5. Fluxo de deploy

```bash
git clone <repo> juris-prompt-hub
cd juris-prompt-hub
cp .env.example .env
# editar .env e definir ADMIN_WRITE_TOKEN obrigatoriamente
mkdir -p data/drafts data/imports data/snapshots
cp data/library.v4.json data/library.json
docker compose up -d --build
```

## 6. Nginx Proxy Manager

Configurar proxy host:

```text
Domain: jurisprompt.seudominio.com.br
Forward Hostname/IP: IP interno ou nome do container web
Forward Port: 80
SSL: ativo
Force SSL: ativo
```

Headers recomendados em configuração avançada:

```nginx
add_header X-Robots-Tag "noindex, nofollow, noarchive" always;
add_header X-Frame-Options "DENY" always;
add_header X-Content-Type-Options "nosniff" always;
add_header Referrer-Policy "same-origin" always;
add_header Permissions-Policy "camera=(), microphone=(), geolocation=()" always;
```

## 7. Cloudflare Access

Criar aplicação protegida para:

```text
https://jurisprompt.seudominio.com.br
```

Política:

- permitir Victor;
- permitir equipe como leitores;
- bloquear público geral.

## 8. Checklist pós-deploy

- [ ] DNS aponta corretamente.
- [ ] HTTPS ativo.
- [ ] Cloudflare Access exige autenticação.
- [ ] App carrega dashboard.
- [ ] API `/api/health` responde.
- [ ] Biblioteca carrega 26 capítulos.
- [ ] Biblioteca carrega 228 blocos.
- [ ] Busca funciona.
- [ ] Montador copia Capítulo 0 + bloco.
- [ ] Exportação Markdown funciona.
- [ ] Tela de auditoria não salva conteúdo.
- [ ] Admin edita rascunho.
- [ ] Aprovação substitui bloco corretamente.
- [ ] Snapshot manual gera JSON + MD.
- [ ] Importação rejeita JSON inválido.
- [ ] Headers de segurança ativos.
- [ ] Página não indexável.

## 9. Backup mínimo

Backup recomendado:

```bash
tar -czf jurisprompt_data_$(date +%Y%m%d_%H%M%S).tar.gz data/
```

Executar manualmente antes de alterações relevantes.


## 10. Implementacao v4.1 neste repositorio

Arquivos de deploy criados:

```text
Dockerfile.api
Dockerfile.web
docker-compose.yml
.env.example
apps/web/nginx.conf
```

Fluxo real:

```bash
cp .env.example .env
mkdir -p data/drafts data/imports data/snapshots
cp data/library.v4.json data/library.json
docker compose up -d --build
```

O container `web` serve o build React por Nginx e encaminha `/api/*` para `api:4174`. O container `api` usa `DATA_DIR=/data` e o volume `./data:/data`.

Rotas de escrita exigem `ADMIN_WRITE_TOKEN` em producao. Envie o token por `x-admin-token` ou `Authorization: Bearer <token>`. Se `ADMIN_WRITE_TOKEN` estiver ausente em producao, a API rejeita escrita em vez de liberar alteracoes.

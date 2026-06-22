# JurisPrompt Hub v4.1

> Documentação operacional para desenvolvimento via Codex.
> Base editorial: `Sistema_Prompts_Juridicos_Operacional_v4_Estrutura_Revisada.json`.
> Data de consolidação: 2026-06-22.


## 1. Arquitetura geral

A v4.1 deve usar arquitetura simples de aplicação web privada:

```text
React/Vite/TypeScript  <-->  Micro API Node/Express/TypeScript  <-->  Arquivos JSON/MD em /data
```

Não há banco de dados. Não há login próprio. A proteção externa é feita pelo Cloudflare Access.

## 2. Estrutura de repositório

```text
juris-prompt-hub/
├── apps/
│   ├── web/
│   │   ├── src/
│   │   ├── public/
│   │   ├── package.json
│   │   └── vite.config.ts
│   └── api/
│       ├── src/
│       ├── package.json
│       └── tsconfig.json
├── data/
│   ├── library.json
│   ├── drafts/
│   ├── imports/
│   └── snapshots/
├── docs/
├── docker-compose.yml
├── Dockerfile.web
├── Dockerfile.api
├── README.md
└── AGENTS.md
```

## 3. Frontend

Stack:

- React;
- Vite;
- TypeScript;
- CSS modules ou Tailwind, a critério do Codex;
- estado local leve;
- `localStorage` apenas para tema, favoritos e checklists.

Páginas principais:

- `/` dashboard;
- `/library` biblioteca;
- `/chapter/:id` capítulo;
- `/builder` montador;
- `/audit` auditar minuta;
- `/admin` editor admin;
- `/settings/about` informações técnicas.

## 4. Micro API

A micro API deve ser mínima, sem regra de negócio complexa.

Responsabilidades:

- servir `library.json`;
- validar schema;
- salvar rascunhos;
- aprovar rascunhos;
- criar snapshots;
- importar JSON validado;
- exportar Markdown se necessário;
- calcular checksum.

### Endpoints sugeridos

| Método | Rota | Finalidade |
|---|---|---|
| GET | `/api/health` | Saúde da API |
| GET | `/api/library` | Retorna biblioteca atual |
| GET | `/api/library/checksum` | Retorna SHA-256 do JSON atual |
| POST | `/api/validate` | Valida JSON enviado contra schema |
| POST | `/api/drafts` | Salva rascunho de bloco/metadados |
| GET | `/api/drafts` | Lista rascunhos |
| GET | `/api/drafts/:id` | Lê rascunho |
| POST | `/api/drafts/:id/approve` | Aprova rascunho e altera `library.json` |
| DELETE | `/api/drafts/:id` | Descarta rascunho |
| POST | `/api/snapshots` | Cria snapshot manual |
| GET | `/api/snapshots` | Lista snapshots |
| POST | `/api/imports` | Importa JSON validado |

## 5. Controle de permissão

Cloudflare Access protege o app. A v4.1 não implementa login próprio.

Como apenas Victor edita, a micro API deve usar variável de ambiente simples para modo admin, por exemplo:

```env
ADMIN_EMAIL=victor@example.com
```

Se o Cloudflare Access repassar header de usuário autenticado, a API poderá verificar o header. Caso isso complique, o admin pode ser protegido por token interno simples no ambiente da VPS, mas sem login completo.

Implementação mínima aceita:

- `/admin` visível no menu;
- ações de escrita exigem header/token admin configurado;
- equipe consegue acessar apenas leitura.

## 6. Dados

Arquivos principais:

```text
/data/library.json
/data/drafts/*.json
/data/imports/*.json
/data/snapshots/<timestamp>/library.json
/data/snapshots/<timestamp>/snapshot_report.md
```

## 7. Deploy

Docker Compose deve subir:

- `web`: app React buildado e servido por Nginx;
- `api`: Node/Express;
- volume `/data` persistente.

Nginx Proxy Manager/Cloudflare gerenciam domínio, HTTPS e Access.

## 8. Segurança por desenho

- Sem upload de autos.
- Sem integração de IA.
- Sem banco.
- Sem histórico.
- Sem conteúdo de auditoria salvo.
- JSON validado por schema.
- Snapshots manuais.
- Cloudflare Access.
- Headers de segurança.
- `noindex`.


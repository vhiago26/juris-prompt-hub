# JurisPrompt Hub v4.1

> Documentação operacional para desenvolvimento via Codex.
> Base editorial: `Sistema_Prompts_Juridicos_Operacional_v4_Estrutura_Revisada.json`.
> Data de consolidação: 2026-06-22.


## 1. Instrução geral aos agentes Codex

Este projeto deve ser implementado com disciplina de escopo. A v4.1 é uma plataforma privada de biblioteca, montagem e auditoria de prompts jurídicos. Não implementar integrações externas, banco de dados, login próprio, upload de autos ou API de IA.

## 2. Agentes sugeridos

### 2.1. Agente Arquiteto

Responsável por:

- manter coerência entre PRD, SPEC e implementação;
- definir estrutura de pastas;
- garantir separação web/api/data/docs;
- revisar escopo proibido.

### 2.2. Agente Dados/Schema

Responsável por:

- criar tipos TypeScript;
- criar schema de validação;
- validar `data/library.json`;
- garantir contagem de capítulos/blocos;
- implementar checksum.

### 2.3. Agente Frontend

Responsável por:

- dashboard;
- biblioteca;
- página de capítulo;
- busca;
- sidebar;
- abas operacionais/editoriais;
- tema claro/escuro;
- command palette.

### 2.4. Agente Builder

Responsável por:

- montador Capítulo 0 + bloco;
- modo mínimo;
- modo seguro externo;
- exportação Markdown;
- copiar para clipboard.

### 2.5. Agente Auditoria

Responsável por:

- tela Auditar Minuta;
- aviso de não armazenamento;
- geração de prompt final;
- testes para não persistência.

### 2.6. Agente Admin/API

Responsável por:

- micro API;
- editor de bloco;
- editor de metadados;
- rascunhos;
- comparação antigo/novo;
- aprovação;
- importação validada;
- snapshots manuais.

### 2.7. Agente Segurança

Responsável por:

- garantir ausência de upload de autos;
- garantir ausência de histórico;
- revisar localStorage;
- headers;
- Cloudflare Access no deploy;
- noindex;
- logs sem payload sensível.

### 2.8. Agente QA/Testes

Responsável por:

- testes de schema;
- testes de UI;
- testes do builder;
- testes de edição;
- testes de snapshot;
- testes de exportação;
- testes de build/lint.

### 2.9. Agente Documentação

Responsável por:

- README;
- DEPLOY_VPS;
- SECURITY;
- checklist pós-deploy;
- instruções de operação.

## 3. Regras de trabalho

- Fazer commits por marcos.
- Não ampliar escopo sem autorização expressa.
- Não implementar funcionalidades proibidas.
- Antes de finalizar, rodar testes, lint e build.
- Validar que a biblioteca tem 26 capítulos e 228 blocos.
- Preservar JSON v4 como fonte de verdade.
- Não reescrever juridicamente os prompts.

## 4. Definition of Done

O projeto só estará concluído quando:

- app roda local;
- app roda em Docker;
- biblioteca carrega corretamente;
- testes passam;
- lint passa;
- build passa;
- documentação está completa;
- não há recursos proibidos implementados;
- deploy VPS está documentado.


## 5. Superficie implementada

- `packages/core`: tipos, schema, busca, builder, modo minimo, modo seguro externo, exportacao Markdown, rascunhos, importacao e snapshots.
- `apps/api`: Express com leitura da biblioteca, checksum, validacao, rascunhos, aprovacao, importacao e snapshot.
- `apps/web`: dashboard, biblioteca, pagina de capitulo, montador, auditoria, admin, tema claro/escuro e command palette.
- `data/library.json`: copia operacional da biblioteca v4 oficial.

Comandos de validacao esperados:

```bash
npm run lint
npm test
npm run build
docker compose config
```

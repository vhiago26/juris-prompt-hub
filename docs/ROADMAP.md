# JurisPrompt Hub v4.1

> Documentação operacional para desenvolvimento via Codex.
> Base editorial: `Sistema_Prompts_Juridicos_Operacional_v4_Estrutura_Revisada.json`.
> Data de consolidação: 2026-06-22.


## Estratégia

A v4.1 será implementada em **fase única completa**, com commits por marcos. O objetivo é acelerar sem perder controle.

## Marco 0 — Fundação

- Criar repositório `juris-prompt-hub`.
- Criar monorepo `apps/web` e `apps/api`.
- Configurar TypeScript, lint, testes e build.
- Inserir `data/library.json` a partir do JSON v4.
- Criar schema de validação.

Commit sugerido:

```text
chore: criar fundacao do juris prompt hub
```

## Marco 1 — Leitura da biblioteca

- API `GET /api/library`.
- API checksum.
- Frontend carrega biblioteca.
- Dashboard com métricas.
- Testes de contagem: 26 capítulos e 228 blocos.

Commit sugerido:

```text
feat: carregar biblioteca v4 e dashboard inicial
```

## Marco 2 — Navegação e busca

- Sidebar por módulos.
- Visões por módulos, capítulos e tipo de ato.
- Busca por título, módulo e tag.
- Página de capítulo.
- Separação entre blocos operacionais e `analysis`.

Commit sugerido:

```text
feat: implementar biblioteca navegavel e busca
```

## Marco 3 — Uso operacional

- Copiar bloco.
- Exportar capítulo/bloco em Markdown.
- Checklists marcáveis.
- Favoritos simples.
- Montador Capítulo 0 + bloco escolhido.
- Modo mínimo derivado do compacto.
- Modo seguro externo por regra.

Commit sugerido:

```text
feat: implementar montador e modos operacionais
```

## Marco 4 — Auditoria de minuta

- Tela `/audit`.
- Campo em memória para minuta.
- Seleção de prompt de auditoria.
- Geração de prompt final.
- Avisos de não armazenamento.
- Teste garantindo que o conteúdo não é persistido.

Commit sugerido:

```text
feat: criar tela de auditoria de minuta
```

## Marco 5 — Admin editorial

- Tela `/admin`.
- Editor de bloco.
- Editor de metadados do capítulo.
- Salvar rascunho.
- Comparar antigo vs novo.
- Aprovar alteração direta.
- Descartar rascunho.

Commit sugerido:

```text
feat: implementar editor admin com rascunhos
```

## Marco 6 — Importação e snapshots

- Importar JSON.
- Validar schema.
- Comparar versão atual/importada de forma simples.
- Criar snapshot manual: JSON + relatório MD.
- Listar snapshots.

Commit sugerido:

```text
feat: adicionar importacao validada e snapshots
```

## Marco 7 — Design premium

- Tema claro/escuro.
- Cards e badges de risco.
- Painéis estilo Notion/Obsidian.
- Command palette `Ctrl+K`.
- Responsividade.

Commit sugerido:

```text
feat: polir interface premium e command palette
```

## Marco 8 — Docker e documentação

- Dockerfile web.
- Dockerfile api.
- Docker Compose.
- README.
- DEPLOY_VPS.
- Checklist pós-deploy.

Commit sugerido:

```text
docs: adicionar deploy docker e documentacao operacional
```

## v4.2 — Possíveis evoluções futuras

Somente depois da v4.1 estável:

- perfis institucionais/variáveis;
- roles mais finas;
- histórico opcional sem conteúdo sensível;
- banco de dados;
- integração com IA;
- upload controlado de documentos;
- editor colaborativo;
- versionamento avançado;
- automações externas.


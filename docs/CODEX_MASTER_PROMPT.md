# JurisPrompt Hub v4.1

> Documentação operacional para desenvolvimento via Codex.
> Base editorial: `Sistema_Prompts_Juridicos_Operacional_v4_Estrutura_Revisada.json`.
> Data de consolidação: 2026-06-22.


# Prompt mestre para Codex — JurisPrompt Hub v4.1

Você é o Codex trabalhando no projeto `juris-prompt-hub`.

## Missão

Construir o **JurisPrompt Hub v4.1**, uma plataforma privada de biblioteca, montagem e auditoria de prompts jurídicos, baseada no arquivo `data/library.v4.json`, com interface premium, React/Vite/TypeScript, micro API de arquivos, Docker e documentação completa.

## Fonte de verdade

Use como base o arquivo:

```text
data/library.v4.json
```

Checksum esperado:

```text
2d02da24de497bb547848c1f41cc774fd2bca3f8570c90b219f5ea1acc141be5
```

A biblioteca deve conter:

- 26 capítulos;
- 228 blocos;
- tipos de bloco: analysis, full, compact, checklist, command.

Não reescreva juridicamente os prompts nesta fase. O objetivo é criar a plataforma ao redor da biblioteca, não revisar conteúdo jurídico.

## Escopo obrigatório

Implemente:

1. Monorepo com `apps/web`, `apps/api`, `data`, `docs`.
2. Frontend React + Vite + TypeScript.
3. Micro API Node/Express + TypeScript ou alternativa mais simples justificada, preferencialmente mantendo TypeScript.
4. Persistência em arquivos JSON/MD, sem banco de dados.
5. Dashboard híbrido com busca central, cards e módulos recentes.
6. Biblioteca com três visões: módulos, capítulos e tipo de ato.
7. Busca por título, módulo e tag.
8. Página de capítulo com abas:
   - operacional: full, compact, command, checklist;
   - editorial: analysis.
9. Montador simples: Capítulo 0 + bloco escolhido.
10. Modo mínimo derivado do compact.
11. Modo seguro externo derivado por regra.
12. Checklists interativos marcáveis com estado local.
13. Favoritos simples com estado local.
14. Tela `Auditar minuta`, sem salvar conteúdo colado.
15. Editor admin para bloco individual e metadados do capítulo.
16. Rascunho, comparação antigo/novo e aprovação direta.
17. Snapshot manual: JSON + relatório Markdown com data, versão e checksum.
18. Importação de JSON apenas se passar no schema.
19. Exportação Markdown de capítulo, bloco e prompt montado.
20. Tema claro/escuro.
21. Command palette `Ctrl+K`.
22. Docker Compose.
23. README, DEPLOY, SECURITY e documentação operacional.
24. Testes de schema, UI, builder, edição, snapshot e exportação.

## Fora de escopo absoluto

Não implemente:

- login próprio;
- banco de dados;
- integração com PJe;
- integração com WhatsApp;
- integração com Google Drive;
- integração com n8n;
- integração com API de IA;
- upload de autos/processos reais;
- histórico de uso;
- armazenamento de prompts montados com dados reais;
- armazenamento de conteúdo colado na tela de auditoria.

## Política editorial obrigatória

Respeite a política presente no JSON v4:

- fonte de verdade em JSON;
- revisão humana obrigatória;
- não inserir automaticamente nome de magistrado;
- minimizar dados sensíveis;
- jurisprudência somente se fornecida, localizada ou pesquisada expressamente.

## Regras de segurança

- A tela de auditoria deve operar apenas em memória do navegador.
- Não envie a minuta colada para a API.
- Não salve minuta em localStorage.
- Não registre conteúdo de payload em logs.
- Use localStorage apenas para tema, favoritos e checklists.
- Prepare headers de segurança no deploy.
- Documente Cloudflare Access como proteção externa.

## Marcos de implementação

Faça a fase única completa, mas com commits por marcos:

1. Fundação do monorepo.
2. Leitura da biblioteca e dashboard.
3. Navegação e busca.
4. Montador e modos operacionais.
5. Tela de auditoria.
6. Admin editorial.
7. Importação e snapshots.
8. Design premium.
9. Docker e documentação.

## Validação obrigatória

Antes de finalizar, execute:

```bash
npm install
npm run lint
npm test
npm run build
docker compose config
```

Se houver scripts diferentes, documente os comandos reais.

Garanta por teste que:

- o JSON é válido;
- há 26 capítulos;
- há 228 blocos;
- Capítulo 0 existe;
- blocos `analysis` aparecem apenas na aba editorial;
- montador inclui Capítulo 0 + bloco escolhido;
- tela de auditoria não persiste conteúdo;
- snapshot manual gera JSON + relatório MD;
- importação rejeita JSON inválido;
- exportação Markdown funciona.

## Entrega final esperada

Ao concluir, reporte:

- arquivos criados/alterados;
- comandos executados;
- resultado dos testes;
- resultado do build;
- instruções para rodar local;
- instruções para deploy VPS;
- pendências conhecidas;
- confirmação de que recursos proibidos não foram implementados.


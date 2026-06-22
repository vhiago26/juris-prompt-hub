# JurisPrompt Hub v4.1

> Documentação operacional para desenvolvimento via Codex.
> Base editorial: `Sistema_Prompts_Juridicos_Operacional_v4_Estrutura_Revisada.json`.
> Data de consolidação: 2026-06-22.


## 1. Decisões consolidadas do produto

| Eixo | Decisão |
|---|---|
| Nome do repositório | `juris-prompt-hub` |
| Nome exibido | JurisPrompt Hub |
| Subtítulo | Biblioteca, montagem e auditoria de prompts jurídicos |
| Subdomínio sugerido | `jurisprompt.seudominio.com.br` |
| Usuários iniciais | Victor + equipe do gabinete |
| Permissões | Apenas Victor edita; equipe consulta |
| Proteção externa | Cloudflare Access |
| Stack | React/Vite/TypeScript + micro API de arquivos |
| Persistência | JSON editável no servidor, sem banco de dados |
| Visual | Dashboard premium com cards, sidebar, painéis, claro/escuro e command palette `Ctrl+K` |
| Editor admin | Visível no menu, bloqueado para equipe |
| Auditoria de minuta | Tela própria; campo para colar minuta e gerar prompt final para IA externa, sem salvar conteúdo |
| Exportação | Capítulo inteiro, bloco individual e prompt montado em Markdown |
| Snapshot manual | JSON + relatório Markdown com data, versão e checksum |
| Primeira entrega | Fase única completa, com commits por marcos |

## 2. Decisões funcionais

| Funcionalidade | Decisão |
|---|---|
| Página inicial | Dashboard híbrido: busca central + cards + módulos recentes |
| Organização da biblioteca | Três visões: módulos, capítulos e tipo de ato |
| Blocos `analysis` | Aba própria: “Notas técnicas/editoriais” |
| Montador | Combina Capítulo 0 + bloco escolhido |
| Modos | Completo, compacto, mínimo, seguro externo e auditoria |
| Modo mínimo | Derivado pelo app a partir do bloco `compact` |
| Modo seguro externo | Derivado por regra, removendo referências internas |
| Variáveis institucionais | Sem painel de configuração na v4.1; preservar placeholders |
| Checklists | Interativos marcáveis; estado local do navegador |
| Histórico | Não registrar histórico |
| Favoritos | Favoritos simples; estado local do navegador |
| Busca | Título, módulo e tag |
| Importação | Aceitar somente JSON compatível com schema; comparação simples com versão atual |
| Testes | Schema, UI, builder, edição, snapshots e exportação |

## 3. Fora de escopo na v4.1

É expressamente proibido implementar nesta versão:

- login próprio;
- banco de dados;
- integração com PJe;
- integração com WhatsApp;
- integração com Google Drive;
- integração com n8n;
- integração com API de IA;
- upload de autos/processos reais;
- armazenamento de histórico de uso;
- armazenamento de prompts montados com dados reais;
- processamento de documentos processuais reais.

## 4. Fonte de verdade

| Item | Valor |
|---|---|
| Arquivo-base | `data/library.v4.json` |
| Versão editorial | 4.0 |
| Produto editorial | Sistema de Prompts Jurídicos Operacional — Estrutura Revisada v4 |
| GeneratedAt | 2026-06-21T23:51:28 |
| SHA-256 | `2d02da24de497bb547848c1f41cc774fd2bca3f8570c90b219f5ea1acc141be5` |
| Capítulos | 26 |
| Blocos | 228 |


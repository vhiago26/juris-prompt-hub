# JurisPrompt Hub v4.1

> Documentação operacional para desenvolvimento via Codex.
> Base editorial: `Sistema_Prompts_Juridicos_Operacional_v4_Estrutura_Revisada.json`.
> Data de consolidação: 2026-06-22.


## 1. Visão do produto

O **JurisPrompt Hub v4.1** é uma plataforma privada para consulta, montagem, auditoria e governança de prompts jurídicos, hospedada em VPS, protegida por Cloudflare Access e alimentada por uma biblioteca editorial em JSON.

A aplicação não analisa autos, não processa PDFs, não chama APIs de IA e não armazena dados reais de processos. Seu papel é organizar prompts jurídicos auditáveis, permitir montagem segura de comandos para IAs externas e dar ao gabinete uma interface operacional superior ao arquivo HTML estático anterior.

## 2. Problema

A biblioteca v4 possui alto valor operacional, mas precisa de uma interface profissional, segura e governável. O uso direto de JSON/HTML dificulta busca, edição controlada, comparação, exportação, snapshots e uso por equipe.

## 3. Objetivos

1. Transformar a biblioteca v4 em uma aplicação privada, moderna e navegável.
2. Preservar o JSON v4 como fonte editorial principal.
3. Permitir consulta por módulos, capítulos e tipos de ato.
4. Permitir busca por título, módulo e tag.
5. Separar blocos operacionais de notas técnicas/editoriais.
6. Criar montador simples: Capítulo 0 + bloco selecionado.
7. Criar modo mínimo derivado do compacto.
8. Criar modo seguro externo derivado por regra.
9. Criar tela de auditoria de minuta sem salvar conteúdo colado.
10. Permitir edição admin de blocos e metadados de capítulo.
11. Permitir snapshot manual com JSON e relatório Markdown.
12. Preparar deploy por Docker na VPS.
13. Gerar documentação completa para manutenção por Codex.

## 4. Não objetivos

A v4.1 não deve:

- implementar login próprio;
- usar banco de dados;
- integrar PJe, WhatsApp, Google Drive, n8n ou API de IA;
- aceitar upload de autos reais;
- salvar histórico de uso;
- salvar conteúdo de minutas coladas na tela de auditoria;
- salvar dados processuais reais;
- fazer análise jurídica automatizada de processos reais.

## 5. Personas

### 5.1. Victor — Administrador editorial

- Consulta, usa, edita e aprova prompts.
- Faz snapshots manuais.
- Importa JSON revisado.
- Exporta capítulos/blocos/prompts em Markdown.
- Usa a tela de auditoria para gerar prompts de revisão de minutas.

### 5.2. Equipe do gabinete — Leitores operacionais

- Consulta biblioteca.
- Copia prompts.
- Usa checklists marcáveis localmente.
- Usa busca, filtros e command palette.
- Não edita a biblioteca.

## 6. Base editorial v4

| Métrica | Valor |
|---|---:|
| Capítulos | 26 |
| Blocos | 228 |
| Hash SHA-256 | `2d02da24de497bb547848c1f41cc774fd2bca3f8570c90b219f5ea1acc141be5` |

### Tipos de bloco

| Tipo | Quantidade |
|---|---:|
| analysis | 26 |
| full | 26 |
| compact | 26 |
| checklist | 27 |
| command | 123 |

### Módulos

| Módulo | Capítulos |
|---|---:|
| Base Universal | 1 |
| Módulo Cível | 7 |
| Módulo Criminal | 3 |
| 2ª Instância | 2 |
| Controle de Qualidade | 1 |
| Recursos e Revisão | 1 |
| Juizados | 1 |
| Fazenda Pública | 2 |
| Execuções | 2 |
| Família e Vulneráveis | 3 |
| Plantão e Custódia | 2 |
| Cível Especializado | 1 |

### Riscos

| Risco | Capítulos |
|---|---:|
| Base | 1 |
| Médio | 2 |
| Alto | 12 |
| Médio/Alto | 2 |
| Crítico | 9 |

## 7. Política editorial obrigatória

A aplicação deve respeitar a política editorial presente no JSON v4:

- fonte de verdade em JSON;
- revisão humana obrigatória;
- não inserção automática de nome de magistrado;
- minimização de dados sensíveis;
- jurisprudência apenas se fornecida, localizada nos autos ou pesquisada expressamente.

## 8. Métricas de sucesso

1. O app carrega 100% dos 26 capítulos e 228 blocos.
2. O checksum do JSON base é validável.
3. A busca encontra capítulos por título, módulo e tag.
4. O montador copia Capítulo 0 + bloco selecionado.
5. O modo mínimo é gerado a partir de `compact`.
6. O modo seguro externo remove referências internas configuradas.
7. Admin consegue criar rascunho, comparar texto antigo/novo e aprovar alteração.
8. Snapshot manual gera JSON + relatório Markdown.
9. Importação rejeita JSON incompatível com schema.
10. O app roda localmente e por Docker.

## 9. Requisitos de experiência

- Interface premium, limpa e densa, inspirada em Notion/Obsidian.
- Sidebar persistente por módulos.
- Cards de módulos e capítulos.
- Tags e badges de risco.
- Tema claro/escuro.
- Command palette `Ctrl+K`.
- Uso fluido em desktop e aceitável em mobile.


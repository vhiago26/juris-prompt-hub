# JurisPrompt Hub v4.1

> Documentação operacional para desenvolvimento via Codex.
> Base editorial: `Sistema_Prompts_Juridicos_Operacional_v4_Estrutura_Revisada.json`.
> Data de consolidação: 2026-06-22.


## 1. Fonte de verdade

Arquivo principal:

```text
data/library.json
```

Base inicial:

```text
data/library.v4.json
```

Checksum inicial:

```text
2d02da24de497bb547848c1f41cc774fd2bca3f8570c90b219f5ea1acc141be5
```

## 2. Estrutura raiz esperada

```ts
interface PromptLibrary {
  version: string;
  generatedAt: string;
  productName: string;
  sourceVersion?: string;
  editorialPolicy?: EditorialPolicy;
  features: string[];
  structure?: LibraryStructure[];
  auditSummary?: AuditSummary;
  chapters: Chapter[];
}
```

## 3. Política editorial

```ts
interface EditorialPolicy {
  sourceOfTruth: string;
  humanReviewRequired: boolean;
  noAutomaticJudgeName: boolean;
  sensitiveDataMinimization: boolean;
  jurisprudencePolicy: string;
}
```

## 4. Capítulo

```ts
interface Chapter {
  id: string;
  title: string;
  module: string;
  tag?: string;
  desc?: string;
  blocks: PromptBlock[];
  riskLabel?: string;
  riskKey?: 'base' | 'medium' | 'high' | 'critical' | string;
  tags?: string[];
  revision?: Revision;
  order?: number;
  area?: string;
  actType?: string | null;
}
```

## 5. Bloco

```ts
interface PromptBlock {
  id: string;
  title: string;
  type: 'analysis' | 'full' | 'compact' | 'checklist' | 'command' | string;
  text: string;
  chars?: number;
  updatedAt?: string;
  custom?: boolean;
}
```

## 6. Revisão

```ts
interface Revision {
  version: string;
  status: string;
  updatedAt: string;
  reviewer?: string;
  notes?: string;
}
```

## 7. Rascunho

```ts
interface DraftChange {
  id: string;
  createdAt: string;
  createdBy: string;
  target: 'chapter_metadata' | 'block';
  chapterId: string;
  blockId?: string;
  oldValue: unknown;
  newValue: unknown;
  status: 'draft' | 'approved' | 'discarded';
}
```

## 8. Snapshot report

```ts
interface SnapshotReport {
  createdAt: string;
  libraryVersion: string;
  productName: string;
  checksum: string;
  chapters: number;
  blocks: number;
}
```

## 9. Importação

```ts
interface ImportCandidate {
  id: string;
  createdAt: string;
  filename: string;
  checksum: string;
  valid: boolean;
  validationErrors: string[];
  comparison?: ImportComparison;
}
```

## 10. Comparação simples

```ts
interface ImportComparison {
  currentVersion: string;
  importedVersion: string;
  currentChapters: number;
  importedChapters: number;
  currentBlocks: number;
  importedBlocks: number;
  addedChapterIds: string[];
  removedChapterIds: string[];
  changedChapterIds: string[];
}
```

## 11. Validações obrigatórias

O schema deve rejeitar JSON se:

- não houver `chapters`;
- `chapters` não for array;
- capítulo não tiver `id`, `title`, `module` ou `blocks`;
- bloco não tiver `id`, `title`, `type` ou `text`;
- houver IDs duplicados de capítulos;
- houver IDs duplicados de blocos dentro do mesmo capítulo;
- houver texto de bloco vazio;
- `features` não for array.

## 12. Dados atuais da v4

| Ordem | ID | Capítulo | Módulo | Risco | Blocos |
|---:|---|---|---|---|---:|
| 1 | cap0 | Capítulo 0 — Persona, Segurança e Regras Universais | Base Universal | Base | 4 |
| 2 | cap1 | Capítulo 1 — Análise Processual, Diagnóstico de Fase e Providência Cabível | Módulo Cível | Médio | 9 |
| 3 | cap2 | Capítulo 2 — Sentença Cível Auditável | Módulo Cível | Alto | 10 |
| 4 | cap3 | Capítulo 3 — Decisão Interlocutória e Tutela Provisória Auditável | Módulo Cível | Alto | 12 |
| 5 | cap4a | Capítulo 4A — Audiência Cível Consumerista Auditável | Módulo Cível | Médio/Alto | 5 |
| 6 | cap4b | Capítulo 4B — Audiência Cível de Família Auditável e Sensível | Módulo Cível | Alto | 5 |
| 7 | cap5 | Capítulo 5 — Análise Auditável de Petição Inicial e Despacho Inicial | Módulo Cível | Médio | 5 |
| 8 | cap6 | Capítulo 6 — Análise Auditável de Cálculos Judiciais | Módulo Cível | Médio/Alto | 12 |
| 9 | cap7 | Capítulo 7 — Análise Criminal e Ata de Audiência Auditável | Módulo Criminal | Crítico | 12 |
| 10 | cap8 | Capítulo 8 — Audiência Criminal no JECrim Auditável | Módulo Criminal | Crítico | 12 |
| 11 | cap9 | Capítulo 9 — Sentença Criminal e Dosimetria Auditável | Módulo Criminal | Crítico | 11 |
| 12 | cap10 | Capítulo 10 — Agravo de Instrumento Auditável | 2ª Instância | Alto | 12 |
| 13 | cap11 | Capítulo 11 — Agravo Interno Auditável | 2ª Instância | Alto | 15 |
| 14 | cap12 | Capítulo 12 — Revisão Técnica de Minutas Judiciais e Controle de Qualidade | Controle de Qualidade | Alto | 8 |
| 15 | cap13 | Capítulo 13 — Embargos de Declaração Auditáveis | Recursos e Revisão | Alto | 8 |
| 16 | cap14 | Capítulo 14 — Juizado Especial Cível Auditável | Juizados | Alto | 8 |
| 17 | cap15 | Capítulo 15 — Fazenda Pública, Saúde Pública e Obrigações Estatais | Fazenda Pública | Crítico | 8 |
| 18 | cap16 | Capítulo 16 — Execução Fiscal Auditável | Execuções | Alto | 8 |
| 19 | cap17 | Capítulo 17 — Decisões e Sentenças de Família | Família e Vulneráveis | Crítico | 8 |
| 20 | cap18 | Capítulo 18 — Violência Doméstica e Medidas Protetivas | Família e Vulneráveis | Crítico | 8 |
| 21 | cap19 | Capítulo 19 — Infância e Juventude Auditável | Família e Vulneráveis | Crítico | 8 |
| 22 | cap20 | Capítulo 20 — Plantão Judicial e Urgências | Plantão e Custódia | Crítico | 8 |
| 23 | cap21 | Capítulo 21 — Auto de Prisão em Flagrante e Audiência de Custódia | Plantão e Custódia | Crítico | 8 |
| 24 | cap22 | Capítulo 22 — Cumprimento de Sentença e Execução Cível | Execuções | Alto | 8 |
| 25 | cap23 | Capítulo 23 — Mandado de Segurança e Atos de Autoridade | Fazenda Pública | Alto | 8 |
| 26 | cap24 | Capítulo 24 — Possessórias, Imissão na Posse e Leilão Extrajudicial | Cível Especializado | Alto | 8 |


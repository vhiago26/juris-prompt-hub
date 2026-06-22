# Relatório de Auditoria Raiz e Nova Estrutura — Sistema de Prompts Jurídicos v4

- Data da revisão: 2026-06-21
- Arquivo de origem: `Sistema_Prompts_Juridicos_Operacional_v3_Biblioteca.json`
- Arquivo revisado: `Sistema_Prompts_Juridicos_Operacional_v4_Estrutura_Revisada.json`

## 1. Raio-X da biblioteca original

- Capítulos originais: **13**
- Blocos originais: **124**
- Caracteres aproximados: **240.241**

### Distribuição original por módulo

| Módulo | Capítulos |
|---|---:|
| Base Universal | 1 |
| Módulo Cível | 7 |
| Módulo Criminal | 3 |
| 2ª Instância | 2 |

### Distribuição original por tipo de bloco

| Tipo | Quantidade |
|---|---:|
| analysis | 13 |
| full | 13 |
| compact | 13 |
| checklist | 14 |
| command | 71 |

### Capítulos com menor densidade original

| ID | Capítulo | Caracteres |
|---|---|---:|
| cap5 | Capítulo 5 — Análise Auditável de Petição Inicial e Despacho Inicial | 4.140 |
| cap4a | Capítulo 4A — Audiência Cível Consumerista Auditável | 4.172 |
| cap4b | Capítulo 4B — Audiência Cível de Família Auditável e Sensível | 4.516 |
| cap0 | Capítulo 0 — Persona. Segurança e Regras Universais | 12.612 |
| cap1 | Capítulo 1 — Análise Processual. Diagnóstico de Fase e Providência Cabível | 20.667 |

## 2. Lacunas identificadas

- Plantão judicial e urgências reais.
- APF e audiência de custódia com individualização.
- Execução fiscal.
- Fazenda Pública e saúde pública.
- Juizado Especial Cível.
- Família decisória além de audiência.
- Violência doméstica e medidas protetivas.
- Infância e juventude.
- Embargos de declaração no primeiro grau e revisão de atos.
- Cumprimento de sentença e execução cível.
- Mandado de segurança.
- Possessórias, imissão na posse e leilão extrajudicial.

## 3. Intervenções executadas na v4

- Removido nome fixo de magistrado e substituído por variáveis institucionais.
- Capítulos 4A, 4B, 5 e 11 reforçados por baixa densidade relativa na v3.
- Incluídos módulos de plantão, custódia/APF, execução fiscal, fazenda/saúde, juizado cível, família decisória, violência doméstica, infância/juventude, execução cível, mandado de segurança, revisão e embargos.
- Mantida compatibilidade básica com o app estático: version, generatedAt, features e chapters.

## 4. Nova estrutura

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

## 5. Estatísticas da v4

- Capítulos revisados: **26**
- Blocos revisados: **228**
- Novos capítulos adicionados: **13**
- Caracteres aproximados da v4: **280.424**

### Distribuição v4 por módulo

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

## 6. Uso recomendado

1. Use o JSON v4 como fonte de verdade do site.
2. Separe os blocos `analysis` em aba técnica/editorial, e não como prompt operacional principal.
3. Use `full`, `compact`, `command` e `checklist` na interface principal.
4. Proteja o site com autenticação antes de publicar na VPS.
5. Não salve dados reais de autos no navegador sem política clara de privacidade e descarte.
# JurisPrompt Hub v4.1

> Documentação operacional para desenvolvimento via Codex.
> Base editorial: `Sistema_Prompts_Juridicos_Operacional_v4_Estrutura_Revisada.json`.
> Data de consolidação: 2026-06-22.


## 1. Escopo funcional

### 1.1. Dashboard

A tela inicial deve conter:

- busca central;
- cards com métricas da biblioteca;
- módulos recentes ou principais;
- atalhos para montador, auditoria e biblioteca;
- alerta discreto sobre não inserir dados reais de autos no sistema.

### 1.2. Biblioteca

A biblioteca deve possuir três visões:

1. **Módulos** — agrupamento por `module` e/ou estrutura editorial.
2. **Capítulos** — lista ordenada por `order`.
3. **Tipo de ato** — agrupamento por `actType` e tipos de bloco.

Cada capítulo deve exibir:

- título;
- descrição;
- módulo;
- tags;
- risco;
- versão/revisão;
- blocos disponíveis;
- ações de copiar/exportar/montar.

### 1.3. Blocos

Blocos operacionais:

- `full`;
- `compact`;
- `command`;
- `checklist`.

Blocos editoriais:

- `analysis`.

Regra: `analysis` deve aparecer em aba separada chamada **Notas técnicas/editoriais**.

### 1.4. Busca

A busca deve operar sobre:

- título do capítulo;
- módulo;
- tags.

Resultado deve mostrar capítulo, módulo, risco e quantidade de blocos.

### 1.5. Montador simples

O montador deve permitir:

1. selecionar Capítulo 0;
2. selecionar um capítulo alvo;
3. selecionar um bloco operacional;
4. gerar prompt final: `Capítulo 0 + bloco escolhido`;
5. copiar para área de transferência;
6. exportar em Markdown.

Não deve salvar o prompt montado.

### 1.6. Modo mínimo

O modo mínimo deve ser derivado do bloco `compact`, aplicando regra conservadora:

- preservar objetivo central;
- preservar antialucinação;
- preservar sigilo;
- preservar estrutura de saída;
- reduzir explicações longas;
- não alterar termos jurídicos essenciais.

Implementação inicial pode usar transformação determinística por template, não IA.

### 1.7. Modo seguro externo

O modo seguro externo deve derivar do texto escolhido, removendo ou neutralizando referências internas.

Remover/neutralizar:

- “gabinete” quando inadequado;
- nomes institucionais específicos;
- referências a padrão redacional interno;
- `{NOME_MAGISTRADO}` e equivalentes, salvo quando o usuário desejar manter placeholders;
- fechos internos;
- qualquer instrução que exponha rotina interna.

Adicionar aviso:

> Texto preparado para uso externo. Conferir variáveis e remover dados sensíveis antes do envio.

### 1.8. Checklists

Checklists devem ser marcáveis na interface.

- Estado salvo apenas no navegador.
- Não sincronizar no servidor.
- Não registrar histórico.
- Botão para limpar checklist.

### 1.9. Favoritos simples

Favoritos simples por navegador.

- Salvar em `localStorage`.
- Não sincronizar.
- Não criar coleções na v4.1.

### 1.10. Tela “Auditar minuta”

A tela deve:

- permitir selecionar capítulo de auditoria, preferencialmente Capítulo 12;
- conter campo para colar minuta;
- gerar prompt final para IA externa;
- permitir copiar/exportar o prompt final;
- exibir aviso forte de que o conteúdo colado não será salvo;
- garantir tecnicamente que o conteúdo colado não seja enviado à API nem persistido.

Texto obrigatório de aviso:

> Não cole dados reais de processos se não houver autorização e cautela institucional. O conteúdo desta tela não será salvo pelo sistema. Copie o prompt final e utilize em ambiente externo sob sua responsabilidade.

### 1.11. Admin/editor

O admin deve conseguir:

- editar bloco individual;
- editar metadados do capítulo;
- salvar rascunho;
- comparar texto antigo e novo;
- aprovar alteração;
- descartar rascunho;
- criar snapshot manual;
- importar JSON validado.

Equipe deve apenas consultar.

### 1.12. Aprovação

Fluxo:

1. Admin edita bloco ou metadados.
2. Salva rascunho em `/data/drafts`.
3. Sistema exibe comparação simples: antigo vs novo.
4. Admin clica em aprovar.
5. Alteração substitui o bloco/metadados em `library.json`.
6. Sistema atualiza timestamp/revision quando aplicável.

### 1.13. Snapshot manual

Snapshot deve gerar:

- cópia do JSON atual;
- relatório Markdown com data, versão e checksum.

Formato sugerido:

```text
/data/snapshots/YYYYMMDD_HHMMSS/library.json
/data/snapshots/YYYYMMDD_HHMMSS/snapshot_report.md
```

### 1.14. Importação de JSON

Fluxo:

1. Admin seleciona arquivo JSON.
2. API valida schema.
3. Se inválido, rejeita com erros.
4. Se válido, salva em `/data/imports`.
5. Exibe comparação simples com versão atual.
6. Não substituir automaticamente produção sem ação expressa futura.

### 1.15. Exportação Markdown

Exportar:

- capítulo inteiro;
- bloco individual;
- prompt montado.

Markdown deve conter front matter simples:

```yaml
---
title: "..."
module: "..."
risk: "..."
source: "JurisPrompt Hub v4.1"
---
```

## 2. Requisitos não funcionais

- Carregar biblioteca localmente com boa performance.
- Funcionar em desktop e mobile básico.
- Usar TypeScript estrito.
- Validar JSON com schema.
- Não usar banco de dados.
- Não salvar histórico de uso.
- Não persistir conteúdo da tela de auditoria.
- Não implementar upload de autos.
- Ter testes automatizados.
- Rodar via Docker Compose.

## 3. Critérios de aceite

- `npm test` ou equivalente passa.
- `npm run lint` passa.
- `npm run build` passa.
- Docker sobe web + api.
- App carrega 26 capítulos e 228 blocos.
- Schema rejeita JSON inválido.
- Snapshot manual gera JSON + MD.
- Exportação Markdown funciona para capítulo, bloco e prompt montado.
- Tela de auditoria não salva conteúdo.
- Equipe não acessa edição.


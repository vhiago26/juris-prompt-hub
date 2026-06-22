# JurisPrompt Hub v4.1

> Documentação operacional para desenvolvimento via Codex.
> Base editorial: `Sistema_Prompts_Juridicos_Operacional_v4_Estrutura_Revisada.json`.
> Data de consolidação: 2026-06-22.


## 1. Princípio central

O JurisPrompt Hub v4.1 é uma biblioteca privada de prompts. Ele não deve processar autos reais, não deve aceitar upload de documentos processuais e não deve salvar histórico de uso.

## 2. Proteção externa

A proteção principal deve ser feita por Cloudflare Access.

Requisitos:

- exigir autenticação para acesso ao subdomínio;
- permitir equipe apenas como leitores;
- permitir edição apenas para Victor;
- manter HTTPS ativo;
- bloquear indexação pública.

## 3. Sem dados reais de autos

É proibido implementar:

- upload de PDF;
- upload de DOCX;
- upload de imagens;
- armazenamento de minutas coladas;
- histórico de prompts montados;
- banco com casos/processos;
- logs de conteúdo jurídico sensível;
- integração com IA que envie conteúdo a terceiros.

## 4. Tela de auditoria

A tela de auditoria deve operar somente em memória do navegador.

Requisitos:

- não enviar conteúdo colado à API;
- não salvar em `localStorage`;
- não registrar em logs;
- limpar o campo ao sair da tela, se tecnicamente viável;
- exibir aviso de não armazenamento.

## 5. Headers recomendados

Configurar no Nginx/Proxy:

```nginx
add_header X-Robots-Tag "noindex, nofollow, noarchive" always;
add_header X-Frame-Options "DENY" always;
add_header X-Content-Type-Options "nosniff" always;
add_header Referrer-Policy "same-origin" always;
add_header Permissions-Policy "camera=(), microphone=(), geolocation=()" always;
```

CSP inicial sugerida:

```nginx
add_header Content-Security-Policy "default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data:; connect-src 'self'; frame-ancestors 'none';" always;
```

## 6. JSON editável

Riscos:

- corrupção acidental da biblioteca;
- importação de JSON malformado;
- alteração indevida de prompts;
- exposição de instruções internas.

Mitigações:

- validação por schema;
- snapshot manual antes de alterações relevantes, quando possível;
- rascunho antes de aprovação;
- comparação antigo vs novo;
- backup do diretório `/data`;
- Cloudflare Access;
- restrição de escrita a admin.

## 7. LocalStorage

Permitido salvar apenas:

- tema claro/escuro;
- favoritos simples;
- marcação local de checklists.

Proibido salvar:

- autos;
- minutas;
- nomes de partes;
- números de processo;
- prompts montados com dados reais;
- histórico de uso.

## 8. Logs

A API não deve logar payloads sensíveis.

Logar apenas:

- data/hora;
- rota;
- status;
- erro técnico sem conteúdo de payload.

## 9. Backups

Backup mínimo:

- `/data/library.json`;
- `/data/snapshots`;
- `/data/drafts`, se necessário.

Preferir backup por script local na VPS, sem enviar a serviços externos nesta fase.

## 10. Checklist de segurança antes do deploy

- [ ] Cloudflare Access ativo.
- [ ] HTTPS funcionando.
- [ ] Subdomínio não indexável.
- [ ] Headers de segurança configurados.
- [ ] Upload de arquivos inexistente.
- [ ] API de IA inexistente.
- [ ] Histórico de uso inexistente.
- [ ] Tela de auditoria não salva conteúdo.
- [ ] Importação valida schema.
- [ ] Snapshot manual funcional.
- [ ] Diretório `/data` persistente e com backup.


## 11. Controles implementados na v4.1

- API sem `x-powered-by` e com `X-Robots-Tag` e `X-Content-Type-Options`.
- Nginx do container web com `noindex`, `DENY`, `nosniff`, `Referrer-Policy`, `Permissions-Policy` e CSP inicial.
- Rotas de escrita protegidas por `ADMIN_WRITE_TOKEN` via header `x-admin-token` ou `Authorization: Bearer <token>`.
- Em producao, ausencia de `ADMIN_WRITE_TOKEN` faz a API falhar fechada para escrita.
- Tela de auditoria sem chamada de API e sem escrita em `localStorage`.
- `localStorage` restrito a tema, favoritos e checklists.
- Importacao de JSON validada por schema antes de persistir candidato; JSON invalido nao cria arquivo em `data/imports`.
- Snapshot manual gera `library.json` e `snapshot_report.md`.

Permanece fora de escopo: banco de dados, login proprio, upload de autos, IA externa e integracoes com PJe, WhatsApp, Google Drive ou n8n.

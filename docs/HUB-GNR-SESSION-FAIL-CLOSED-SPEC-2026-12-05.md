# HUB GNR — Auditoria de sessão e plano de correção fail-closed
Data: 2026-12-05
Repositório: ricardolealhey/Hubgnr
Base inspecionada: main / src/main.jsx (blob SHA 742e8d4902867a72ebc1014d85f6b1ad81d6aa3d)
Branch documental: docs/session-state-fail-closed-spec-2026-12-04

## Escopo e limites
Esta entrega documenta achados estáticos e critérios de validação. Não altera autenticação, autorização, RLS, banco, credenciais, produção ou dados. Não substitui testes de integração/E2E.

## Achados verificáveis no código
1. AuthScreen inicializa o campo de e-mail com endereço pessoal fixo. Remover o pré-preenchimento em futura correção aprovada; não replicar o endereço em logs ou telemetria.
2. phases declara autenticação como "Validada" e done: true, apesar de não haver evidência ponta a ponta suficiente.
3. Sidebar exibe "Supabase conectado" sem teste de conectividade nesse componente.
4. Progresso do Dashboard está fixo em 2/4 e 50%.
5. No efeito de carregamento de perfil, ao iniciar uma nova sessão, profile e permissions não são limpos antes das consultas.
6. Se profileError ocorrer, o erro é definido, mas o perfil anterior não é explicitamente invalidado.
7. Se permissionError ocorrer, permissions é zerado, mas profile permanece definido.
8. A condição final de renderização usa session && profile && !recoveryMode; não exige estado autorizado nem ausência de erro.
9. A proteção alive impede atualizações após cleanup, mas não resolve sozinha a janela em que estado antigo continua renderizável durante troca de sessão.

## Risco
Risco de inconsistência/estado obsoleto no frontend e possível exibição de Dashboard com validação incompleta. Isso não demonstra bypass de RLS nem acesso indevido no backend. Políticas do banco e Edge Functions exigem auditoria separada.

## Plano de correção proposto (aguarda autorização)
- Introduzir estado explícito de autorização associado ao ID/token da sessão atual.
- Ao detectar qualquer troca de sessão: limpar profile, permissions e erro anterior; bloquear Dashboard imediatamente.
- Consultar perfil e permissões; somente marcar authorized após ambas concluírem sem erro e perfil ativo.
- Em qualquer erro, ausência de perfil ou perfil inativo: estado denied/error e nenhum Dashboard.
- Impedir respostas antigas de atualizar estado usando geração/request ID associada à sessão atual; não depender apenas de alive.
- Em logout e PASSWORD_RECOVERY, bloquear o Dashboard imediatamente e limpar dados derivados.
- Remover estado de e-mail pré-preenchido.
- Trocar indicadores fixos por estados derivados de verificações reais ou rotular claramente como planejados/não verificados.

## Matriz mínima de regressão
1. Sem sessão: AuthScreen; sem profile/permissions.
2. Login válido com perfil ativo e permissões válidas: Dashboard somente após ambas as consultas.
3. Troca rápida usuário A -> B: dados de A nunca aparecem sob sessão B.
4. Consulta de perfil falha: Dashboard bloqueado; estado de erro visível.
5. Perfil inexistente/inativo: Dashboard bloqueado; sessão encerrada conforme fluxo aprovado.
6. Consulta de permissões falha para usuário comum: Dashboard bloqueado.
7. Resposta tardia da consulta A após sessão B: resposta descartada.
8. Logout durante carregamento: estado anônimo; respostas tardias descartadas.
9. PASSWORD_RECOVERY: Dashboard bloqueado durante recuperação.
10. Role master/admin: validar poderes efetivos no backend; não inferir autorização apenas pelo frontend.
11. Usuário comum sem permissão: módulo não aparece e chamadas diretas são negadas por RLS/backend.
12. Erro de rede/timeout: estado error, nunca authorized.

## Critérios de aceite
- Dashboard renderiza apenas com autorização válida para a sessão atual.
- Perfil e permissões são limpos em troca/logout.
- Erros de perfil/permissão falham fechados.
- Respostas assíncronas obsoletas não alteram estado atual.
- Nenhum e-mail pessoal é pré-carregado no formulário.
- Indicadores não afirmam conexão/autenticação/progresso sem evidência.
- Testes unitários e E2E passam em ambiente isolado, com resultados e commit registrados.

## Bloqueios
- Correção de autenticação/autorização requer autorização explícita do Diretor Geral.
- QA Supabase precisa estar ativo em plano/custo já autorizado, sem upgrade, restauração paga ou dados reais.
- Não foi comprovado mecanismo server-side de medição e bloqueio do teto OpenAI API de US$50/mês; chamadas pagas permanecem proibidas.
- Nenhum merge, deploy, alteração de RLS, credenciais ou produção está autorizado por este documento.

## Próxima ação
Obter autorização explícita para implementar a correção fail-closed em branch isolada. Depois, executar testes automatizados e E2E no QA isolado.
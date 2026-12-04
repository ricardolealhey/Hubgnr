# HUB GNR — Especificação de correção fail-closed do estado de sessão

Data: 2026-12-04  
Repositório: ricardolealhey/Hubgnr  
Base inspecionada: main @ e88801342f1447b129a2df5101835e09bb0d75b4  
Status: especificação preparatória; não implementada.

## 1. Evidência observada

Na versão de `src/main.jsx` lida em 04/12/2026, o efeito de carregamento do perfil:
- não limpa `profile` e `permissions` no início de cada troca de sessão autenticada;
- em erro de consulta do perfil, define `error`, mas não zera explicitamente o perfil anterior;
- em erro de consulta de permissões, define erro e permissões vazias, mas mantém o perfil;
- a condição de renderização do Dashboard é `session && profile && !recoveryMode`, sem exigir estado de autorização concluído e sem erro.

Isso sustenta risco de estado inconsistente no frontend. Não prova bypass de RLS nem substitui auditoria das políticas no banco.

## 2. Comportamento obrigatório

1. Ao detectar mudança de sessão, invalidar imediatamente o estado derivado da sessão anterior: perfil, permissões e autorização.
2. Entrar em estado explícito de carregamento da nova sessão.
3. Carregar perfil e permissões vinculados ao ID do usuário da sessão corrente.
4. Se perfil inexistente, inativo, consulta falhar ou permissões falharem, manter acesso fechado, limpar dados derivados e exibir estado de erro apropriado.
5. Somente liberar Dashboard após todas as consultas exigidas para aquela sessão concluírem com sucesso.
6. Impedir que respostas assíncronas atrasadas de uma sessão anterior sobrescrevam o estado da sessão atual. Usar identificador monotônico de requisição ou cancelamento lógico; validar a identidade da sessão antes de cada atualização de estado.
7. No logout, limpeza imediata do estado local antes de aguardar a confirmação remota; tratar falha de signOut sem reabrir a sessão anterior.
8. Preservar o fluxo de recuperação de senha sem liberar Dashboard até que o estado de recuperação seja encerrado legitimamente.

## 3. Modelo de estados recomendado

- `unconfigured`: variáveis obrigatórias ausentes; nunca renderizar área autenticada.
- `anonymous`: nenhuma sessão; renderizar autenticação.
- `loading`: sessão presente, perfil/permissões em verificação; renderizar apenas carregamento.
- `authorized`: sessão atual, perfil ativo e permissões carregadas; renderizar Dashboard conforme autorização.
- `denied`: perfil inexistente/inativo ou acesso negado; limpar dados e impedir Dashboard.
- `error`: falha de consulta/infraestrutura; limpar dados derivados e permanecer fechado.
- `recovery`: fluxo de recuperação de senha; não renderizar Dashboard.

Evitar inferir autorização apenas da existência de `session` e `profile`. Estado de erro não pode coexistir com Dashboard liberado.

## 4. Testes de regressão obrigatórios

1. Master faz login válido: Dashboard só aparece após perfil ativo e autorização carregados.
2. Usuário sem perfil: Dashboard nunca aparece; estado derivado é limpo.
3. Perfil inativo: sessão é encerrada/negada e Dashboard nunca aparece.
4. Erro na consulta de perfil após sessão válida anterior: dados anteriores são apagados e Dashboard não aparece.
5. Erro na consulta de permissões: Dashboard não aparece para usuário não-Master.
6. Troca rápida de usuário A para B: resposta atrasada de A não pode sobrescrever B.
7. Logout durante consulta pendente: resposta tardia não pode reabrir Dashboard.
8. Duas mudanças consecutivas de sessão: somente a última requisição válida pode atualizar estado.
9. Master/Admin: validar regra de privilégios conforme decisão formal sobre diferença entre RLS e Edge Function de convite.
10. Recuperação de senha: Dashboard permanece bloqueado durante `recovery`.
11. Supabase não configurado: nenhum componente autenticado é renderizado.
12. Falha de rede: estado fechado, mensagem recuperável e nenhuma permissão antiga reaproveitada.

## 5. Critérios de aceite da implementação

- Testes unitários cobrindo todos os cenários acima.
- Build de produção concluído no ambiente de desenvolvimento/preview.
- Testes E2E com contas sintéticas em projeto Supabase isolado.
- Testes separados para Master e usuário limitado.
- Verificação de RLS no banco; frontend não é controle de segurança suficiente.
- Nenhuma chamada, dado, convite ou e-mail de produção usado nos testes.
- Sem merge, deploy ou alteração de Auth/RLS/permissões de produção sem autorização explícita.

## 6. Decisões ainda necessárias

- Confirmar se a role `admin` deve possuir os mesmos poderes de administração que `master`, pois o histórico de auditoria registra diferença entre as políticas RLS e a Edge Function de convite.
- Confirmar disponibilidade de ambiente QA sem restauração paga, upgrade ou consumo de créditos.
- Autorizar separadamente a implementação em branch de desenvolvimento, pois altera o comportamento de autenticação/autorização.

## 7. Limites desta entrega

Este documento não altera código de aplicação, banco, Auth, RLS, variáveis, serviços ou usuários. Não é implementação, teste ou aprovação de segurança. É especificação para orientar a correção após autorização.

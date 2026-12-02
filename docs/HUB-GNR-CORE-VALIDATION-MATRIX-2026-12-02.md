# HUB GNR — Matriz de validação do núcleo

**Data:** 02/12/2026  
**Escopo:** login, ciclo de sessão, perfis, permissões, cadastros-base e experiência responsiva.  
**Objetivo:** transformar as pendências conhecidas em casos verificáveis e impedir que protótipos ou indicadores visuais sejam tratados como funcionamento comprovado.

## 1. Estado de referência desta revisão

- Repositório oficial: `ricardolealhey/Hubgnr`.
- Branch padrão: `main`.
- HEAD de `main`: `e88801342f1447b129a2df5101835e09bb0d75b4` (09/11/2026).
- A leitura de `src/main.jsx` na main confirma indicadores fixos que ainda mostram autenticação como validada, Supabase conectado e progresso 2/4.
- A branch `fix/dashboard-status-accuracy-2026-12-01` contém a correção desses indicadores, com 2 commits à frente e 0 atrás de main. Ela não está integrada.
- A branch `test/crud-affected-row-shape-2026-11-21` contém helper e alterações para confirmar UPDATE/DELETE por linha afetada; 9 commits à frente e 0 atrás de main. Não está integrada. O helper exige uma linha e ID string não vazio; não valida formato UUID.
- Supabase principal `nnpzzyemxmfcnmiqxvuf` e QA `wbxxqhduiyryjnqcrscp` retornaram `INACTIVE` na consulta de 02/12/2026.
- A listagem do conector Netlify retornou zero projetos nas duas contas vinculadas disponíveis nesta sessão. O estado do site não foi revalidado diretamente hoje. A última evidência registrada no Asana (29/11) informa QA sem deploy/proteção e produção com deploy READY antigo.
- Nenhum fluxo autenticado, CRUD real, RLS ou E2E foi executado nesta revisão.

## 2. Pré-condições obrigatórias para executar testes funcionais

1. Ambiente Supabase de QA ativo e isolado, sem dados de produção.
2. Confirmação explícita de custo zero e ausência de upgrade/compute pago antes de qualquer restauração.
3. Frontend de QA apontando exclusivamente para o projeto Supabase de QA.
4. Redirect URLs e CORS de QA configurados para o domínio de teste, sem alterar produção.
5. Contas de teste separadas para Master, Performance e usuário sem permissões; sem reutilizar credenciais pessoais em evidências.
6. Build do commit exato identificado e Deploy Preview READY.
7. Aprovação de Ricardo antes de qualquer alteração de Auth, RLS, permissões, credenciais, configuração externa ou deploy.

Se qualquer pré-condição falhar, interromper os testes autenticados e registrar o bloqueio. Não usar produção como ambiente de teste.

## 3. Matriz de testes

| ID | Área | Cenário | Resultado esperado | Evidência exigida |
|---|---|---|---|---|
| AUTH-01 | Login | Credenciais válidas de usuário ativo | Sessão criada e perfil da mesma identidade carregado | Resultado do teste e user ID de QA mascarado |
| AUTH-02 | Login | Senha inválida | Acesso negado; nenhuma tela protegida | Mensagem/estado e ausência de Dashboard |
| AUTH-03 | Sessão | Logout | Sessão, perfil e permissões limpos | Estado pós-logout |
| AUTH-04 | Sessão | Troca rápida de usuário A para B | Nenhum dado/perfil de A aparece para B | Teste concorrente com duas contas QA |
| AUTH-05 | Sessão | Consulta de perfil falha | Acesso protegido bloqueado; erro explícito | Erro simulado e tela resultante |
| AUTH-06 | Sessão | Perfil inexistente, inativo ou suspenso | Acesso bloqueado; nenhuma permissão residual | Estado do perfil QA e resultado |
| AUTH-07 | Sessão | Consulta de permissões falha | Acesso protegido bloqueado; não renderizar com permissões vazias como se fosse sucesso | Erro e ausência do Dashboard |
| AUTH-08 | Sessão | Resposta assíncrona antiga chega após troca de sessão | Resposta antiga ignorada | Teste com atraso controlado |
| AUTH-09 | Recuperação | Link de recuperação válido | Fluxo restrito de atualização de senha, sem reaproveitar estado antigo | Evidência de QA |
| ROLE-01 | Master | Conta Master ativa | Acesso Master conforme matriz aprovada | Capturas e permissões efetivas |
| ROLE-02 | Performance | Conta operacional de Celso | Acesso somente ao módulo Performance e ações autorizadas | Matriz efetiva; sem acesso a módulos não concedidos |
| ROLE-03 | Outros perfis | Perfil sem permissão | Módulos e operações negados por UI e RLS | Resultado de UI e consultas negativas |
| ROLE-04 | Admin/Master | Comparar política `is_hub_admin` com Edge Function de convite | Comportamento coerente com decisão formal de Ricardo | Decisão registrada e teste negativo/positivo |
| CRUD-01 | Empresas | Listar registros em QA | Somente linhas permitidas por RLS | Consulta e captura |
| CRUD-02 | Empresas | Criar registro válido | Registro persistido uma única vez | ID de QA e confirmação |
| CRUD-03 | Empresas | Atualizar registro existente | Exatamente uma linha afetada; UI confirma sucesso | Retorno com ID e estado atualizado |
| CRUD-04 | Empresas | Atualizar ID inexistente ou sem acesso | Zero linhas; UI não declara sucesso | Retorno vazio e mensagem |
| CRUD-05 | Empresas | Excluir registro existente | Exatamente uma linha afetada; confirmação explícita | Retorno com ID e estado posterior |
| CRUD-06 | Empresas | Excluir ID inexistente ou sem acesso | Zero linhas; UI não declara sucesso | Retorno vazio e mensagem |
| CRUD-07 | Clientes | Criar/editar/excluir e vincular empresa | Integridade referencial preservada; resultado confirmado | IDs de QA e resultado |
| CRUD-08 | CRUD | Erro de rede ou RLS | Erro apresentado; estado da lista não simula sucesso | Erro e estado visual |
| TEAM-01 | Convite | Master envia convite em QA | Edge Function valida Master e escopo; convite registrado | Log sem PII/segredos |
| TEAM-02 | Convite | Usuário não Master tenta convidar | Rejeição server-side | Resposta negativa |
| TEAM-03 | Convite | Perfil Performance | Apenas permissão Performance aprovada é concedida | Registro de permissões de QA |
| TEAM-04 | Ativação | Usuário confirma e-mail | Perfil ativado conforme fluxo aprovado | Estado antes/depois |
| UI-01 | Responsividade | Desktop | Navegação e tabelas utilizáveis sem overflow | Captura em viewport definido |
| UI-02 | Responsividade | Smartphone | Navegação, formulários e tabelas utilizáveis | Captura em viewport definido |
| UI-03 | Estados | Loading, vazio, erro e sucesso | Cada estado é distinto e não induz a falsa conclusão | Capturas por estado |
| BUILD-01 | Build | Build do commit testado | Build concluído e commit identificado | Deploy Preview/log e hash |
| BUILD-02 | Configuração | Variáveis do preview | Somente URL e publishable key do QA; nenhum segredo em bundle | Nomes/escopo verificados sem expor valores |

## 4. Decisões pendentes

### 4.1 Perfil Master versus admin
A documentação anterior do Supabase indica que `private.is_hub_admin` reconhece `master` e `admin`, enquanto a Edge Function `hub-invite-member` exige `master`. Não alterar políticas ou funções até Ricardo confirmar se o papel `admin` deve existir e quais poderes terá.

### 4.2 Acesso de Celso
O objetivo aprovado é acesso operacional específico ao GNR Performance. Confirmar se Celso pode apenas visualizar/gerenciar campanhas ou também consultar relatórios financeiros. Não ampliar escopo por inferência.

### 4.3 Indicadores do Dashboard
A correção de status existe em branch isolada, mas não em main. Não marcar autenticação como validada até AUTH-01 a AUTH-09 e ROLE-01 a ROLE-04 terem evidências suficientes.

## 5. Critérios de conclusão do núcleo

O núcleo só poderá ser marcado concluído quando:

- Build do commit candidato passar em ambiente de preview.
- AUTH-01 a AUTH-09 passarem ou tiverem exceções formalmente aprovadas.
- ROLE-01 a ROLE-04 passarem, incluindo decisão sobre Master/admin.
- CRUD-01 a CRUD-08 passarem em QA isolado.
- TEAM-01 a TEAM-04 passarem em QA isolado.
- UI-01 a UI-03 forem verificados em desktop e smartphone.
- RLS for testado com usuários de diferentes perfis, inclusive tentativas negativas.
- Evidências, commit, ambiente, data e resultado forem registrados no Asana.
- Nenhuma publicação de produção ocorrer sem autorização explícita.

## 6. Proibições durante a validação

- Não autenticar nem gravar dados de negócio em preview que possa apontar para Supabase principal.
- Não copiar usuários, senhas, tokens ou dados pessoais de produção para QA.
- Não alterar Auth, RLS, permissões, credenciais, redirect/CORS, domínio ou variáveis externas sem autorização.
- Não restaurar Supabase se houver custo, upgrade ou cobrança não aprovada.
- Não iniciar chamadas pagas da OpenAI API enquanto não existir medição confiável e bloqueio server-side para o teto de US$ 50/mês.
- Não fazer merge, deploy de produção, convites reais ou exclusões reais durante a etapa de QA.

**Estado desta matriz:** documentação preparada para execução futura. Nenhum teste funcional foi executado por este documento e nenhum critério do núcleo é declarado concluído.

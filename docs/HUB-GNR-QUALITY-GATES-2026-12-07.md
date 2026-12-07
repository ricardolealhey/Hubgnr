# GNR OS — Padrões de Qualidade e Critérios de Aceite
Data: 2026-12-07
Escopo: padrão operacional interno do Grupo Nova Rota. Este documento define critérios; não declara setores, agentes, integrações ou fluxos como implantados.

## 1. Estados obrigatórios de uma entrega
Registrar um único estado comprovável:
- Planejado: existe escopo, sem artefato executável.
- Desenhado: fluxo, requisitos e critérios documentados.
- Implementado: artefato criado ou alterado, ainda sem validação suficiente.
- Testado: testes identificados foram executados e seus resultados registrados.
- Integrado: dependências reais conectadas e verificadas de ponta a ponta.
- Publicado: disponibilizado no ambiente explicitamente identificado.
- Aceito: critérios de aceite atendidos e aprovação registrada quando exigida.

Nunca converter automaticamente um estado no seguinte. Protótipo, mock, preview, simulação e documentação não equivalem a integração ou produção.

## 2. Gate comum para qualquer entrega
Antes de iniciar:
- Confirmar solicitante, objetivo, público, escopo e responsável.
- Registrar restrições, dependências, prazo, orçamento e nível de autonomia.
- Identificar dados pessoais, credenciais, riscos e aprovações necessárias.
- Definir evidência objetiva de aceite antes da execução.

Antes de aceitar:
- Comparar resultado com escopo e critérios previamente definidos.
- Verificar completude, consistência, acessibilidade/usabilidade aplicável e erros conhecidos.
- Registrar evidências, versão/commit, ambiente, data, executor e resultado.
- Listar limitações e itens fora do escopo.
- Obter aprovação humana quando a entrega afetar cliente, dinheiro, publicação ou decisão reservada à Direção.

## 3. Gates por tipo de entrega

### Software, sites e automações
- Repositório/projeto/ambiente confirmados antes de editar.
- Revisão de diff e ausência de segredos no código, bundle, logs e commits.
- Testes unitários e de integração pertinentes executados; registrar quantidade e resultado.
- Build do commit candidato concluído.
- Autenticação, autorização e isolamento testados com casos positivos e negativos.
- Dados de teste sintéticos; produção nunca usada como QA.
- Responsividade e estados loading/vazio/erro/sucesso verificados.
- Deploy e alterações críticas somente com autorização explícita.

### Presença digital e conteúdo
- Objetivo, canal, público e chamada para ação definidos.
- Texto, links, identidade visual, ortografia e visualização mobile revisados.
- Direitos de uso de imagens, marcas e depoimentos verificados.
- Aprovação do responsável antes de publicar ou impulsionar.
- Métrica de resultado e janela de avaliação definidas.

### Serviços e entregas a clientes
- Escopo, exclusões, prazo, preço e dependências documentados.
- Dados e materiais do cliente conferidos; acesso mínimo necessário.
- Entrega demonstrada em ambiente acordado.
- Pendências, treinamento e suporte pós-entrega registrados.
- Aceite do cliente documentado; alterações fora de escopo tratadas como mudança.

### Operação interna e processos
- Dono humano, entrada, saída, SLA e caminho de escalonamento definidos.
- Decisões reservadas à Direção claramente separadas de tarefas delegáveis.
- Logs e histórico suficientes para auditoria, sem exposição de dados sensíveis.
- Processo de contingência e reversão definidos quando aplicável.

## 4. Segurança, custo e autorização
- Autonomia Verde: análise, documentação, organização e testes reversíveis autorizados.
- Autonomia Amarela: preparar alterações externas; não publicar, enviar ou ativar sem autorização.
- Autonomia Vermelha: exigir autorização explícita para produção, dados, Auth/RLS/permissões/credenciais, migração destrutiva, domínio, faturamento, compras, contratos, anúncios e gastos.
- Não iniciar serviço pago nem upgrade sem aprovação.
- Chamadas pagas OpenAI ficam bloqueadas até existir medição confiável e bloqueio server-side do teto mensal aprovado.
- Segredos nunca devem ser incluídos em documentação, capturas, commits ou relatórios.

## 5. Tratamento de defeitos e retrabalho
Cada defeito deve conter: identificador, severidade, ambiente/versão, passos de reprodução, resultado esperado/observado, evidência sem dados sensíveis, responsável e próximo passo.
- Crítico: risco de acesso indevido, perda/exposição de dados, cobrança indevida ou indisponibilidade grave. Interromper a liberação e escalar.
- Alto: fluxo central indisponível ou resultado incorreto sem alternativa segura. Corrigir antes do aceite.
- Médio: falha parcial com alternativa segura. Registrar correção e prazo; aceite condicionado só por aprovação explícita.
- Baixo: melhoria cosmética ou conveniência. Priorizar no backlog.
Após correção, repetir o cenário que falhou e os testes de regressão relacionados. Fechar defeito apenas com evidência.

## 6. Registro mínimo no Asana
Usar comentário ou campos da tarefa para registrar:
1. O que foi realmente feito.
2. Arquivos, links, commit e branch.
3. Ambiente e versão testados.
4. Comandos/casos executados e resultados, incluindo falhas.
5. O que não foi testado.
6. Bloqueios, decisões e autorizações pendentes.
7. Próximo passo e responsável.
Não marcar concluído por mera documentação, mock, preview ou teste parcial quando o aceite exigir operação ponta a ponta.

## 7. Checklist de aceite
- [ ] Escopo e critérios definidos antes da execução.
- [ ] Artefato/versão/ambiente identificados.
- [ ] Revisão de qualidade concluída.
- [ ] Testes pertinentes executados e evidenciados.
- [ ] Segurança, privacidade e custo verificados.
- [ ] Limitações e defeitos conhecidos registrados.
- [ ] Aprovações necessárias obtidas.
- [ ] Histórico atualizado no Asana.
- [ ] Aceite humano registrado quando aplicável.

## 8. Aplicação ao HUB GNR
O núcleo permanece não aceito enquanto não houver evidência suficiente de build, autenticação, perfis, permissões, CRUD, equipe/convites, RLS, responsividade e testes negativos em ambiente QA isolado. A matriz específica de 30 casos de validação do núcleo complementa este padrão e prevalece para os cenários técnicos detalhados.

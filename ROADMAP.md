# Roadmap - Opptima Manager

## 🎯 Visão Geral

Desenvolvimento incremental em fases, começando pelo MVP de Controle Financeiro e expandindo para outros módulos.

---

## Phase 1: MVP - Controle Financeiro (🚀 Prioridade Alta)

**Status**: Inicialização completa  
**Objetivo**: Módulo básico mas funcional de gestão financeira

### Features

- [ ] **Tela de Login/Autenticação** (opcional para MVP)
  - Usuário/Senha simples
  - Session storage
  
- [ ] **Dashboard Financeiro**
  - Resumo de saldo (receita - despesa)
  - Últimas 5 transações
  - Gráfico de receitas vs despesas (últimos 30 dias)
  - Cards com KPIs (total receita, total despesa, saldo)

- [ ] **CRUD Completo de Transações**
  - ✅ Backend (controllers criados)
  - [ ] Frontend: Listar, Adicionar, Editar, Deletar
  - Filtros: data, categoria, tipo (receita/despesa)
  - Paginação se > 100 itens

- [ ] **Gerenciar Contas/Carteiras**
  - Criar conta (Banco, Carteira, Cartão)
  - Definir saldo inicial
  - Listar contas e saldo

- [ ] **Gerenciar Categorias**
  - CRUD de categorias customizadas
  - Cores para visualização

### Endpoints Necessários

```
POST   /api/transactions                 Criar transação
GET    /api/transactions                 Listar (com filtros)
GET    /api/transactions/:id             Obter uma
PUT    /api/transactions/:id             Atualizar
DELETE /api/transactions/:id             Deletar
GET    /api/transactions/summary         Resumo (receita, despesa, saldo)

POST   /api/accounts                     Criar conta
GET    /api/accounts                     Listar
PUT    /api/accounts/:id                 Atualizar
DELETE /api/accounts/:id                 Deletar

POST   /api/categories                   Criar categoria
GET    /api/categories                   Listar
PUT    /api/categories/:id               Atualizar
DELETE /api/categories/:id               Deletar
```

### Tecnologias Base
- ✅ Express + SQLite
- ✅ React + Vite
- ⏳ Charts: Recharts ou Chart.js
- ⏳ Forms: React Hook Form

### Estimativa
**2-3 semanas** (40-50 horas de dev)

---

## Phase 2: Gestão de Imóveis (🔄 Prioridade Alta)

**Status**: Planejamento  
**Dependência**: Phase 1 completa

### Features

- [ ] **Cadastro de Propriedades**
  - Endereço, tipo (casa/apartamento/comercial/terreno)
  - Valor de mercado, data de aquisição
  - Documentos (escritura, IPTU, fotos)
  - Status (próprio, aluguel, venda, leilão, construção)

- [ ] **Transações de Imóveis**
  - Histórico de compras/vendas
  - Leilões (data de leilão, valor de abertura, lance final)
  - Gastos de reforma/construção
  - Aluguel recebido

- [ ] **Dashboard de Imóveis**
  - Portfólio (valor total, ocupação)
  - ROI por propriedade
  - Alertas (pagamentos, reformas)

- [ ] **Documentos & Histórico**
  - Anexar documentos por propriedade
  - Timeline de eventos

### Tabelas Banco

```sql
CREATE TABLE properties {
  id, address, type, status, purchase_value, market_value, 
  acquisition_date, notes, created_at
}

CREATE TABLE property_transactions {
  id, property_id, type (compra|venda|leilao|aluguel|reforma),
  date, amount, description, document_url, created_at
}
```

### Estimativa
**3-4 semanas** (60-80 horas)

---

## Phase 3: Negócios Opptima (🔄 Prioridade Média)

**Status**: Planejamento  
**Dependência**: Phase 1 concluída

### Features

- [ ] **Gestão de Clientes**
  - Cadastro (nome, email, telefone, CPF/CNPJ)
  - Contatos relacionados
  - Histórico de projetos

- [ ] **Projetos & Orçamentos**
  - Criar projeto, adicionar tarefas
  - Gerar orçamentos
  - Controle de status (proposta, em andamento, concluído)

- [ ] **Faturas & Recebimentos**
  - Gerar faturas (integração com transações financeiras)
  - Status de pagamento
  - Histórico

- [ ] **Relatórios**
  - Faturamento por período
  - Clientes mais lucrativos
  - Taxa de conversão

### Estimativa
**3-4 semanas** (60-80 horas)

---

## Phase 4: Vida Pessoal & Saúde (🔄 Prioridade Média)

**Status**: Planejamento  
**Dependência**: Phase 1 básica

### Features

- [ ] **Agenda de Compromissos**
  - Calendario visual (dia, semana, mês)
  - Eventos com notificações
  - Categorias de eventos

- [ ] **Tarefas & Checklist**
  - Criar tarefas com prioridade
  - Listas de tarefas (hoje, semana, projeto)
  - Histórico de conclusões

- [ ] **Saúde**
  - Registro de peso, pressão
  - Consultas médicas agendadas
  - Medicações e lembretes
  - Histórico de sintomas

- [ ] **Objetivos Pessoais**
  - Meta de economia
  - Peso alvo
  - Hábitos para desenvolver

### Estimativa
**2-3 semanas** (40-60 horas)

---

## Phase 5: Features Transversais (🔄 Prioridade Média)

**Status**: Paralelo ao desenvolvimento

### Autenticação & Segurança

- [ ] JWT authentication
- [ ] Password hashing (bcrypt)
- [ ] Permissões por módulo
- [ ] Auditoria de ações

### UI/UX Melhorias

- [ ] Dark mode
- [ ] Tema customizável
- [ ] Sidebar navegação
- [ ] Responsive design robusto

### Performance & Backup

- [ ] Paginação backend
- [ ] Cache de API
- [ ] Backup automático do banco
- [ ] Sincronização com cloud (opcional)

### Relatórios & Exportação

- [ ] Gerar PDF de relatórios
- [ ] Exportar CSV
- [ ] Gráficos avançados

---

## 🔥 Quick Wins (Comece Por Aqui)

Essas tasks podem ser feitas rapidamente e adicionam valor imediato:

1. **Componente de ListaTransações** (2h)
   - Tabela com transações
   - Filtro por tipo e categoria

2. **Componente de FormulárioTransação** (2h)
   - Adicionar nova transação
   - Validações básicas

3. **Dashboard Simples** (3h)
   - Mostrar saldo total
   - Receita vs Despesa (últimos 30 dias)
   - Últimas 5 transações

4. **Rota de Transações no Backend** (2h)
   - POST /api/transactions
   - GET /api/transactions (com filtros)
   - Erro handling

---

## 🐛 Known Issues & TODO

- [ ] Integração com banco de dados real (migração de SQLite?)
- [ ] Autenticação multi-dispositivo
- [ ] Suporte a múltiplos usuários
- [ ] Sincronização em tempo real (WebSockets?)
- [ ] Notificações push
- [ ] Mobile app (React Native?)

---

## 📊 Métricas de Sucesso

- ✅ Dashboard carregando em < 2s
- ✅ Todas as operações de CRUD funcionando
- ✅ Relatórios sendo gerados corretamente
- ✅ 0 erros em produção (acompanhar logs)
- ✅ Usabilidade: usuário consegue completar tarefa em < 3 cliques

---

**Última atualização**: 2026-07-31  
**Próxima revisão**: 2026-08-30

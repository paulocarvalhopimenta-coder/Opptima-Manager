# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Sobre o Projeto

**Opptima Manager** é um sistema integrado de gestão para Paulo Carvalho Pimenta que centraliza:
- Controle financeiro (receitas, despesas, fluxo de caixa)
- Gestão de imóveis (propriedades, leilões, compra/venda, construção)
- Negócios da Opptima (clientes, projetos, orçamentos)
- Vida pessoal (agenda, saúde, tarefas, objetivos)
- Investimentos financeiros

**Stack**: React (Vite) + Express + SQLite | **Linguagem**: Português

---

## Comandos Essenciais

### Desenvolvimento

```bash
# Instalar todas as dependências (raiz, client e server)
npm install

# Executar client e server simultaneamente
npm run dev

# Executar apenas client (http://localhost:5173)
npm run dev:client

# Executar apenas server (http://localhost:3001)
npm run dev:server
```

### Build & Testes

```bash
# Build de produção
npm run build

# Executar testes
npm run test

# Lint do código
npm run lint
```

### Debug

```bash
# Testar conexão com servidor
curl http://localhost:3001/api/health

# Verificar banco de dados
# Usar um cliente SQLite como DBeaver ou sqlitebrowser com opptima.db
```

---

## Arquitetura

### Separação Client-Server (Monorepo)

```
opptima-manager/
├── client/          (React + Vite na porta 5173)
│   └── src/
│       ├── components/    Componentes reutilizáveis (modais, cards, formulários)
│       ├── pages/         Telas principais (Dashboard, Finanças, Imóveis, etc)
│       ├── hooks/         Lógica customizada (useFinances, useProperties, etc)
│       ├── utils/         Helpers (formatação, validação, API calls)
│       └── styles/        CSS global e componentizado
│
├── server/          (Express + SQLite na porta 3001)
│   └── src/
│       ├── routes/        Endpoints da API (/api/transactions, /api/accounts, etc)
│       ├── controllers/   Lógica de negócio (processamento de dados)
│       ├── models/        Schemas e queries do banco
│       ├── middleware/    Auth, validação, logging
│       ├── db/
│       │   └── init.js    Criação de tabelas e índices
│       └── utils/         Helpers do servidor
│
└── package.json      Scripts de coordenação (dev, build, test)
```

### Fluxo de Dados

1. **Cliente** (React): Componentes → Hooks → fetch/axios → API
2. **Servidor** (Express): Routes → Controllers → Models → SQLite
3. **Banco**: Transações, Contas, Categorias (mais tabelas conforme módulos crescem)

---

## Banco de Dados (SQLite)

**Localização**: `server/opptima.db` (criado automaticamente)

### Tabelas Principais

#### `transactions`
```sql
id, date, category, type (receita|despesa), amount, description, status, created_at, updated_at
```
**Índices**: date, category, type (otimizam filtros)

#### `accounts`
```sql
id, name, type, balance, created_at
```

#### `categories`
```sql
id, name, type (receita|despesa), color, created_at
```

### Adicionar Novas Tabelas

1. Editar `server/src/db/init.js` e adicionar `CREATE TABLE IF NOT EXISTS ...`
2. Reiniciar o server — banco se migra automaticamente
3. Criar Controllers correspondentes em `server/src/controllers/`

---

## Módulos Planejados

### ✅ Fase 1: Controle Financeiro (MVP)
- Adicionar transações (receita/despesa)
- Visualizar saldo por conta
- Listar transações com filtros
- Dashboard com resumo

### 🔄 Fase 2: Gestão de Imóveis
- Cadastrar propriedades
- Status de imóveis (ativo, aluguel, venda, leilão)
- Documentos e histórico de transações por propriedade
- Cálculo de ROI

### 🔄 Fase 3: Negócios (Opptima)
- Clientes e contatos
- Projetos e orçamentos
- Faturas e recebimentos

### 🔄 Fase 4: Vida Pessoal & Saúde
- Agenda de compromissos
- Tarefas e checklist
- Registro de saúde (peso, medicações, consultas)
- Objetivos pessoais

---

## Padrões de Código

### Nomenclatura

**Pastas e arquivos**: snake_case (exceto componentes React que usam PascalCase)
```
✓ client/src/components/TransactionForm.jsx
✓ client/src/pages/financial_dashboard.jsx
✓ server/src/controllers/transaction_controller.js
✓ server/src/routes/transactions_routes.js
```

**Variáveis e funções**: camelCase
```javascript
const fetchTransactions = async () => { ... }
const totalBalance = 1500.00
```

### Imports/Exports

**Cliente (ES6 modules)**:
```javascript
import React, { useState } from 'react';
import axios from 'axios';
import { formatCurrency } from '../utils/format.js';

export default TransactionForm;
```

**Servidor (ES6 modules)**:
```javascript
import express from 'express';
import { getDatabase } from '../db/init.js';

export function transactionController() { ... }
```

### Componentes React

Componentes funcionais com hooks; sem class components.

```javascript
export default function TransactionList({ transactions, onDelete }) {
  const [filter, setFilter] = useState('all');
  // ...
  return <div>...</div>;
}
```

### Chamadas à API

Use `axios` com base URL configurada:

```javascript
// client/src/utils/api.js (a criar conforme necessário)
import axios from 'axios';

export const api = axios.create({
  baseURL: 'http://localhost:3001/api'
});

export const fetchTransactions = () => api.get('/transactions');
```

### Tratamento de Erros

**Cliente**: Use try-catch e mostrar mensagem amigável ao usuário.
**Servidor**: Retorne JSON com status HTTP apropriado.

```javascript
// Servidor
app.post('/api/transactions', (req, res) => {
  try {
    const result = db.prepare(...).run(...);
    res.json({ success: true, id: result.lastInsertRowid });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// Cliente
const addTransaction = async (data) => {
  try {
    const { data: result } = await api.post('/transactions', data);
    setTransactions([...transactions, result]);
  } catch (err) {
    alert(`Erro: ${err.response?.data?.error || err.message}`);
  }
};
```

---

## Fluxo de Desenvolvimento Típico

### 1. Adicionar Nova Funcionalidade

**Exemplo**: Adicionar tipo de conta "investimento"

**Passo 1** (Banco): Editar `server/src/db/init.js`
```javascript
// Adicionar coluna 'subcategory' a accounts se necessário
db.exec(`ALTER TABLE accounts ADD COLUMN subcategory TEXT;`);
```

**Passo 2** (Backend): Criar rota em `server/src/routes/`
```javascript
// accounts_routes.js
router.post('/accounts', (req, res) => { ... });
router.get('/accounts', (req, res) => { ... });
```

**Passo 3** (Frontend): Criar componente em `client/src/components/`
```javascript
// AccountForm.jsx - formulário para adicionar conta
export default function AccountForm({ onAdd }) { ... }
```

**Passo 4** (Integração): Usar componente em página
```javascript
// client/src/pages/financial_dashboard.jsx
import AccountForm from '../components/AccountForm';
```

### 2. Testar Localmente

```bash
npm run dev        # Inicia ambos
# Abrir http://localhost:5173 no navegador
# Verificar console do browser (F12)
# Verificar network requests (Network tab)
# Verificar servidor: curl http://localhost:3001/api/health
```

### 3. Debugar Problemas Comuns

| Problema | Verificação |
|----------|-------------|
| CORS error | Verificar `cors()` setup em `server.js` |
| Banco não conecta | Confirmar permissões de pasta, deletar `.db-wal` |
| Componente não atualiza | Verificar dependências em hooks, React DevTools |
| API retorna 404 | Verificar rota em `server/src/routes/`, prefixo `/api` |

---

## Preferências do Usuário

- **Linguagem**: Português para UI e comentários
- **Prioridade**: Começar simples, expandir gradualmente
- **Interface**: Moderna, limpa, responsiva (mobile-first)
- **Performance**: Priorizar UX rápida sobre otimização prematura

---

## Próximos Passos Imediatos

1. Instalar dependências: `npm install` (em raiz, client e server)
2. Testar setup: `npm run dev` — ambos devem rodar sem erro
3. Implementar primeira tela: Adicionar/listar transações (Controle Financeiro)
4. Expandir banco conforme novos módulos

---

## Referências Rápidas

- **Vite Docs**: https://vitejs.dev/
- **React Hooks**: https://react.dev/reference/react/hooks
- **Express Docs**: https://expressjs.com/
- **better-sqlite3**: https://github.com/WiseLibs/better-sqlite3
- **API Conventions**: RESTful, prefixo `/api/`, JSON responses

---

**Última atualização**: 2026-07-31

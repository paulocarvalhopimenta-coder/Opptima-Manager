# 📁 Opptima Manager - Índice de Estrutura

**Última Atualização**: 2026-07-31  
**Versão**: 0.1.0 (MVP)

---

## 📋 Visão Geral da Estrutura

```
opptima-manager/
│
├── 📄 CLAUDE.md                    [⭐ LEIA PRIMEIRO - Guia técnico completo]
├── 📄 README.md                    [Setup e instruções básicas]
├── 📄 ROADMAP.md                   [Fases de desenvolvimento]
├── 📄 PERFIL_PAULO.md              [Seu perfil - preencha gradativamente]
├── 📄 SITUACOES_CRITICAS.md        [Sociedade problemática + SW Park]
├── 📄 INDEX.md                     [Este arquivo - guia de navegação]
│
├── 📄 .env.example                 [Variáveis de ambiente]
├── 📄 .gitignore                   [Configuração Git]
├── 📄 package.json                 [Dependências raiz]
│
├── 📁 client/                      [FRONTEND - React + Vite]
│   ├── 📄 package.json
│   ├── 📄 vite.config.js
│   ├── 📄 index.html               [HTML principal]
│   │
│   └── 📁 src/
│       ├── 📄 main.jsx             [Entrada React]
│       ├── 📄 App.jsx              [Componente raiz - tela inicial]
│       │
│       ├── 📁 components/          [Componentes reutilizáveis]
│       │   └── (a preencher)
│       │
│       ├── 📁 pages/               [Telas/páginas principais]
│       │   └── (a preencher)
│       │
│       ├── 📁 hooks/               [Lógica customizada - React Hooks]
│       │   └── useTransactions.js  [Hook para gerenciar transações]
│       │
│       ├── 📁 utils/               [Funções utilitárias]
│       │   └── format.js           [Formatação: moeda, datas, validações]
│       │
│       └── 📁 styles/              [Estilos CSS]
│           └── App.css             [Estilos globais]
│
├── 📁 server/                      [BACKEND - Express + SQLite]
│   ├── 📄 package.json
│   ├── 📄 .env                     [Variáveis de ambiente local]
│   │
│   └── 📁 src/
│       ├── 📄 server.js            [Servidor Express - porta 3001]
│       │
│       ├── 📁 routes/              [Endpoints da API]
│       │   └── (a implementar)
│       │
│       ├── 📁 controllers/         [Lógica de negócio]
│       │   └── transaction_controller.js  [CRUD de transações - exemplo]
│       │
│       ├── 📁 models/              [Schemas e queries SQL]
│       │   └── (a preencher)
│       │
│       ├── 📁 middleware/          [Auth, validação, logging]
│       │   └── (a preencher)
│       │
│       ├── 📁 utils/               [Helpers do servidor]
│       │   └── (a preencher)
│       │
│       └── 📁 db/
│           ├── 📄 init.js          [Criação de tabelas SQLite]
│           └── 📄 opptima.db       [Banco de dados SQLite]
│
└── 📁 .claude/                     [Configurações do Claude Code]
    └── 📁 projects/
        └── 📁 memory/              [Memória persistente]
            ├── 📄 MEMORY.md        [Índice de memória]
            ├── 📄 user_profile.md  [Seu perfil profissional]
            ├── 📄 opptima_empresa.md [Info da empresa]
            └── 📄 situacoes_criticas.md [Acompanhamento de situações]

```

---

## 📂 Guia de Pastas Principais

### 🎨 **client/** - Frontend (React + Vite)
**Porta**: 5173  
**Tecnologias**: React, Vite, Axios  
**O que faz**: Interface gráfica, dashboards, formulários, listagens

| Arquivo | Propósito |
|---------|-----------|
| `main.jsx` | Inicializa React |
| `App.jsx` | Tela inicial com módulos disponíveis |
| `hooks/useTransactions.js` | Gerencia estado de transações (fetch, add, delete, update) |
| `utils/format.js` | Formata moeda, datas, valida CPF |
| `styles/App.css` | Estilos modernos com gradient |

### ⚙️ **server/** - Backend (Express + SQLite)
**Porta**: 3001  
**Tecnologias**: Express, SQLite, better-sqlite3  
**O que faz**: API REST, banco de dados, lógica de negócio

| Arquivo | Propósito |
|---------|-----------|
| `server.js` | Configuração Express, CORS, rotas |
| `db/init.js` | Cria tabelas (transactions, accounts, categories) |
| `controllers/transaction_controller.js` | CRUD completo de transações |

### 📚 **Documentação Principal**
| Arquivo | Para Quem | Propósito |
|---------|-----------|-----------|
| **CLAUDE.md** | 🤖 Claude Code | Guia técnico completo, padrões, comandos |
| **README.md** | 👤 Você | Como instalar, rodar, estrutura geral |
| **ROADMAP.md** | 📋 Planejamento | Fases 1-5 de desenvolvimento |
| **PERFIL_PAULO.md** | 👨 Você | Seu perfil - preencha gradativamente |
| **SITUACOES_CRITICAS.md** | ⚠️ Urgência | Sociedade problemática + SW Park |

---

## 🗄️ Banco de Dados

**Localização**: `server/opptima.db`  
**Tipo**: SQLite com WAL mode  
**Criado automaticamente** ao iniciar o servidor

### Tabelas Atuais

```sql
transactions   -- Receitas e despesas
├── id (PK)
├── date
├── category
├── type (receita|despesa)
├── amount
├── description
├── status
└── created_at, updated_at

accounts       -- Contas bancárias/carteiras
├── id (PK)
├── name
├── type
├── balance
└── created_at

categories     -- Categorias de transações
├── id (PK)
├── name
├── type (receita|despesa)
├── color
└── created_at
```

---

## 🔌 API Endpoints (Planejados)

### Transações
```
POST   /api/transactions              Criar
GET    /api/transactions              Listar (com filtros)
GET    /api/transactions/:id          Obter uma
PUT    /api/transactions/:id          Atualizar
DELETE /api/transactions/:id          Deletar
GET    /api/transactions/summary      Resumo (receita, despesa, saldo)
```

### Contas
```
POST   /api/accounts                  Criar
GET    /api/accounts                  Listar
PUT    /api/accounts/:id              Atualizar
DELETE /api/accounts/:id              Deletar
```

### Categorias
```
POST   /api/categories                Criar
GET    /api/categories                Listar
PUT    /api/categories/:id            Atualizar
DELETE /api/categories/:id            Deletar
```

---

## 🚀 Como Começar

### 1. Instalação
```bash
cd Opptima-Manager
npm install           # Raiz
cd client && npm install
cd ../server && npm install
cd ..
```

### 2. Desenvolvimento
```bash
npm run dev           # Client + Server simultaneamente
```

### 3. Testar
- **Frontend**: http://localhost:5173
- **Backend**: http://localhost:3001/api/health

---

## 📋 Checklist de Arquivos

### ✅ Criados
- [x] CLAUDE.md - Guia completo
- [x] README.md - Setup
- [x] ROADMAP.md - Fases de desenvolvimento
- [x] PERFIL_PAULO.md - Seu perfil
- [x] SITUACOES_CRITICAS.md - Situações urgentes
- [x] package.json (raiz, client, server)
- [x] server.js - Express setup
- [x] db/init.js - Banco SQLite
- [x] transaction_controller.js - CRUD exemplo
- [x] App.jsx - Tela inicial
- [x] useTransactions.js - Hook exemplo
- [x] format.js - Utilitários

### 🔄 A Fazer (Phase 1 - MVP)
- [ ] FormulárioTransação (React)
- [ ] ListaTransações (React)
- [ ] Dashboard Financeiro
- [ ] Rotas de Transações (Backend)
- [ ] Gerenciar Contas
- [ ] Gerenciar Categorias

### 🟡 Futuro (Phase 2+)
- [ ] Gestão de Imóveis
- [ ] CRM - Negócios
- [ ] Agenda Pessoal
- [ ] Autenticação
- [ ] Dashboard Executivo

---

## 📞 Referências Rápidas

| Quando Preciso | Vejo |
|---|---|
| Entender arquitetura | `CLAUDE.md` → Seção "Arquitetura" |
| Ver commands | `CLAUDE.md` → Seção "Comandos Essenciais" |
| Saber como contribuir | `CLAUDE.md` → Seção "Padrões de Código" |
| Entender roadmap | `ROADMAP.md` |
| Ver status do projeto | `INDEX.md` (este arquivo) |
| Preencher meu perfil | `PERFIL_PAULO.md` |
| Acompanhar situações críticas | `SITUACOES_CRITICAS.md` |

---

## 💾 Como Usar Este Índice

1. **Para Navegar**: Use este INDEX.md como mapa
2. **Para Começar**: Leia CLAUDE.md (⭐)
3. **Para Desenvolver**: Abra as pastas client/ e server/
4. **Para Acompanhar**: Atualize PERFIL_PAULO.md e SITUACOES_CRITICAS.md

---

## 📊 Estatísticas do Projeto

| Métrica | Valor |
|---------|-------|
| Arquivos Criados | 17 |
| Linhas de Código | ~800 |
| Documentação | ~3000 linhas |
| Pastas Estruturadas | 12 |
| Status | 🟡 MVP em desenvolvimento |
| Próximo Marco | Phase 1 - Financial Dashboard |

---

**Gerado em**: 2026-07-31  
**Versão**: 0.1.0  
**Responsável**: Claude Code Assistant  
**Para**: Paulo Carvalho Pimenta

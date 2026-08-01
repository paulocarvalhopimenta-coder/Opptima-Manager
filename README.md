# Opptima Manager

Sistema integrado de gestão para sua empresa Opptima e aspectos pessoais da vida.

## 🎯 Objetivo

Centralizar a gestão de:
- 💰 **Controle Financeiro**: Receitas, despesas, fluxo de caixa
- 🏠 **Gestão de Imóveis**: Propriedades, leilões, compra/venda, construção
- 📊 **Negócios**: Clientes, projetos, orçamentos da Opptima
- 👥 **Vida Pessoal**: Agenda, saúde, objetivos e tarefas
- 💼 **Investimentos**: Acompanhamento de investimentos financeiros

## 🚀 Começar Rápido

### Requisitos
- Node.js 18+
- npm ou yarn

### Instalação

```bash
# Instalar dependências do projeto raiz
npm install

# Instalar dependências do cliente
cd client && npm install

# Instalar dependências do servidor
cd server && npm install
```

### Executar em Desenvolvimento

```bash
# Na raiz do projeto
npm run dev
```

Isso vai abrir:
- **Cliente**: http://localhost:5173
- **Servidor**: http://localhost:3001

### Executar Apenas o Cliente

```bash
npm run dev:client
```

### Executar Apenas o Servidor

```bash
npm run dev:server
```

## 📁 Estrutura do Projeto

```
opptima-manager/
├── client/                 # Frontend React + Vite
│   ├── src/
│   │   ├── components/     # Componentes reutilizáveis
│   │   ├── pages/          # Páginas da aplicação
│   │   ├── hooks/          # Hooks personalizados
│   │   ├── utils/          # Funções utilitárias
│   │   ├── styles/         # Estilos CSS
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── index.html
│   ├── vite.config.js
│   └── package.json
│
├── server/                 # Backend Express + SQLite
│   ├── src/
│   │   ├── routes/         # Rotas da API
│   │   ├── controllers/    # Lógica de negócio
│   │   ├── models/         # Modelos de dados
│   │   ├── middleware/     # Middlewares
│   │   ├── db/
│   │   │   └── init.js     # Inicialização do banco
│   │   ├── utils/          # Funções utilitárias
│   │   └── server.js
│   └── package.json
│
├── .env.example
├── .gitignore
├── README.md
├── CLAUDE.md               # Guia para Claude Code
└── package.json            # Root package.json
```

## 🗄️ Banco de Dados

O projeto usa **SQLite** com WAL mode para melhor performance.

**Banco de dados**: `opptima.db` (criado automaticamente ao iniciar o servidor)

### Tabelas Iniciais

- `transactions`: Todas as transações financeiras
- `accounts`: Contas/carteiras
- `categories`: Categorias de receita/despesa

## 🔧 Scripts Disponíveis

| Script | Descrição |
|--------|-----------|
| `npm run dev` | Executa client e server simultaneamente |
| `npm run dev:client` | Executa apenas o cliente |
| `npm run dev:server` | Executa apenas o servidor |
| `npm run build` | Build de produção (client + server) |
| `npm run test` | Executa testes |
| `npm run lint` | Lint do código |

## 📝 Próximos Passos

1. ✅ Estrutura base criada
2. 🔄 Implementar módulo de Controle Financeiro
3. 🔄 Adicionar autenticação
4. 🔄 Implementar módulo de Gestão de Imóveis
5. 🔄 Dashboard com gráficos e resumos
6. 🔄 Módulo de Negócios (Opptima)

## 📧 Contato

Desenvolvido por Paulo Carvalho Pimenta

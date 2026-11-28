# Memoia

Aplicação web que transforma PDFs em material de estudo com IA. O usuário envia um documento, o texto é extraído e indexado por busca vetorial, e a IA gera conteúdo e flashcards a partir dos trechos relevantes.

## Tecnologias e bibliotecas utilizadas

### Front-end

- **Next.js 16** – Framework da aplicação (App Router).
- **React 19** – Construção de interfaces.
- **TypeScript** – Tipagem estática (modo `strict`).
- **Tailwind CSS 4** – Estilização e responsividade, integrado via `@tailwindcss/turbopack`.
- **Motion** – Animações.
- **Lenis** – Rolagem suave.

### Back-end

- **Next.js API Routes** – Criação das rotas da API.
- **Prisma ORM 7** – Comunicação e gerenciamento do banco de dados, com `@prisma/adapter-pg` e `pg`.
- **Better Auth** – Autenticação e gerenciamento de sessões, com `@better-auth/prisma-adapter`.
- **Zod** – Validação de dados.
- **bcryptjs** – Criptografia de senhas.
- **dotenv** – Carregamento das variáveis de ambiente.

### Inteligência Artificial

- **Groq** (`groq-sdk`) – Geração de conteúdo e flashcards com IA.
- **Cloudflare AI** – Geração de embeddings.
- **Cloudflare Vectorize** – Armazenamento e busca vetorial.

### Processamento de documentos

- **pdf-parse** – Extração de texto de arquivos PDF.
- **@napi-rs/canvas** – Dependência nativa usada no processamento de PDF.

### Banco de dados e serviços

- **PostgreSQL (Neon)** – Banco de dados relacional.
- **Resend** – Envio de e-mails de verificação de conta.

## Estrutura de configuração

| Arquivo | Função |
|---|---|
| `prisma7.config.ts` | Define o schema (`prisma/schema.prisma`), a pasta de migrations e a conexão (`DATABASE_URL`). |
| `next.config.ts` | Mantém `pdf-parse` e `@napi-rs/canvas` fora do bundle, ativa `cacheComponents` e `partialPrefetching` e configura o Tailwind no Turbopack. |
| `tsconfig.json` | Configura o TypeScript e o alias `@/*`, que aponta para a raiz do projeto. |
| `eslint.config.mjs` | Regras de lint. |
| `.env` | Variáveis de ambiente (não versionar). |

## Pré-requisitos

- Node.js 20 ou superior
- Banco PostgreSQL (por exemplo, no Neon)
- Contas e chaves de API: Groq, Cloudflare (AI e Vectorize) e Resend

## Instalação

```bash
npm install
```

O script `postinstall` roda `prisma generate --config prisma7.config.ts` automaticamente e gera o Prisma Client.

Caso o projeto seja criado do zero, as dependências principais são:

```bash
# Front-end
npm install next react react-dom motion lenis
npm install -D typescript @types/node @types/react @types/react-dom
npm install tailwindcss
npm install -D @tailwindcss/turbopack

# Back-end e autenticação
npm install zod bcryptjs dotenv better-auth @better-auth/prisma-adapter
npm install -D @types/bcryptjs

# Banco de dados
npm install @prisma/client @prisma/adapter-pg pg
npm install -D prisma

# IA, PDF e e-mail
npm install groq-sdk pdf-parse resend
```

A integração com Cloudflare AI e Vectorize é feita pelas APIs da Cloudflare, sem pacote dedicado.

## Variáveis de ambiente

Crie um arquivo `.env` na raiz do projeto. Nunca envie esse arquivo ao repositório.

```env
DATABASE_URL=
# Adicione aqui as chaves de Groq, Cloudflare, Resend e Better Auth
# usadas pelo projeto.
```

## Banco de dados

```bash
# Criar e aplicar migrations em desenvolvimento
npx prisma migrate dev --config prisma7.config.ts

# Gerar o Prisma Client manualmente
npx prisma generate --config prisma7.config.ts

# Abrir o Prisma Studio
npx prisma studio --config prisma7.config.ts
```

## Executar o projeto

```bash
npm run dev      # desenvolvimento
npm run build    # build de produção
npm run start    # servidor de produção
npm run lint     # verificação de código
```

A aplicação fica disponível em `http://localhost:3000`.

## Fluxo geral

1. O usuário se cadastra e confirma o e-mail (Resend).
2. Envia um PDF.
3. O texto é extraído (`pdf-parse`) e dividido em trechos.
4. Cada trecho vira um embedding (Cloudflare AI) e é guardado no Vectorize.
5. A busca vetorial encontra os trechos relevantes.
6. O Groq gera conteúdo e flashcards a partir desses trechos.
7. Os dados do usuário e os flashcards ficam no PostgreSQL via Prisma.

## Observação para quem usa agentes de IA

O `AGENTS.md` avisa que esta versão do Next.js tem mudanças em relação ao que modelos de IA costumam conhecer. Antes de alterar o código, consulte a documentação local em `node_modules/next/dist/docs/`.

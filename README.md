# 📦 Transaction Manager API

## 📄 Descrição Geral

Este projeto é uma API REST para gerenciamento de transações financeiras. O usuário pode criar, listar, visualizar e obter um resumo das suas transações. Cada usuário é identificado por um cookie de sessão, garantindo que apenas ele possa acessar suas próprias transações.

## ✅ RF (Requisitos Funcionais)

* [x] O usuário deve poder criar uma nova transação;
* [x] O usuário deve poder obter um resumo da sua conta;
* [x] O usuário deve poder listar todas transações que já ocorreram;
* [x] O usuário deve poder visualizar uma transação única;

## ✅ RN (Regras de Negócio)

* [x] A transação pode ser do tipo crédito que somará ao valor total, ou débito subtrairá;
* [x] Deve ser possível identificarmos o usuário entre as requisições;
* [x] O usuário só pode visualizar transações o qual ele criou;

## ⚙️ Pré-requisitos

* Node.js >= 23
* SQLite3 (ou PostgreSQL, configurável via `.env`)
* npm

## 🚀 Como Iniciar

1. **Instale as dependências:**

   ```sh
   npm install
   ```

2. **Configure o ambiente:**

   * Copie `.env.example` para `.env` e ajuste conforme necessário.
   * Para testes, copie `.env.test.example` para `.env.test`.

3. **Execute as migrações do banco:**

   ```sh
   npm run knex migrate:latest
   ```

4. **Inicie o servidor em modo desenvolvimento:**

   ```sh
   npm run dev
   ```
5. **Testes de API:**

   Utilize o arquivo `api-requests/api-tests-node-rest-api-aula.postman.json` no Postman para testar os endpoints.

## 📬 Endpoints

| Método | Rota                    | Descrição                             |
| ------ | ----------------------- | ------------------------------------- |
| POST   | `/transactions`         | Cria uma nova transação               |
| GET    | `/transactions`         | Lista todas as transações do usuário  |
| GET    | `/transactions/:id`     | Visualiza uma transação específica    |
| GET    | `/transactions/summary` | Obtém o resumo (saldo) das transações |

> 🔐 **Autenticação:** via cookie `sessionId` (gerado automaticamente na criação da primeira transação).


## 🧪 Testes

* Os testes end-to-end estão em `transactions.spec.ts`.
* Para rodar os testes:

  ```sh
  npm test
  ```
* Os testes utilizam um banco de dados separado (`.env.test`), e as migrações são resetadas antes de cada teste.

## 🛠️ Knex

* Utilizado para migrations e queries SQL.
* Configuração está em `database.ts`.
* Para rodar comandos do Knex:

  ```sh
  npm run knex <comando>
  ```

  Exemplo:

  ```sh
  npm run knex migrate:latest
  npm run knex migrate:rollback --all
  ```

## 📝 Observações

* O projeto utiliza **Fastify** como framework HTTP.
* Validação de dados com **Zod**.
* Cookies gerenciados via `@fastify/cookie`.
* Ambiente de testes isolado para garantir independência dos testes.
import {
  expect,
  afterAll,
  beforeAll,
  describe,
  it,
  test,
  beforeEach,
} from 'vitest'
import supertest from 'supertest'
import { app } from '../src/app' // Neste caso nos separamos o servidor em server.ts e app.ts, pois para os teste unitários subir o servidor (método listen) em uma porta não faz muito sentido, por isso utilizamos o supertest que simplifica esse processo. Ele somente utiliza a instancia do servidor (app.ts). Entretanto se optássemos por escolher somente o vitest precisaríamos utilizar o server.ts.
import { execSync } from 'node:child_process' // Esse módulo é utilizado para executar comandos no terminal

// describe server para organizar os tests e facilitar na identificação quando houver erros
// Posso criar describe dentro de describes

describe('Transactions routes', () => {
  // Importante pois o fastify é assíncrono e adiciona vários plugins e portanto precisamos esperá-lo estar pronto para rodar os testes.
  beforeAll(async () => {
    await app.ready()
  })

  // Importante para fechar o servidor após os testes
  afterAll(async () => {
    await app.close()
  })

  // Utilizamos o beforeEach para resetar o banco de dados antes de cada teste end2end.
  // Pq não utilizamos o beforeAll? Pois testes end2end devem ser totalmente independentes, ou seja, não devem depender de outros testes.
  // Analogia: Testes end2end são como amigos. Devem ser poucos e bons!

  beforeEach(() => {
    execSync('npm run knex migrate:rollback --all')
    execSync('npm run knex migrate:latest')
  })

  // Tanto faz utilizar test ou it
  // test('use can create a new transaction', async () => {
  it('should be able to create a new transactions', async () => {
    await supertest(app.server)
      .post('/transactions')
      .send({
        title: 'New transaction',
        amount: 5000,
        type: 'credit',
      })
      .expect(201)
  })

  test('should be able to list all transactions', async () => {
    const createTransactionResponse = await supertest(app.server)
      .post('/transactions')
      .send({
        title: 'New transaction',
        amount: 5000,
        type: 'credit',
      })

    const cookies = createTransactionResponse.get('Set-Cookie') ?? []

    const listTransactionsResponse = await supertest(app.server)
      .get('/transactions')
      .set('Cookie', cookies)
      .expect(200)

    expect(listTransactionsResponse.body.transactions).toEqual([
      expect.objectContaining({
        title: 'New transaction',
        amount: 5000,
      }),
    ])
  })

  it('should be able to get a specific transaction', async () => {
    const createTransactionResponse = await supertest(app.server)
      .post('/transactions')
      .send({
        title: 'New transaction',
        amount: 5000,
        type: 'credit',
      })

    const cookies = createTransactionResponse.get('Set-Cookie') ?? []

    const listTransactionsResponse = await supertest(app.server)
      .get('/transactions')
      .set('Cookie', cookies)
      .expect(200)

    const transactionId = listTransactionsResponse.body.transactions[0].id

    const getTransactionResponse = await supertest(app.server)
      .get(`/transactions/${transactionId}`)
      .set('Cookie', cookies)
      .expect(200)

    expect(getTransactionResponse.body.transaction).toEqual(
      expect.objectContaining({
        title: 'New transaction',
        amount: 5000,
      }),
    )
  })

  it('should be able to get the summary', async () => {
    const createTransactionResponse = await supertest(app.server)
      .post('/transactions')
      .send({
        title: 'Credit transaction',
        amount: 5000,
        type: 'credit',
      })

    const cookies = createTransactionResponse.get('Set-Cookie') ?? []

    await supertest(app.server)
      .post('/transactions')
      .set('Cookie', cookies)
      .send({
        title: 'Debit transaction',
        amount: 2000,
        type: 'debit',
      })

    const summaryResponse = await supertest(app.server)
      .get('/transactions/summary')
      .set('Cookie', cookies)
      .expect(200)

    expect(summaryResponse.body.summary).toEqual({
      amount: 3000,
    })
  })
})

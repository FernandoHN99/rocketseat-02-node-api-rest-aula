import fastify from 'fastify'
import { transactionsRoutes } from './routes/transactions'
import cookie from '@fastify/cookie'

export const app = fastify()

// - Cookies -->  Formas da gente manter contexto entre requisições
//   - Eles são armazenados no navegador do usuário
//   - Uma vez criados no servidor, o navegador passa a enviar o cookie em todas as requisições para o mesmo domínio de forma automática. Exemplo: Identificação de usuário
app.register(cookie) // Isto é um plugin do fastify

// Middleware para todas as rotas da aplicação se eu quiser
// app.addHook('preHandler', async (request, reply) => {
//   console.log(`[${request.method}] ${request.url}`)
// })

// Isto é um plugin do fastify tb
app.register(transactionsRoutes, {
  prefix: 'transactions',
})

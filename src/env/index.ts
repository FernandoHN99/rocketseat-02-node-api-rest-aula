// Antes era: import 'dotenv/config'
// Utilizamos o config do dotenv para passar o path do arquivo .env que queremos utilizar, quando estamos em ambiente de testes ().env.test)
import { config } from 'dotenv'
import { z } from 'zod'

// A variável de ambiente NODE_ENV é carregada automaticamente como 'test' quando rodamos os testes com jest, ou neste caso o vitest. E portanto a partir dela conseguimos carregar o arquivo correto para testes.
// Lembando que estamos fazendo isso para ter um bd de testes separado do bd de desenvolvimento.
if (process.env.NODE_ENV === 'test') {
  config({ path: '.env.test' })
} else {
  config({ path: '.env' })
}

const envSchema = z.object({
  NODE_ENV: z.enum(['development', 'test', 'production']).default('production'),
  DATABASE_CLIENT: z.enum(['sqlite', 'pg']),
  DATABASE_URL: z.string(),
  SERVER_PORT: z.coerce.number().default(3333),
  // SERVER_PORT: z
  //   .string()
  //   .default('3333')
  //   .transform((port) => Number(port)),
})

const _env = envSchema.safeParse(process.env)
if (_env.success === false) {
  console.error('Invalid environment variables', _env.error.format())
  throw new Error('Invalid environment variables.')
}

export const env = _env.data

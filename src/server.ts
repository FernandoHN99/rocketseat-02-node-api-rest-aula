import { env } from './env'
import { app } from './app'

app
  .listen({
    host: 'RENDER' in process.env ? '0.0.0.0' : 'localhost',
    port: env.SERVER_PORT,
  })
  .then(() => {
    console.log('HTTP Server Running!')
  })

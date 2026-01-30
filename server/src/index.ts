import Fastify from 'fastify'
import cors from '@fastify/cors'

const fastify = Fastify({
  logger: true
})

await fastify.register(cors, {
  origin: 'http://localhost:5173'
})

fastify.get('/api/health', async () => {
  return { status: 'ok' }
})

try {
  await fastify.listen({ port: 5174 })
} catch (err) {
  fastify.log.error(err)
  process.exit(1)
}

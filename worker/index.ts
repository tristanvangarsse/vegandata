import { places } from './data/places.js'

export default {
  async fetch(request: Request): Promise<Response> {
    const url = new URL(request.url)

    if (url.pathname === '/api/v1/health') {
      return Response.json({
        status: 'ok',
        service: 'VeganData API',
      })
    }

    if (url.pathname === '/api/v1/places') {
      return Response.json({
        data: places,
      })
    }

    return new Response('Not found', {
      status: 404,
    })
  },
} satisfies ExportedHandler
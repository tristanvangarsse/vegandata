type Place = {
  id: string
  name: string
  type: 'restaurant' | 'cafe' | 'shop'
  veganStatus: 'fully_vegan'
  city: string
  countryCode: string
}

const places: Place[] = [
  {
    id: 'place-001',
    name: 'Demo Vegan Brussels',
    type: 'restaurant',
    veganStatus: 'fully_vegan',
    city: 'Brussels',
    countryCode: 'BE',
  },
  {
    id: 'place-002',
    name: 'Demo Vegan Antwerp',
    type: 'cafe',
    veganStatus: 'fully_vegan',
    city: 'Antwerp',
    countryCode: 'BE',
  },
]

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
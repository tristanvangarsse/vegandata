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
    const country = url.searchParams.get('country')
    const city = url.searchParams.get('city')
    const type = url.searchParams.get('type')

    const filteredPlaces = places.filter((place) => {
        if (
        country &&
        place.countryCode.toLowerCase() !== country.toLowerCase()
        ) {
        return false
        }

        if (
        city &&
        place.city.toLowerCase() !== city.toLowerCase()
        ) {
        return false
        }

        if (
        type &&
        place.type.toLowerCase() !== type.toLowerCase()
        ) {
        return false
        }

        return true
    })

    return Response.json({
        data: filteredPlaces,
        meta: {
        count: filteredPlaces.length,
        },
    })
    }

    const placePathPrefix = '/api/v1/places/'

    if (url.pathname.startsWith(placePathPrefix)) {
      const placeId = url.pathname.slice(placePathPrefix.length)

      const place = places.find((candidate) => candidate.id === placeId)

      if (!place) {
        return Response.json(
          {
            error: {
              code: 'PLACE_NOT_FOUND',
              message: 'The requested place does not exist.',
            },
          },
          {
            status: 404,
          },
        )
      }

      return Response.json({
        data: place,
      })
    }

    return Response.json(
      {
        error: {
          code: 'ROUTE_NOT_FOUND',
          message: 'The requested API route does not exist.',
        },
      },
      {
        status: 404,
      },
    )
  },
} satisfies ExportedHandler
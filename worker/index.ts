import { places } from './data/places.js'

const API_VERSION = '1.0'
const DATA_VERSION = 'demo-1'

const allowedTypes = ['restaurant', 'cafe', 'shop']

function jsonResponse(
  body: unknown,
  init: ResponseInit = {},
): Response {
  const headers = new Headers(init.headers)

  headers.set('Cache-Control', 'no-store')
  headers.set('X-API-Version', API_VERSION)
  headers.set('X-Data-Version', DATA_VERSION)

  return Response.json(body, {
    ...init,
    headers,
  })
}

export const worker = {
  async fetch(request: Request): Promise<Response> {
    const url = new URL(request.url)

    if (url.pathname === '/api/v1/health') {
      return jsonResponse({
        status: 'ok',
        service: 'VeganData API',
        meta: {
            apiVersion: API_VERSION,
            dataVersion: DATA_VERSION,
        },
      })
    }

    if (url.pathname === '/api/v1/places') {
      const country = url.searchParams.get('country')
      const city = url.searchParams.get('city')
      const type = url.searchParams.get('type')

      if (type && !allowedTypes.includes(type.toLowerCase())) {
        return jsonResponse(
          {
            error: {
              code: 'INVALID_FILTER',
              message: `Unsupported place type: ${type}`,
              details: {
                parameter: 'type',
                allowedValues: allowedTypes,
              },
            },
          },
          {
            status: 400,
          },
        )
      }

      if (country && country.length !== 2) {
        return jsonResponse(
          {
            error: {
              code: 'INVALID_FILTER',
              message: 'Country must be a two-letter country code.',
              details: {
                parameter: 'country',
                example: 'BE',
              },
            },
          },
          {
            status: 400,
          },
        )
      }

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

      return jsonResponse({
        data: filteredPlaces,
        meta: {
          count: filteredPlaces.length,
          apiVersion: API_VERSION,
          dataVersion: DATA_VERSION,
        },
      })
    }

    const placePathPrefix = '/api/v1/places/'

    if (url.pathname.startsWith(placePathPrefix)) {
      const placeId = url.pathname.slice(placePathPrefix.length)

      const place = places.find((candidate) => candidate.id === placeId)

      if (!place) {
        return jsonResponse(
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

      return jsonResponse({
        data: place,
        meta: {
            apiVersion: API_VERSION,
            dataVersion: DATA_VERSION,
        },
      })
    }

    return jsonResponse(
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

export default worker
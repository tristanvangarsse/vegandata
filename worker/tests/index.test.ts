import { describe, expect, it } from 'vitest'
import { worker } from '../index.js'

function createRequest(path: string): Request {
  return new Request(`http://localhost${path}`)
}

describe('VeganData API', () => {
  it('returns the API health status', async () => {
    const response = await worker.fetch(
      createRequest('/api/v1/health'),
    )

    expect(response.status).toBe(200)

    expect(response.headers.get('Cache-Control')).toBe('no-store')
    expect(response.headers.get('X-API-Version')).toBe('1.0')
    expect(response.headers.get('X-Data-Version')).toBe('demo-1')

    expect(await response.json()).toEqual({
      status: 'ok',
      service: 'VeganData API',
      meta: {
        apiVersion: '1.0',
        dataVersion: 'demo-1',
      },
    })
  })

  it('returns all places', async () => {
    const response = await worker.fetch(
      createRequest('/api/v1/places'),
    )

    expect(response.status).toBe(200)

    const body = await response.json<{
      data: unknown[]
      meta: {
        count: number
        apiVersion: string
        dataVersion: string
      }
    }>()

    expect(body.data).toHaveLength(2)
    expect(body.meta.count).toBe(2)
  })

  it('filters places by city', async () => {
    const response = await worker.fetch(
      createRequest('/api/v1/places?city=Brussels'),
    )

    expect(response.status).toBe(200)

    const body = await response.json<{
      data: Array<{
        name: string
      }>
      meta: {
        count: number
      }
    }>()

    expect(body.meta.count).toBe(1)
    expect(body.data[0]?.name).toBe('Demo Vegan Brussels')
  })

  it('filters places without case sensitivity', async () => {
    const response = await worker.fetch(
      createRequest('/api/v1/places?type=CAFE'),
    )

    expect(response.status).toBe(200)

    const body = await response.json<{
      data: Array<{
        name: string
      }>
      meta: {
        count: number
      }
    }>()

    expect(body.meta.count).toBe(1)
    expect(body.data[0]?.name).toBe('Demo Vegan Antwerp')
  })

  it('rejects an unsupported place type', async () => {
    const response = await worker.fetch(
      createRequest('/api/v1/places?type=hotel'),
    )

    expect(response.status).toBe(400)

    const body = await response.json<{
      error: {
        code: string
      }
    }>()

    expect(body.error.code).toBe('INVALID_FILTER')
  })

  it('rejects an invalid country code', async () => {
    const response = await worker.fetch(
      createRequest('/api/v1/places?country=Belgium'),
    )

    expect(response.status).toBe(400)

    const body = await response.json<{
      error: {
        code: string
      }
    }>()

    expect(body.error.code).toBe('INVALID_FILTER')
  })

  it('returns an empty list when a valid filter has no matches', async () => {
    const response = await worker.fetch(
      createRequest('/api/v1/places?city=Ghent'),
    )

    expect(response.status).toBe(200)

    const body = await response.json<{
      data: unknown[]
      meta: {
        count: number
      }
    }>()

    expect(body.data).toEqual([])
    expect(body.meta.count).toBe(0)
  })

  it('returns one place by ID', async () => {
    const response = await worker.fetch(
      createRequest('/api/v1/places/place-001'),
    )

    expect(response.status).toBe(200)

    const body = await response.json<{
      data: {
        id: string
        name: string
      }
    }>()

    expect(body.data.id).toBe('place-001')
    expect(body.data.name).toBe('Demo Vegan Brussels')
  })

  it('returns 404 when a place does not exist', async () => {
    const response = await worker.fetch(
      createRequest('/api/v1/places/place-999'),
    )

    expect(response.status).toBe(404)

    const body = await response.json<{
      error: {
        code: string
      }
    }>()

    expect(body.error.code).toBe('PLACE_NOT_FOUND')
  })

  it('returns 404 for an unknown API route', async () => {
    const response = await worker.fetch(
      createRequest('/api/v1/unknown'),
    )

    expect(response.status).toBe(404)

    const body = await response.json<{
      error: {
        code: string
      }
    }>()

    expect(body.error.code).toBe('ROUTE_NOT_FOUND')
  })
})
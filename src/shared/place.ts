export type PlaceType = 'restaurant' | 'cafe' | 'shop'

export type VeganStatus = 'fully_vegan'

export type Place = {
  id: string
  name: string
  type: PlaceType
  veganStatus: VeganStatus
  city: string
  countryCode: string
}
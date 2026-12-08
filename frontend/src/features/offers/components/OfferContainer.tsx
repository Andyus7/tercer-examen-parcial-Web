import { OfferCard } from './OfferCard'
import type { Offer } from '../types'

export function OfferContainer({ offers }: { offers: Offer[] }) {
  return (
    <ul className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
      {offers.map((offer) => (
        <li key={offer.id} className="min-w-0">
          <OfferCard offer={offer} />
        </li>
      ))}
    </ul>
  )
}

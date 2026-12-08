import type { Offer } from '../types'

export function OfferCard({ offer }: { offer: Offer }) {
  return (
    <article className="flex h-full flex-col gap-3 rounded-xl border border-dashed border-teal-800 bg-white p-4">
      <h3 className="break-words text-lg font-semibold">{offer.name}</h3>
      <dl className="mt-auto grid grid-cols-2 gap-3 border-t border-stone-100 pt-3 text-sm">
        <div>
          <dt className="text-slate-600">Código</dt>
          <dd className="font-mono font-semibold tracking-widest">{offer.code}</dd>
        </div>
        <div>
          <dt className="text-slate-600">Descuento</dt>
          <dd className="font-semibold text-teal-900">{offer.discountPercentage}%</dd>
        </div>
      </dl>
    </article>
  )
}

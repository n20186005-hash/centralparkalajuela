import { attractionPath, attractions, getNearbyRoute, nearbyPath, type NearbyLocale } from '@/lib/nearby';
import { nearbyLabels } from '@/lib/nearby-labels';
import { nearbyRoutes } from '@/lib/nearby-routes';

export default function NearbyLinks({ locale }: { locale: NearbyLocale }) {
  return (
    <section className="section-padding" id="nearby" style={{ background: 'var(--bg-secondary)' }}>
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <h2 className="font-display mb-6 text-3xl font-semibold sm:text-4xl">{nearbyLabels[locale].directory}</h2>
        <div className="grid gap-5 sm:grid-cols-3">
          {nearbyRoutes.map(({ id, visits }) => (
            <div key={id} className="rounded-2xl border p-6" style={{ background: 'var(--card-bg)', borderColor: 'var(--border-color)' }}>
              <h3 className="font-display text-lg font-semibold">
                <a className="underline" href={`/${locale}${nearbyPath}#${id}`}>{visits[locale][0]}</a>
              </h3>
              <ul className="mt-3 space-y-2 text-sm" style={{ color: 'var(--accent)' }}>
                {attractions.filter((place) => getNearbyRoute(place) === id).map((place) => (
                  <li key={place.slug}><a className="underline" href={`/${locale}${attractionPath(place.slug)}`}>{place.visits[locale][0]}</a></li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

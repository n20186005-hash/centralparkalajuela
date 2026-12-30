import Reviews from '@/components/Reviews';
import TransportSection from '@/components/TransportSection';
import BasicInfo from '@/components/BasicInfo';
import { setRequestLocale, getTranslations } from 'next-intl/server';
import type { Metadata } from 'next';
import TopicTopBar from '@/components/TopicTopBar';
import Footer from '@/components/Footer';
import RouteSection from '@/components/RouteSection';
import HistoryTimeline from '@/components/HistoryTimeline';
import Wildlife from '@/components/Wildlife';
import Legends from '@/components/Legends';
import Gallery from '@/components/Gallery';
import { topicMetadata, buildTopicBreadcrumb } from '@/lib/topic-seo';

import { attractionPath, attractions, getNearbyRoute, nearbyPath, type NearbyLocale } from '@/lib/nearby';
import { nearbyRoutes } from '@/lib/nearby-routes';
import { nearbyLabels } from '@/lib/nearby-labels';

const PATH = nearbyPath;
const KEY = 'queHacerCerca';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: NearbyLocale }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'topics' });
  return topicMetadata(locale, PATH, t(`${KEY}.title`), t(`${KEY}.intro`));
}

export default async function CercaPage({
  params,
}: {
  params: Promise<{ locale: NearbyLocale }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: 'topics' });
  const ht = await getTranslations({ locale, namespace: 'header' });
  const breadcrumb = buildTopicBreadcrumb(PATH, locale, t(`${KEY}.crumb`));

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }}
      />
      <TopicTopBar />
      <main>
        <div className="max-w-5xl mx-auto px-4 sm:px-6 pt-12 pb-6" style={{ background: 'var(--bg-primary)' }}>
          <a
            href={`/${locale}`}
            className="inline-flex items-center gap-2 text-sm font-medium mb-6 transition-colors"
            style={{ color: 'var(--accent)' }}
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <line x1="19" y1="12" x2="5" y2="12" />
              <polyline points="12 19 5 12 12 5" />
            </svg>
            {ht('backToHome')}
          </a>
          <h1
            className="font-display text-3xl sm:text-4xl font-bold mb-3"
            style={{ color: 'var(--text-primary)' }}
          >
            {t(`${KEY}.title`)}
          </h1>
          <p className="text-sm sm:text-base leading-relaxed max-w-2xl" style={{ color: 'var(--text-muted)' }}>
            {t(`${KEY}.intro`)}
          </p>
        </div>

        <section className="mx-auto max-w-5xl px-4 pb-8 sm:px-6">
          <h2 className="font-display mb-4 text-2xl font-bold">{nearbyLabels[locale].directory}</h2>
          <a href={`/${locale}/travel-map`} className="block py-3 text-lg font-semibold underline" style={{ color: 'var(--accent)' }}>
            {({ es: 'Mapa de Alajuela · 5 rutas', en: 'Alajuela travel map · 5 routes', zh: '阿拉胡埃拉旅行地图 · 五条路线', fr: 'Carte d’Alajuela · 5 circuits' })[locale]}
          </a>
          {nearbyRoutes.map(({ id, visits }) => (
            <section key={id} id={id} className="mt-6">
              <h3 className="font-display text-xl font-semibold">{visits[locale][0]}</h3>
              <p className="my-3 max-w-3xl text-sm leading-relaxed">{visits[locale][1]}</p>
              <ul className="grid gap-4 sm:grid-cols-2">
                {attractions.filter((place) => getNearbyRoute(place) === id).map((place) => (
                  <li key={place.slug} className="rounded-lg border p-4" style={{ background: 'var(--card-bg)', borderColor: 'var(--border-color)' }}>
                    <a href={`/${locale}${attractionPath(place.slug)}`} className="font-semibold underline" style={{ color: 'var(--accent)' }}>
                      {place.visits[locale][0]}
                    </a>
                    <p className="mt-2 text-sm">{place.visits[locale][1]}</p>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </section>

        <BasicInfo />
        <RouteSection />
        <HistoryTimeline />
        <Wildlife />
        <Legends />
        <Gallery />
        <TransportSection />
        <Reviews />
      </main>
      <Footer />
    </>
  );
}

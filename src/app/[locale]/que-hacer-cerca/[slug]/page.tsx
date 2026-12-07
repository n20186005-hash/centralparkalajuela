import type { ReactNode } from 'react';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { setRequestLocale } from 'next-intl/server';
import Footer from '@/components/Footer';
import TopicTopBar from '@/components/TopicTopBar';
import { attractionMap, attractionPath, attractions, getNearbyRoute, nearbyPath, photoSource, type NearbyLocale } from '@/lib/nearby';
import { nearbyRoutes } from '@/lib/nearby-routes';
import { editorialLabels, managementContext, nearbyEditorial } from '@/lib/nearby-editorial';
import { nearbyExtraFAQ, nearbyPractical, nearbyStay, practicalLabels } from '@/lib/nearby-practical';
import { nearbyLabels } from '@/lib/nearby-labels';
import { SITE } from '@/lib/site';
import { topicHreflang } from '@/lib/topic-seo';

type Props = { params: Promise<{ locale: NearbyLocale; slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return attractions.map(({ slug }) => ({ slug }));
}

function getAttraction(slug: string) {
  const place = attractions.find((entry) => entry.slug === slug);
  if (!place) notFound();
  return place;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, slug } = await params;
  const place = getAttraction(slug);
  const [title, description] = place.visits[locale];
  const alternates = topicHreflang(locale, attractionPath(slug));
  const image = `${SITE.url}/nearby/${slug}.jpg`;
  return {
    title,
    description,
    alternates,
    openGraph: { title, description, url: alternates.canonical, images: [{ url: image, alt: title }] },
    twitter: { card: 'summary_large_image', title, description, images: [image] },
  };
}

export default async function AttractionPage({ params }: Props) {
  const { locale, slug } = await params;
  setRequestLocale(locale);
  const place = getAttraction(slug);
  const [name, description, location, access, highlight, photoTip] = place.visits[locale];
  const labels = nearbyLabels[locale];
  const copy = editorialLabels[locale];
  const [history, features, approach, question, answer] = nearbyEditorial[slug][locale];
  const context = managementContext[slug]?.[locale];
  const practical = practicalLabels[locale];
  const [type, hours, fees, notice] = nearbyPractical[slug][locale];
  const faq = [[question, answer], [copy.access, access], [copy.arrive, approach], [copy.see, features], [copy.photo, photoTip], [practical.charge, fees], [practical.prepare, notice], nearbyExtraFAQ[slug][locale]];
  const routeId = getNearbyRoute(place);
  const route = nearbyRoutes.find(({ id }) => id === routeId);
  const directory = `/${locale}${nearbyPath}`;
  const url = `${SITE.url}/${locale}${attractionPath(slug)}`;
  const map = attractionMap(place);
  const image = `/nearby/${slug}.jpg`;
  const structuredData = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'TouristAttraction', '@id': `${url}#attraction`, name, description, url,
        image: `${SITE.url}${image}`, hasMap: map, inLanguage: locale,
        address: { '@type': 'PostalAddress', addressLocality: place.locality ?? 'Alajuela', addressRegion: 'Alajuela', addressCountry: 'CR' },
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: labels.directory, item: `${SITE.url}${directory}` },
          { '@type': 'ListItem', position: 2, name, item: url },
        ],
      },
    ],
  };

  return (
    <>
      <TopicTopBar detailPath={attractionPath(slug)} />
      <main className="mx-auto max-w-5xl px-4 py-12 sm:px-6" style={{ color: 'var(--text-primary)' }}>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, '\\u003c') }} />
        <a href={`${directory}#${routeId}`} className="mb-6 inline-block text-sm font-medium underline" style={{ color: 'var(--accent)' }}>{labels.directory}</a>
        <h1 className="font-display text-3xl font-bold sm:text-4xl">{name}</h1>
        <p className="mt-3 max-w-2xl leading-relaxed">{description}</p>
        <p className="mt-3 text-sm">{hours} · <a className="underline" href="#visitor-reviews">{labels.reviews}</a></p>
        <a href={map} className="mt-3 inline-block font-medium underline" style={{ color: 'var(--accent)' }}>{copy.map} · {name}</a>
        <figure className="mt-6 max-w-3xl">
          {/* Local photo, exported as a static asset. */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={image} alt={name} className="aspect-[16/9] w-full rounded-lg object-cover" />
          <figcaption className="mt-2 text-sm">
            {(slug === 'ermita-el-llano' || slug === 'volcan-poas') && <span>{copy.olderPhoto} · </span>}<a href={photoSource(place)} className="underline">{labels.credit}</a></figcaption>
        </figure>
        <GuideSection title={`${practical.explore} ${name}`}>
          <p>{description} {approach}</p>
        </GuideSection>
        <GuideSection title={labels.tips}>
          <p>{highlight}</p>
        </GuideSection>
        <GuideSection title={copy.features}>
          <p>{features}</p>
        </GuideSection>
        <section className="mt-8 rounded-2xl border p-5 sm:p-6" style={{ background: 'var(--card-bg)', borderColor: 'var(--border-color)' }}>
          <h2 className="font-display text-2xl font-semibold">{copy.about} {name}</h2>
          {place.operator && <p className="mt-3"><strong>{labels.operator}</strong> · <span lang="es">{place.operator}</span></p>}
          {context && <p className="mt-3 leading-relaxed">{context}</p>}
          <p className="mt-3 leading-relaxed">{history} {access}</p>
          <a className="mt-3 inline-block text-sm underline" href={place.managementSource ?? place.source}>{labels.source}</a>
        </section>
        <GuideSection title={labels.info}>
          <table className="w-full text-left text-sm" style={{ background: 'var(--card-bg)' }}>
            <tbody>
              {[[practical.type, type], [labels.location, location], [practical.hours, hours], [practical.fees, fees], ...(place.operator ? [[labels.operator, place.operator]] : [])].map(([label, value]) => (
                <tr key={label} className="border-b" style={{ borderColor: 'var(--border-color)' }}>
                  <th scope="row" className="p-3 align-top font-medium">{label}</th><td className="p-3" lang={label === labels.operator ? "es" : undefined}>{value}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </GuideSection>
        <GuideSection title={practical.hours}>
          <p>{hours}</p>
          {access !== hours && <p className="mt-2">{access}</p>}
        </GuideSection>
        <GuideSection title={practical.fees}>
          <p>{fees}</p>
          {place.booking && <a href={place.booking} className="mt-2 inline-block underline">SINAC</a>}
        </GuideSection>
        <GuideSection title={labels.transport}>
          <p>{route?.visits[locale][2]}</p>
          <p className="mt-2">{approach}</p>
          {routeId === 'poas' && <a className="mt-2 inline-block underline" href="https://sinac.go.cr/ES/ac/accvc/pnvp/Paginas/comollegar.aspx">{labels.transport} · SINAC</a>}
        </GuideSection>
        <GuideSection title={copy.history}>
          <p>{history}</p>
        </GuideSection>
        <section className="mt-8">
          <h2 className="font-display text-2xl font-semibold">{copy.route}</h2>
          <ol className="mt-3 list-decimal space-y-2 pl-6">
            <li>{approach}</li>
            <li>{highlight}</li>
            <li><a className="underline" href={`${directory}#${routeId}`}>{route?.visits[locale][0]}</a></li>
          </ol>
        </section>
        <GuideSection title={practical.notice}>
          <p>{notice}</p>
        </GuideSection>
        <section className="mt-8">
          <h2 className="font-display text-2xl font-semibold">{labels.photos}</h2>
          <p className="mt-3 leading-relaxed">{photoTip}</p>
        </section>
        <GuideSection title={practical.stay}>
          <p>{nearbyStay[routeId][locale]}</p>
        </GuideSection>
        <section className="mt-8" id="visitor-reviews">
          <h2 className="font-display text-2xl font-semibold">{labels.reviews}</h2>
          <a className="mt-3 inline-block underline" href={map}>{labels.reviewsLink}</a>
        </section>
        <GuideSection title={practical.arrival}>
          <p>{location}</p>
          <a className="mt-2 inline-block underline" href={map}>{copy.map} · {name}</a>
          <p className="mt-3"><a href={place.source} className="underline">{labels.source}</a></p>
        </GuideSection>
        <section className="mt-8">
          <h2 className="font-display text-2xl font-semibold">{copy.faq}</h2>
          <div className="mt-3 divide-y" style={{ borderColor: 'var(--border-color)' }}>
            {faq.map(([prompt, response]) => (
              <details key={prompt} className="py-3">
                <summary className="cursor-pointer font-medium">{prompt}</summary>
                <p className="mt-2 leading-relaxed">{response}</p>
              </details>
            ))}
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}

function GuideSection({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="mt-8">
      <h2 className="font-display text-2xl font-semibold">{title}</h2>
      <div className="mt-3 leading-relaxed">{children}</div>
    </section>
  );
}

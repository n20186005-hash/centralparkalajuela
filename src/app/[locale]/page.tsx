import { SITE } from '@/lib/site';
import NearbyLinks from '@/components/NearbyLinks';
import type { NearbyLocale } from '@/lib/nearby';
import { getMessages, setRequestLocale } from 'next-intl/server';
import Header from '@/components/Header';
import Hero from '@/components/Hero';
import Intro from '@/components/Intro';
import WeatherSection from '@/components/WeatherSection';
import BasicInfo from '@/components/BasicInfo';
import HistoryTimeline from '@/components/HistoryTimeline';
import Legends from '@/components/Legends';
import RouteSection from '@/components/RouteSection';
import Wildlife from '@/components/Wildlife';
import HoursSection from '@/components/HoursSection';
import FacilitiesSection from '@/components/FacilitiesSection';
import TicketsSection from '@/components/TicketsSection';
import TransportSection from '@/components/TransportSection';
import TopicLinks from '@/components/TopicLinks';
import Layover from '@/components/Layover';
import Gallery from '@/components/Gallery';
import Reviews from '@/components/Reviews';
import FAQSection from '@/components/FAQSection';
import SourcesSection from '@/components/SourcesSection';
import MapEmbed from '@/components/MapEmbed';
import Footer from '@/components/Footer';
import { fetchWeather } from '@/lib/weather';

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'TouristAttraction',
  '@id': `${SITE.url}/#attraction`,
  name: `${SITE.attractionShortName} (${SITE.attractionFullName})`,
  alternateName: [
    SITE.attractionFullName,
    SITE.attractionShortName,
    'Parque Central',
    'Parque de los Mangos',
    'Plaza del Benemérito General Guardia',
    'Parc Central d\'Alajuela',
    '阿拉胡埃拉中央公园',
    'Ciudad de los Mangos',
  ],
  description:
    'A free, 24-hour urban park in the heart of Alajuela, Costa Rica — the "City of Mangoes" (Ciudad de los Mangos) — known for its century-old mango trees, the central octagonal kiosk, and abundant urban wildlife including sloths, green iguanas and red-fronted parakeets.',
  url: SITE.url,
  image: [`${SITE.url}${SITE.heroImage}`],
  isAccessibleForFree: true,
  publicAccess: true,
  smokingAllowed: false,
  hasMap: SITE.mapsShareUrl,
  sameAs: [SITE.mapsShareUrl, SITE.govtTourismUrl, SITE.municipalityUrl],
  openingHours: '24/7',
  openingHoursSpecification: [
    {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: [
        'Monday',
        'Tuesday',
        'Wednesday',
        'Thursday',
        'Friday',
        'Saturday',
        'Sunday',
      ],
      opens: '00:00',
      closes: '23:59',
    },
  ],
  geo: {
    '@type': 'GeoCoordinates',
    latitude: SITE.latitude,
    longitude: SITE.longitude,
  },
  address: {
    '@type': 'PostalAddress',
    streetAddress: SITE.attractionFullName,
    addressLocality: SITE.city,
    addressRegion: SITE.province,
    postalCode: SITE.postalCode,
    addressCountry: SITE.countryCode,
  },
  touristType: ['Families', 'Nature lovers', 'Transit passengers', 'Backpackers'],
  additionalProperty: [
    {
      '@type': 'PropertyValue',
      name: 'Airport proximity',
      value: 'Only 5-10 minutes by car from Juan Santamaría International Airport (SJO)',
    },
    {
      '@type': 'PropertyValue',
      name: 'Google Maps Plus Code',
      value: SITE.plusCode,
    },
  ],
  containsPlace: {
    '@type': 'TouristAttraction',
    name: 'Central Kiosk (Quiosco)',
    description:
      'The iconic octagonal domed kiosk at the center of the park, built during the late-19th-century urban beautification of Alajuela.',
  },
};

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: NearbyLocale }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const messages = await getMessages();
  // Localized FAQPage structured data (mirrors the visible FAQ section).
  const rawMessages = messages as any;
  const faqItems: Array<{ q: string; a: string }> = Array.isArray(rawMessages?.faq?.items)
    ? rawMessages.faq.items.filter(
        (it: any) => it && typeof it.q === 'string' && typeof it.a === 'string'
      )
    : [];
  const faqLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqItems.map((it) => ({
      '@type': 'Question',
      name: it.q,
      acceptedAnswer: { '@type': 'Answer', text: it.a },
    })),
  };
  // Server-side weather snapshot: fetched and cached during page generation.
  const weatherInitial = await fetchWeather();

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c') }} />
      {faqLd.mainEntity.length > 0 && (
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd).replace(/</g, '\\u003c') }} />
      )}
      <Header />
      <main>
        <Hero />
        <Intro />
        <WeatherSection initial={weatherInitial} />
        <BasicInfo />
        <HistoryTimeline />
        <Legends />
        <RouteSection />
        <Wildlife />
        <HoursSection />
        <FacilitiesSection />
        <TicketsSection />
        <TransportSection />
        <TopicLinks />
        <NearbyLinks locale={locale} />
        <Layover />
        <Gallery />
        <Reviews />
        <FAQSection />
        <SourcesSection />
        <MapEmbed />
      </main>
      <Footer />
    </>
  );
}

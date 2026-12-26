import { NextIntlClientProvider } from 'next-intl';
import { getMessages, setRequestLocale } from 'next-intl/server';
import { notFound } from 'next/navigation';
import { routing } from '@/i18n/routing';
import type { Metadata, Viewport } from 'next';
import { SITE } from '@/lib/site';

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

const SITE_URL = SITE.url;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const messages = (await import(`@/messages/${locale}.json`)).default;
  const baseUrl = SITE_URL;

  // Per-locale absolute URLs for hreflang / canonical (kept in sync with routing).
  const urlFor = (l: string) => `${baseUrl}/${l}`;
  const selfUrl = urlFor(locale);
  const languages: Record<string, string> = {
    'x-default': urlFor(routing.defaultLocale),
  };
  routing.locales.forEach((l) => {
    languages[l] = urlFor(l);
  });

  const localeMap: Record<string, string> = {
    zh: 'zh_CN',
    en: 'en_US',
    es: 'es_CR',
    fr: 'fr_FR',
  };

  const title = messages.meta?.title;
  const description = messages.meta?.description;
  const keywords = messages.meta?.keywords;
  const ogTitle = messages.meta?.ogTitle || title;
  const ogDescription = messages.meta?.ogDescription || description;
  const ogImageAlt = messages.meta?.ogImageAlt || title;
  const heroImageAbsolute = `${baseUrl}${SITE.heroImage}`;

  return {
    metadataBase: new URL(baseUrl),
    title,
    description,
    keywords,
    alternates: {
      canonical: selfUrl,
      languages,
    },
    openGraph: {
      title: ogTitle,
      description: ogDescription,
      url: selfUrl,
      siteName: `${SITE.attractionShortName} | ${SITE.attractionFullName}`,
      locale: localeMap[locale] || 'zh_CN',
      type: 'website',
      images: [
        {
          url: heroImageAbsolute,
          alt: ogImageAlt,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: ogTitle,
      description: ogDescription,
      images: [heroImageAbsolute],
    },
    icons: {
      icon: '/icons/icon-192.png',
      apple: '/icons/icon-192.png',
    },
    manifest: SITE.manifestPath,
    appleWebApp: {
      capable: true,
      title: SITE.attractionShortName,
      statusBarStyle: 'default',
    },
    formatDetection: {
      telephone: false,
    },
  };
}

export const viewport: Viewport = {
  themeColor: '#2d6375',
  width: 'device-width',
  initialScale: 1,
};

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  if (!routing.locales.includes(locale as any)) {
    notFound();
  }

  setRequestLocale(locale);
  const messages = await getMessages();

  const langMap: Record<string, string> = {
    zh: 'zh-CN',
    en: 'en',
    es: 'es',
    fr: 'fr',
  };

  return (
    <html lang={langMap[locale] || 'zh-CN'} suppressHydrationWarning>
      <head>
    <meta name="google-adsense-account" content="ca-pub-9279583389810634" />
    <template data-adsense-disabled="" dangerouslySetInnerHTML={{ __html: "<script async src=\"https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-9279583389810634\" crossorigin=\"anonymous\"></script>" }} />


        {/* GA4 */}
        <script async src={`https://www.googletagmanager.com/gtag/js?id=${SITE.ga4Id}`} />
        <script
          dangerouslySetInnerHTML={{
            __html: `window.dataLayer = window.dataLayer || []; function gtag(){dataLayer.push(arguments);} gtag('js', new Date()); gtag('config', '${SITE.ga4Id}', { anonymize_ip: true });`,
          }}
        />

        {/* PWA registration */}
        <script
          dangerouslySetInnerHTML={{
            __html: `if ('serviceWorker' in navigator) { window.addEventListener('load', function () { navigator.serviceWorker.register('${SITE.swPath}').catch(function () {}); }); }`,
          }}
        />

        {/* Theme bootstrap (no-flash) */}
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                try {
                  var theme = localStorage.getItem('theme');
                  if (theme === 'dark') {
                    document.documentElement.setAttribute('data-theme', 'dark');
                  }
                } catch(e) {}
              })();
            `,
          }}
        />

      </head>
      <body className="min-h-screen">
        <NextIntlClientProvider messages={messages}>
          {children}
        </NextIntlClientProvider>
      </body>
    </html>
  );
}

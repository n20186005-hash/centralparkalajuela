import { useTranslations } from 'next-intl';
import WeatherLive from './WeatherLive';

export default function WeatherSection() {
  const t = useTranslations('weather');

  return (
    <section id="weather" className="section-padding">
      <div className="max-w-5xl mx-auto">
        <h2
          className="font-display text-3xl sm:text-4xl font-semibold mb-2"
          style={{ color: 'var(--text-primary)' }}
        >
          {t('title')}
        </h2>
        <div className="w-12 h-0.5 mb-10" style={{ background: 'var(--accent)' }} />

        <WeatherLive />
      </div>
    </section>
  );
}

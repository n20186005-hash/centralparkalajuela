import { useLocale } from 'next-intl';
import { forecastUrl, forecastCopy } from '@/lib/weather';

export default function WeatherLive() {
  const locale = useLocale();
  const copy = forecastCopy[locale as keyof typeof forecastCopy] ?? forecastCopy.es;
  return <a href={forecastUrl} className="font-semibold underline underline-offset-4" rel="noreferrer">{copy.label}</a>;
}

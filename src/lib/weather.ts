export type WeatherCategory =
  | 'clear'
  | 'partly'
  | 'cloudy'
  | 'fog'
  | 'drizzle'
  | 'rain'
  | 'snow'
  | 'storm';

export interface WeatherDay {
  date: string; // YYYY-MM-DD
  code: number | null; // WMO weather code
  tmax: number | null;
  tmin: number | null;
  precip: number | null; // precipitation probability, percent
  uv: number | null; // daily max UV index
}

export interface WeatherData {
  temp: number | null;
  feels: number | null;
  humidity: number | null;
  wind: number | null; // km/h
  uv: number | null; // current UV index
  code: number | null;
  isDay: boolean;
  days: WeatherDay[];
}

export function weatherCategory(code: number | null | undefined): WeatherCategory {
  if (code === null || code === undefined) return 'cloudy';
  if (code === 0) return 'clear';
  if (code === 1 || code === 2) return 'partly';
  if (code === 3) return 'cloudy';
  if (code === 45 || code === 48) return 'fog';
  if (code === 51 || code === 53 || code === 55 || code === 56 || code === 57) return 'drizzle';
  if (
    code === 61 || code === 63 || code === 65 || code === 66 || code === 67 ||
    code === 80 || code === 81 || code === 82
  ) {
    return 'rain';
  }
  if (code === 71 || code === 73 || code === 75 || code === 77 || code === 85 || code === 86) {
    return 'snow';
  }
  if (code === 95 || code === 96 || code === 99) return 'storm';
  return 'cloudy';
}

export const forecastUrl = "https://www.imn.ac.cr/es/web/imn/reporte-pronostico-regional";
export const forecastCopy = {
  "es": {
    "label": "Pronóstico del IMN para el Valle Central",
    "privacy": "Este sitio no consulta automáticamente datos meteorológicos. Si abrís el pronóstico externo, se aplica la política de privacidad del sitio de destino."
  },
  "en": {
    "label": "IMN weather forecast for the Central Valley",
    "privacy": "This site does not automatically request weather data. The destination’s privacy policy applies when you open the external forecast."
  },
  "zh": {
    "label": "哥斯达黎加气象局：中央谷地预报",
    "privacy": "本站不会自动请求天气数据。打开外部预报后，适用目标网站的隐私政策。"
  },
  "fr": {
    "label": "Prévisions de l’IMN pour la vallée centrale",
    "privacy": "Ce site ne récupère pas automatiquement de données météo. Si vous ouvrez le lien externe, la politique de confidentialité du site de destination s’applique."
  }
};

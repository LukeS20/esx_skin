// WMO weather interpretation codes, used by the Open-Meteo API.
const WEATHER_CODES: Record<number, { label: string; emoji: string }> = {
  0: { label: 'Helder', emoji: '☀️' },
  1: { label: 'Overwegend helder', emoji: '🌤️' },
  2: { label: 'Gedeeltelijk bewolkt', emoji: '⛅' },
  3: { label: 'Bewolkt', emoji: '☁️' },
  45: { label: 'Mist', emoji: '🌫️' },
  48: { label: 'Rijp­mist', emoji: '🌫️' },
  51: { label: 'Lichte motregen', emoji: '🌦️' },
  53: { label: 'Motregen', emoji: '🌦️' },
  55: { label: 'Dichte motregen', emoji: '🌧️' },
  61: { label: 'Lichte regen', emoji: '🌦️' },
  63: { label: 'Regen', emoji: '🌧️' },
  65: { label: 'Zware regen', emoji: '🌧️' },
  71: { label: 'Lichte sneeuw', emoji: '🌨️' },
  73: { label: 'Sneeuw', emoji: '🌨️' },
  75: { label: 'Zware sneeuw', emoji: '❄️' },
  80: { label: 'Lichte buien', emoji: '🌦️' },
  81: { label: 'Buien', emoji: '🌧️' },
  82: { label: 'Zware buien', emoji: '⛈️' },
  95: { label: 'Onweer', emoji: '⛈️' },
  96: { label: 'Onweer met hagel', emoji: '⛈️' },
  99: { label: 'Zwaar onweer met hagel', emoji: '⛈️' },
};

export function describeWeatherCode(code: number): { label: string; emoji: string } {
  return WEATHER_CODES[code] ?? { label: 'Onbekend', emoji: '🌡️' };
}

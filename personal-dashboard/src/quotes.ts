export const QUOTES = [
  'Kleine stappen zijn nog steeds stappen.',
  'Doe vandaag wat je toekomstige zelf dankbaar voor is.',
  'Discipline is jezelf herinneren wat je wilt.',
  'Je hoeft het niet perfect te doen, je moet het gewoon doen.',
  'Rust is ook productief.',
  'Elke dag is een nieuwe kans om opnieuw te beginnen.',
  'Focus op vooruitgang, niet op perfectie.',
  'Wat je vandaag zaait, oogst je later.',
  'Vertrouw het proces.',
  'Je bent sterker dan je denkt.',
  'Een goede dag begint met een goede gedachte.',
  'Doe het bang, maar doe het.',
  'Consistentie wint van intensiteit.',
  'Alles wat de moeite waard is, kost tijd.',
  'Je bent niet te laat, je bent op tijd voor jouw pad.',
  'Adem in, laat los, ga door.',
  'Klein begonnen is ook begonnen.',
  'Wees geduldig met jezelf.',
  'Vandaag is een goede dag om iets nieuws te proberen.',
  'Vooruitgang, geen perfectie.',
  'Je grootste concurrent is wie je gisteren was.',
  'Maak er een gewoonte van, geen uitzondering.',
  'Rustig aan is ook vooruitgang.',
  'Geloof in de kracht van vandaag.',
  'Elke expert was ooit een beginner.',
  'Doe wat je kan, met wat je hebt, waar je bent.',
  'Motivatie krijg je door te beginnen, niet andersom.',
  'Je bent één beslissing verwijderd van een compleet andere dag.',
  'Blijf zacht voor jezelf, maar hou wel vol.',
  'Groei zit in het ongemakkelijke.',
];

export function quoteOfTheDay(date = new Date()): string {
  const start = new Date(date.getFullYear(), 0, 0);
  const diff = date.getTime() - start.getTime();
  const dayOfYear = Math.floor(diff / 86400000);
  return QUOTES[dayOfYear % QUOTES.length];
}

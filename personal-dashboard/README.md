# Mijn Dashboard

Een persoonlijk dashboard voor je iPhone met weer, agenda, taken en een dagelijkse motivatie-quote.
Gebouwd met [Expo](https://expo.dev) — je hebt hier **geen Mac en geen Apple Developer account**
voor nodig, want de app draait via de gratis **Expo Go** app op je telefoon.

## De app op je telefoon zetten

1. Installeer **Expo Go** uit de App Store op je iPhone.
2. Zorg dat je laptop/PC en je iPhone op hetzelfde wifi-netwerk zitten.
3. Draai op je computer, vanuit deze map:

   ```bash
   npm install
   npx expo start
   ```

4. Er verschijnt een QR-code in je terminal. Open de **Camera-app** op je iPhone, scan de code,
   en tik op de melding om 'm in Expo Go te openen.
5. De app draait nu live op je telefoon. Wijzigingen in de code verschijnen automatisch
   (of trek naar beneden in de app om te verversen).

## Wat zit erin

- **Weer** — huidige temperatuur en verwachting op basis van je locatie (via [Open-Meteo](https://open-meteo.com),
  gratis en zonder API-key). Vraagt eenmalig om locatietoestemming.
- **Agenda** — je eigen afspraken, handmatig toegevoegd en lokaal opgeslagen op je telefoon.
- **Taken** — een simpele to-do lijst, ook lokaal opgeslagen.
- **Quote van de dag** — wisselt elke dag automatisch.

Alle data (taken en agenda) wordt lokaal op je telefoon bewaard via `AsyncStorage` — er is geen
server of account bij betrokken.

## Volgende stappen (optioneel)

- Sync met je echte iPhone-agenda kan later toegevoegd worden, maar vereist een eigen
  app-build via [EAS Build](https://docs.expo.dev/build/introduction/) en een betaald
  Apple Developer account ($99/jaar), omdat Expo Go geen toegang geeft tot systeemagenda's.
- Widgets, extra kaarten (bv. gewoontes bijhouden) of een andere stijl kunnen we altijd
  toevoegen — het dashboard is opgezet met losse "cards" in `src/components/` zodat
  uitbreiden eenvoudig blijft.

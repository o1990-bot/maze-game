# Hoe maak je een Android/iOS app van je Maze Game

## Optie 1: Progressive Web App (PWA) - Makkelijkste en Snelste

### Stap 1: Deploy je website
1. Klik op de **"Publish"** knop rechtsboven in v0
2. Je website wordt automatisch gedeployed op Vercel
3. Je krijgt een URL zoals: `https://jouw-maze-game.vercel.app`

### Stap 2: Maak iconen
Maak de volgende iconen (gebruik Canva of Figma):
- `icon-192.png` (192x192px)
- `icon-512.png` (512x512px)
- `icon-maskable-192.png` (192x192px met veilige zone)
- `icon-maskable-512.png` (512x512px met veilige zone)

Upload deze naar de `/public` folder in je project.

### Stap 3: Installeer als app
**Op Android:**
1. Open je website in Chrome
2. Klik op menu (3 puntjes) → "Toevoegen aan startscherm"
3. De app wordt geïnstalleerd!

**Op iOS:**
1. Open je website in Safari
2. Klik op het "Deel" icoon
3. Kies "Zet op beginscherm"

**Voordelen:**
- Geen App Store goedkeuring nodig
- Direct beschikbaar
- Automatische updates
- Werkt offline (met Service Worker)

---

## Optie 2: Native App met Capacitor - Voor Google Play Store

### Wat je nodig hebt:
- Node.js geïnstalleerd
- Android Studio (voor Android app)
- Xcode (voor iOS app - alleen op Mac)
- Google Play Developer account ($25 eenmalig)
- Apple Developer account ($99 per jaar voor iOS)

### Stappen:

#### 1. Download je project
\`\`\`bash
# Klik op de 3 puntjes → "Download ZIP"
# Unzip en open in terminal/command prompt
cd jouw-maze-game
npm install
\`\`\`

#### 2. Installeer Capacitor
\`\`\`bash
npm install @capacitor/core @capacitor/cli
npm install @capacitor/android @capacitor/ios
npx cap init "Maze Game" "com.jouwnaam.mazegame"
\`\`\`

#### 3. Build je Next.js app
\`\`\`bash
npm run build
\`\`\`

#### 4. Voeg platforms toe
\`\`\`bash
# Voor Android
npx cap add android

# Voor iOS (alleen op Mac)
npx cap add ios
\`\`\`

#### 5. Kopieer je gebouwde app
\`\`\`bash
npx cap copy
npx cap sync
\`\`\`

#### 6. Open in Android Studio
\`\`\`bash
npx cap open android
\`\`\`

#### 7. Maak een signed APK/AAB
In Android Studio:
1. Build → Generate Signed Bundle/APK
2. Kies "Android App Bundle" (AAB)
3. Maak een nieuwe keystore (bewaar deze goed!)
4. Build je app

#### 8. Upload naar Google Play Console
1. Ga naar [Google Play Console](https://play.google.com/console)
2. Maak een nieuw developer account ($25)
3. Maak een nieuwe app
4. Upload je AAB file
5. Vul alle gegevens in (screenshots, beschrijving, etc.)
6. Dien in voor review

**Verwachte tijd:** 1-3 dagen voor goedkeuring

---

## Optie 3: React Native / Expo (Meest Geavanceerd)

### Stap 1: Converteer naar React Native
Dit vereist het herschrijven van je app voor React Native. Expo maakt dit makkelijker:

\`\`\`bash
npx create-expo-app maze-game
cd maze-game
\`\`\`

Kopieer je game logica en converteer de UI naar React Native componenten.

### Stap 2: Build met EAS
\`\`\`bash
npm install -g eas-cli
eas login
eas build:configure
eas build --platform android
\`\`\`

---

## Aanbeveling: Start met PWA

**Waarom PWA eerst?**
1. ✅ **Geen kosten** - Geen developer accounts nodig
2. ✅ **Direct beschikbaar** - Binnen 5 minuten live
3. ✅ **Automatische updates** - Geen app store goedkeuring
4. ✅ **Cross-platform** - Werkt op Android, iOS, Desktop
5. ✅ **Test je game** - Zie of mensen het leuk vinden
6. ✅ **Geen herschrijven** - Je huidige code werkt direct

**Later naar Google Play:**
Als je game populair wordt, kun je altijd nog een native app maken met Capacitor. Dan heb je al bewezen dat mensen je game willen spelen!

---

## Meer Levels Toevoegen in de Toekomst

Om het maximale aantal levels te verhogen:

1. Open `app/page.tsx`
2. Zoek naar `const MAX_LEVELS = 10000`
3. Verander het naar bijvoorbeeld `const MAX_LEVELS = 50000`
4. Deploy opnieuw

De game genereert automatisch nieuwe levels on-demand. Je hoeft niets extra's te programmeren!

---

## Support & Vragen

**Belangrijke links:**
- PWA Documentation: https://web.dev/progressive-web-apps/
- Capacitor Docs: https://capacitorjs.com/
- Google Play Console: https://play.google.com/console
- Vercel Deployment: Klik gewoon op "Publish" in v0!

**Tips:**
- Test je PWA eerst op je telefoon
- Vraag vrienden om feedback
- Monitor je analytics om te zien welke levels moeilijk zijn
- Overweeg ads of in-app purchases voor inkomsten

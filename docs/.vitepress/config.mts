import { defineConfig } from 'vitepress'
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

// Indirizzo pubblico definitivo del sito (usato per sitemap e canonical dei redirect).
const SITE_URL = 'https://www.glicemiadistanza.it'

// Vecchi slug WordPress -> nuove pagine. Vedi REDIRECTS.md.
const redirectsFile = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../../redirects.json')

function escapeHtml(s: string) {
  return s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')
}

// Per ogni voce di redirects.json genera dist/<slug>/index.html, cosi' i vecchi
// indirizzi https://www.glicemiadistanza.it/<slug>/ portano alla nuova pagina.
function writeRedirectStubs(outDir: string) {
  const map = JSON.parse(fs.readFileSync(redirectsFile, 'utf-8')) as Record<string, string>
  let count = 0
  for (const [slug, route] of Object.entries(map)) {
    if (slug.startsWith('_')) continue
    const stub = path.join(outDir, slug, 'index.html')
    if (fs.existsSync(stub)) continue // esiste gia' una pagina vera a questo indirizzo
    // Se esiste anche <slug>.html, punta al file per evitare un giro di redirect.
    const target = fs.existsSync(path.join(outDir, slug + '.html')) && route === '/' + slug ? route + '.html' : route
    const href = escapeHtml(target)
    const canonical = escapeHtml(SITE_URL + route)
    fs.mkdirSync(path.dirname(stub), { recursive: true })
    fs.writeFileSync(
      stub,
      `<!DOCTYPE html>
<html lang="it">
<head>
<meta charset="utf-8">
<title>Pagina spostata</title>
<link rel="canonical" href="${canonical}">
<meta name="robots" content="noindex">
<meta http-equiv="refresh" content="0; url=${href}">
<script>location.replace(${JSON.stringify(target)} + location.hash)</script>
</head>
<body>
<p>Questa pagina è stata spostata: <a href="${href}">vai alla nuova pagina</a>.</p>
</body>
</html>
`,
    )
    count++
  }
  console.log(`redirects: ${count} stub generati da redirects.json`)
}

// ── Add pages here ──────────────────────────────────────────────────────────
const articoli = [
  {
    text: "L'evoluzione della terapia insulinica con microinfusore",
    link: '/articles/levoluzione-della-terapia-insulinica-con-microinfusore',
  },
  {
    text: 'La scelta del microinfusore',
    link: '/articles/la-scelta-del-microinfusore',
  },
  {
    text: 'Nightscout — introduzione generale',
    link: '/articles/nightscout',
  },
  {
    text: 'Glicemia al polso: quale smartwatch?',
    link: '/articles/glicemia-al-polso',
  },
  {
    text: 'Perdita segnale e "Trasmettitore non trovato"',
    link: '/articles/perdita-segnale-trasmettitore-non-trovato',
  },
  {
    text: 'Problemi con il follower LLink?',
    link: '/articles/problemi-follower-llink',
  },
  {
    text: 'Problemi con i server Dexcom Share?',
    link: '/articles/problemi-server-dexcom-share',
  },
  {
    text: 'CamAPS FX: far ripartire follower e smartwatch',
    link: '/articles/follower-camaps-fx',
  },
  {
    text: 'Dexcom G6: riavvio del sensore',
    link: '/articles/dexcom-g6-riavvio',
  },
  {
    text: 'Dexcom G6: ancoraggio del sensore',
    link: '/articles/dexcom-g6-ancoraggio',
  },
  {
    text: 'Somministrazione Glucagen Hypokit',
    link: '/articles/somministrazione-glucagen-hypokit',
  },
  {
    text: 'Tandem t:slim X2: caricare la cartuccia',
    link: '/articles/tandem-tslim-x2-caricare-la-cartuccia',
  },
]

const xdrip = [
  { text: 'Calibrare il FSL con xDrip', link: '/documentation/xdrip/calibrare-fsl-xdrip' },
  { text: 'CareLink follower con xDrip', link: '/documentation/xdrip/carelink-con-xdrip' },
  { text: 'Condividere i dati di xDrip con Tidepool', link: '/documentation/xdrip/condividere-i-dati-di-xdrip-con-tidepool' },
  { text: 'App Dexcom modificata – Installazione e funzionalità', link: '/documentation/xdrip/dexcom-g6-g7-app-modificata' },
  { text: 'Glicemia al polso con app Dexcom master o xDrip', link: '/documentation/xdrip/dexcom-xdrip-on-wear-watch' },
  { text: 'Dexcom G6 / ONE con xDrip', link: '/documentation/xdrip/dexcomg6-e-xdrip' },
  { text: 'Disabilitare il risparmio energetico per xDrip', link: '/documentation/xdrip/disabilitare-risparmio-energetico-xdrip' },
  { text: 'Passare da FSL 1 a FSL 2 con Miaomiao o Bubble', link: '/documentation/xdrip/fsl2-miaomiao-bubble' },
  { text: 'Installare xDrip per Android', link: '/documentation/xdrip/installare-xdrip-android' },
  { text: 'Ricevere le letture dal FSL 2 con xDrip', link: '/documentation/xdrip/l2-xdrip-collegamento-diretto' },
  { text: 'Master/Follower con xDrip', link: '/documentation/xdrip/masterfollower' },
  { text: 'Utilizzo di un algoritmo esterno con xDrip', link: '/documentation/xdrip/xdrip-algoritmo-esterno' },
  { text: 'xDrip come compagno dell\'app MASTER', link: '/documentation/xdrip/xdrip-compagno' },
  { text: 'Smartband Xiaomi e smartwatch Amazfit con xDrip', link: '/documentation/xdrip/xdrip-e-watchdrip' },
  { text: 'xDrip come follower di Dexcom G6 e G7', link: '/documentation/xdrip/xdrip-follower-dexcom' },
  { text: 'xDrip follower FSL 2 e 3', link: '/documentation/xdrip/xdrip-follower-fsl' },
  { text: 'Usare le predizioni con xDrip', link: '/documentation/xdrip/xdrip-predizioni' },
]

const xdrip4ios = [
  { text: 'Installare xDrip4iOS', link: '/documentation/xdrip4ios/installare-xdrip4ios' },
  { text: 'xDrip4iOS con sensori Dex', link: '/documentation/xdrip4ios/letture-dexcom' },
  { text: 'FSL 2 con xDrip4iOS – Collegamento diretto', link: '/documentation/xdrip4ios/fsl2-xdrip4ios-collegamento-diretto' },
]

const nightscout = [
  { text: 'Nightscout – Aggiornamento con Heroku', link: '/documentation/nightscout/heroku-aggiornare-nightscout' },
  { text: 'Monitor glicemia con M5Stack', link: '/documentation/nightscout/monitor-nightscout-m5stack' },
  { text: 'Nightscout su Azure + Atlas', link: '/documentation/nightscout/nightscoutazureatlas' },
  { text: 'Monitor Nightscout Clock', link: '/documentation/nightscout/nightscoutclock' },
  { text: 'Nightscout su Google Cloud', link: '/documentation/nightscout/nightscoutgooglecloud' },
  { text: 'Nightscout su Ionos', link: '/documentation/nightscout/nightscoutionos' },
  { text: 'Nightscout Pro – Abbonamento gestito', link: '/documentation/nightscout/nightscoutpro' },
  { text: 'Nightscout su Zehn.be – Abbonamento gestito', link: '/documentation/nightscout/nightscoutzehnbe' },
]

const amazfit = [
  { text: 'Amazfit Bip Lite con xDrip', link: '/documentation/amazfit/amazfit-bip-lite-con-xdrip' },
  { text: 'Amazfit con xDrip', link: '/documentation/amazfit/amazfit-con-xdrip' },
  { text: 'Smartwatch Amazfit con sistema operativo ZEPP OS', link: '/documentation/amazfit/smartwatch-amazfit-zepp-os' },
]

const fitbit = [
  { text: 'Fitbit: Le glicemie di Dexcom, xDrip o Nightscout', link: '/documentation/fitbit/fitbit-le-glicemie-di-dexcom-spike-xdrip-o-nightscout-su-smartwach-versa-e-ionic' },
  { text: 'Fitbit: sblocco quadranti personalizzati', link: '/documentation/fitbit/fitbit-sbloccare-quadranti-personalizzati' },
  { text: 'Sentinel Pro – Guida utente', link: '/documentation/fitbit/sentinel-pro-userguide1' },
  { text: 'Sentinel One – Guida utente', link: '/documentation/fitbit/sentineloneuserguide1' },
]

const garmin = [
  { text: 'Come leggere la glicemia con i dispositivi Garmin', link: '/documentation/garmin/come-leggere-la-glicemia-con-i-dispositivi-garmin-1' },
]

const wearos = [
  { text: 'Glicemia su smartwatch Wear OS', link: '/documentation/wearos/glicemia-su-smartwatch-wear-os' },
]

const xiaomi = [
  { text: 'Xiaomi MiBand 2, 3 e 4 con xDrip', link: '/documentation/xdrip/mi-band234-con-xdrip' },
  { text: 'Xiaomi MiBand 4, 5 e 6 con xDrip', link: '/documentation/xiaomi/xiaomi-miband-con-xdrip' },
]

const juggluco = [
  { text: 'Juggluco per Android (FSL 2/3, Dexcom G7)', link: '/documentation/juggluco/juggluco-android' },
  { text: 'Juggluco per Android con FSL 2 e xDrip', link: '/documentation/juggluco/juggluco-xdrip' },
  { text: 'Dexcom G7 diretto su Galaxy Watch', link: '/documentation/juggluco/juggluco-g7-wearos-diretto' },
]

const gluroo = [
  { text: 'Gluroo come sostituto di Nightscout', link: '/documentation/gluroo/gluroo' },
]

const glucodatahandler = [
  { text: 'Glicemia al polso con GlucoDataHandler', link: '/documentation/glucodatahandler/glucodatahandler' },
]

const sugarmate = [
  { text: 'Sugarmate follower di Dexcom, Nightscout e Gluroo', link: '/documentation/sugarmate/sugarmate-follower-di-dexcom-nightscout-gluroo' },
  { text: 'Sugarmate: glicemia Dexcom su Apple Watch', link: '/documentation/sugarmate/sugarmate-glicemie-di-dexcom-g5-su-apple-watch' },
]

const medtronic = [
  { text: 'Medtronic 640/670 G – Glicemie a distanza o su orologio', link: '/documentation/medtronic/medtronic-640-670-g-glicemie-a-distanza-o-su-orologio' },
]

const alexa_siri = [
  { text: 'Alexa con app Dexcom o xDrip', link: '/documentation/alexa-siri/alexa-con-app-dexcom-o-xdrip' },
  { text: 'Alexa e Nightscout in italiano', link: '/documentation/alexa-siri/alexa-e-nightscout-in-italiano' },
  { text: 'Collegare Siri a Nightscout – iPhone e Apple Watch', link: '/documentation/alexa-siri/collegare-siri-a-nightscout-iphone-e-apple-watch' },
]

const apple_watch = [
  { text: 'Visualizzare Nightscout su Apple Watch', link: '/documentation/apple-watch/come-visualizzare-la-pagina-nightscout-su-apple-watch' },
]

const android = [
  { text: 'Glicemia al polso con xDrip e Android Wear', link: '/documentation/android/glicemia-android-wear-xdrip' },
  { text: 'Abilitare ADB sullo smartwatch Huawei Watch 2', link: '/documentation/android/abilitare-adb-sullo-smartwatch-huawei-watch-2' },
  { text: 'Installare ADB Debug', link: '/documentation/android/installare-adb-debug' },
]
// ────────────────────────────────────────────────────────────────────────────

export default defineConfig({
  lang: 'it',
  title: 'Glicemiadistanza',
  description: 'Documentazione italiana per il gruppo Facebook Glicemiadistanza',
  base: '/',
  cleanUrls: true,

  sitemap: { hostname: SITE_URL },

  buildEnd(siteConfig) {
    writeRedirectStubs(siteConfig.outDir)
  },

  head: [
    ['link', { rel: 'icon', href: '/images/favicon.svg', type: 'image/svg+xml' }],
  ],

  themeConfig: {
    logo: '/images/logo.svg',
    siteTitle: 'Glicemiadistanza',

    nav: [
      { text: 'Home', link: '/' },
      { text: 'Chi siamo', link: '/chi-siamo' },
    ],

    sidebar: [
      { text: 'Articoli', items: articoli },
      { text: 'xDrip', items: xdrip },
      { text: 'xDrip4iOS', items: xdrip4ios },
      { text: 'Nightscout', items: nightscout },
      { text: 'Amazfit', items: amazfit },
      { text: 'Fitbit', items: fitbit },
      { text: 'Garmin', items: garmin },
      { text: 'Wear OS', items: wearos },
      { text: 'Xiaomi / Mi Band', items: xiaomi },
      { text: 'Juggluco', items: juggluco },
      { text: 'Gluroo', items: gluroo },
      { text: 'GlucoDataHandler', items: glucodatahandler },
      { text: 'Sugarmate', items: sugarmate },
      { text: 'Medtronic', items: medtronic },
      { text: 'Alexa / Siri', items: alexa_siri },
      { text: 'Apple Watch', items: apple_watch },
      { text: 'Android / ADB', items: android },
    ],

    socialLinks: [
      { icon: 'github', link: 'https://github.com/glicemiadistanza-it/doc' },
      { icon: 'facebook', link: 'https://www.facebook.com/groups/nightscout' },
    ],

    search: {
      provider: 'local',
      options: {
        translations: {
          button: {
            buttonText: 'Cerca',
            buttonAriaLabel: 'Cerca nella documentazione',
          },
          modal: {
            noResultsText: 'Nessun risultato per',
            resetButtonTitle: 'Cancella la ricerca',
            footer: {
              selectText: 'per selezionare',
              navigateText: 'per navigare',
              closeText: 'per chiudere',
            },
          },
        },
      },
    },

    footer: {
      message: 'Documentazione del gruppo Facebook Glicemiadistanza',
      copyright:
        "© Glicemiadistanza Admins — L'utilizzo è soggetto all'assunzione di esclusiva responsabilità personale.",
    },

    editLink: {
      pattern: 'https://github.com/glicemiadistanza-it/doc/edit/main/docs/:path',
      text: 'Modifica su GitHub',
    },

    lastUpdated: {
      text: 'Aggiornato il',
      formatOptions: { dateStyle: 'medium' },
    },

    outline: {
      level: [2, 3],
      label: 'In questa pagina',
    },

    notFound: {
      title: 'Pagina non trovata',
      quote: 'La pagina che cerchi non esiste più o è stata spostata. Usa il menu o la ricerca per trovare la guida.',
      linkText: 'Torna alla home',
      linkLabel: 'Torna alla home',
    },

    returnToTopLabel: 'Torna su',
    darkModeSwitchLabel: 'Tema',
    lightModeSwitchTitle: 'Passa alla modalità chiara',
    darkModeSwitchTitle: 'Passa alla modalità scura',
    sidebarMenuLabel: 'Menu',
  },
})

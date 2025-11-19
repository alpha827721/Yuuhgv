# Trading Platform

Una moderna applicazione web per il trading azionario con dashboard interattiva, gestione del portafoglio, cronologia ordini e analisi del mercato.

## Caratteristiche

✅ **Dashboard Intuitiva**
- Visualizzazione del saldo totale e andamento giornaliero
- Grafico interattivo con periodo selezionabile (1G, 1S, 1M, 3M, 1A)
- Statistiche principali (ROI, posizioni aperte, potere d'acquisto)

✅ **Gestione del Portafoglio**
- Visualizzazione delle posizioni aperte
- Calcolo automatico del guadagno/perdita
- Riepilogo dettagliato delle holding

✅ **Mercati & Watchlist**
- Ricerca in tempo reale dei simboli azionari
- Quotazioni aggiornate con percentuali di cambio
- Volume di trading visualizzato

✅ **Gestione Ordini**
- Creazione di ordini di acquisto/vendita
- Impostazione di stop loss personalizzati
- Cronologia completa degli ordini eseguiti

✅ **Profilo Utente**
- Statistiche personali (trade totali, win rate, esperienza)
- Impostazioni account
- Preferenze di notifica e sicurezza

✅ **Tema Scuro/Chiaro**
- Toggle tema con persistenza in localStorage
- Design responsive per desktop e mobile
- Transizioni fluide tra i temi

## Struttura del Progetto

```
trading-platform/
├── index.html              # Pagina principale HTML
├── css/
│   ├── style.css          # Stili globali e layout
│   └── components.css     # Stili componenti
├── js/
│   ├── main.js            # Logica principale e navigazione
│   ├── chart.js           # Implementazione dei grafici
│   └── data.js            # Dati mock
├── assets/
│   └── avatar.svg         # Avatar utente
└── README.md              # Questo file
```

## Come Eseguire

### Metodo 1: Browser Diretto (Consigliato)
1. Apri il file `index.html` direttamente con il browser (doppio click)
2. L'applicazione caricherà completamente

### Metodo 2: Local Server (Raccomandato per sviluppo)

#### Python 3
```bash
python -m http.server 8000
```

#### Python 2
```bash
python -m SimpleHTTPServer 8000
```

#### Node.js (con http-server)
```bash
npx http-server
```

Poi accedi a `http://localhost:8000` nel browser

### Metodo 3: VS Code Live Server
1. Installa l'estensione "Live Server"
2. Clicca su "Go Live" in basso a destra
3. L'app si aprirà automaticamente

## Uso dell'Applicazione

### Dashboard
- Visualizza il saldo totale, guadagno giornaliero e posizioni principali
- Clicca sui pulsanti di periodo per vedere diversi intervalli di tempo

### Mercati
- Digita nella barra di ricerca per filtrare i simboli
- Visualizza prezzo, cambio percentuale e volume

### Portfolio
- Vedi tutte le tue posizioni aperte
- Monitora guadagni/perdite in tempo reale

### Ordini
- Compila il modulo con i dettagli dell'ordine
- Gli ordini verranno aggiunti alla cronologia
- Visualizza lo stato di tutti gli ordini (Eseguito, In Sospeso, Annullato)

### Profilo
- Modifica le tue impostazioni personali
- Gestisci le preferenze di notifica
- Accedi ai controlli di sicurezza

### Tema
- Clicca l'icona del sole/luna in basso a sinistra
- Il tema si cambierà e rimarrà salvato

## Tecnologie Utilizzate

- **HTML5** - Struttura semantica
- **CSS3** - Layout responsive, variabili CSS, transizioni
- **JavaScript (ES6+)** - Logica interattiva, gestione stato
- **Canvas API** - Rendering dei grafici

## Compatibilità

- ✅ Chrome/Chromium 90+
- ✅ Firefox 88+
- ✅ Safari 14+
- ✅ Edge 90+
- ✅ Mobile (iOS Safari, Chrome Android)

## Funzionalità Avanzate

### LocalStorage
- Il tema selezionato viene salvato automaticamente
- Persistente tra le sessioni del browser

### Design Responsive
- Layout fluido che si adatta da mobile a desktop
- Grid CSS per layout adattivo
- Media queries per breakpoint ottimali

### Animazioni
- Fade-in tra le pagine
- Transizioni al hover sui pulsanti
- Effetti di elevazione delle card

## Dati Demo

L'applicazione utilizza dati mock per la demo. Per integrare dati reali:

1. Modifica il file `js/data.js` con i tuoi dati
2. Integra un'API di trading (es. Alpha Vantage, IEX Cloud)
3. Aggiorna le funzioni di fetch in `main.js`

## Customizzazione

### Colori e Temi
Modifica le variabili CSS in `style.css`:
```css
:root {
  --color-primary: #0066ff;
  --color-success: #00a854;
  --color-error: #ff4444;
}
```

### Aggiungere Nuove Pagine
1. Aggiungi un nuovo nav-item nel sidebar
2. Crea una nuova `<div class="page">` nel container
3. Aggiungi la logica in `main.js`

## Supporto e Bug

Per segnalare bug o suggerire miglioramenti, contatta lo sviluppatore.

## Licenza

Questo progetto è disponibile per uso personale e commerciale.

---

**Sviluppato con ❤️ per trader professionisti**

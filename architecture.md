# Architettura del Progetto

Il progetto è strutturato seguendo i principi del framework **NestJS**, che adotta un'architettura modulare e scalabile. Di seguito viene descritta l'architettura del codice.

## Struttura delle Cartelle

- **src/**: Contiene il codice sorgente principale del progetto.
  - **app.controller.ts**: Controller principale che gestisce le richieste HTTP.
  - **app.service.ts**: Servizio principale che contiene la logica di business.
  - **dto/**: Contiene i Data Transfer Object (DTO) utilizzati per la validazione e il trasferimento dei dati.
  - **modules/**: Moduli specifici per funzionalità isolate.
  - **utils/**: Funzioni di utilità riutilizzabili in tutto il progetto.

## Componenti Principali

### 1. **Controller**
   - I controller sono responsabili della gestione delle richieste in ingresso e della restituzione delle risposte.
   - Esempio: `app.controller.ts` riceve le richieste HTTP e delega la logica al servizio corrispondente.

### 2. **Service**
   - I servizi contengono la logica di business e vengono utilizzati dai controller.
   - Esempio: `app.service.ts` implementa la logica per processare file PDF, interagire con OpenAI e generare risposte.

### 3. **DTO (Data Transfer Object)**
   - I DTO vengono utilizzati per definire la struttura dei dati in ingresso e in uscita.
   - Esempio: `process-response.dto.ts` definisce la struttura della risposta elaborata, inclusi campi come `match_score`, `reasoning` e `mini_profilo`.

### 4. **Moduli**
   - Ogni modulo rappresenta un'unità funzionale del sistema.
   - Esempio: Moduli futuri potrebbero includere gestione utenti, autenticazione, ecc.

## Tecnologie Utilizzate

- **NestJS**: Framework principale per la costruzione dell'applicazione.
- **TypeScript**: Linguaggio utilizzato per il codice sorgente.
- **OpenAI API**: Utilizzata per l'elaborazione del linguaggio naturale.
- **pdf-parse**: Libreria per l'estrazione di testo dai file PDF.
- **Jest**: Framework per i test unitari e di integrazione.

## Flusso di Lavoro Principale

1. **Input**: L'utente carica un file PDF e fornisce metadati e conversazioni.
2. **Elaborazione**:
   - Il file PDF viene analizzato con `pdf-parse`.
   - I dati vengono inviati all'API di OpenAI per l'elaborazione.
3. **Output**:
   - Viene generata una risposta strutturata contenente il punteggio di corrispondenza (`match_score`), un ragionamento sintetico e i profili estratti.

## Configurazione

- **Variabili d'Ambiente**:
  - `OPENAI_API_KEY`: Chiave API per l'accesso a OpenAI.
- **File di Configurazione**:
  - `tsconfig.json`: Configura il compilatore TypeScript.
  - `jest.config.js`: Configura il framework di test Jest.

## Test

- I test sono scritti utilizzando Jest e si trovano nei file con estensione `.spec.ts`.
- Esempio: `app.controller.spec.ts` testa il comportamento del controller principale.

## Possibili Estensioni

- **Autenticazione**: Aggiungere un modulo per la gestione degli utenti e l'autenticazione.
- **Database**: Integrare un database per la persistenza dei dati.
- **UI**: Creare un'interfaccia utente per interagire con l'applicazione.

## Scelta Struttura

- **Modularità**: Ogni componente ha una responsabilità ben definita.
- **Validazione**: I dati in ingresso sono rigorosamente validati.
- **Testabilità**: L'architettura è progettata per essere facilmente testabile grazie all'uso di mock.

## Estensibilità Futura
Nuovi microservizi per le aziende, nuove API specifiche per fare da chatbot con il candidato, nuove API per il grafici e vedere statistiche, logging e testing.

## Gestione Input
Due JSON e un PDF, quest'ultimo viene trasformato in testo e poi vengono mandati tutti ad OpenAI
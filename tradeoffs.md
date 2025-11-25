# Trade-offs

## Perché hai scelto quel linguaggio e quella struttura

Ho scelto **TypeScript** e il framework **NestJS** per i seguenti motivi:
- **TypeScript**: Offre tipizzazione statica, che aiuta a prevenire errori durante lo sviluppo e migliora la leggibilità e la manutenibilità del codice.
- **NestJS**: Fornisce un'architettura modulare e scalabile, ideale per applicazioni server-side complesse. Inoltre, è ben integrato con TypeScript e supporta strumenti come OpenAPI per la documentazione automatica.
- La struttura modulare di NestJS consente di separare chiaramente le responsabilità (controller, servizi, DTO), facilitando l'estensione e la collaborazione.

## Cosa hai sacrificato per stare nello scope e nel tempo

Per rispettare i vincoli di tempo e scope, ho fatto le seguenti scelte:
- **Test assenti**: Non ho fatto i test.
- **Gestione degli errori**: Ho implementato una gestione degli errori di base, senza coprire scenari complessi o personalizzazioni avanzate.
- **Ottimizzazione delle performance**: Non ho ottimizzato il parsing dei file PDF o le chiamate all'API di OpenAI, concentrandomi sulla funzionalità principale.

## Limiti tecnici consapevoli della tua soluzione

- **Dipendenza da OpenAI**: La soluzione dipende fortemente dall'API di OpenAI, il che introduce un limite in termini di latenza e costi.
- **Richieste simultanee**: L'applicazione non è stata ottimizzata per gestire un elevato numero di richieste simultanee.

## Cosa avresti fatto con 1 giorno in più

Con un giorno in più, avrei:
- **Aggiunto test**: Esteso la copertura dei test per includere edge case e test di integrazione.
- **Ottimizzato le performance**: Migliorato il parsing dei PDF e ottimizzato le chiamate all'API di OpenAI.
- **Gestito meglio gli errori**: Implementato una gestione degli errori più robusta, con messaggi più dettagliati per l'utente.
- **Documentato meglio**: Creato una documentazione più completa, inclusi diagrammi dell'architettura e guide per sviluppatori.
- **Preparato per la produzione**: Configurato strumenti per il monitoraggio e il logging in un ambiente di produzione.
- **Modulo opzionale e bonus**: Avrei fatto anche il modulo opzionale e bonus.
// Contenuti della pagina /centralino-cloud-voip.
// Funzioni del centralino: quelle di VoiSpeed UCloud (il centralino che usiamo).
// Funzioni AI: quelle della piattaforma AI vocale e chat che colleghiamo al centralino.

// Nome del centralino con AI. Per cambiarlo basta modificare questa riga.
export const AI_NOME = 'Hero Voice';

export type Funzione = { t: string; d: string; icon: string };
export type Gruppo = { id: string; title: string; claim: string; items: Funzione[] };

export const GRUPPI: Gruppo[] = [
  {
    id: 'chiamate',
    title: 'Chiamate',
    claim: 'Ogni chiamata arriva alla persona giusta, al primo colpo.',
    items: [
      { icon: 'ivr', t: 'Risponditore e IVR multilivello', d: 'Messaggio di benvenuto con la vostra voce o una voce professionale e scelta da tastiera su più livelli: "premi 1 per l\'amministrazione".' },
      { icon: 'gruppi', t: 'Gruppi di squillo e code', d: 'Le chiamate arrivano a un gruppo, come commerciale o assistenza. Se sono tutti occupati il cliente resta in coda, non sente squillare a vuoto.' },
      { icon: 'pc', t: 'Chiamate dal PC con un clic', d: 'Chiami un contatto con un clic, metti in attesa, trasferisci a un collega o a un numero esterno.' },
      { icon: 'orari', t: 'Orari, ferie e chiusure', d: 'Fuori orario, a pranzo o ad agosto parte da solo il messaggio giusto. Gli orari li cambiate voi, quando serve.' },
      { icon: 'rec', t: 'Registrazione delle chiamate', d: 'Registri con un clic dal PC e ritrovi i file audio quando servono, per esempio per un ordine dettato al telefono.' },
      { icon: 'voicemail', t: 'Casella vocale per ogni interno', d: 'Ognuno ha la sua segreteria: ascolti, scarichi e gestisci i messaggi anche dall\'app.' },
    ],
  },
  {
    id: 'team',
    title: 'Lavoro di squadra',
    claim: 'Sai sempre chi è libero, chi ha chiamato e cosa si sono detti.',
    items: [
      { icon: 'stato', t: 'Stato dei colleghi in tempo reale', d: 'Libero, occupato o "non disturbare". Se è al telefono prenoti la chiamata e ti avvisa quando si libera.' },
      { icon: 'rubrica', t: 'Rubrica condivisa con note', d: 'Contatti personali, di reparto o di tutta l\'azienda. Mentre squilla vedi chi è, le note dei colleghi e le ultime chiamate.' },
      { icon: 'chat', t: 'Chat interna', d: 'Messaggi scritti e vocali, file e gruppi di lavoro tra colleghi, senza usare WhatsApp personali.' },
      { icon: 'whatsapp', t: 'WhatsApp con un clic', d: 'Apri una chat WhatsApp con il cliente dalla rubrica, dal registro chiamate o durante la telefonata.' },
      { icon: 'video', t: 'Videoconferenze', d: 'Videochiamate con colleghi, gruppi e clienti, anche se loro non hanno il centralino: basta un link.' },
      { icon: 'agenda', t: 'Promemoria e agenda condivisa', d: 'Promemoria di richiamata e appuntamenti in video su un calendario che puoi condividere.' },
      { icon: 'cuffie', t: 'Affiancamento operatori', d: 'Il responsabile entra in una chiamata in corso per aiutare un collega o formare chi è appena arrivato.' },
    ],
  },
  {
    id: 'ovunque',
    title: 'Ovunque e più sedi',
    claim: 'L\'ufficio ti segue: in cantiere, in auto, in un\'altra sede.',
    items: [
      { icon: 'mobile', t: 'App per smartphone', d: 'Il cellulare diventa un interno: chiami e rispondi col numero dell\'azienda, senza far vedere il tuo numero personale.' },
      { icon: 'sedi', t: 'Più sedi, un solo centralino', d: 'Sedi, negozi e magazzino lavorano come un unico ufficio: vi passate le chiamate come tra due interni.' },
      { icon: 'pc', t: 'Telefono, PC o cellulare', d: 'Ognuno risponde da dove preferisce: telefono da scrivania, computer con le cuffie o app.' },
      { icon: 'numero', t: 'I numeri che avete già', d: 'Portiamo i vostri numeri, fissi e principali, senza cambiare biglietti da visita, sito e insegne.' },
    ],
  },
  {
    id: 'controllo',
    title: 'Controllo e integrazioni',
    claim: 'Numeri chiari e il centralino collegato ai vostri programmi.',
    items: [
      { icon: 'stats', t: 'Registro e statistiche', d: 'Chiamate perse, ricevute ed effettuate per persona e per gruppo, con esportazione in Excel.' },
      { icon: 'perse', t: 'Nessuna chiamata persa nel vuoto', d: 'Le chiamate perse restano in evidenza: chi è libero vede chi richiamare.' },
      { icon: 'pannello', t: 'Pannello di controllo unico', d: 'Utenti, interni e sedi sotto controllo da una sola schermata.' },
      { icon: 'plug', t: 'Gestionali TeamSystem e CRM', d: 'Integrazione nativa con i gestionali TeamSystem e collegamento ad altri software e CRM tramite API.' },
    ],
  },
];

// Il viaggio di una chiamata, dalla composizione del numero alla risposta.
export const VIAGGIO = [
  { t: 'Il cliente chiama', d: 'Il numero è quello di sempre: lo portiamo noi.' },
  { t: 'Benvenuto', d: 'Messaggio e menu, oppure l\'assistente AI che capisce cosa serve.' },
  { t: 'Squilla al gruppo giusto', d: 'Su telefono, PC o cellulare, in sede o fuori.' },
  { t: 'Rispondi sapendo chi è', d: 'Nome, note e ultime chiamate prima di alzare la cornetta.' },
  { t: 'Nessuno libero?', d: 'Coda, segreteria, AI o richiamata: il cliente non resta mai senza risposta.' },
];

// Funzioni AI: telefono e chat.
export const AI_FUNZIONI: Funzione[] = [
  { icon: 'bot', t: 'Risponde al telefono 24 ore su 24', d: 'Una voce naturale risponde subito, anche fuori orario, a pranzo o quando siete tutti occupati.' },
  { icon: 'calendario', t: 'Prende appuntamenti', d: 'Controlla l\'agenda (Google Calendar, Outlook), fissa l\'appuntamento e manda la conferma al cliente.' },
  { icon: 'trasferisci', t: 'Passa la chiamata con il contesto', d: 'Quando serve una persona trasferisce la chiamata all\'interno giusto. Chi risponde sa già chi è e cosa vuole: il cliente non ripete niente.' },
  { icon: 'libro', t: 'Conosce la vostra azienda', d: 'Impara da sito, listini, PDF e risposte che gli diamo noi. Risponde su orari, servizi, prezzi e procedure.' },
  { icon: 'lead', t: 'Fa le domande giuste e vi avvisa', d: 'Chiede quello che vi serve sapere (cosa cerca, urgenza, zona) e manda nome, numero e risposte a chi deve richiamare, su WhatsApp o per email.' },
  { icon: 'canali', t: 'Telefono, WhatsApp e sito', d: 'Lo stesso assistente risponde al telefono, su WhatsApp, nella chat del sito, su Instagram e Messenger.' },
  { icon: 'uscita', t: 'Richiama subito chi vi contatta', d: 'Chi lascia il numero sul sito o da Facebook viene richiamato in pochi istanti, quando l\'interesse è ancora caldo. Poi promemoria e follow-up in automatico.' },
  { icon: 'riassunto', t: 'Trascrizione e riassunto', d: 'Ogni conversazione diventa testo, con il riassunto e le cose da fare. Niente più "chi ha chiamato?".' },
  { icon: 'stats', t: 'Statistiche delle conversazioni', d: 'Quante chiamate e chat, a che ora, per cosa, quanti contatti e appuntamenti, e quanto sono soddisfatti i clienti.' },
  { icon: 'lingue', t: 'Parla più lingue', d: 'Risponde in italiano e passa all\'inglese o ad altre lingue se il cliente parla un\'altra lingua.' },
  { icon: 'plug', t: 'Collegato ai vostri programmi', d: 'Calendari, CRM, e-commerce e gestionali tramite API, per leggere disponibilità e registrare le richieste.' },
  { icon: 'lucchetto', t: 'Dati in Europa', d: 'Conversazioni conservate su server in Europa e separate per ogni azienda, nel rispetto del GDPR.' },
];

// Quando serve l'AI: situazioni reali.
export const AI_CASI = [
  { t: 'Fuori orario', d: 'Alle 21 il cliente chiama: l\'assistente risponde, capisce il problema e la mattina dopo trovate il riassunto.' },
  { t: 'Ore di punta', d: 'Tutti al telefono? Invece della musica d\'attesa risponde l\'AI e prende i dati per la richiamata.' },
  { t: 'Studi e centri con appuntamenti', d: 'Studi medici, dentisti, centri estetici, officine: l\'agenda si riempie anche quando la reception è occupata.' },
  { t: 'Contatti dal sito e dai social', d: 'Chi compila il modulo viene richiamato subito dall\'AI, che fa le prime domande e fissa l\'appuntamento con il commerciale.' },
  { t: 'Domande sempre uguali', d: 'Orari, indirizzo, prezzi, stato di una pratica: risponde l\'AI e il vostro personale lavora.' },
];

// Le tre modalità: l'AI entra solo quando lo decidete voi.
export const AI_MODI = [
  { t: 'Solo a ufficio chiuso', d: 'Di giorno rispondete voi, la sera e nei festivi risponde l\'AI.' },
  { t: 'Quando nessuno risponde', d: 'Se dopo qualche squillo il gruppo è occupato, la chiamata passa all\'AI.' },
  { t: 'Sempre per primo', d: 'L\'AI accoglie ogni chiamata, risponde a ciò che può e passa a voi il resto.' },
];

export const CONFRONTO = [
  { v: 'Centralino in ufficio', tradizionale: 'Apparato da comprare e manutenere', fh: 'In cloud: niente apparati in sede' },
  { v: 'Lavorare fuori sede', tradizionale: 'Inoltri di chiamata sul cellulare personale', fh: 'App: il cellulare diventa un interno' },
  { v: 'Più sedi', tradizionale: 'Un centralino per sede', fh: 'Un unico centralino per tutte le sedi' },
  { v: 'Modifiche a orari e menu', tradizionale: 'Intervento del tecnico', fh: 'Da pannello, o lo facciamo noi' },
  { v: 'Chiamate fuori orario', tradizionale: 'Segreteria che nessuno ascolta', fh: 'Assistente AI che risponde e riassume' },
  { v: 'Assistenza', tradizionale: 'Numero verde e ticket', fh: 'Tecnici G8A, in sede se serve' },
];

export const FAQ_CENTRALINO = [
  { q: 'Perdiamo il numero se cambiamo centralino?', a: 'No. Portiamo i numeri che avete già e programmiamo il passaggio per evitare interruzioni.' },
  { q: 'Servono telefoni nuovi?', a: 'Non necessariamente: si può rispondere da PC e smartphone con l\'app. Se volete telefoni da scrivania li forniamo e li configuriamo noi.' },
  { q: 'Il centralino funziona anche con più sedi?', a: 'Sì. Sedi e negozi diversi lavorano come un unico centralino: le chiamate si passano da una sede all\'altra come tra due interni.' },
  { q: 'Si può collegare al nostro gestionale o CRM?', a: 'Sì, con i gestionali TeamSystem in modo nativo e con altri software tramite API. Verifichiamo insieme il vostro caso.' },
  { q: 'L\'assistente AI sostituisce chi risponde al telefono?', a: 'No, lo aiuta. Decidete voi quando entra: solo a ufficio chiuso, quando nessuno risponde o sempre per primo. Quando serve una persona, passa la chiamata.' },
  { q: 'Cosa sa dire l\'assistente AI?', a: 'Quello che gli insegniamo noi con voi: orari, servizi, prezzi, procedure, presi dal sito e dai vostri documenti. Se non sa una cosa non la inventa: prende i dati e vi fa richiamare.' },
  { q: 'Dove finiscono le conversazioni con l\'AI?', a: 'Su server in Europa, separate per ogni azienda e trattate nel rispetto del GDPR. Riassunti e trascrizioni li vedete solo voi.' },
];

// Una giornata con il centralino: racconto a scorrimento. "scena" sceglie la schermata disegnata.
export const GIORNATA = [
  { ora: '08:30', t: 'In auto, ma in ufficio', d: 'Chiama un cliente: rispondi dall\'app col numero dell\'azienda. Lui non vede il tuo cellulare, tu non perdi la chiamata.', scena: 'app' },
  { ora: '10:05', t: 'La chiamata trova la strada giusta', d: 'Il risponditore accoglie il cliente: "premi 1 per il commerciale, 2 per l\'assistenza". Squilla solo al gruppo giusto.', scena: 'ivr' },
  { ora: '11:20', t: 'Sai chi è prima di rispondere', d: 'Nome, note dei colleghi, ultime chiamate. E vedi chi è libero per passargli la telefonata.', scena: 'scheda' },
  { ora: '13:00', t: 'Pausa pranzo, senza pensieri', d: 'Il messaggio di chiusura parte da solo. Alle 14 il centralino riapre, senza toccare niente.', scena: 'orari' },
  { ora: '16:30', t: 'Riunione con un cliente fuori sede', d: 'Videoconferenza con un link: lui entra dal browser, voi dal centralino.', scena: 'video' },
  { ora: '21:14', t: 'Ufficio chiuso, il telefono risponde', d: `Risponde ${AI_NOME}: capisce cosa serve, sposta l'appuntamento e manda la conferma su WhatsApp.`, scena: 'ai' },
  { ora: '08:30', t: 'Il mattino dopo', d: 'Trovi i riassunti delle chiamate della notte. Nessuna chiamata persa, niente da ricostruire.', scena: 'report' },
];

// Parole che ruotano nel titolo della testata.
export const ROTAZIONE = ['in ufficio', 'in auto', 'in un\'altra sede', 'a pranzo', 'di notte'];

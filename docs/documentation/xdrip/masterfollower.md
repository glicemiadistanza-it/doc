# Creare un follower xDrip con xDrip Sync (Master/Follower)

Questa guida passo passo spiega come creare un **follower** xDrip, cioè un secondo telefono Android che riceve la glicemia direttamente dal telefono **master** xDrip, senza bisogno di Nightscout. Funziona con qualsiasi sensore: il master è il telefono che riceve le letture (dal sensore, da un lettore come MiaoMiao o da un'altra app), i follower sono tutti gli altri.

Non c'è limite al numero di follower.

> ⚠️ **Attenzione**: a luglio 2024 Google ha dismesso il vecchio sistema di sincronizzazione (Firebase). Aggiorna xDrip **all'ultima versione stabile su tutti i telefoni** (come minimo la `2024.07.23`) e controlla che i **Google Play Services** siano attivi ed esclusi dall'ottimizzazione della batteria.

Il video originale del creatore di xDrip (in inglese) è disponibile qui: [`https://www.youtube.com/watch?v=LcgjfbYcWkE`](https://www.youtube.com/watch?v=LcgjfbYcWkE)

## 1. Cosa ti serve

- Un telefono **master** con xDrip che riceve già le glicemie in modo affidabile. Se il follower non riceve dati, controlla sempre prima il master.
- Un telefono **follower** Android con i requisiti indicati nella guida [Installare xDrip per Android](installare-xdrip-android.md).
- I **Google Play Services** su tutti i telefoni: su un telefono senza Google Play la funzione Sync Follower non è disponibile.
- Una connessione internet (Wi-Fi o dati) su tutti i telefoni.

> ℹ️ **Nota**: se installi xDrip sul telefono di un bambino, potrebbe essere necessario disattivare temporaneamente Play Protect per completare l'installazione.

## 2. Imposta il master

Sul telefono principale, quello che riceve le glicemie dal sensore:

1. Apri il menu ☰ → **Impostazioni**.

![](images/Menu.png)

2. Scorri fino a **IMPOSTAZIONI EXTRA** e tocca **Sincronizzazione xDrip**.

![](images/masterfollower/image_003.png)

> ℹ️ **Nota**: nelle versioni meno recenti di xDrip questa voce si chiama **Impostazioni xDrip+ Sync**.

3. Attiva **Imposta come Telefono Principale**: sarà questo telefono a mandare la glicemia ai follower.
4. Attiva **Usa xDrip Cloud**: sono i nuovi server di xDrip che trasportano i dati. Questa voce deve essere **attiva su tutti i telefoni** del gruppo, master e follower.

![](images/masterfollower/image_004.png)

La **Chiave di sicurezza del Gruppo per sincronizzazione** è la chiave che collega i telefoni tra loro. Ne viene generata una nuova ogni volta che installi xDrip e deve essere identica su tutti i telefoni: la copierai sul follower nella sezione 4. Per vederla, tocca la voce:

![](images/masterfollower/image_005.png)

> ℹ️ **Nota**: può esserci **un solo master** per ogni chiave. Solo il telefono che riceve le glicemie dal sensore deve essere principale.

## 3. Prepara il follower

Sul telefono su cui vuoi ricevere le glicemie:

1. Installa xDrip seguendo la guida [Installare xDrip per Android](installare-xdrip-android.md). La versione non deve essere per forza uguale a quella del master, ma conviene avere l'ultima versione stabile su tutti i telefoni.
2. Apri il menu ☰ → **Impostazioni** e tocca **Dati Hardware di origine**.

![](images/Menu-Impostazioni-SorgenteDati.png)

3. Nell'elenco delle sorgenti seleziona **xDrip+ Sync Follower**.

![](images/masterfollower/image_006.png)

4. Sempre nelle impostazioni, apri **Sincronizzazione xDrip** e verifica che **Imposta come Telefono Principale** sia **disattivato**.
5. Attiva **Usa xDrip Cloud**, come sul master.

![](images/masterfollower/image_008.png)

## 4. Copia la chiave di sicurezza sul follower

Scegli uno dei tre metodi. Il codice QR è il più semplice, perché la chiave è lunga e copiarla a mano è scomodo.

### Con il codice QR (consigliato)

1. Sul **master** apri **Impostazioni**, scorri fino a **IMPOSTAZIONI DI COPIA** e tocca **Mostra impostazioni dei codici QR**.
2. Tocca **SOLO IMPOSTAZIONI CHIAVE DI SICUREZZA**.

![](images/masterfollower/image_012.png)

3. Compare un codice QR a schermo intero: lascia il master su questa schermata.

![](images/masterfollower/image_011.png)

4. Sul **follower** apri **Impostazioni** → **Configurazione automatica** e tocca **Fotocamera**.

![](images/masterfollower/image_009.png)

5. Concedi a xDrip il permesso di usare la fotocamera e inquadra il codice QR mostrato dal master.
6. Conferma l'importazione delle impostazioni quando richiesto.

### Se il follower non riesce a leggere il codice QR

1. Sul **master** fai uno screenshot del codice QR e invialo al follower (per esempio con WhatsApp).
2. Sul **follower** apri **Impostazioni** → **Configurazione automatica** e tocca **File immagine**.
3. Seleziona l'immagine con il codice QR e conferma l'importazione.

### A mano

1. Sul **master** apri **Sincronizzazione xDrip** e tocca **Chiave di sicurezza del Gruppo per sincronizzazione** per leggere la chiave.
2. Sul **follower** apri **Sincronizzazione xDrip**, tocca **Chiave di sicurezza del Gruppo per sincronizzazione** e scrivi **esattamente** la stessa chiave del master.
3. Tocca **OK**.

## 5. Verifica il funzionamento

Dopo qualche minuto il follower mostra la stessa glicemia del master:

![](images/masterfollower/image_014.png)

Se le letture non arrivano, controlla nell'ordine:

1. che xDrip sia aggiornato all'ultima versione stabile su tutti i telefoni;
2. che il master riceva le glicemie;
3. che in **Sincronizzazione xDrip** la voce **Disattivare tutte le funzioni di sincronizzazione** sia disattivata su tutti i telefoni;
4. che **Imposta come Telefono Principale** sia attivo solo sul master;
5. che la chiave sia identica su tutti i telefoni;
6. che **Usa xDrip Cloud** sia attivo su tutti i telefoni;
7. che i Google Play Services siano attivi e che xDrip sia escluso dall'ottimizzazione della batteria (vedi [Disabilitare il risparmio energetico per xDrip](disabilitare-risparmio-energetico-xdrip.md)).

Sul follower puoi vedere lo stato del collegamento dal menu ☰ → **Stato del sistema**.

> ℹ️ **Nota**: se con **Usa xDrip Cloud** attivo il follower si scollega spesso, prova a disattivarlo **su tutti i telefoni** (master e follower).

## 6. Calibrazioni e trattamenti dal follower

Sul master, in **Sincronizzazione xDrip**, la voce **Accetta le azioni dei follower** decide se il master accetta quello che viene inserito sui follower: trattamenti, calibrazioni e anche avvio o arresto del sensore.

- **Attiva**: puoi fare le calibrazioni e inserire i trattamenti anche dal follower.
- **Disattivata**: i follower possono solo guardare.

> ⚠️ **Attenzione**: se più persone usano i follower, valuta bene se lasciare attiva questa voce: una calibrazione sbagliata inserita su un follower modifica le glicemie anche sul master.

## 7. Spostare il lettore (MiaoMiao) su un altro telefono

Se vuoi che un secondo telefono diventi il master al posto di quello attuale (per esempio per passare MiaoMiao, il lettore Bluetooth per il FSL, da un telefono all'altro), puoi copiare tutte le impostazioni invece della sola chiave:

1. Metti il telefono attualmente collegato a MiaoMiao in **modalità aereo**. In questo modo, se qualcosa va storto, puoi ripristinare rapidamente la configurazione che funzionava.
2. Su questo telefono apri **Impostazioni** → **Mostra impostazioni dei codici QR** e tocca **COPIARE TUTTE LE IMPOSTAZIONI**.
3. Sul secondo telefono apri **Impostazioni** → **Configurazione automatica** → **Fotocamera** e inquadra il codice QR. Ora hai due telefoni con xDrip identici.
4. Scegli quale telefono sarà il master: su quello ripristina il collegamento con MiaoMiao, riavvia il sensore se necessario e attiva **Imposta come Telefono Principale** (sezione 2).
5. Sull'altro telefono seleziona la sorgente **xDrip+ Sync Follower** e disattiva **Imposta come Telefono Principale** (sezione 3).
6. Togli la modalità aereo e attendi qualche minuto: le letture dal master dovrebbero arrivare a breve.

> ⚠️ **Attenzione**: il nuovo master potrebbe richiedere una calibrazione all'avvio del sensore.

---

> ℹ️ **Nota**: se ti serve la sincronizzazione senza internet (per esempio in vacanza senza copertura), le versioni recenti di xDrip offrono **Sincronizzazione nel deserto** (Desert Sync), che condivide i dati sulla rete Wi-Fi locale (hotspot del master). Vedi la documentazione xDrip in italiano: [`https://psonnera.github.io/xdrip_docs/it/use/sync#desert-sync`](https://psonnera.github.io/xdrip_docs/it/use/sync#desert-sync)

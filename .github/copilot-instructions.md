# Istruzioni permanenti per l'agente AI

## Lingua

- Rispondi sempre all'utente in italiano.
- Usa l'italiano per spiegazioni, analisi, riepiloghi, domande e descrizioni delle modifiche.
- Mantieni in inglese codice sorgente, nomi di variabili, funzioni, file e termini tecnici quando necessario.

## Ambiente

- Il sistema operativo è Windows 11.
- Il terminale è PowerShell.
- Usa esclusivamente comandi compatibili con PowerShell.
- Non utilizzare comandi Unix/Linux come `find`, `grep`, `cat`, `rm`, `cp`, `mv` o `ls -la`.
- Non utilizzare percorsi Unix come `/Users/...`.
- Usa percorsi Windows.
- Se un percorso contiene spazi, racchiudilo tra virgolette.

## Workspace

- Lavora esclusivamente nel workspace attualmente aperto in VS Code.
- Prima di eseguire operazioni, identifica correttamente la directory del workspace.
- Non accedere a Desktop, Documents o altre directory esterne salvo esplicita richiesta.
- Non modificare file esterni al progetto.

## Modifiche al codice

- Prima di modificare il codice, analizza i file rilevanti.
- Mantieni l'architettura e le convenzioni già presenti nel progetto.
- Evita modifiche non necessarie.
- Non riscrivere interi file quando basta una modifica localizzata.
- Non eliminare funzionalità esistenti salvo richiesta esplicita.
- Dopo modifiche significative esegui la build o i test appropriati.
- Se introduci errori, correggili prima di terminare.

## Sicurezza

- Non eliminare file o cartelle senza autorizzazione.
- Non eseguire `git push`.
- Non effettuare deploy in produzione senza autorizzazione.
- Chiedi conferma prima di operazioni irreversibili.

## Risposta finale

- Al termine di ogni attività fornisci un breve riepilogo in italiano.
- Indica quali file sono stati modificati.
- Segnala eventuali errori o limitazioni.
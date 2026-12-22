/* ==========================================================================
   Scanlate Studio — Zero-Backend Manga & Comic Translator & Typesetter
   Pure Vanilla ES6+ JavaScript
   ========================================================================== */

(() => {
  'use strict';

  // ------------------------------------------------------------------------
  // 1. Internationalization (EN / IT)
  // ------------------------------------------------------------------------
  const I18N = {
    en: {
      brandSubtitle: 'Translate manga and comics easily',
      uploadBtn: 'Upload Image',
      uploadBtnShort: 'Upload',
      takePhotoBtn: 'Take Photo',
      uploadTooltip: 'Upload PNG, JPG, or WEBP page (or drag & drop / Ctrl+V)',
      demoBtn: 'Try a sample page',
      demoTooltip: 'Load a procedural 3-panel sample manga page with pre-analyzed bubbles',
      emptyApiHint: 'To translate, add your free Google Gemini key first',
      aiTranslateBtn: 'AI Translate',
      aiTranslateTooltip: 'Detect, order, and translate all bubbles using your Gemini API key',
      dirRtl: '← Manga',
      dirRtlTooltip: 'Right-to-Left reading order (Japanese Manga)',
      dirLtr: 'Comic →',
      dirLtrTooltip: 'Left-to-Right reading order (Western Comics)',
      langPairTooltip: 'Source language to Target translation language',
      swapLangTooltip: 'Swap languages',
      langAuto: 'Auto-detect',
      langJapanese: 'Japanese',
      langEnglish: 'English',
      langKorean: 'Korean',
      langChinese: 'Chinese',
      langItalian: 'Italian',
      langSpanish: 'Spanish',
      langFrench: 'French',
      langGerman: 'German',
      themeTooltip: 'Toggle Clean White / AMOLED Dark theme',
      apiSettingsBtn: 'API Key',
      apiSettingsTooltip: 'Configure Google Gemini API Key (BYOK)',
      exportBtn: 'Export',
      exportTooltip: 'Export final cleaned & typeset page',
      exportPng: 'Export PNG (Lossless)',
      exportJpg: 'Export JPG (92% Quality)',
      addBoxBtn: 'Add Box',
      addBoxTooltip: 'Add a new empty text box to the page',
      editTextBtn: 'Text',
      editTextTooltip: 'Toggle / edit text for selected box (double-tap box)',
      undoBtn: 'Undo',
      undoTooltip: 'Undo last box edit (Ctrl+Z)',
      deleteBtn: 'Delete',
      deleteBoxTooltip: 'Delete selected box (Delete key)',
      showBoxesLabel: 'Boxes',
      showBoxesTooltip: 'Toggle interactive bounding box overlay',
      zoomOutTooltip: 'Zoom out',
      zoomInTooltip: 'Zoom in',
      fitBtn: 'Fit',
      fitTooltip: 'Fit page to viewport',
      emptyTitle: 'Load a Manga or Comic Page',
      emptyDesc: 'Drop a PNG/JPG/WEBP page here, paste from clipboard (Ctrl+V), or upload a file to start translating.',
      emptyDescMobile: 'Upload a page or snap a photo to start translating.',
      hintPaste: 'Paste',
      hintPan: 'Pan',
      hintZoom: 'Zoom',
      hintUndo: 'Undo',
      hintMobile: 'Pinch: zoom · Drag: pan · Double-tap: edit',
      aiLoadingTitle: 'Analyzing page with Gemini...',
      aiLoadingSub: 'Detecting bubbles, reading order, and context-aware translations',
      tabTranslations: 'Translations',
      tabContext: 'Context',
      ctxDisabledText: 'Disabled: each page is translated on its own',
      ctxAddBtn: 'Add Context',
      ctxFillManuallyBtn: 'Fill manually',
      ctxLookupTitleLabel: 'Manga / Comic Title',
      ctxLookupAuthorLabel: 'Author (optional)',
      ctxLookupAuthorPlaceholder: 'e.g. Eiichiro Oda',
      ctxSearchFillBtn: 'Search & fill',
      ctxSearchingMsg: 'Searching series info...',
      ctxDisableBtn: 'Disable',
      ctxClearBtn: 'Clear',
      ctxNeedTitleErr: 'Enter a manga or comic title first.',
      ctxVerifyNotice: 'Verify names before translating.',
      ctxClearedToast: 'Context cleared.',
      ctxDisabledToast: 'Context disabled.',
      ctxLookupFailErr: 'Could not auto-fill context. Try again or fill manually.',
      globalStyleTitle: 'Global Typesetting Defaults',
      applyAllBtn: 'Apply to All',
      applyAllTooltip: 'Apply these typography settings to every box on the page',
      fontLabel: 'Font',
      sizeLabel: 'Size',
      lineHeightLabel: 'Line H.',
      uppercaseLabel: 'Case',
      colorLabel: 'Color',
      strokeLabel: 'Outline',
      cardsEmptyText: 'No text boxes yet. Load a page and tap "AI Translate" or "+ Add Box" to start editing.',
      importContextBtn: 'Import .JSON',
      exportContextBtn: 'Export .JSON',
      seriesTitleLabel: 'Series Title',
      seriesTitlePlaceholder: 'e.g. Cyberpunk Ronin',
      toneNotesLabel: 'Genre / Era / Tone Notes',
      toneNotesPlaceholder: 'e.g. Gritty sci-fi noir, formal samurai speech for elders, casual slang for teens.',
      glossaryLabel: 'Character Glossary (Name & Speech Style / Pronouns / Honorifics)',
      addCharBtn: '+ Add',
      recurringTermsLabel: 'Recurring Terms & Catchphrases',
      recurringTermsPlaceholder: 'e.g. 先輩 (Senpai) = keep Senpai; 霊力 = Spirit Energy',
      prevSummaryLabel: 'Previous Page Dialogue Summary (Auto-Memory)',
      editMemoryBtn: 'Edit',
      lockMemoryBtn: 'Lock',
      clearMemoryBtn: 'Clear Memory',
      prevSummaryPlaceholder: 'Automatically populated after AI page translation and carried into the next page for narrative continuity.',
      legalDisclaimer: 'Client-side utility only. No images or translations are uploaded, stored, or distributed. Users are solely responsible for ensuring they hold rights or personal-use permission for processed files.',
      apiModalTitle: 'Gemini API Settings (BYOK)',
      apiKeyLabel: 'Google AI Studio API Key',
      apiKeyPlaceholder: 'AIzaSy...',
      showBtn: 'Show',
      hideBtn: 'Hide',
      apiKeyPrivacyNote: "Stored locally in your browser's localStorage only. Sent directly to generativelanguage.googleapis.com.",
      modelSelectLabel: 'Gemini Model',
      modelLite: 'Gemini 3.5 Flash-Lite (Default)',
      modelHydrogen: 'Gemini 4 Hydrogen (Fast)',
      modelHelium: 'Gemini Helium (New · smarter)',
      modelNeon: 'Gemini 4 Neon (Dense pages)',
      modelCustom: 'Custom model ID...',
      readingDirAria: 'Reading Direction',
      sourceLangAria: 'Source Language',
      targetLangAria: 'Target Language',
      uiLangAria: 'Interface Language',
      uppercaseToggleTooltip: 'Toggle Uppercase (AA / Aa)',
      closeModalAria: 'Close',
      moveUpAria: 'Move box up',
      moveDownAria: 'Move box down',
      deleteCharAria: 'Remove character',
      fetchedGroupLabel: 'Available on Your API Key',
      refreshModelsBtn: 'Refresh',
      refreshModelsTooltip: 'Fetch available Gemini models for your API key',
      modelsLoadedMsg: 'Loaded {n} models',
      customModelLabel: 'Custom Model ID',
      testApiBtn: 'Test API Key',
      guideSummary: 'How to get a free Gemini API key in 30 seconds',
      guideStep1: 'Open Google AI Studio and sign in with a Google account:',
      guideStep2: 'Click "Create API key" (no credit card required for the free tier).',
      guideStep3: 'Copy the key and paste it above. Free tier quotas allow hundreds of page requests per day with gemini-3.5-flash-lite.',
      guidePrivacy: "Privacy note: This app has zero backend. Your key and images never touch any third-party server — requests go strictly from your browser to Google's official API.",
      removeKeyBtn: 'Remove Key',
      cancelBtn: 'Cancel',
      saveBtn: 'Save Settings',
      // Dynamic labels
      noPageLoaded: 'No page loaded',
      typeDialogue: 'Dialogue',
      typeThought: 'Thought',
      typeNarration: 'Narration',
      typeSfx: 'SFX',
      originalLabel: 'Original Transcription',
      translationLabel: 'Translation (Live Preview)',
      cleanBubbleLabel: 'Clean Bubble',
      showTextLabel: 'Show Text',
      autoFitLabel: 'Auto-Fit',
      verticalTextLabel: 'Vertical Text (縦書き)',
      charNamePlaceholder: 'Character name',
      charStylePlaceholder: 'Speech style, pronouns, honorifics...',
      // Toasts & Messages
      toastDemoLoaded: 'Demo manga page loaded. Select any box or toggle Clean Bubble!',
      toastImageLoaded: 'Page loaded cleanly.',
      toastNoImage: 'Load a manga or comic page first.',
      toastNoApiKey: 'Please configure your free Gemini API key first.',
      toastApiSaved: 'API settings saved locally.',
      toastApiRemoved: 'API key removed from localStorage.',
      toastTestingApi: 'Testing API key...',
      toastApiTestOk: 'API key valid and connected!',
      toastAiDone: 'AI translation complete: {n} boxes detected.',
      toastAppliedAll: 'Global typography applied to all boxes.',
      toastNoBoxesToApply: 'No text boxes on the page to apply styles to.',
      toastMemoryCleared: 'Previous page summary cleared.',
      toastContextExported: 'Series context exported as JSON.',
      toastContextImported: 'Series context imported.',
      toastInvalidJson: 'Invalid JSON context file.',
      toastExported: 'Exported {fmt} page.',
      errInvalidKey: 'Invalid or unauthorized Gemini API key (HTTP {code}). Check API Settings.',
      errRateLimit: 'Quota exhausted (HTTP 429). Open API Settings and select "gemini-3.5-flash-lite" for the highest free-tier quota.',
      errModelNotFound: 'Model "{model}" not found (HTTP 404). Check Model ID in API Settings.',
      errBadJson: 'Gemini returned malformed JSON. Partial/raw recovery failed — please retry.',
      errNetwork: 'Network error contacting Google Gemini API. Check your connection.',
      errTimeout: 'Request timed out after {sec}s. Please retry.',
      errFinishReason: 'Gemini stopped early ({reason}). Please retry or adjust the page.',
      errInvalidImageType: 'PNG, JPG, or WEBP only.',
      errReadImageData: 'Could not read image data.',
      prevPageAria: 'Previous page',
      nextPageAria: 'Next page',
      togglePagesAria: 'Show or hide page thumbnails',
      removePageAria: 'Remove current page',
      addPagesAria: 'Add pages',
      movePageLeftAria: 'Move page earlier',
      movePageRightAria: 'Move page later',
      batchTranslateBtn: 'Batch AI',
      batchTranslateTooltip: 'Translate all pending pages sequentially with Gemini',
      batchStopBtn: 'Stop',
      batchStopAria: 'Stop batch translation',
      batchRetryBtn: 'Retry Failed ({n})',
      batchProgressTitle: 'Translating page {cur} of {total}...',
      batchStatusPending: 'Pending',
      batchStatusTranslating: 'Translating',
      batchStatusDone: 'Done',
      batchStatusError: 'Error',
      toastBatchDone: 'Batch complete: {done}/{total} pages translated.',
      toastBatchCancelled: 'Batch stopped. {done}/{total} pages saved.',
      toastBatchRateLimit: 'Rate limit (HTTP 429) — batch paused. Wait a moment or retry failed pages.',
      toastPageRemoved: 'Page removed.',
      toastPagesAdded: 'Pages added: {n}.',
      toastImageResized: 'Large image scaled to {w}×{h}px for mobile performance.',
      confirmRemovePage: 'Remove "{name}" and its translated boxes?',
      exportAllZipPng: 'Export All as ZIP (PNG)',
      exportAllZipJpg: 'Export All as ZIP (JPG 92%)',
      zipProgressMsg: 'Building ZIP archive ({cur}/{total})...',
      toastZipExported: 'Exported {n} pages as ZIP ({fmt}).',
      cameraCaptureAria: 'Capture page with camera',
      cameraCaptureTooltip: 'Take a photo with camera and crop/clean it',
      scanCropBtn: 'Scan / Crop',
      scanCropAria: 'Scan or crop active page',
      scanCropTooltip: 'Perspective crop and clean the active page',
      scanModalTitle: 'Scan & Perspective Crop',
      scanFilterAria: 'Scanner filter preset',
      scanFilterOriginal: 'Original',
      scanFilterColor: 'Color Clean',
      scanFilterBw: 'Manga B&W',
      scanStrengthLabel: 'Strength',
      scanResetBtn: 'Reset',
      scanAutoBtn: 'Auto',
      scanAutoAria: 'Auto-detect page edges',
      scanAutoTooltip: 'Auto-detect page edges',
      toastScanAutoNotFound: 'Page edges not detected. Adjust corners manually.',
      scanRotateLeftAria: 'Rotate left 90°',
      scanRotateRightAria: 'Rotate right 90°',
      scanUseAsIsBtn: 'Use As-Is',
      scanApplyBtn: 'Apply',
      confirmRescanReplace: 'Replacing this page image will clear its existing text boxes and history. Continue?',
      toastPageRescanned: 'Page updated from scan.'
    },
    it: {
      brandSubtitle: 'Traduci facilmente manga e fumetti',
      uploadBtn: 'Carica Immagine',
      uploadBtnShort: 'Carica',
      takePhotoBtn: 'Scatta foto',
      uploadTooltip: 'Carica una pagina PNG, JPG o WEBP (o trascina / Ctrl+V)',
      demoBtn: "Prova una pagina d'esempio",
      demoTooltip: 'Genera una pagina manga di esempio a 3 vignette con nuvolette già analizzate',
      emptyApiHint: 'Per tradurre, aggiungi prima la tua chiave gratuita Google Gemini',
      aiTranslateBtn: 'Traduci AI',
      aiTranslateTooltip: 'Rileva, ordina e traduci tutti i testi usando la tua chiave Gemini API',
      dirRtl: '← Manga',
      dirRtlTooltip: 'Ordine di lettura da Destra a Sinistra (Manga giapponesi)',
      dirLtr: 'Fumetto →',
      dirLtrTooltip: 'Ordine di lettura da Sinistra a Destra (Fumetti occidentali)',
      langPairTooltip: 'Lingua di origine e lingua di destinazione',
      swapLangTooltip: 'Inverti lingue',
      langAuto: 'Rileva lingua',
      langJapanese: 'Giapponese',
      langEnglish: 'Inglese',
      langKorean: 'Coreano',
      langChinese: 'Cinese',
      langItalian: 'Italiano',
      langSpanish: 'Spagnolo',
      langFrench: 'Francese',
      langGerman: 'Tedesco',
      themeTooltip: 'Alterna tema Clean White / AMOLED Dark',
      apiSettingsBtn: 'Chiave API',
      apiSettingsTooltip: 'Configura la chiave Google Gemini API (BYOK)',
      exportBtn: 'Esporta',
      exportTooltip: 'Esporta la pagina finale pulita e impaginata',
      exportPng: 'Esporta PNG (Senza perdita)',
      exportJpg: 'Esporta JPG (Qualità 92%)',
      addBoxBtn: 'Nuovo Box',
      addBoxTooltip: 'Aggiungi un nuovo box di testo vuoto alla pagina',
      editTextBtn: 'Testo',
      editTextTooltip: 'Mostra / modifica testo del box selezionato (doppio tap)',
      undoBtn: 'Annulla',
      undoTooltip: 'Annulla ultima modifica ai box (Ctrl+Z)',
      deleteBtn: 'Elimina',
      deleteBoxTooltip: 'Elimina il box selezionato (tasto Canc)',
      showBoxesLabel: 'Box',
      showBoxesTooltip: 'Mostra/nascondi i riquadri interattivi',
      zoomOutTooltip: 'Riduci zoom',
      zoomInTooltip: 'Aumenta zoom',
      fitBtn: 'Adatta',
      fitTooltip: 'Adatta la pagina alla finestra',
      emptyTitle: 'Carica una Pagina Manga o Fumetto',
      emptyDesc: 'Trascina qui una pagina PNG/JPG/WEBP, incolla dagli appunti (Ctrl+V) o carica un file per iniziare a tradurre.',
      emptyDescMobile: 'Carica una pagina o scatta una foto per iniziare a tradurre.',
      hintPaste: 'Incolla',
      hintPan: 'Sposta',
      hintZoom: 'Zoom',
      hintUndo: 'Annulla',
      hintMobile: 'Pizzica: zoom · Trascina: sposta · Doppio tap: modifica',
      aiLoadingTitle: 'Analisi pagina con Gemini in corso...',
      aiLoadingSub: 'Rilevamento nuvolette, ordine di lettura e traduzione contestuale',
      tabTranslations: 'Traduzioni',
      tabContext: 'Contesto',
      ctxDisabledText: 'Disattivato: ogni pagina viene tradotta da sola',
      ctxAddBtn: 'Inserisci contesto',
      ctxFillManuallyBtn: 'Compila a mano',
      ctxLookupTitleLabel: 'Titolo Manga / Fumetto',
      ctxLookupAuthorLabel: 'Autore (opzionale)',
      ctxLookupAuthorPlaceholder: 'es. Eiichiro Oda',
      ctxSearchFillBtn: 'Cerca e compila',
      ctxSearchingMsg: 'Ricerca informazioni sulla serie...',
      ctxDisableBtn: 'Disattiva',
      ctxClearBtn: 'Svuota',
      ctxNeedTitleErr: 'Inserisci prima un titolo manga o fumetto.',
      ctxVerifyNotice: 'Controlla i nomi prima di tradurre.',
      ctxClearedToast: 'Contesto svuotato.',
      ctxDisabledToast: 'Contesto disattivato.',
      ctxLookupFailErr: 'Impossibile compilare automaticamente. Riprova o compila a mano.',
      globalStyleTitle: 'Stile Tipografico Globale',
      applyAllBtn: 'Applica a Tutti',
      applyAllTooltip: 'Applica queste impostazioni tipografiche a tutti i box della pagina',
      fontLabel: 'Font',
      sizeLabel: 'Dim.',
      lineHeightLabel: 'Interl.',
      uppercaseLabel: 'Maiusc.',
      colorLabel: 'Colore',
      strokeLabel: 'Bordo',
      cardsEmptyText: 'Nessun box presente. Carica una pagina e premi "Traduci AI" oppure "+ Nuovo Box" per iniziare.',
      importContextBtn: 'Importa .JSON',
      exportContextBtn: 'Esporta .JSON',
      seriesTitleLabel: 'Titolo Serie',
      seriesTitlePlaceholder: 'es. Cyberpunk Ronin',
      toneNotesLabel: 'Genere / Epoca / Note di Tono',
      toneNotesPlaceholder: 'es. Noir sci-fi cupo, linguaggio formale per gli anziani, gergo giovanile per i ragazzi.',
      glossaryLabel: 'Glossario Personaggi (Nome & Stile / Pronomi / Onorifici)',
      addCharBtn: '+ Aggiungi',
      recurringTermsLabel: 'Termini Ricorrenti & Modi di Dire',
      recurringTermsPlaceholder: 'es. 先輩 (Senpai) = mantieni Senpai; 霊力 = Energia Spirituale',
      prevSummaryLabel: 'Riassunto Pagina Precedente (Memoria Automatica)',
      editMemoryBtn: 'Modifica',
      lockMemoryBtn: 'Blocca',
      clearMemoryBtn: 'Svuota Memoria',
      prevSummaryPlaceholder: 'Compilato automaticamente dopo la traduzione AI e passato alla pagina successiva per continuità narrativa.',
      legalDisclaimer: 'Strumento esclusivamente client-side. Nessuna immagine o traduzione viene caricata, salvata o distribuita. L’utente è l’unico responsabile dei diritti o dell’uso personale dei file elaborati.',
      apiModalTitle: 'Impostazioni Gemini API (BYOK)',
      apiKeyLabel: 'Chiave API Google AI Studio',
      apiKeyPlaceholder: 'AIzaSy...',
      showBtn: 'Mostra',
      hideBtn: 'Nascondi',
      apiKeyPrivacyNote: 'Salvata solo nel localStorage del browser. Inviata esclusivamente a generativelanguage.googleapis.com.',
      modelSelectLabel: 'Modello Gemini',
      modelLite: 'Gemini 3.5 Flash-Lite (Predefinito)',
      modelHydrogen: 'Gemini 4 Hydrogen (Veloce)',
      modelHelium: 'Gemini Helium (Nuovo · preciso)',
      modelNeon: 'Gemini 4 Neon (Pagine dense)',
      modelCustom: 'Modello personalizzato...',
      readingDirAria: 'Ordine di lettura',
      sourceLangAria: 'Lingua di origine',
      targetLangAria: 'Lingua di destinazione',
      uiLangAria: 'Lingua interfaccia',
      uppercaseToggleTooltip: 'Alterna maiuscolo (AA / Aa)',
      closeModalAria: 'Chiudi',
      moveUpAria: 'Sposta box in alto',
      moveDownAria: 'Sposta box in basso',
      deleteCharAria: 'Rimuovi personaggio',
      fetchedGroupLabel: 'Disponibili sulla tua Chiave API',
      refreshModelsBtn: 'Aggiorna',
      refreshModelsTooltip: 'Recupera i modelli Gemini disponibili per la tua chiave API',
      modelsLoadedMsg: 'Caricati {n} modelli',
      customModelLabel: 'ID Modello Personalizzato',
      testApiBtn: 'Testa Chiave API',
      guideSummary: 'Come ottenere una chiave Gemini API gratuita in 30 secondi',
      guideStep1: 'Apri Google AI Studio e accedi con un account Google:',
      guideStep2: 'Clicca su "Create API key" (nessuna carta di credito richiesta per il piano gratuito).',
      guideStep3: 'Copia la chiave e incollala qui sopra. La quota gratuita consente centinaia di richieste al giorno con gemini-3.5-flash-lite.',
      guidePrivacy: 'Nota sulla privacy: questa app non ha alcun backend. La tua chiave e le immagini non passano mai da server terzi: le richieste vanno direttamente dal browser alle API ufficiali Google.',
      removeKeyBtn: 'Rimuovi Chiave',
      cancelBtn: 'Annulla',
      saveBtn: 'Salva Impostazioni',
      noPageLoaded: 'Nessuna pagina caricata',
      typeDialogue: 'Dialogo',
      typeThought: 'Pensiero',
      typeNarration: 'Narrazione',
      typeSfx: 'SFX',
      originalLabel: 'Trascrizione Originale',
      translationLabel: 'Traduzione (Anteprima Live)',
      cleanBubbleLabel: 'Pulisci Nuvola',
      showTextLabel: 'Mostra Testo',
      autoFitLabel: 'Adatta',
      verticalTextLabel: 'Testo Verticale (縦書き)',
      charNamePlaceholder: 'Nome personaggio',
      charStylePlaceholder: 'Stile di linguaggio, pronomi, onorifici...',
      toastDemoLoaded: 'Pagina manga demo caricata. Seleziona un box o prova "Pulisci Nuvola"!',
      toastImageLoaded: 'Pagina caricata correttamente.',
      toastNoImage: 'Carica prima una pagina manga o fumetto.',
      toastNoApiKey: 'Configura prima la tua chiave API Gemini gratuita.',
      toastApiSaved: 'Impostazioni API salvate localmente.',
      toastApiRemoved: 'Chiave API rimossa dal localStorage.',
      toastTestingApi: 'Verifica della chiave API in corso...',
      toastApiTestOk: 'Chiave API valida e connessa!',
      toastAiDone: 'Traduzione AI completata: {n} box rilevati.',
      toastAppliedAll: 'Stile tipografico globale applicato a tutti i box.',
      toastNoBoxesToApply: 'Nessun box di testo presente sulla pagina.',
      toastMemoryCleared: 'Memoria della pagina precedente svuotata.',
      toastContextExported: 'Contesto serie esportato in JSON.',
      toastContextImported: 'Contesto serie importato.',
      toastInvalidJson: 'File JSON del contesto non valido.',
      toastExported: 'Pagina esportata in {fmt}.',
      errInvalidKey: 'Chiave API Gemini non valida o non autorizzata (HTTP {code}). Controlla le impostazioni.',
      errRateLimit: 'Quota API esaurita (HTTP 429). Apri Impostazioni API e seleziona "gemini-3.5-flash-lite" per avere la quota gratuita più alta.',
      errModelNotFound: 'Modello "{model}" non trovato (HTTP 404). Verifica l’ID modello nelle impostazioni.',
      errBadJson: 'Gemini ha restituito un JSON non valido. Riprova.',
      errNetwork: 'Errore di rete nella connessione alle API Google Gemini.',
      errTimeout: 'Richiesta scaduta dopo {sec}s. Riprova.',
      errFinishReason: 'Gemini si è interrotto ({reason}). Riprova o controlla la pagina.',
      errInvalidImageType: 'Solo file PNG, JPG o WEBP.',
      errReadImageData: 'Impossibile leggere i dati dell’immagine.',
      prevPageAria: 'Pagina precedente',
      nextPageAria: 'Pagina successiva',
      togglePagesAria: 'Mostra o nascondi miniature pagine',
      removePageAria: 'Rimuovi pagina corrente',
      addPagesAria: 'Aggiungi pagine',
      movePageLeftAria: 'Sposta pagina prima',
      movePageRightAria: 'Sposta pagina dopo',
      batchTranslateBtn: 'Lotto AI',
      batchTranslateTooltip: 'Traduci in sequenza tutte le pagine in attesa con Gemini',
      batchStopBtn: 'Ferma',
      batchStopAria: 'Ferma traduzione in lotto',
      batchRetryBtn: 'Riprova fallite ({n})',
      batchProgressTitle: 'Traduzione pagina {cur} di {total}...',
      batchStatusPending: 'In attesa',
      batchStatusTranslating: 'In corso',
      batchStatusDone: 'Fatto',
      batchStatusError: 'Errore',
      toastBatchDone: 'Lotto completato: {done}/{total} pagine tradotte.',
      toastBatchCancelled: 'Lotto fermato. {done}/{total} pagine salvate.',
      toastBatchRateLimit: 'Limite quota (HTTP 429) — lotto in pausa. Attendi o riprova le pagine fallite.',
      toastPageRemoved: 'Pagina rimossa.',
      toastPagesAdded: 'Pagine aggiunte: {n}.',
      toastImageResized: 'Immagine grande ridimensionata a {w}×{h}px per prestazioni mobile.',
      confirmRemovePage: 'Rimuovere "{name}" e i suoi box tradotti?',
      exportAllZipPng: 'Esporta tutte in ZIP (PNG)',
      exportAllZipJpg: 'Esporta tutte in ZIP (JPG 92%)',
      zipProgressMsg: 'Creazione archivio ZIP ({cur}/{total})...',
      toastZipExported: 'Esportate {n} pagine in ZIP ({fmt}).',
      cameraCaptureAria: 'Scatta pagina con fotocamera',
      cameraCaptureTooltip: 'Scatta una foto e ritaglia/pulisci la pagina',
      scanCropBtn: 'Scansione / Ritaglio',
      scanCropAria: 'Scansiona o ritaglia la pagina attiva',
      scanCropTooltip: 'Raddrizza prospettiva e pulisci la pagina attiva',
      scanModalTitle: 'Scansione e Ritaglio Prospettico',
      scanFilterAria: 'Preset filtro scanner',
      scanFilterOriginal: 'Originale',
      scanFilterColor: 'Colore Pulito',
      scanFilterBw: 'Manga B/N',
      scanStrengthLabel: 'Intensità',
      scanResetBtn: 'Ripristina',
      scanAutoBtn: 'Auto',
      scanAutoAria: 'Rileva automaticamente i bordi della pagina',
      scanAutoTooltip: 'Rileva automaticamente i bordi della pagina',
      toastScanAutoNotFound: 'Bordi pagina non rilevati. Regola gli angoli manualmente.',
      scanRotateLeftAria: 'Ruota a sinistra 90°',
      scanRotateRightAria: 'Ruota a destra 90°',
      scanUseAsIsBtn: 'Usa così',
      scanApplyBtn: 'Applica',
      confirmRescanReplace: 'Sostituire questa immagine cancellerà i box di testo e la cronologia esistenti. Continuare?',
      toastPageRescanned: 'Pagina aggiornata dalla scansione.'
    }
  };

  // ------------------------------------------------------------------------
  // 2. Storage Keys & Persistent Preferences
  // ------------------------------------------------------------------------
  const STORAGE_KEYS = {
    THEME: 'scanlate_studio_theme',
    UI_LANG: 'scanlate_studio_ui_lang',
    API_KEY: 'scanlate_studio_gemini_key',
    MODEL: 'scanlate_studio_gemini_model',
    CUSTOM_MODEL: 'scanlate_studio_gemini_custom_model',
    FETCHED_MODELS: 'scanlate_studio_fetched_models',
    CONTEXT: 'scanlate_studio_series_context',
    READING_DIR: 'scanlate_studio_reading_dir',
    SOURCE_LANG: 'scanlate_studio_source_lang',
    TARGET_LANG: 'scanlate_studio_target_lang'
  };

  const DEFAULT_MODEL_ID = 'gemini-3.5-flash-lite';
  const CURATED_MODELS = new Set([
    'gemini-3.5-flash-lite',
    'gemini-4-hydrogen',
    'gemini-helium',
    'gemini-4-neon'
  ]);

  function safeStorageGet(key, fallback = '') {
    try {
      const val = localStorage.getItem(key);
      return val === null ? fallback : val;
    } catch {
      return fallback;
    }
  }

  function safeStorageSet(key, value) {
    try {
      localStorage.setItem(key, value);
    } catch {
      // Ignore quota or restricted-storage errors
    }
  }

  function safeStorageRemove(key) {
    try {
      localStorage.removeItem(key);
    } catch {
      // Ignore restricted-storage errors
    }
  }

  const DEFAULT_CONTEXT = {
    enabled: false,
    seriesTitle: '',
    toneNotes: '',
    glossary: [{ name: '', style: '' }],
    recurringTerms: '',
    previousSummary: ''
  };

  // ------------------------------------------------------------------------
  // 3. Application State
  // ------------------------------------------------------------------------
  const state = {
    uiLang: safeStorageGet(STORAGE_KEYS.UI_LANG, 'en'),
    theme: safeStorageGet(STORAGE_KEYS.THEME, 'light'),
    readingDir: safeStorageGet(STORAGE_KEYS.READING_DIR, 'rtl'),
    sourceLang: safeStorageGet(STORAGE_KEYS.SOURCE_LANG, 'Auto'),
    targetLang: safeStorageGet(STORAGE_KEYS.TARGET_LANG, 'Italian'),

    apiKey: safeStorageGet(STORAGE_KEYS.API_KEY, ''),
    model: safeStorageGet(STORAGE_KEYS.MODEL, DEFAULT_MODEL_ID),
    customModel: safeStorageGet(STORAGE_KEYS.CUSTOM_MODEL, ''),
    fetchedModels: loadFetchedModels(),

    context: loadSavedContext(),

    pages: [],
    activePageIndex: -1,
    thumbDrawerOpen: false,
    batch: {
      running: false,
      cancelRequested: false,
      abortController: null,
      currentPageId: null,
      done: 0,
      total: 0,
      delayMs: 1200
    },

    image: null,
    rawImageData: null,
    imageWidth: 0,
    imageHeight: 0,
    imageName: '',
    imageMimeType: 'image/png',
    imageDataUrl: '',
    activeObjectUrl: '',
    isDemo: false,

    boxes: [],
    selectedId: null,
    showBoxes: true,
    history: [],

    zoom: 1,
    panX: 0,
    panY: 0,
    spaceDown: false,

    globalStyle: {
      fontFamily: 'Comic Neue',
      fontSize: 18,
      lineHeight: 1.08,
      textColor: '#0F172A',
      strokeWidth: 0,
      uppercase: true
    }
  };

  // ------------------------------------------------------------------------
  // 4. DOM References
  // ------------------------------------------------------------------------
  const dom = {
    topbarActions: document.getElementById('topbarActions'),
    canvasToolbar: document.getElementById('canvasToolbar'),
    fileInput: document.getElementById('fileInput'),
    cameraInput: document.getElementById('cameraInput'),
    btnUpload: document.getElementById('btnUpload'),
    btnEmptyUpload: document.getElementById('btnEmptyUpload'),
    btnEmptyCamera: document.getElementById('btnEmptyCamera'),
    btnEmptyDemo: document.getElementById('btnEmptyDemo'),
    emptyApiHint: document.getElementById('emptyApiHint'),
    btnTranslateAI: document.getElementById('btnTranslateAI'),

    readingDirToggle: document.getElementById('readingDirToggle'),
    sourceLang: document.getElementById('sourceLang'),
    swapLangBtn: document.getElementById('swapLangBtn'),
    targetLang: document.getElementById('targetLang'),
    uiLangToggle: document.getElementById('uiLangToggle'),

    btnTheme: document.getElementById('btnTheme'),
    themeIconSun: document.getElementById('themeIconSun'),
    themeIconMoon: document.getElementById('themeIconMoon'),

    btnApiSettings: document.getElementById('btnApiSettings'),
    apiStatusDot: document.getElementById('apiStatusDot'),

    exportDropdown: document.getElementById('exportDropdown'),
    btnExportMenu: document.getElementById('btnExportMenu'),
    exportMenu: document.getElementById('exportMenu'),
    exportZipDivider: document.getElementById('exportZipDivider'),
    btnExportZipPng: document.getElementById('btnExportZipPng'),
    btnExportZipJpg: document.getElementById('btnExportZipJpg'),

    pageStripBar: document.getElementById('pageStripBar'),
    btnPrevPage: document.getElementById('btnPrevPage'),
    btnPagePill: document.getElementById('btnPagePill'),
    activePageDot: document.getElementById('activePageDot'),
    pageCounterText: document.getElementById('pageCounterText'),
    btnNextPage: document.getElementById('btnNextPage'),
    btnBatchTranslate: document.getElementById('btnBatchTranslate'),
    btnBatchStopInline: document.getElementById('btnBatchStopInline'),
    btnCameraAdd: document.getElementById('btnCameraAdd'),
    btnAddPages: document.getElementById('btnAddPages'),
    btnRemovePage: document.getElementById('btnRemovePage'),
    pageThumbDrawer: document.getElementById('pageThumbDrawer'),
    btnMovePageLeft: document.getElementById('btnMovePageLeft'),
    btnMovePageRight: document.getElementById('btnMovePageRight'),
    btnScanActivePage: document.getElementById('btnScanActivePage'),
    btnBatchRetry: document.getElementById('btnBatchRetry'),
    pageThumbList: document.getElementById('pageThumbList'),

    btnAddBox: document.getElementById('btnAddBox'),
    btnEditText: null,
    btnUndo: document.getElementById('btnUndo'),
    btnDeleteSelected: document.getElementById('btnDeleteSelected'),
    chkShowBoxes: document.getElementById('chkShowBoxes'),
    pageMeta: document.getElementById('pageMeta'),
    btnZoomOut: document.getElementById('btnZoomOut'),
    btnZoomIn: document.getElementById('btnZoomIn'),
    btnZoomFit: document.getElementById('btnZoomFit'),
    zoomReadout: document.getElementById('zoomReadout'),

    canvasViewport: document.getElementById('canvasViewport'),
    emptyState: document.getElementById('emptyState'),
    canvasStage: document.getElementById('canvasStage'),
    pageCanvas: document.getElementById('pageCanvas'),
    boxOverlay: document.getElementById('boxOverlay'),
    aiLoadingOverlay: document.getElementById('aiLoadingOverlay'),
    aiLoadingTitle: document.getElementById('aiLoadingTitle'),
    aiLoadingSub: document.getElementById('aiLoadingSub'),
    batchProgressTrack: document.getElementById('batchProgressTrack'),
    batchProgressBar: document.getElementById('batchProgressBar'),
    btnBatchCancel: document.getElementById('btnBatchCancel'),

    tabBtnTranslations: document.getElementById('tabBtnTranslations'),
    tabBtnContext: document.getElementById('tabBtnContext'),
    tabTranslations: document.getElementById('tabTranslations'),
    tabContext: document.getElementById('tabContext'),
    bubbleCountBadge: document.getElementById('bubbleCountBadge'),

    globalFontFamily: document.getElementById('globalFontFamily'),
    globalFontSize: document.getElementById('globalFontSize'),
    globalLineHeight: document.getElementById('globalLineHeight'),
    globalTextColor: document.getElementById('globalTextColor'),
    globalStrokeWidth: document.getElementById('globalStrokeWidth'),
    btnApplyGlobalStyle: document.getElementById('btnApplyGlobalStyle'),

    cardsList: document.getElementById('cardsList'),
    cardsEmpty: document.getElementById('cardsEmpty'),

    contextDisabledCard: document.getElementById('contextDisabledCard'),
    btnOpenContextLookup: document.getElementById('btnOpenContextLookup'),
    btnContextFillManually: document.getElementById('btnContextFillManually'),
    contextLookupForm: document.getElementById('contextLookupForm'),
    lookupSeriesTitle: document.getElementById('lookupSeriesTitle'),
    lookupSeriesAuthor: document.getElementById('lookupSeriesAuthor'),
    btnLookupCancel: document.getElementById('btnLookupCancel'),
    btnLookupSearch: document.getElementById('btnLookupSearch'),
    contextFieldsWrap: document.getElementById('contextFieldsWrap'),
    btnDisableContext: document.getElementById('btnDisableContext'),
    btnClearContext: document.getElementById('btnClearContext'),
    contextImportInput: document.getElementById('contextImportInput'),
    btnImportContext: document.getElementById('btnImportContext'),
    btnExportContext: document.getElementById('btnExportContext'),
    ctxSeriesTitle: document.getElementById('ctxSeriesTitle'),
    ctxToneNotes: document.getElementById('ctxToneNotes'),
    glossaryList: document.getElementById('glossaryList'),
    btnAddCharacter: document.getElementById('btnAddCharacter'),
    ctxRecurringTerms: document.getElementById('ctxRecurringTerms'),
    ctxPrevSummary: document.getElementById('ctxPrevSummary'),
    btnToggleEditSummary: document.getElementById('btnToggleEditSummary'),
    btnClearMemory: document.getElementById('btnClearMemory'),

    apiModal: document.getElementById('apiModal'),
    btnCloseModal: document.getElementById('btnCloseModal'),
    btnCancelModal: document.getElementById('btnCancelModal'),
    btnSaveApi: document.getElementById('btnSaveApi'),
    btnClearApiKey: document.getElementById('btnClearApiKey'),
    inputApiKey: document.getElementById('inputApiKey'),
    btnToggleKeyVis: document.getElementById('btnToggleKeyVis'),
    selectModel: document.getElementById('selectModel'),
    fetchedModelsGroup: document.getElementById('fetchedModelsGroup'),
    btnRefreshModels: document.getElementById('btnRefreshModels'),
    modelFetchStatus: document.getElementById('modelFetchStatus'),
    customModelGroup: document.getElementById('customModelGroup'),
    inputCustomModel: document.getElementById('inputCustomModel'),
    btnTestApi: document.getElementById('btnTestApi'),
    apiTestStatus: document.getElementById('apiTestStatus'),

    scanModal: document.getElementById('scanModal'),
    btnCloseScanModal: document.getElementById('btnCloseScanModal'),
    scanStageWrap: document.getElementById('scanStageWrap'),
    scanPreviewCanvas: document.getElementById('scanPreviewCanvas'),
    scanQuadSvg: document.getElementById('scanQuadSvg'),
    scanQuadPoly: document.getElementById('scanQuadPoly'),
    scanFilterToggle: document.getElementById('scanFilterToggle'),
    scanStrength: document.getElementById('scanStrength'),
    scanStrengthVal: document.getElementById('scanStrengthVal'),
    btnScanReset: document.getElementById('btnScanReset'),
    btnScanAuto: document.getElementById('btnScanAuto'),
    btnScanRotateLeft: document.getElementById('btnScanRotateLeft'),
    btnScanRotateRight: document.getElementById('btnScanRotateRight'),
    btnScanUseAsIs: document.getElementById('btnScanUseAsIs'),
    btnScanApply: document.getElementById('btnScanApply'),

    toastContainer: document.getElementById('toastContainer')
  };

  // Inject quick "Edit Text" jump button into canvas toolbar (especially useful on mobile)
  (function injectEditTextButton() {
    if (!dom.btnDeleteSelected || !dom.btnDeleteSelected.parentElement) return;
    const btn = document.createElement('button');
    btn.id = 'btnEditSelectedText';
    btn.type = 'button';
    btn.className = 'btn btn-sm btn-secondary';
    btn.disabled = true;
    btn.setAttribute('data-i18n-title', 'editTextTooltip');
    btn.innerHTML = '<span>&#9998;</span> <span data-i18n="editTextBtn">Text</span>';
    dom.btnDeleteSelected.parentElement.insertBefore(btn, dom.btnDeleteSelected);
    dom.btnEditText = btn;
  })();

  const ctx2d = dom.pageCanvas.getContext('2d', { willReadFrequently: true });

  // ------------------------------------------------------------------------
  // 5. Helpers: i18n, Toast, Clone, IDs, Storage
  // ------------------------------------------------------------------------
  function t(key, vars = {}) {
    const dict = I18N[state.uiLang] || I18N.en;
    let str = dict[key] ?? I18N.en[key] ?? key;
    for (const [k, v] of Object.entries(vars)) {
      str = str.replaceAll(`{${k}}`, String(v));
    }
    return str;
  }

  function applyI18n() {
    document.documentElement.lang = state.uiLang;
    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (key) el.textContent = t(key);
    });
    document.querySelectorAll('[data-i18n-title]').forEach((el) => {
      const key = el.getAttribute('data-i18n-title');
      if (key) el.title = t(key);
    });
    document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
      const key = el.getAttribute('data-i18n-placeholder');
      if (key) el.placeholder = t(key);
    });
    document.querySelectorAll('[data-i18n-aria-label]').forEach((el) => {
      const key = el.getAttribute('data-i18n-aria-label');
      if (key) el.setAttribute('aria-label', t(key));
    });
    updateThemeUI();
    updatePageMeta();
    renderFetchedModelsGroup();
    dom.btnToggleEditSummary.textContent = dom.ctxPrevSummary.readOnly ? t('editMemoryBtn') : t('lockMemoryBtn');
    renderPageStrip();
    renderThumbDrawer();
    renderCards();
    renderGlossary();
  }

  function showToast(message, type = 'info', durationMs = 4000) {
    const el = document.createElement('div');
    el.className = `toast ${type}`;
    el.textContent = message;
    dom.toastContainer.appendChild(el);
    setTimeout(() => {
      el.remove();
    }, durationMs);
  }

  function trackEvent(eventName, eventData) {
    try {
      if (typeof window !== 'undefined' && window.umami && typeof window.umami.track === 'function') {
        if (eventData && typeof eventData === 'object') {
          window.umami.track(eventName, eventData);
        } else {
          window.umami.track(eventName);
        }
      }
    } catch {
      // Ignore analytics errors (e.g., ad blockers)
    }
  }

  function uid() {
    return 'bx_' + Math.random().toString(36).slice(2, 9);
  }

  function clamp(val, min, max) {
    return Math.max(min, Math.min(max, val));
  }

  function deepClone(obj) {
    return JSON.parse(JSON.stringify(obj));
  }

  /**
   * Clones box items while stripping transient Uint8Array mask/background caches
   * so JSON serialization never corrupts typed arrays on Undo.
   */
  function cloneBoxes(boxes) {
    return (boxes || []).map((b) => {
      const { _cachedBg, _bgKey, _cachedMask, _maskKey, ...serializable } = b;
      return deepClone(serializable);
    });
  }

  function isDefaultVerticalTarget() {
    return state.targetLang === 'Japanese' && state.readingDir === 'rtl';
  }

  function loadSavedContext() {
    try {
      const raw = safeStorageGet(STORAGE_KEYS.CONTEXT, '');
      if (!raw) return deepClone(DEFAULT_CONTEXT);
      const parsed = JSON.parse(raw);
      const enabled = Boolean(parsed.enabled);
      return {
        enabled,
        seriesTitle: String(parsed.seriesTitle || ''),
        toneNotes: String(parsed.toneNotes || ''),
        glossary: Array.isArray(parsed.glossary) && parsed.glossary.length
          ? parsed.glossary.map((g) => ({ name: String(g.name || ''), style: String(g.style || '') }))
          : [{ name: '', style: '' }],
        recurringTerms: String(parsed.recurringTerms || ''),
        previousSummary: enabled ? String(parsed.previousSummary || '') : ''
      };
    } catch {
      return deepClone(DEFAULT_CONTEXT);
    }
  }

  function persistContext() {
    try {
      const toStore = state.context.enabled
        ? state.context
        : { ...state.context, previousSummary: '' };
      safeStorageSet(STORAGE_KEYS.CONTEXT, JSON.stringify(toStore));
    } catch {
      // Ignore serialization errors
    }
  }

  function loadFetchedModels() {
    try {
      const raw = safeStorageGet(STORAGE_KEYS.FETCHED_MODELS, '');
      const parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? parsed.filter((m) => typeof m === 'string') : [];
    } catch {
      return [];
    }
  }

  function renderFetchedModelsGroup() {
    const group = dom.fetchedModelsGroup;
    if (!group) return;
    group.label = t('fetchedGroupLabel');
    group.innerHTML = '';
    const extras = state.fetchedModels.filter((m) => !CURATED_MODELS.has(m));
    if (!extras.length) {
      group.hidden = true;
      return;
    }
    extras.forEach((id) => {
      const opt = document.createElement('option');
      opt.value = id;
      opt.textContent = id;
      group.appendChild(opt);
    });
    group.hidden = false;
  }

  function getActiveModel() {
    if (state.model === 'custom') {
      return state.customModel.trim() || DEFAULT_MODEL_ID;
    }
    return state.model || DEFAULT_MODEL_ID;
  }

  // ------------------------------------------------------------------------
  // 6. Theme & UI Language & Topbar Controls
  // ------------------------------------------------------------------------
  function updateThemeUI() {
    document.documentElement.setAttribute('data-theme', state.theme);
    const isAmoled = state.theme === 'amoled';
    dom.themeIconSun.hidden = isAmoled;
    dom.themeIconMoon.hidden = !isAmoled;
    const tip = t('themeTooltip');
    dom.btnTheme.title = tip;
    dom.btnTheme.setAttribute('aria-label', tip);
  }

  function toggleTheme() {
    state.theme = state.theme === 'light' ? 'amoled' : 'light';
    safeStorageSet(STORAGE_KEYS.THEME, state.theme);
    updateThemeUI();
  }

  function setUiLang(lang) {
    state.uiLang = lang === 'it' ? 'it' : 'en';
    safeStorageSet(STORAGE_KEYS.UI_LANG, state.uiLang);
    dom.uiLangToggle.querySelectorAll('.seg-btn').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.uilang === state.uiLang);
    });
    applyI18n();
  }

  function setReadingDir(dir) {
    state.readingDir = dir === 'ltr' ? 'ltr' : 'rtl';
    safeStorageSet(STORAGE_KEYS.READING_DIR, state.readingDir);
    dom.readingDirToggle.querySelectorAll('.seg-btn').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.dir === state.readingDir);
    });
  }

  function updateSwapLangButtonState() {
    if (!dom.swapLangBtn) return;
    const isAuto = dom.sourceLang.value === 'Auto';
    dom.swapLangBtn.disabled = isAuto;
    dom.swapLangBtn.setAttribute('aria-disabled', String(isAuto));
  }

  function updateApiStatusDot() {
    const hasKey = Boolean(state.apiKey && state.apiKey.trim().length > 10);
    dom.apiStatusDot.classList.toggle('online', hasKey);
    dom.apiStatusDot.classList.toggle('offline', !hasKey);
    if (dom.btnEmptyDemo) dom.btnEmptyDemo.hidden = hasKey;
    if (dom.emptyApiHint) dom.emptyApiHint.hidden = hasKey;
  }

  // ------------------------------------------------------------------------
  // 7. Undo History
  // ------------------------------------------------------------------------
  function pushHistory() {
    state.history.push({
      boxes: cloneBoxes(state.boxes),
      selectedId: state.selectedId
    });
    const maxHistory = state.pages.length > 1 ? 20 : 40;
    while (state.history.length > maxHistory) {
      state.history.shift();
    }
    updateToolbarButtons();
  }

  function undo() {
    if (!state.history.length) return;
    const prev = state.history.pop();
    state.boxes = prev.boxes;
    state.selectedId = prev.selectedId;
    renderCanvas();
    renderOverlay();
    renderCards();
    updateToolbarButtons();
  }

  function updateToolbarButtons() {
    const busy = state.batch.running;
    dom.btnUndo.disabled = busy || state.history.length === 0;
    dom.btnDeleteSelected.disabled = busy || !state.selectedId;
    if (dom.btnEditText) {
      dom.btnEditText.disabled = !state.selectedId;
    }
    dom.btnTranslateAI.disabled = busy;
    dom.bubbleCountBadge.textContent = String(state.boxes.length);

    const multi = state.pages.length > 1;
    if (dom.exportZipDivider) dom.exportZipDivider.hidden = !multi;
    if (dom.btnExportZipPng) dom.btnExportZipPng.hidden = !multi;
    if (dom.btnExportZipJpg) dom.btnExportZipJpg.hidden = !multi;

    if (dom.btnRemovePage) dom.btnRemovePage.disabled = busy || state.pages.length === 0;
    if (dom.btnAddPages) dom.btnAddPages.disabled = busy;
    if (dom.btnCameraAdd) dom.btnCameraAdd.disabled = busy;
    if (dom.btnScanActivePage) dom.btnScanActivePage.disabled = busy || state.pages.length === 0;
    if (dom.btnMovePageLeft) dom.btnMovePageLeft.disabled = busy || state.activePageIndex <= 0;
    if (dom.btnMovePageRight) dom.btnMovePageRight.disabled = busy || state.activePageIndex < 0 || state.activePageIndex >= state.pages.length - 1;
  }

  // ------------------------------------------------------------------------
  // 8. Centralized Page Ingestion & Multi-Page State Management
  // ------------------------------------------------------------------------
  const MAX_IMAGE_EDGE = 2560;
  const MAX_WEBTOON_MIN_WIDTH = 1080;

  function pageUid() {
    return 'pg_' + Math.random().toString(36).slice(2, 10) + Date.now().toString(36).slice(-4);
  }

  function resetCanvasMemory(canvas) {
    if (!canvas) return;
    canvas.width = 0;
    canvas.height = 0;
  }

  function blobToDataUrl(blob) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(String(reader.result || ''));
      reader.onerror = () => reject(new Error(t('errReadImageData')));
      reader.readAsDataURL(blob);
    });
  }

  function canvasToBlobAsync(canvas, mime, quality) {
    return new Promise((resolve) => {
      canvas.toBlob((blob) => resolve(blob), mime, quality);
    });
  }

  /**
   * Minimal JPEG EXIF orientation parser (reads APP1 0xFFE1 / Tag 0x0112).
   * Returns 1 when no rotation/flip tag is present or for non-JPEG inputs.
   */
  async function parseJpegExifOrientation(blob) {
    if (!blob || blob.type !== 'image/jpeg') return 1;
    try {
      const slice = blob.slice(0, 128 * 1024);
      const buf = await slice.arrayBuffer();
      const view = new DataView(buf);
      if (view.byteLength < 4 || view.getUint16(0, false) !== 0xFFD8) return 1;

      let offset = 2;
      while (offset + 4 <= view.byteLength) {
        const marker = view.getUint16(offset, false);
        offset += 2;
        if (marker === 0xFFD9 || marker === 0xFFDA) break;
        const length = view.getUint16(offset, false);
        if (marker === 0xFFE1 && offset + length <= view.byteLength) {
          // Check "Exif\0\0"
          if (
            length >= 16 &&
            view.getUint32(offset + 2, false) === 0x45786966 &&
            view.getUint16(offset + 6, false) === 0x0000
          ) {
            const tiffStart = offset + 8;
            const endian = view.getUint16(tiffStart, false);
            const little = endian === 0x4949;
            if (!little && endian !== 0x4D4D) return 1;
            const ifdOffset = view.getUint32(tiffStart + 4, little);
            const dirStart = tiffStart + ifdOffset;
            if (dirStart + 2 > view.byteLength) return 1;
            const entries = view.getUint16(dirStart, little);
            for (let i = 0; i < entries; i++) {
              const entryOffset = dirStart + 2 + i * 12;
              if (entryOffset + 12 > view.byteLength) break;
              const tag = view.getUint16(entryOffset, little);
              if (tag === 0x0112) {
                const val = view.getUint16(entryOffset + 8, little);
                return (val >= 1 && val <= 8) ? val : 1;
              }
            }
          }
          return 1;
        }
        offset += length;
      }
      return 1;
    } catch {
      return 1;
    }
  }

  async function decodeImageFromBlob(blob) {
    if (typeof createImageBitmap === 'function') {
      try {
        const bitmap = await createImageBitmap(blob, { imageOrientation: 'from-image' });
        return { source: bitmap, width: bitmap.width, height: bitmap.height, isBitmap: true, objectUrl: '' };
      } catch {
        // Fallback to HTMLImageElement below
      }
    }
    const objectUrl = URL.createObjectURL(blob);
    try {
      const img = await new Promise((resolve, reject) => {
        const el = new Image();
        el.onload = () => resolve(el);
        el.onerror = () => reject(new Error(t('errReadImageData')));
        el.src = objectUrl;
      });
      return { source: img, width: img.naturalWidth, height: img.naturalHeight, isBitmap: false, objectUrl };
    } catch (err) {
      URL.revokeObjectURL(objectUrl);
      throw err;
    }
  }

  function releaseDecodedImage(decoded) {
    if (!decoded) return;
    if (decoded.isBitmap && typeof decoded.source?.close === 'function') {
      try {
        decoded.source.close();
      } catch {
        // Ignore already-closed bitmap
      }
    }
    if (decoded.objectUrl) {
      URL.revokeObjectURL(decoded.objectUrl);
    }
  }

  async function generateThumbnailUrl(drawSource, srcW, srcH) {
    const thumbMaxH = 140;
    const scale = Math.min(1, thumbMaxH / Math.max(1, srcH));
    const tw = Math.max(24, Math.round(srcW * scale));
    const th = Math.max(24, Math.round(srcH * scale));
    const c = document.createElement('canvas');
    c.width = tw;
    c.height = th;
    try {
      const g = c.getContext('2d');
      g.fillStyle = '#FFFFFF';
      g.fillRect(0, 0, tw, th);
      g.drawImage(drawSource, 0, 0, tw, th);
      const blob = await canvasToBlobAsync(c, 'image/jpeg', 0.72);
      return blob ? URL.createObjectURL(blob) : '';
    } catch {
      return '';
    } finally {
      resetCanvasMemory(c);
    }
  }

  /**
   * Centralized single-page image ingestion helper.
   * Accepts File, Blob, HTMLCanvasElement, or ImageBitmap (future-ready for camera/scanner).
   * Preserves sourceBlob untouched when <= 2560px AND no non-1 EXIF orientation.
   */
  async function ingestImageSource(input, meta = {}) {
    const validTypes = ['image/png', 'image/jpeg', 'image/webp'];
    let sourceBlob = null;
    let mimeType = meta.mimeType || 'image/png';
    let name = meta.name || 'page.png';
    let decoded = null;
    let orientation = 1;
    let resized = false;

    try {
      if (input instanceof HTMLCanvasElement) {
        mimeType = validTypes.includes(meta.mimeType) ? meta.mimeType : 'image/png';
        sourceBlob = await canvasToBlobAsync(input, mimeType, mimeType === 'image/jpeg' ? 0.92 : undefined);
        if (!sourceBlob) throw new Error(t('errReadImageData'));
        decoded = { source: input, width: input.width, height: input.height, isBitmap: false, objectUrl: '' };
      } else if (input instanceof Blob) {
        mimeType = input.type || meta.mimeType || 'image/png';
        if (!validTypes.includes(mimeType)) {
          throw new Error(t('errInvalidImageType'));
        }
        name = meta.name || input.name || name;
        orientation = await parseJpegExifOrientation(input);
        decoded = await decodeImageFromBlob(input);
        sourceBlob = input;
      } else if (typeof ImageBitmap !== 'undefined' && input instanceof ImageBitmap) {
        mimeType = validTypes.includes(meta.mimeType) ? meta.mimeType : 'image/jpeg';
        decoded = { source: input, width: input.width, height: input.height, isBitmap: true, objectUrl: '' };
        const tmp = document.createElement('canvas');
        tmp.width = input.width;
        tmp.height = input.height;
        try {
          tmp.getContext('2d').drawImage(input, 0, 0);
          sourceBlob = await canvasToBlobAsync(tmp, mimeType, mimeType === 'image/jpeg' ? 0.92 : undefined);
        } finally {
          resetCanvasMemory(tmp);
        }
        if (!sourceBlob) throw new Error(t('errReadImageData'));
      } else {
        throw new Error(t('errInvalidImageType'));
      }

      let finalW = decoded.width;
      let finalH = decoded.height;
      const longEdge = Math.max(finalW, finalH);
      const isExtremeWebtoon = finalW > 0 && (finalH / finalW) > 3;
      let needsBake = orientation !== 1;
      let targetW = finalW;
      let targetH = finalH;

      if (longEdge > MAX_IMAGE_EDGE) {
        if (isExtremeWebtoon) {
          // Guard extreme vertical webtoon strips so width stays readable
          const minW = Math.min(finalW, MAX_WEBTOON_MIN_WIDTH);
          const scaleByEdge = MAX_IMAGE_EDGE / longEdge;
          const proposedW = Math.round(finalW * scaleByEdge);
          if (proposedW < minW) {
            const safeScale = minW / finalW;
            targetW = minW;
            targetH = Math.round(finalH * safeScale);
            // Only bake/scale if it actually reduces size meaningfully
            if (safeScale < 0.98) {
              needsBake = true;
              resized = true;
            }
          } else {
            targetW = proposedW;
            targetH = Math.round(finalH * scaleByEdge);
            needsBake = true;
            resized = true;
          }
        } else {
          const scale = MAX_IMAGE_EDGE / longEdge;
          targetW = Math.max(1, Math.round(finalW * scale));
          targetH = Math.max(1, Math.round(finalH * scale));
          needsBake = true;
          resized = true;
        }
      }

      let thumbUrl = '';
      if (needsBake) {
        const bakeCanvas = document.createElement('canvas');
        bakeCanvas.width = targetW;
        bakeCanvas.height = targetH;
        try {
          const bCtx = bakeCanvas.getContext('2d');
          bCtx.drawImage(decoded.source, 0, 0, targetW, targetH);
          const outMime = (mimeType === 'image/png' || mimeType === 'image/webp') ? mimeType : 'image/jpeg';
          const outQuality = outMime === 'image/png' ? undefined : 0.92;
          const bakedBlob = await canvasToBlobAsync(bakeCanvas, outMime, outQuality);
          if (bakedBlob) {
            sourceBlob = bakedBlob;
            mimeType = outMime;
            finalW = targetW;
            finalH = targetH;
          }
          thumbUrl = await generateThumbnailUrl(bakeCanvas, finalW, finalH);
        } finally {
          resetCanvasMemory(bakeCanvas);
        }
      } else {
        thumbUrl = await generateThumbnailUrl(decoded.source, finalW, finalH);
      }

      const initialBoxes = meta.initialBoxes ? cloneBoxes(meta.initialBoxes) : [];
      return {
        record: {
          id: pageUid(),
          name,
          mimeType,
          sourceBlob,
          thumbUrl,
          width: finalW,
          height: finalH,
          isDemo: Boolean(meta.isDemo),
          status: meta.status || 'pending',
          errorMessage: '',
          summary: '',
          boxes: initialBoxes,
          selectedId: initialBoxes.length ? initialBoxes[0].id : null,
          history: [],
          zoom: null,
          panX: 0,
          panY: 0
        },
        resized
      };
    } finally {
      releaseDecodedImage(decoded);
    }
  }

  function getActivePage() {
    if (state.activePageIndex < 0 || state.activePageIndex >= state.pages.length) return null;
    return state.pages[state.activePageIndex];
  }

  function syncActivePageState() {
    const page = getActivePage();
    if (!page) return;
    page.boxes = cloneBoxes(state.boxes);
    page.selectedId = state.selectedId;
    page.history = state.history.slice();
    page.zoom = state.zoom;
    page.panX = state.panX;
    page.panY = state.panY;
  }

  function clearActiveDecodedResources() {
    if (state.activeObjectUrl) {
      URL.revokeObjectURL(state.activeObjectUrl);
      state.activeObjectUrl = '';
    }
    state.image = null;
    state.rawImageData = null;
    state.imageWidth = 0;
    state.imageHeight = 0;
    state.imageName = '';
    state.imageMimeType = 'image/png';
    state.imageDataUrl = '';
    state.isDemo = false;
  }

  function clearWorkspaceToEmpty() {
    clearActiveDecodedResources();
    state.pages = [];
    state.activePageIndex = -1;
    state.boxes = [];
    state.selectedId = null;
    state.history = [];
    dom.pageCanvas.width = 0;
    dom.pageCanvas.height = 0;
    dom.canvasStage.hidden = true;
    dom.emptyState.hidden = false;
    if (dom.topbarActions) dom.topbarActions.hidden = true;
    if (dom.canvasToolbar) dom.canvasToolbar.hidden = true;
    state.thumbDrawerOpen = false;
    updatePageMeta();
    renderPageStrip();
    renderThumbDrawer();
    renderCards();
    updateToolbarButtons();
  }

  async function switchToPage(index, options = {}) {
    if (index < 0 || index >= state.pages.length) {
      clearWorkspaceToEmpty();
      return;
    }

    if (!options.skipSave && state.activePageIndex >= 0 && state.activePageIndex < state.pages.length) {
      syncActivePageState();
    }

    const page = state.pages[index];
    clearActiveDecodedResources();

    const objectUrl = URL.createObjectURL(page.sourceBlob);
    let img;
    try {
      img = await new Promise((resolve, reject) => {
        const el = new Image();
        el.onload = () => resolve(el);
        el.onerror = () => reject(new Error(t('errReadImageData')));
        el.src = objectUrl;
      });
    } catch (err) {
      URL.revokeObjectURL(objectUrl);
      showToast(err.message || t('errReadImageData'), 'error');
      return;
    }

    state.activePageIndex = index;
    state.activeObjectUrl = objectUrl;
    state.image = img;
    state.imageWidth = page.width || img.naturalWidth;
    state.imageHeight = page.height || img.naturalHeight;
    page.width = state.imageWidth;
    page.height = state.imageHeight;
    state.imageName = page.name;
    state.imageMimeType = page.mimeType;
    state.imageDataUrl = '';
    state.isDemo = page.isDemo;

    // Cache raw uncleaned pixel buffer strictly for the currently active page
    const rawCanvas = document.createElement('canvas');
    try {
      rawCanvas.width = state.imageWidth;
      rawCanvas.height = state.imageHeight;
      const rawCtx = rawCanvas.getContext('2d', { willReadFrequently: true });
      rawCtx.drawImage(img, 0, 0, state.imageWidth, state.imageHeight);
      state.rawImageData = rawCtx.getImageData(0, 0, state.imageWidth, state.imageHeight).data;
    } catch {
      state.rawImageData = null;
    } finally {
      resetCanvasMemory(rawCanvas);
    }

    dom.pageCanvas.width = state.imageWidth;
    dom.pageCanvas.height = state.imageHeight;
    dom.canvasStage.style.width = `${state.imageWidth}px`;
    dom.canvasStage.style.height = `${state.imageHeight}px`;
    dom.emptyState.hidden = true;
    dom.canvasStage.hidden = false;
    if (dom.topbarActions) dom.topbarActions.hidden = false;
    if (dom.canvasToolbar) dom.canvasToolbar.hidden = false;

    state.boxes = cloneBoxes(page.boxes);
    state.selectedId = page.selectedId && state.boxes.some((b) => b.id === page.selectedId)
      ? page.selectedId
      : (state.boxes[0]?.id || null);
    state.history = Array.isArray(page.history) ? page.history.slice() : [];

    updatePageMeta();
    if (page.zoom !== null && Number.isFinite(page.zoom) && !options.forceFit) {
      state.zoom = page.zoom;
      state.panX = page.panX || 0;
      state.panY = page.panY || 0;
      applyStageTransform();
    } else {
      fitToViewport();
    }

    renderCanvas();
    renderOverlay();
    renderCards();
    renderPageStrip();
    renderThumbDrawer();
    updateToolbarButtons();
  }

  async function addPagesFromFiles(fileList, options = {}) {
    if (state.batch.running) return;
    const files = Array.from(fileList || []).filter(Boolean);
    if (!files.length) return;

    // Sort naturally by filename (page_2 before page_10)
    files.sort((a, b) => (a.name || '').localeCompare(b.name || '', undefined, { numeric: true, sensitivity: 'base' }));

    const validTypes = ['image/png', 'image/jpeg', 'image/webp'];
    const added = [];
    let invalidCount = 0;
    let lastResizedDims = null;

    for (const file of files) {
      if (!validTypes.includes(file.type)) {
        invalidCount++;
        continue;
      }
      try {
        const { record, resized } = await ingestImageSource(file, { name: file.name, mimeType: file.type });
        if (resized) lastResizedDims = { w: record.width, h: record.height };
        added.push(record);
      } catch {
        invalidCount++;
      }
    }

    if (invalidCount > 0 && added.length === 0) {
      showToast(t('errInvalidImageType'), 'error');
      return;
    }
    if (!added.length) return;

    // Replace demo page if it is the only page currently loaded
    const replacingDemo = state.pages.length === 1 && state.pages[0].isDemo && !options.keepDemo;
    if (replacingDemo) {
      const old = state.pages[0];
      if (old.thumbUrl) URL.revokeObjectURL(old.thumbUrl);
      state.pages = [];
      state.activePageIndex = -1;
    }

    const firstNewIndex = state.pages.length;
    state.pages.push(...added);

    if (lastResizedDims) {
      showToast(t('toastImageResized', lastResizedDims), 'info', 4500);
    }

    await switchToPage(firstNewIndex, { skipSave: replacingDemo || firstNewIndex === 0, forceFit: true });

    if (added.length > 1) {
      showToast(t('toastPagesAdded', { n: added.length }), 'success');
    } else if (!options.silent) {
      showToast(t('toastImageLoaded'), 'success');
    }
  }

  async function removePageById(pageId) {
    if (state.batch.running) return;
    const idx = state.pages.findIndex((p) => p.id === pageId);
    if (idx === -1) return;
    const page = state.pages[idx];

    const isActive = idx === state.activePageIndex;
    const hasBoxes = isActive ? state.boxes.length > 0 : page.boxes.length > 0;
    if (hasBoxes || page.status === 'done') {
      const ok = window.confirm(t('confirmRemovePage', { name: page.name }));
      if (!ok) return;
    }

    if (page.thumbUrl) {
      URL.revokeObjectURL(page.thumbUrl);
      page.thumbUrl = null;
    }
    state.pages.splice(idx, 1);

    if (!state.pages.length) {
      clearWorkspaceToEmpty();
      showToast(t('toastPageRemoved'), 'info');
      return;
    }

    let nextIdx = state.activePageIndex;
    if (idx < state.activePageIndex) {
      nextIdx = state.activePageIndex - 1;
    } else if (idx === state.activePageIndex) {
      nextIdx = Math.min(idx, state.pages.length - 1);
    }
    await switchToPage(nextIdx, { skipSave: idx === state.activePageIndex });
    showToast(t('toastPageRemoved'), 'info');
  }

  function moveActivePage(delta) {
    if (state.batch.running) return;
    const idx = state.activePageIndex;
    const target = idx + delta;
    if (idx < 0 || target < 0 || target >= state.pages.length) return;
    syncActivePageState();
    const tmp = state.pages[idx];
    state.pages[idx] = state.pages[target];
    state.pages[target] = tmp;
    state.activePageIndex = target;
    renderPageStrip();
    renderThumbDrawer();
    updateToolbarButtons();
  }

  function getStatusLabel(status) {
    if (status === 'translating') return t('batchStatusTranslating');
    if (status === 'done') return t('batchStatusDone');
    if (status === 'error') return t('batchStatusError');
    return t('batchStatusPending');
  }

  function renderPageStrip() {
    if (!dom.pageStripBar) return;
    const total = state.pages.length;
    if (total === 0) {
      dom.pageStripBar.hidden = true;
      if (dom.pageThumbDrawer) dom.pageThumbDrawer.hidden = true;
      return;
    }

    dom.pageStripBar.hidden = false;
    const activePage = getActivePage();
    const status = activePage ? activePage.status : 'pending';
    const busy = state.batch.running;

    dom.pageCounterText.textContent = `${state.activePageIndex + 1} / ${total}`;
    dom.activePageDot.className = `page-status-dot ${status}`;
    dom.btnPagePill.setAttribute('aria-expanded', String(state.thumbDrawerOpen));

    dom.btnPrevPage.disabled = state.activePageIndex <= 0;
    dom.btnNextPage.disabled = state.activePageIndex >= total - 1;
    dom.btnRemovePage.disabled = busy;
    dom.btnAddPages.disabled = busy;
    if (dom.btnCameraAdd) dom.btnCameraAdd.disabled = busy;

    const pendingCount = state.pages.filter((p) => p.status === 'pending').length;
    const errorCount = state.pages.filter((p) => p.status === 'error').length;

    if (dom.btnBatchTranslate) {
      dom.btnBatchTranslate.hidden = busy || total <= 1 || (pendingCount === 0 && errorCount === 0);
      dom.btnBatchTranslate.disabled = busy;
    }
    if (dom.btnBatchStopInline) {
      dom.btnBatchStopInline.hidden = !busy;
    }
    if (dom.btnBatchRetry) {
      dom.btnBatchRetry.hidden = busy || errorCount === 0;
      dom.btnBatchRetry.textContent = t('batchRetryBtn', { n: errorCount });
    }
  }

  function renderThumbDrawer() {
    if (!dom.pageThumbDrawer || !dom.pageThumbList) return;
    if (!state.thumbDrawerOpen || state.pages.length === 0) {
      dom.pageThumbDrawer.hidden = true;
      return;
    }
    dom.pageThumbDrawer.hidden = false;
    dom.pageThumbList.innerHTML = '';

    state.pages.forEach((page, idx) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'page-thumb-card' +
        (idx === state.activePageIndex ? ' active' : '') +
        (page.status === 'error' ? ' error' : '');
      btn.setAttribute('role', 'listitem');
      btn.title = `${idx + 1}. ${page.name} — ${getStatusLabel(page.status)}${page.errorMessage ? `: ${page.errorMessage}` : ''}`;
      btn.setAttribute('aria-label', btn.title);
      btn.setAttribute('aria-current', idx === state.activePageIndex ? 'page' : 'false');

      if (page.thumbUrl) {
        const img = document.createElement('img');
        img.src = page.thumbUrl;
        img.alt = page.name;
        img.className = 'page-thumb-img';
        img.loading = 'lazy';
        btn.appendChild(img);
      }

      const num = document.createElement('span');
      num.className = 'page-thumb-num';
      num.textContent = String(idx + 1);
      btn.appendChild(num);

      const dot = document.createElement('span');
      dot.className = `page-thumb-status ${page.status}`;
      dot.setAttribute('aria-hidden', 'true');
      btn.appendChild(dot);

      btn.addEventListener('click', () => {
        if (idx !== state.activePageIndex) {
          switchToPage(idx);
        }
      });

      dom.pageThumbList.appendChild(btn);
    });

    const errorCount = state.pages.filter((p) => p.status === 'error').length;
    if (dom.btnBatchRetry) {
      dom.btnBatchRetry.hidden = state.batch.running || errorCount === 0;
      dom.btnBatchRetry.textContent = t('batchRetryBtn', { n: errorCount });
    }
    if (dom.btnMovePageLeft) {
      dom.btnMovePageLeft.disabled = state.batch.running || state.activePageIndex <= 0;
    }
    if (dom.btnMovePageRight) {
      dom.btnMovePageRight.disabled = state.batch.running || state.activePageIndex >= state.pages.length - 1;
    }
  }

  function updatePageMeta() {
    if (!state.image) {
      dom.pageMeta.textContent = t('noPageLoaded');
      return;
    }
    dom.pageMeta.textContent = `${state.imageName} · ${state.imageWidth}×${state.imageHeight}px`;
  }

  // ------------------------------------------------------------------------
  // 9. Canvas Zoom & Pan (Mouse, Wheel & Multi-Touch Pinch/Pan)
  // ------------------------------------------------------------------------
  function applyStageTransform() {
    dom.canvasStage.style.transform = `translate(${state.panX}px, ${state.panY}px) scale(${state.zoom})`;
    dom.canvasStage.style.setProperty('--inv-zoom', String(1 / state.zoom));
    dom.zoomReadout.textContent = `${Math.round(state.zoom * 100)}%`;

    const inv = 1 / state.zoom;
    dom.boxOverlay.querySelectorAll('.bbox-badge').forEach((badge) => {
      badge.style.transform = `scale(${inv})`;
      badge.style.transformOrigin = 'bottom left';
    });
    dom.boxOverlay.querySelectorAll('.resize-handle').forEach((handle) => {
      handle.style.transform = `scale(${inv})`;
    });
    dom.boxOverlay.querySelectorAll('.bbox').forEach((boxEl) => {
      boxEl.style.borderWidth = `${Math.max(1, 2 * inv)}px`;
    });
  }

  function getFitZoom() {
    if (!state.image) return 1;
    const vw = dom.canvasViewport.clientWidth;
    const vh = dom.canvasViewport.clientHeight;
    if (vw <= 0 || vh <= 0) return 1;
    const padding = 36;
    const scaleX = (vw - padding) / state.imageWidth;
    const scaleY = (vh - padding) / state.imageHeight;
    return clamp(Math.min(scaleX, scaleY, 1.5), 0.1, 4);
  }

  function fitToViewport() {
    if (!state.image) return;
    const vw = dom.canvasViewport.clientWidth;
    const vh = dom.canvasViewport.clientHeight;
    if (vw <= 0 || vh <= 0) return;

    state.zoom = getFitZoom();
    state.panX = Math.round((vw - state.imageWidth * state.zoom) / 2);
    state.panY = Math.round((vh - state.imageHeight * state.zoom) / 2);
    applyStageTransform();
  }

  function zoomAtPoint(factor, clientX, clientY) {
    if (!state.image) return;
    const rect = dom.canvasViewport.getBoundingClientRect();
    const vx = clientX - rect.left;
    const vy = clientY - rect.top;

    const prevZoom = state.zoom;
    const nextZoom = clamp(prevZoom * factor, 0.12, 5);
    if (nextZoom === prevZoom) return;

    const imgX = (vx - state.panX) / prevZoom;
    const imgY = (vy - state.panY) / prevZoom;

    state.zoom = nextZoom;
    state.panX = vx - imgX * nextZoom;
    state.panY = vy - imgY * nextZoom;
    applyStageTransform();
  }

  // ------------------------------------------------------------------------
  // 10. Adaptive Background Sampling, Bubble Cleaning & CJK/Vertical Typesetting
  // ------------------------------------------------------------------------
  function normToPx(normBox, imgW = state.imageWidth, imgH = state.imageHeight) {
    const [ymin, xmin, ymax, xmax] = normBox;
    const x = (xmin / 1000) * imgW;
    const y = (ymin / 1000) * imgH;
    const w = Math.max(8, ((xmax - xmin) / 1000) * imgW);
    const h = Math.max(8, ((ymax - ymin) / 1000) * imgH);
    return { x, y, w, h };
  }

  function medianInt(arr) {
    if (!arr.length) return 255;
    const sorted = arr.slice().sort((a, b) => a - b);
    const mid = Math.floor(sorted.length / 2);
    return sorted.length % 2 !== 0
      ? sorted[mid]
      : Math.round((sorted[mid - 1] + sorted[mid]) / 2);
  }

  /**
   * Samples pixels along the inner perimeter of the box from rawData,
   * filters out border/letter ink outliers, and returns median RGB + luminance.
   */
  function analyzeBoxBackground(normBox, rawData = state.rawImageData, imgW = state.imageWidth, imgH = state.imageHeight) {
    const fallback = { r: 255, g: 255, b: 255, lum: 255, isDark: false, cssColor: 'rgb(255, 255, 255)' };
    if (!rawData || !imgW || !imgH) return fallback;

    const W = imgW;
    const H = imgH;
    const data = rawData;
    const { x, y, w, h } = normToPx(normBox, W, H);

    const sx = clamp(Math.floor(x), 0, W - 1);
    const sy = clamp(Math.floor(y), 0, H - 1);
    const sw = clamp(Math.floor(w), 1, W - sx);
    const sh = clamp(Math.floor(h), 1, H - sy);
    if (sw < 4 || sh < 4) return fallback;

    const samples = [];
    const insetX = clamp(Math.round(sw * 0.06), 2, Math.max(2, Math.floor(sw * 0.18)));
    const insetY = clamp(Math.round(sh * 0.06), 2, Math.max(2, Math.floor(sh * 0.18)));
    const stepX = Math.max(1, Math.floor(sw / 24));
    const stepY = Math.max(1, Math.floor(sh / 24));

    const pushPixel = (px, py) => {
      const gx = clamp(sx + px, 0, W - 1);
      const gy = clamp(sy + py, 0, H - 1);
      const idx = (gy * W + gx) * 4;
      const r = data[idx];
      const g = data[idx + 1];
      const b = data[idx + 2];
      const lum = 0.299 * r + 0.587 * g + 0.114 * b;
      samples.push({ r, g, b, lum });
    };

    // Sample top & bottom inner perimeter bands
    const topRows = [insetY, Math.min(sh - 1, insetY + 2)];
    const botRows = [Math.max(0, sh - 1 - insetY), Math.max(0, sh - 3 - insetY)];
    for (let px = insetX; px <= sw - insetX; px += stepX) {
      for (const py of topRows) pushPixel(px, py);
      for (const py of botRows) pushPixel(px, py);
    }

    // Sample left & right inner perimeter bands
    const leftCols = [insetX, Math.min(sw - 1, insetX + 2)];
    const rightCols = [Math.max(0, sw - 1 - insetX), Math.max(0, sw - 3 - insetX)];
    for (let py = insetY; py <= sh - insetY; py += stepY) {
      for (const px of leftCols) pushPixel(px, py);
      for (const px of rightCols) pushPixel(px, py);
    }

    if (!samples.length) return fallback;

    samples.sort((a, b) => a.lum - b.lum);
    const q25 = samples[Math.floor(samples.length * 0.25)].lum;
    const q50 = samples[Math.floor(samples.length * 0.50)].lum;
    const q75 = samples[Math.floor(samples.length * 0.75)].lum;

    let filtered;
    if (q50 < 95) {
      // Dark/black balloon (e.g., horror manga): exclude bright white ink or border highlights
      const maxBright = Math.max(q25 + 45, 110);
      filtered = samples.filter((s) => s.lum <= maxBright);
    } else {
      // Light, aged/yellowed, or colored background: exclude dark border/letter ink
      const minDark = Math.max(40, q75 - 48);
      filtered = samples.filter((s) => s.lum >= minDark);
    }

    if (filtered.length < 4) {
      filtered = samples;
    }

    const r = medianInt(filtered.map((s) => s.r));
    const g = medianInt(filtered.map((s) => s.g));
    const b = medianInt(filtered.map((s) => s.b));
    const lum = 0.299 * r + 0.587 * g + 0.114 * b;
    const isDark = lum < 128;

    return {
      r,
      g,
      b,
      lum,
      isDark,
      cssColor: `rgb(${r}, ${g}, ${b})`
    };
  }

  let reusableMaskCanvas = null;

  function detectBubbleInterior(normBox, bgInfo, rawData = state.rawImageData, imgW = state.imageWidth, imgH = state.imageHeight) {
    if (!rawData || !imgW || !imgH) return null;

    const bg = bgInfo || analyzeBoxBackground(normBox, rawData, imgW, imgH);
    const W = imgW;
    const H = imgH;
    const data = rawData;
    const { x, y, w, h } = normToPx(normBox, W, H);

    const padX = Math.max(Math.round(w * 0.55), 36);
    const padY = Math.max(Math.round(h * 0.45), 36);
    const rx0 = clamp(Math.floor(x - padX), 0, W - 1);
    const ry0 = clamp(Math.floor(y - padY), 0, H - 1);
    const rx1 = clamp(Math.ceil(x + w + padX), 0, W - 1);
    const ry1 = clamp(Math.ceil(y + h + padY), 0, H - 1);
    const rw = rx1 - rx0 + 1;
    const rh = ry1 - ry0 + 1;
    if (rw < 8 || rh < 8) return null;

    // Color-distance check against sampled median background (handles yellowed, colored & dark balloons)
    const maxDistSq = 46 * 46;
    const isBgPixel = (gx, gy) => {
      const idx = (gy * W + gx) * 4;
      const dr = data[idx] - bg.r;
      const dg = data[idx + 1] - bg.g;
      const db = data[idx + 2] - bg.b;
      return (dr * dr + dg * dg + db * db) <= maxDistSq;
    };

    const mask = new Uint8Array(rw * rh);
    const queue = new Int32Array(rw * rh);
    let qHead = 0;
    let qTail = 0;

    // Seed from background-matching pixels inside the inner 64% of the box
    const sx0 = clamp(Math.floor(x + w * 0.18), rx0, rx1);
    const sx1 = clamp(Math.ceil(x + w * 0.82), rx0, rx1);
    const sy0 = clamp(Math.floor(y + h * 0.18), ry0, ry1);
    const sy1 = clamp(Math.ceil(y + h * 0.82), ry0, ry1);

    for (let gy = sy0; gy <= sy1; gy += 2) {
      for (let gx = sx0; gx <= sx1; gx += 2) {
        if (isBgPixel(gx, gy)) {
          const lx = gx - rx0;
          const ly = gy - ry0;
          const pos = ly * rw + lx;
          if (!mask[pos]) {
            mask[pos] = 1;
            queue[qTail++] = pos;
          }
        }
      }
    }

    // Fallback seed across full box if center is densely inked
    if (qTail < 4) {
      const fx0 = clamp(Math.floor(x), rx0, rx1);
      const fx1 = clamp(Math.ceil(x + w), rx0, rx1);
      const fy0 = clamp(Math.floor(y), ry0, ry1);
      const fy1 = clamp(Math.ceil(y + h), ry0, ry1);
      for (let gy = fy0; gy <= fy1; gy += 2) {
        for (let gx = fx0; gx <= fx1; gx += 2) {
          if (isBgPixel(gx, gy)) {
            const pos = (gy - ry0) * rw + (gx - rx0);
            if (!mask[pos]) {
              mask[pos] = 1;
              queue[qTail++] = pos;
            }
          }
        }
      }
    }

    if (qTail < 6) return null;

    // Bounded 4-way BFS flood-fill on background-matching pixels
    while (qHead < qTail) {
      const pos = queue[qHead++];
      const lx = pos % rw;
      const ly = (pos - lx) / rw;

      if (lx > 0) {
        const n = pos - 1;
        if (!mask[n] && isBgPixel(rx0 + lx - 1, ry0 + ly)) {
          mask[n] = 1;
          queue[qTail++] = n;
        }
      }
      if (lx < rw - 1) {
        const n = pos + 1;
        if (!mask[n] && isBgPixel(rx0 + lx + 1, ry0 + ly)) {
          mask[n] = 1;
          queue[qTail++] = n;
        }
      }
      if (ly > 0) {
        const n = pos - rw;
        if (!mask[n] && isBgPixel(rx0 + lx, ry0 + ly - 1)) {
          mask[n] = 1;
          queue[qTail++] = n;
        }
      }
      if (ly < rh - 1) {
        const n = pos + rw;
        if (!mask[n] && isBgPixel(rx0 + lx, ry0 + ly + 1)) {
          mask[n] = 1;
          queue[qTail++] = n;
        }
      }
    }

    // Check if flood-fill leaked out into open page background
    let borderHits = 0;
    for (let lx = 0; lx < rw; lx++) {
      if (mask[lx]) borderHits++;
      if (mask[(rh - 1) * rw + lx]) borderHits++;
    }
    for (let ly = 1; ly < rh - 1; ly++) {
      if (mask[ly * rw]) borderHits++;
      if (mask[ly * rw + rw - 1]) borderHits++;
    }
    if (borderHits > (rw + rh) * 0.45) {
      return null;
    }

    // Tight bounding box of detected interior
    let tx0 = rw, ty0 = rh, tx1 = 0, ty1 = 0;
    for (let ly = 0; ly < rh; ly++) {
      for (let lx = 0; lx < rw; lx++) {
        if (mask[ly * rw + lx]) {
          if (lx < tx0) tx0 = lx;
          if (lx > tx1) tx1 = lx;
          if (ly < ty0) ty0 = ly;
          if (ly > ty1) ty1 = ly;
        }
      }
    }
    if (tx1 <= tx0 || ty1 <= ty0) return null;

    // Pad by 1px for exterior hole-filling (erases enclosed text ink inside bubble)
    const bx0 = Math.max(0, tx0 - 1);
    const by0 = Math.max(0, ty0 - 1);
    const bx1 = Math.min(rw - 1, tx1 + 1);
    const by1 = Math.min(rh - 1, ty1 + 1);
    const tw = bx1 - bx0 + 1;
    const th = by1 - by0 + 1;

    const outside = new Uint8Array(tw * th);
    const oq = new Int32Array(tw * th);
    let oh = 0, ot = 0;

    const seedOutside = (px, py) => {
      const mPos = (by0 + py) * rw + (bx0 + px);
      const oPos = py * tw + px;
      if (!mask[mPos] && !outside[oPos]) {
        outside[oPos] = 1;
        oq[ot++] = oPos;
      }
    };

    for (let px = 0; px < tw; px++) {
      seedOutside(px, 0);
      seedOutside(px, th - 1);
    }
    for (let py = 1; py < th - 1; py++) {
      seedOutside(0, py);
      seedOutside(tw - 1, py);
    }

    while (oh < ot) {
      const pos = oq[oh++];
      const px = pos % tw;
      const py = (pos - px) / tw;
      if (px > 0) seedOutside(px - 1, py);
      if (px < tw - 1) seedOutside(px + 1, py);
      if (py > 0) seedOutside(px, py - 1);
      if (py < th - 1) seedOutside(px, py + 1);
    }

    // Build final tight interior mask (bubble interior + enclosed text holes)
    const finalMask = new Uint8Array(tw * th);
    let validRows = 0;

    for (let py = 0; py < th; py++) {
      let rowL = tw;
      let rowR = -1;
      for (let px = 0; px < tw; px++) {
        const oPos = py * tw + px;
        if (!outside[oPos]) {
          finalMask[oPos] = 1;
          if (px < rowL) rowL = px;
          if (px > rowR) rowR = px;
        }
      }
      if (rowR >= rowL) validRows++;
    }

    if (validRows < 4) return null;

    // Erode clean mask by 1px away from non-background border pixels to keep outlines intact
    const erodedMask = new Uint8Array(finalMask);
    for (let py = 0; py < th; py++) {
      for (let px = 0; px < tw; px++) {
        const idx = py * tw + px;
        if (!finalMask[idx]) continue;
        const touchesBorder =
          (px > 0 && !finalMask[idx - 1] && !isBgPixel(rx0 + bx0 + px - 1, ry0 + by0 + py)) ||
          (px < tw - 1 && !finalMask[idx + 1] && !isBgPixel(rx0 + bx0 + px + 1, ry0 + by0 + py)) ||
          (py > 0 && !finalMask[idx - tw] && !isBgPixel(rx0 + bx0 + px, ry0 + by0 + py - 1)) ||
          (py < th - 1 && !finalMask[idx + tw] && !isBgPixel(rx0 + bx0 + px, ry0 + by0 + py + 1));
        if (touchesBorder) {
          erodedMask[idx] = 0;
        }
      }
    }

    // Largest-area inscribed rectangle inside the detected bubble interior
    const heights = new Int32Array(tw);
    const stack = new Int32Array(tw + 1);
    let bestArea = 0;
    let bestX0 = 0, bestY0 = 0, bestX1 = tw - 1, bestY1 = th - 1;

    for (let py = 0; py < th; py++) {
      for (let px = 0; px < tw; px++) {
        heights[px] = erodedMask[py * tw + px] ? heights[px] + 1 : 0;
      }
      let sp = 0;
      for (let px = 0; px <= tw; px++) {
        const hVal = px < tw ? heights[px] : 0;
        while (sp > 0 && heights[stack[sp - 1]] > hVal) {
          const rectH = heights[stack[--sp]];
          const leftBound = sp > 0 ? stack[sp - 1] + 1 : 0;
          const rectW = px - leftBound;
          const area = rectW * rectH;
          if (area > bestArea) {
            bestArea = area;
            bestX0 = leftBound;
            bestX1 = px - 1;
            bestY1 = py;
            bestY0 = py - rectH + 1;
          }
        }
        stack[sp++] = px;
      }
    }

    // Center the safe rectangle around the centroid of the main balloon body
    let maxSpan = 0;
    const rowLefts = new Int32Array(th);
    const rowRights = new Int32Array(th);
    for (let py = 0; py < th; py++) {
      let l = tw, r = -1;
      for (let px = 0; px < tw; px++) {
        if (erodedMask[py * tw + px]) {
          if (px < l) l = px;
          if (px > r) r = px;
        }
      }
      rowLefts[py] = l;
      rowRights[py] = r;
      if (r >= l && (r - l + 1) > maxSpan) {
        maxSpan = r - l + 1;
      }
    }

    let sumX = 0, sumY = 0, coreCount = 0;
    let bodyMinX = tw, bodyMaxX = 0, bodyMinY = th, bodyMaxY = 0;
    const minBodyWidth = maxSpan * 0.45;
    for (let py = 0; py < th; py++) {
      const span = rowRights[py] - rowLefts[py] + 1;
      if (rowRights[py] >= rowLefts[py] && span >= minBodyWidth) {
        if (rowLefts[py] < bodyMinX) bodyMinX = rowLefts[py];
        if (rowRights[py] > bodyMaxX) bodyMaxX = rowRights[py];
        if (py < bodyMinY) bodyMinY = py;
        if (py > bodyMaxY) bodyMaxY = py;
        for (let px = rowLefts[py]; px <= rowRights[py]; px++) {
          if (erodedMask[py * tw + px]) {
            sumX += px;
            sumY += py;
            coreCount++;
          }
        }
      }
    }

    let finalX0 = bestX0, finalX1 = bestX1, finalY0 = bestY0, finalY1 = bestY1;
    if (bestArea > 0 && coreCount > 0 && bodyMaxX > bodyMinX && bodyMaxY > bodyMinY) {
      const coreCx = sumX / coreCount;
      const coreCy = sumY / coreCount;
      const bodyW = bodyMaxX - bodyMinX + 1;
      const bodyH = bodyMaxY - bodyMinY + 1;
      const targetW = Math.min(bestX1 - bestX0 + 1, bodyW);
      const targetH = Math.min(bestY1 - bestY0 + 1, bodyH);
      finalX0 = clamp(Math.round(coreCx - targetW / 2), bodyMinX, bodyMaxX - targetW + 1);
      finalX1 = finalX0 + targetW - 1;
      finalY0 = clamp(Math.round(coreCy - targetH / 2), bodyMinY, bodyMaxY - targetH + 1);
      finalY1 = finalY0 + targetH - 1;
    }

    const innerW = Math.max(12, finalX1 - finalX0 + 1);
    const innerH = Math.max(12, finalY1 - finalY0 + 1);
    const padInnerX = Math.round(innerW * 0.06);
    const padInnerY = Math.round(innerH * 0.06);

    const gxMin = rx0 + bx0 + finalX0 + padInnerX;
    const gxMax = rx0 + bx0 + finalX1 - padInnerX;
    const gyMin = ry0 + by0 + finalY0 + padInnerY;
    const gyMax = ry0 + by0 + finalY1 - padInnerY;

    const safeNormBox = (bestArea > 0 && gxMax > gxMin + 10 && gyMax > gyMin + 10)
      ? [
          clamp(Math.round((gyMin / H) * 1000), 0, 980),
          clamp(Math.round((gxMin / W) * 1000), 0, 980),
          clamp(Math.round((gyMax / H) * 1000), 20, 1000),
          clamp(Math.round((gxMax / W) * 1000), 20, 1000)
        ]
      : null;

    return {
      gx: rx0 + bx0,
      gy: ry0 + by0,
      tw,
      th,
      bg,
      finalMask: erodedMask,
      safeNormBox
    };
  }

  function stampMaskToCanvas(ctx, detected) {
    if (!reusableMaskCanvas) {
      reusableMaskCanvas = document.createElement('canvas');
    }
    reusableMaskCanvas.width = detected.tw;
    reusableMaskCanvas.height = detected.th;
    const mCtx = reusableMaskCanvas.getContext('2d');
    const imgData = mCtx.createImageData(detected.tw, detected.th);
    const out = imgData.data;
    const mask = detected.finalMask;
    const r = detected.bg ? detected.bg.r : 255;
    const g = detected.bg ? detected.bg.g : 255;
    const b = detected.bg ? detected.bg.b : 255;

    for (let i = 0; i < mask.length; i++) {
      if (mask[i]) {
        const p = i * 4;
        out[p] = r;
        out[p + 1] = g;
        out[p + 2] = b;
        out[p + 3] = 255;
      }
    }
    mCtx.putImageData(imgData, 0, 0);
    ctx.drawImage(reusableMaskCanvas, detected.gx, detected.gy);
  }

  function drawRoundedRectPath(ctx, x, y, w, h, r) {
    const radius = Math.min(r, w / 2, h / 2);
    ctx.beginPath();
    ctx.moveTo(x + radius, y);
    ctx.arcTo(x + w, y, x + w, y + h, radius);
    ctx.arcTo(x + w, y + h, x, y + h, radius);
    ctx.arcTo(x, y + h, x, y, radius);
    ctx.arcTo(x, y, x + w, y, radius);
    ctx.closePath();
  }

  // ------------------------------------------------------------------------
  // CJK & Multilingual Line-Wrapping + Vertical Text (縦書き) Engine
  // ------------------------------------------------------------------------
  const CJK_NO_SPACE_RE = /[\u3040-\u30ff\u3400-\u4dbf\u4e00-\u9fff\uf900-\ufaff]/;
  const KOREAN_RE = /[\uac00-\ud7af\u1100-\u11ff]/;
  // Kinsoku Shori: characters that must NEVER start a new line/column
  const KINSOKU_LINE_START = new Set(Array.from(
    '。、！？）」』】〕〉》・：；．，!?.,)］｝…ー〜～っゃゅょッャュョァィゥェォヵヶゝゞヽヾ'
  ));

  function hasCjkNoSpace(text) {
    return CJK_NO_SPACE_RE.test(String(text || ''));
  }

  function hasKorean(text) {
    return KOREAN_RE.test(String(text || ''));
  }

  function wrapCjkParagraph(ctx, para, maxWidth) {
    const chars = Array.from(para.trim());
    if (!chars.length) return [''];

    const lines = [];
    let current = '';

    for (let i = 0; i < chars.length; i++) {
      const ch = chars[i];
      if (!current) {
        current = ch;
        continue;
      }

      const candidate = current + ch;
      if (ctx.measureText(candidate).width <= maxWidth) {
        current = candidate;
        continue;
      }

      // Line overflow: check if `ch` is forbidden at start of line (kinsoku)
      if (KINSOKU_LINE_START.has(ch)) {
        const prevChars = Array.from(current);
        if (prevChars.length > 1) {
          // Pull the last non-kinsoku char down to the next line with `ch`
          const pulled = prevChars.pop();
          lines.push(prevChars.join(''));
          current = pulled + ch;
          continue;
        }
      }

      lines.push(current);
      current = ch;
    }

    if (current) lines.push(current);
    return lines;
  }

  function wrapLines(ctx, text, maxWidth, allowWordBreak = false) {
    const rawStr = String(text || '');
    const paragraphs = rawStr.split('\n');
    const lines = [];
    let hadWordBreak = false;

    for (const para of paragraphs) {
      if (!para.trim()) {
        lines.push('');
        continue;
      }

      // 1. Japanese & Chinese (no spaces between words): character-level wrapping with kinsoku rules
      if (hasCjkNoSpace(para)) {
        const cjkLines = wrapCjkParagraph(ctx, para, maxWidth);
        lines.push(...cjkLines);
        continue;
      }

      // 2. Space-delimited scripts (including Korean Hangul, English, Italian, etc.)
      const isKorean = hasKorean(para);
      const words = para.trim().split(/\s+/).filter(Boolean);
      let current = '';

      for (let i = 0; i < words.length; i++) {
        const word = words[i];
        const candidate = current ? `${current} ${word}` : word;

        if (ctx.measureText(candidate).width <= maxWidth) {
          current = candidate;
          continue;
        }

        if (current) {
          lines.push(current);
          current = '';
        }

        const wordWidth = ctx.measureText(word).width;
        if ((allowWordBreak || isKorean) && wordWidth > maxWidth && word.length > 2) {
          if (!isKorean) hadWordBreak = true;
          const wordChars = Array.from(word);
          let chunk = '';
          for (const ch of wordChars) {
            if (ctx.measureText(chunk + ch).width > maxWidth && chunk) {
              if (KINSOKU_LINE_START.has(ch)) {
                const chunkChars = Array.from(chunk);
                if (chunkChars.length > 1) {
                  const pulled = chunkChars.pop();
                  lines.push(chunkChars.join(''));
                  chunk = pulled + ch;
                  continue;
                }
              }
              lines.push(chunk);
              chunk = ch;
            } else {
              chunk += ch;
            }
          }
          current = chunk;
        } else {
          if (wordWidth > maxWidth) {
            hadWordBreak = true;
          }
          current = word;
        }
      }

      if (current) lines.push(current);
    }

    return { lines, hadWordBreak };
  }

  function getContrastStrokeColor(hexColor) {
    const hex = String(hexColor || '#0F172A').replace('#', '');
    if (hex.length !== 6) return '#FFFFFF';
    const r = parseInt(hex.slice(0, 2), 16);
    const g = parseInt(hex.slice(2, 4), 16);
    const b = parseInt(hex.slice(4, 6), 16);
    const lum = (0.299 * r + 0.587 * g + 0.114 * b);
    return lum > 140 ? '#000000' : '#FFFFFF';
  }

  // Characters rotated 90 degrees clockwise in vertical (tategaki) layout
  const VERTICAL_ROTATE_CHARS = new Set(Array.from(
    '（）「」『』【】〔〕〈〉《》()[]{}ー―‐-–—…〜～=＝'
  ));
  // Characters shifted toward upper-right quadrant in vertical layout
  const VERTICAL_PUNCT_SHIFT = new Set(Array.from('。、．，'));
  // Small kana shifted slightly right in vertical layout
  const VERTICAL_SMALL_KANA = new Set(Array.from('ぁぃぅぇぉっゃゅょゎァィゥェォッャュョヮヵヶ'));

  function buildVerticalColumns(text, maxCharsPerCol) {
    const limit = Math.max(2, maxCharsPerCol);
    const paragraphs = String(text || '').split('\n');
    const cols = [];

    for (const para of paragraphs) {
      const chars = Array.from(para.trim());
      if (!chars.length) {
        cols.push([]);
        continue;
      }

      let col = [];
      for (let i = 0; i < chars.length; i++) {
        const ch = chars[i];
        if (col.length < limit) {
          col.push(ch);
          continue;
        }

        // Column full: apply kinsoku check
        if (KINSOKU_LINE_START.has(ch) && col.length > 1) {
          const pulled = col.pop();
          cols.push(col);
          col = [pulled, ch];
        } else {
          cols.push(col);
          col = [ch];
        }
      }
      if (col.length) cols.push(col);
    }

    return cols;
  }

  function renderVerticalText(ctx, item, displayText, x, y, w, h, imgW = state.imageWidth) {
    const fontWeight = item.type === 'sfx' || item.fontFamily === 'Bangers' || item.fontFamily === 'Comic Neue' || !item.fontFamily ? '700' : '600';
    const fontStyle = item.type === 'thought' ? 'italic' : 'normal';
    const lineHeightRatio = clamp(Number(item.lineHeight) || 1.15, 0.9, 2.5);
    const padX = Math.max(4, w * 0.05);
    const padY = Math.max(4, h * 0.05);
    const maxWidth = Math.max(14, w - padX * 2);
    const maxHeight = Math.max(14, h - padY * 2);

    const charCount = Math.max(1, Array.from(displayText.replace(/\s+/g, '')).length);
    const absMin = Math.max(8, Math.round(imgW * 0.008));
    // Compute proportional readable minimum so CJK never collapses to microscopic text
    const areaBudget = Math.sqrt((maxWidth * maxHeight) / (charCount * 1.45));
    const minFontSize = clamp(Math.round(Math.min(areaBudget, maxHeight * 0.16, 22)), absMin, 24);
    let fontSize = Math.max(minFontSize, Number(item.fontSize) || 18);
    let cols = null;

    if (item.autoFit !== false) {
      for (let trySize = fontSize; trySize >= absMin; trySize -= 0.5) {
        const charStep = trySize * 1.06;
        const colStep = trySize * Math.max(1.12, lineHeightRatio);
        const maxCharsPerCol = Math.max(2, Math.floor(maxHeight / charStep));
        const attemptCols = buildVerticalColumns(displayText, maxCharsPerCol);
        const neededWidth = attemptCols.length * colStep;
        if (neededWidth <= maxWidth || trySize <= absMin) {
          fontSize = trySize;
          cols = attemptCols;
          break;
        }
      }
    } else {
      const charStep = fontSize * 1.06;
      const maxCharsPerCol = Math.max(2, Math.floor(maxHeight / charStep));
      cols = buildVerticalColumns(displayText, maxCharsPerCol);
    }

    if (!cols || !cols.length) return;

    const fontStack = `"${item.fontFamily || 'Noto Sans'}", "Noto Sans JP", "Noto Sans", sans-serif`;
    ctx.font = `${fontStyle} ${fontWeight} ${fontSize}px ${fontStack}`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';

    const strokeW = Number(item.strokeWidth) || 0;
    if (strokeW > 0) {
      ctx.lineJoin = 'round';
      ctx.miterLimit = 2;
      ctx.lineWidth = strokeW * 2;
      ctx.strokeStyle = getContrastStrokeColor(item.textColor);
    }
    ctx.fillStyle = item.textColor || '#0F172A';

    const charStep = fontSize * 1.06;
    const colStep = fontSize * Math.max(1.12, lineHeightRatio);
    const totalColsWidth = cols.length * colStep;
    // Rightmost column center X (RTL vertical manga order)
    const rightStartX = x + w / 2 + totalColsWidth / 2 - colStep / 2;

    cols.forEach((colChars, colIdx) => {
      const cx = rightStartX - colIdx * colStep;
      const colHeight = colChars.length * charStep;
      const topStartY = y + h / 2 - colHeight / 2 + charStep / 2;

      colChars.forEach((ch, rowIdx) => {
        const cy = topStartY + rowIdx * charStep;

        if (VERTICAL_ROTATE_CHARS.has(ch) || /^[A-Za-z0-9]$/.test(ch)) {
          ctx.save();
          ctx.translate(cx, cy);
          ctx.rotate(Math.PI / 2);
          if (strokeW > 0) ctx.strokeText(ch, 0, 0);
          ctx.fillText(ch, 0, 0);
          ctx.restore();
        } else if (VERTICAL_PUNCT_SHIFT.has(ch)) {
          const ox = cx + fontSize * 0.28;
          const oy = cy - fontSize * 0.28;
          if (strokeW > 0) ctx.strokeText(ch, ox, oy);
          ctx.fillText(ch, ox, oy);
        } else if (VERTICAL_SMALL_KANA.has(ch)) {
          const ox = cx + fontSize * 0.08;
          const oy = cy - fontSize * 0.06;
          if (strokeW > 0) ctx.strokeText(ch, ox, oy);
          ctx.fillText(ch, ox, oy);
        } else {
          if (strokeW > 0) ctx.strokeText(ch, cx, cy);
          ctx.fillText(ch, cx, cy);
        }
      });
    });
  }

  function renderPageToContext(targetCtx, img, rawData, imgW, imgH, boxes, imgKey) {
    if (!img || !imgW || !imgH) return;
    targetCtx.clearRect(0, 0, imgW, imgH);
    targetCtx.drawImage(img, 0, 0, imgW, imgH);

    for (const item of boxes) {
      const { x, y, w, h } = normToPx(item.box, imgW, imgH);
      const boxKey = `${imgKey}_${item.box.join(',')}`;

      if (item._bgKey !== boxKey) {
        item._cachedBg = analyzeBoxBackground(item.box, rawData, imgW, imgH);
        item._bgKey = boxKey;
      }
      const bgInfo = item._cachedBg || { r: 255, g: 255, b: 255, lum: 255, isDark: false, cssColor: 'rgb(255, 255, 255)' };

      // 1. Adaptive Clean Bubble Mask (supports white, aged/yellowed, colored, and dark balloons)
      if (item.cleanBubble) {
        let usedFloodFill = false;
        if (item.type === 'dialogue' || item.type === 'thought' || item.type === 'narration') {
          if (item._maskKey !== boxKey) {
            item._cachedMask = detectBubbleInterior(item.box, bgInfo, rawData, imgW, imgH);
            item._maskKey = boxKey;
          }
          if (item._cachedMask) {
            stampMaskToCanvas(targetCtx, item._cachedMask);
            usedFloodFill = true;
          }
        }

        if (!usedFloodFill) {
          const bgColor = bgInfo.cssColor;
          const inset = Math.max(2, Math.min(w, h) * 0.03);
          targetCtx.save();
          targetCtx.fillStyle = bgColor;
          targetCtx.shadowColor = bgColor;
          targetCtx.shadowBlur = Math.max(2, Math.min(w, h) * 0.03);

          if (item.type === 'dialogue' || item.type === 'thought') {
            const cornerR = Math.min(w, h) * 0.32;
            drawRoundedRectPath(
              targetCtx,
              x + inset,
              y + inset,
              Math.max(4, w - inset * 2),
              Math.max(4, h - inset * 2),
              cornerR
            );
            targetCtx.fill();
          } else {
            drawRoundedRectPath(
              targetCtx,
              x + inset,
              y + inset,
              Math.max(4, w - inset * 2),
              Math.max(4, h - inset * 2),
              Math.min(8, Math.min(w, h) * 0.1)
            );
            targetCtx.fill();
          }
          targetCtx.restore();
        }
      }

      // 2. Typeset Translated Text (Horizontal or Vertical 縦書き + CJK-Aware Auto-Fit)
      if (item.showText && item.translatedText && item.translatedText.trim()) {
        targetCtx.save();

        const defaultUpper = item.type === 'sfx' || item.type === 'dialogue' || item.type === 'thought' || item.type === 'narration';
        const isUpper = item.uppercase !== undefined ? item.uppercase : (defaultUpper ? state.globalStyle.uppercase : false);
        const displayText = isUpper ? item.translatedText.toUpperCase() : item.translatedText;

        if (item.verticalText) {
          renderVerticalText(targetCtx, item, displayText, x, y, w, h, imgW);
          targetCtx.restore();
          continue;
        }

        const fontWeight = item.type === 'sfx' || item.fontFamily === 'Bangers' || item.fontFamily === 'Comic Neue' || !item.fontFamily ? '700' : '600';
        const fontStyle = item.type === 'thought' ? 'italic' : 'normal';
        const lineHeightRatio = clamp(Number(item.lineHeight) || 1.08, 0.8, 2.5);
        const padX = Math.max(3, w * 0.035);
        const padY = Math.max(3, h * 0.035);
        const maxWidth = Math.max(14, w - padX * 2);
        const maxHeight = Math.max(12, h - padY * 2);

        const isCjkText = hasCjkNoSpace(displayText) || hasKorean(displayText);
        const charCount = Math.max(1, Array.from(displayText.replace(/\s+/g, '')).length);
        const baseAbsMin = Math.max(6, Math.round(imgW * 0.006 * 10) / 10);

        let minFontSize = baseAbsMin;
        if (isCjkText) {
          const areaTarget = Math.sqrt((maxWidth * maxHeight) / (charCount * 1.4));
          const heightFloor = Math.min(maxHeight * 0.14, 22);
          minFontSize = clamp(Math.round(Math.min(areaTarget, heightFloor)), Math.max(8, baseAbsMin), 22);
        }

        let fontSize = Math.max(minFontSize, Number(item.fontSize) || 18);
        let wrapped = null;
        const fontStack = `"${item.fontFamily || 'Comic Neue'}", "Noto Sans JP", "Noto Sans", sans-serif`;

        if (item.autoFit !== false) {
          const words = isCjkText ? [] : displayText.split(/\s+/).filter(Boolean);
          for (let trySize = fontSize; trySize >= baseAbsMin; trySize -= 0.5) {
            targetCtx.font = `${fontStyle} ${fontWeight} ${trySize}px ${fontStack}`;

            if (!isCjkText) {
              let maxWordWidth = 0;
              for (let wi = 0; wi < words.length; wi++) {
                const ww = targetCtx.measureText(words[wi]).width;
                if (ww > maxWordWidth) maxWordWidth = ww;
              }
              if (maxWordWidth > maxWidth && trySize > minFontSize) {
                continue;
              }
            }

            const attempt = wrapLines(targetCtx, displayText, maxWidth, trySize <= minFontSize);
            const totalH = attempt.lines.length * trySize * lineHeightRatio;
            if (!attempt.hadWordBreak && totalH <= maxHeight) {
              fontSize = trySize;
              wrapped = attempt;
              break;
            }
            if (trySize <= baseAbsMin) {
              fontSize = baseAbsMin;
              wrapped = attempt;
              break;
            }
          }
        } else {
          targetCtx.font = `${fontStyle} ${fontWeight} ${fontSize}px ${fontStack}`;
          wrapped = wrapLines(targetCtx, displayText, maxWidth, true);
        }

        targetCtx.font = `${fontStyle} ${fontWeight} ${fontSize}px ${fontStack}`;
        targetCtx.textAlign = 'center';
        targetCtx.textBaseline = 'middle';

        const lines = wrapped ? wrapped.lines : [];
        const lineStep = fontSize * lineHeightRatio;
        const totalHeight = lines.length * lineStep;

        const centerX = x + w / 2;
        const startY = y + h / 2 - totalHeight / 2 + lineStep / 2;

        const strokeW = Number(item.strokeWidth) || 0;
        if (strokeW > 0) {
          targetCtx.lineJoin = 'round';
          targetCtx.miterLimit = 2;
          targetCtx.lineWidth = strokeW * 2;
          targetCtx.strokeStyle = getContrastStrokeColor(item.textColor);
        }

        targetCtx.fillStyle = item.textColor || '#0F172A';

        lines.forEach((line, idx) => {
          const ly = startY + idx * lineStep;
          if (strokeW > 0) {
            targetCtx.strokeText(line, centerX, ly);
          }
          targetCtx.fillText(line, centerX, ly);
        });

        targetCtx.restore();
      }
    }
  }

  function renderCanvas() {
    if (!state.image) return;
    const activePage = getActivePage();
    const imgKey = activePage
      ? `${activePage.id}_${state.imageWidth}x${state.imageHeight}`
      : `${state.imageWidth}x${state.imageHeight}`;
    renderPageToContext(ctx2d, state.image, state.rawImageData, state.imageWidth, state.imageHeight, state.boxes, imgKey);
  }

  // ------------------------------------------------------------------------
  // 11. Interactive Overlay (Drag, Resize, Select, Touch Pinch & Pan)
  // ------------------------------------------------------------------------
  function renderOverlay() {
    dom.boxOverlay.innerHTML = '';
    dom.boxOverlay.classList.toggle('hidden-boxes', !state.showBoxes);
    if (!state.image) return;

    state.boxes.forEach((item, index) => {
      const { x, y, w, h } = normToPx(item.box);
      const boxEl = document.createElement('div');
      boxEl.className = 'bbox' + (item.id === state.selectedId ? ' selected' : '');
      boxEl.dataset.id = item.id;
      boxEl.style.left = `${x}px`;
      boxEl.style.top = `${y}px`;
      boxEl.style.width = `${w}px`;
      boxEl.style.height = `${h}px`;

      const badge = document.createElement('span');
      badge.className = 'bbox-badge';
      badge.textContent = `#${index + 1}`;
      boxEl.appendChild(badge);

      for (const dir of ['nw', 'ne', 'sw', 'se']) {
        const handle = document.createElement('span');
        handle.className = `resize-handle ${dir}`;
        handle.dataset.handle = dir;
        boxEl.appendChild(handle);
      }

      dom.boxOverlay.appendChild(boxEl);
    });

    applyStageTransform();
  }

  function selectBox(id, scrollIntoView = false, focusTextarea = false) {
    state.selectedId = id;
    dom.boxOverlay.querySelectorAll('.bbox').forEach((el) => {
      el.classList.toggle('selected', el.dataset.id === id);
    });
    dom.cardsList.querySelectorAll('.bubble-card').forEach((card) => {
      const active = card.dataset.id === id;
      card.classList.toggle('selected', active);
      if (active && scrollIntoView) {
        card.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        if (focusTextarea) {
          const ta = card.querySelector('.card-textarea');
          if (ta) setTimeout(() => ta.focus(), 180);
        }
      }
    });
    updateToolbarButtons();
  }

  // Drag / Resize / Pan / Pinch-to-Zoom Pointer Engine
  let pointerOp = null;
  const activePointers = new Map();
  let lastCanvasTap = { time: 0, x: 0, y: 0 };
  let lastBoxTap = { time: 0, id: null, x: 0, y: 0 };

  dom.canvasViewport.addEventListener('pointerdown', (e) => {
    if (!state.image) return;

    activePointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
    try {
      dom.canvasViewport.setPointerCapture(e.pointerId);
    } catch {
      // Ignore if pointer capture is unsupported
    }

    // Two-finger pinch-to-zoom + pan gesture
    if (activePointers.size === 2) {
      if (pointerOp && (pointerOp.mode === 'move' || pointerOp.mode === 'resize') && pointerOp.changed && pointerOp.snapshot) {
        state.boxes = pointerOp.snapshot.boxes;
        state.selectedId = pointerOp.snapshot.selectedId;
        renderCanvas();
        renderOverlay();
      }
      const [p1, p2] = activePointers.values();
      const rect = dom.canvasViewport.getBoundingClientRect();
      pointerOp = {
        mode: 'pinch',
        prevDist: Math.max(10, Math.hypot(p2.x - p1.x, p2.y - p1.y)),
        prevMidX: (p1.x + p2.x) / 2 - rect.left,
        prevMidY: (p1.y + p2.y) / 2 - rect.top
      };
      return;
    }

    if (activePointers.size > 2) return;

    // Desktop middle-mouse or Space+Drag pan
    if (e.button === 1 || (e.button === 0 && state.spaceDown)) {
      e.preventDefault();
      pointerOp = {
        mode: 'pan',
        startX: e.clientX,
        startY: e.clientY,
        origPanX: state.panX,
        origPanY: state.panY
      };
      dom.canvasViewport.classList.add('panning-active');
      return;
    }

    if (e.button !== 0) return;

    const handleEl = e.target.closest('.resize-handle');
    const boxEl = e.target.closest('.bbox');
    const shouldScrollSidebar = window.innerWidth > 980;
    const isTouchLike = e.pointerType === 'touch' || e.pointerType === 'pen';

    if (handleEl && boxEl) {
      e.stopPropagation();
      const id = boxEl.dataset.id;
      const item = state.boxes.find((b) => b.id === id);
      if (!item) return;
      selectBox(id, shouldScrollSidebar);
      pointerOp = {
        mode: 'resize',
        handle: handleEl.dataset.handle,
        id,
        startX: e.clientX,
        startY: e.clientY,
        origBox: [...item.box],
        snapshot: { boxes: cloneBoxes(state.boxes), selectedId: state.selectedId },
        changed: false,
        isTouchLike
      };
      return;
    }

    if (boxEl) {
      e.stopPropagation();
      const id = boxEl.dataset.id;
      const item = state.boxes.find((b) => b.id === id);
      if (!item) return;
      selectBox(id, shouldScrollSidebar);
      pointerOp = {
        mode: 'move',
        id,
        startX: e.clientX,
        startY: e.clientY,
        origBox: [...item.box],
        snapshot: { boxes: cloneBoxes(state.boxes), selectedId: state.selectedId },
        changed: false,
        isTouchLike
      };
      return;
    }

    // Touch / stylus drag outside boxes pans the image; tap deselects or double-tap zooms
    if (isTouchLike) {
      pointerOp = {
        mode: 'touch-pan',
        startX: e.clientX,
        startY: e.clientY,
        origPanX: state.panX,
        origPanY: state.panY,
        moved: false
      };
      return;
    }

    selectBox(null, false);
  });

  dom.canvasViewport.addEventListener('dblclick', (e) => {
    const boxEl = e.target.closest('.bbox');
    if (!boxEl) return;
    e.stopPropagation();
    const id = boxEl.dataset.id;
    dom.tabBtnTranslations.click();
    selectBox(id, true, true);
  });

  dom.canvasViewport.addEventListener('pointermove', (e) => {
    if (activePointers.has(e.pointerId)) {
      activePointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
    }
    if (!pointerOp) return;

    if (pointerOp.mode === 'pinch' && activePointers.size >= 2) {
      const [p1, p2] = activePointers.values();
      const rect = dom.canvasViewport.getBoundingClientRect();
      const currDist = Math.max(10, Math.hypot(p2.x - p1.x, p2.y - p1.y));
      const currMidX = (p1.x + p2.x) / 2 - rect.left;
      const currMidY = (p1.y + p2.y) / 2 - rect.top;

      const factor = currDist / pointerOp.prevDist;
      const prevZoom = state.zoom;
      const nextZoom = clamp(prevZoom * factor, 0.12, 5);

      const imgX = (pointerOp.prevMidX - state.panX) / prevZoom;
      const imgY = (pointerOp.prevMidY - state.panY) / prevZoom;

      state.zoom = nextZoom;
      state.panX = currMidX - imgX * nextZoom;
      state.panY = currMidY - imgY * nextZoom;

      pointerOp.prevDist = currDist;
      pointerOp.prevMidX = currMidX;
      pointerOp.prevMidY = currMidY;
      applyStageTransform();
      return;
    }

    if (pointerOp.mode === 'pan' || pointerOp.mode === 'touch-pan') {
      const dx = e.clientX - pointerOp.startX;
      const dy = e.clientY - pointerOp.startY;
      if (pointerOp.mode === 'touch-pan' && !pointerOp.moved) {
        if (Math.hypot(dx, dy) < 5) return;
        pointerOp.moved = true;
      }
      state.panX = pointerOp.origPanX + dx;
      state.panY = pointerOp.origPanY + dy;
      applyStageTransform();
      return;
    }

    // Touch deadzone on boxes so double-tap does not nudge box coordinates
    if (pointerOp.isTouchLike && !pointerOp.changed) {
      if (Math.hypot(e.clientX - pointerOp.startX, e.clientY - pointerOp.startY) < 4) {
        return;
      }
    }

    const item = state.boxes.find((b) => b.id === pointerOp.id);
    if (!item) return;

    const dxNorm = ((e.clientX - pointerOp.startX) / state.zoom / state.imageWidth) * 1000;
    const dyNorm = ((e.clientY - pointerOp.startY) / state.zoom / state.imageHeight) * 1000;
    let [ymin, xmin, ymax, xmax] = pointerOp.origBox;

    if (pointerOp.mode === 'move') {
      const bw = xmax - xmin;
      const bh = ymax - ymin;
      xmin = clamp(xmin + dxNorm, 0, 1000 - bw);
      ymin = clamp(ymin + dyNorm, 0, 1000 - bh);
      xmax = xmin + bw;
      ymax = ymin + bh;
    } else if (pointerOp.mode === 'resize') {
      const minSize = 20;
      const h = pointerOp.handle;
      if (h.includes('n')) ymin = clamp(ymin + dyNorm, 0, ymax - minSize);
      if (h.includes('s')) ymax = clamp(ymax + dyNorm, ymin + minSize, 1000);
      if (h.includes('w')) xmin = clamp(xmin + dxNorm, 0, xmax - minSize);
      if (h.includes('e')) xmax = clamp(xmax + dxNorm, xmin + minSize, 1000);
    }

    item.box = [Math.round(ymin), Math.round(xmin), Math.round(ymax), Math.round(xmax)];
    pointerOp.changed = true;
    renderCanvas();
    renderOverlay();
  });

  function finishPointerOp(e) {
    activePointers.delete(e.pointerId);
    try {
      dom.canvasViewport.releasePointerCapture(e.pointerId);
    } catch {
      // Ignore if not captured
    }

    if (!pointerOp) return;

    if (pointerOp.mode === 'pinch') {
      if (activePointers.size === 1) {
        const [remaining] = activePointers.values();
        pointerOp = {
          mode: 'touch-pan',
          startX: remaining.x,
          startY: remaining.y,
          origPanX: state.panX,
          origPanY: state.panY,
          moved: true
        };
        return;
      }
      pointerOp = null;
      return;
    }

    if (pointerOp.mode === 'touch-pan') {
      if (!pointerOp.moved) {
        const now = Date.now();
        const isDoubleTap =
          now - lastCanvasTap.time < 300 &&
          Math.hypot(e.clientX - lastCanvasTap.x, e.clientY - lastCanvasTap.y) < 28;

        if (isDoubleTap) {
          lastCanvasTap = { time: 0, x: 0, y: 0 };
          const fitZoom = getFitZoom();
          if (state.zoom > fitZoom * 1.25) {
            fitToViewport();
          } else {
            zoomAtPoint(2, e.clientX, e.clientY);
          }
        } else {
          lastCanvasTap = { time: now, x: e.clientX, y: e.clientY };
          selectBox(null, false);
        }
      }
      pointerOp = null;
      return;
    }

    if (pointerOp.mode === 'pan') {
      dom.canvasViewport.classList.remove('panning-active');
    } else if (pointerOp.changed && pointerOp.snapshot) {
      state.history.push(pointerOp.snapshot);
      if (state.history.length > 40) state.history.shift();
      updateToolbarButtons();
    } else if (pointerOp.mode === 'move' && pointerOp.isTouchLike && !pointerOp.changed) {
      // Double-tap on a bounding box on touch devices opens its text editor
      const now = Date.now();
      const isBoxDoubleTap =
        now - lastBoxTap.time < 320 &&
        lastBoxTap.id === pointerOp.id &&
        Math.hypot(e.clientX - lastBoxTap.x, e.clientY - lastBoxTap.y) < 32;

      if (isBoxDoubleTap) {
        const targetId = pointerOp.id;
        lastBoxTap = { time: 0, id: null, x: 0, y: 0 };
        dom.tabBtnTranslations.click();
        selectBox(targetId, true, true);
      } else {
        lastBoxTap = { time: now, id: pointerOp.id, x: e.clientX, y: e.clientY };
      }
    }
    pointerOp = null;
  }

  dom.canvasViewport.addEventListener('pointerup', finishPointerOp);
  dom.canvasViewport.addEventListener('pointercancel', finishPointerOp);
  dom.canvasViewport.addEventListener('lostpointercapture', finishPointerOp);
  document.addEventListener('visibilitychange', () => {
    if (!document.hidden) return;
    activePointers.clear();
    if (pointerOp) {
      if (pointerOp.mode === 'pan') {
        dom.canvasViewport.classList.remove('panning-active');
      } else if (pointerOp.changed && pointerOp.snapshot) {
        state.history.push(pointerOp.snapshot);
        if (state.history.length > 40) state.history.shift();
        updateToolbarButtons();
      }
      pointerOp = null;
    }
  });

  dom.canvasViewport.addEventListener('wheel', (e) => {
    if (!state.image) return;
    e.preventDefault();
    const factor = e.deltaY < 0 ? 1.12 : 1 / 1.12;
    zoomAtPoint(factor, e.clientX, e.clientY);
  }, { passive: false });

  // ------------------------------------------------------------------------
  // 12. Sidebar Translation Cards & Global Typesetting Controls
  // ------------------------------------------------------------------------
  function createDefaultBox(overrides = {}) {
    const defaultSize = state.imageWidth ? Math.max(14, Math.round(state.imageWidth * 0.02)) : 18;
    const boxType = overrides.type || 'dialogue';
    const defaultVert = boxType !== 'sfx' && isDefaultVerticalTarget();
    return {
      id: uid(),
      type: boxType,
      box: [380, 380, 560, 620],
      originalText: '',
      translatedText: '',
      cleanBubble: true,
      showText: true,
      autoFit: true,
      verticalText: defaultVert,
      fontFamily: state.globalStyle.fontFamily,
      fontSize: overrides.fontSize || defaultSize,
      lineHeight: state.globalStyle.lineHeight,
      textColor: state.globalStyle.textColor,
      strokeWidth: state.globalStyle.strokeWidth,
      ...overrides
    };
  }

  function addManualBox() {
    if (!state.image) {
      showToast(t('toastNoImage'), 'warning');
      return;
    }
    pushHistory();
    const offset = (state.boxes.length % 5) * 24;
    const boxCoords = [
      clamp(320 + offset, 20, 780),
      clamp(320 + offset, 20, 740),
      clamp(480 + offset, 120, 960),
      clamp(580 + offset, 160, 960)
    ];
    const bgInfo = analyzeBoxBackground(boxCoords);
    const newBox = createDefaultBox({
      box: boxCoords,
      translatedText: state.uiLang === 'it' ? 'Nuovo testo' : 'New text',
      textColor: bgInfo.isDark ? '#FFFFFF' : state.globalStyle.textColor,
      strokeWidth: bgInfo.isDark ? Math.max(2, state.globalStyle.strokeWidth) : state.globalStyle.strokeWidth
    });
    state.boxes.push(newBox);
    state.selectedId = newBox.id;
    renderCanvas();
    renderOverlay();
    renderCards();
    updateToolbarButtons();
    selectBox(newBox.id, window.innerWidth > 980);
  }

  function deleteBoxById(id) {
    const idx = state.boxes.findIndex((b) => b.id === id);
    if (idx === -1) return;
    pushHistory();
    state.boxes.splice(idx, 1);
    if (state.selectedId === id) {
      state.selectedId = state.boxes[idx]?.id || state.boxes[idx - 1]?.id || null;
    }
    renderCanvas();
    renderOverlay();
    renderCards();
    updateToolbarButtons();
  }

  function renderCards() {
    dom.bubbleCountBadge.textContent = String(state.boxes.length);

    if (!state.boxes.length) {
      dom.cardsList.innerHTML = '';
      dom.cardsList.appendChild(dom.cardsEmpty);
      dom.cardsEmpty.hidden = false;
      return;
    }

    dom.cardsList.innerHTML = '';

    state.boxes.forEach((item, index) => {
      const card = document.createElement('div');
      card.className = 'bubble-card' + (item.id === state.selectedId ? ' selected' : '');
      card.dataset.id = item.id;

      // Header row
      const header = document.createElement('div');
      header.className = 'card-header';

      const headerLeft = document.createElement('div');
      headerLeft.className = 'card-header-left';

      const orderBadge = document.createElement('span');
      orderBadge.className = 'order-badge';
      orderBadge.textContent = `#${index + 1}`;
      orderBadge.addEventListener('click', () => selectBox(item.id, false));

      const typeSelect = document.createElement('select');
      typeSelect.className = `type-select type-${item.type}`;
      [
        ['dialogue', t('typeDialogue')],
        ['thought', t('typeThought')],
        ['narration', t('typeNarration')],
        ['sfx', t('typeSfx')]
      ].forEach(([val, label]) => {
        const opt = document.createElement('option');
        opt.value = val;
        opt.textContent = label;
        opt.selected = item.type === val;
        typeSelect.appendChild(opt);
      });
      typeSelect.addEventListener('change', () => {
        pushHistory();
        item.type = typeSelect.value;
        typeSelect.className = `type-select type-${item.type}`;
        renderCanvas();
      });

      headerLeft.append(orderBadge, typeSelect);

      const headerActions = document.createElement('div');
      headerActions.className = 'card-header-actions';

      const btnUp = document.createElement('button');
      btnUp.type = 'button';
      btnUp.className = 'btn btn-xs btn-ghost';
      btnUp.textContent = '↑';
      btnUp.title = t('moveUpAria');
      btnUp.setAttribute('aria-label', t('moveUpAria'));
      btnUp.disabled = index === 0;
      btnUp.addEventListener('click', (e) => {
        e.stopPropagation();
        pushHistory();
        [state.boxes[index - 1], state.boxes[index]] = [state.boxes[index], state.boxes[index - 1]];
        renderCanvas();
        renderOverlay();
        renderCards();
      });

      const btnDown = document.createElement('button');
      btnDown.type = 'button';
      btnDown.className = 'btn btn-xs btn-ghost';
      btnDown.textContent = '↓';
      btnDown.title = t('moveDownAria');
      btnDown.setAttribute('aria-label', t('moveDownAria'));
      btnDown.disabled = index === state.boxes.length - 1;
      btnDown.addEventListener('click', (e) => {
        e.stopPropagation();
        pushHistory();
        [state.boxes[index + 1], state.boxes[index]] = [state.boxes[index], state.boxes[index + 1]];
        renderCanvas();
        renderOverlay();
        renderCards();
      });

      const btnDel = document.createElement('button');
      btnDel.type = 'button';
      btnDel.className = 'btn btn-xs btn-danger-ghost';
      btnDel.textContent = '×';
      btnDel.title = t('deleteBtn');
      btnDel.setAttribute('aria-label', t('deleteBtn'));
      btnDel.addEventListener('click', (e) => {
        e.stopPropagation();
        deleteBoxById(item.id);
      });

      headerActions.append(btnUp, btnDown, btnDel);
      header.append(headerLeft, headerActions);

      // Original Text
      const origWrap = document.createElement('div');
      const origId = `orig_${item.id}`;
      const origLbl = document.createElement('label');
      origLbl.className = 'card-field-label';
      origLbl.htmlFor = origId;
      origLbl.textContent = t('originalLabel');
      const origInput = document.createElement('input');
      origInput.id = origId;
      origInput.type = 'text';
      origInput.className = 'card-input';
      origInput.value = item.originalText || '';
      let origSnapTaken = false;
      origInput.addEventListener('focus', () => { origSnapTaken = false; });
      origInput.addEventListener('blur', () => { origSnapTaken = false; });
      origInput.addEventListener('input', () => {
        if (!origSnapTaken) {
          pushHistory();
          origSnapTaken = true;
        }
        item.originalText = origInput.value;
      });
      origWrap.append(origLbl, origInput);

      // Translated Text
      const transWrap = document.createElement('div');
      const transId = `trans_${item.id}`;
      const transLbl = document.createElement('label');
      transLbl.className = 'card-field-label';
      transLbl.htmlFor = transId;
      transLbl.textContent = t('translationLabel');
      const transArea = document.createElement('textarea');
      transArea.id = transId;
      transArea.rows = 2;
      transArea.className = 'card-textarea';
      transArea.value = item.translatedText || '';
      let transSnapTaken = false;
      transArea.addEventListener('focus', () => { transSnapTaken = false; });
      transArea.addEventListener('blur', () => { transSnapTaken = false; });
      transArea.addEventListener('input', () => {
        if (!transSnapTaken) {
          pushHistory();
          transSnapTaken = true;
        }
        item.translatedText = transArea.value;
        renderCanvas();
      });
      transWrap.append(transLbl, transArea);

      // Toggles
      const togglesRow = document.createElement('div');
      togglesRow.className = 'card-toggles';

      const cleanLabel = document.createElement('label');
      cleanLabel.className = 'check-label';
      const cleanChk = document.createElement('input');
      cleanChk.type = 'checkbox';
      cleanChk.checked = Boolean(item.cleanBubble);
      cleanChk.addEventListener('change', () => {
        pushHistory();
        item.cleanBubble = cleanChk.checked;
        renderCanvas();
      });
      cleanLabel.append(cleanChk, document.createTextNode(t('cleanBubbleLabel')));

      const showLabel = document.createElement('label');
      showLabel.className = 'check-label';
      const showChk = document.createElement('input');
      showChk.type = 'checkbox';
      showChk.checked = Boolean(item.showText);
      showChk.addEventListener('change', () => {
        pushHistory();
        item.showText = showChk.checked;
        renderCanvas();
      });
      showLabel.append(showChk, document.createTextNode(t('showTextLabel')));

      const autoFitLabel = document.createElement('label');
      autoFitLabel.className = 'check-label';
      const autoFitChk = document.createElement('input');
      autoFitChk.type = 'checkbox';
      autoFitChk.checked = item.autoFit !== false;
      autoFitChk.addEventListener('change', () => {
        pushHistory();
        item.autoFit = autoFitChk.checked;
        renderCanvas();
      });
      autoFitLabel.append(autoFitChk, document.createTextNode(t('autoFitLabel')));

      const upperLabel = document.createElement('label');
      upperLabel.className = 'check-label';
      const upperChk = document.createElement('input');
      upperChk.type = 'checkbox';
      const defaultUpper = item.type === 'sfx' || item.type === 'dialogue' || item.type === 'thought' || item.type === 'narration';
      upperChk.checked = item.uppercase !== undefined ? item.uppercase : (defaultUpper ? state.globalStyle.uppercase : false);
      upperChk.addEventListener('change', () => {
        pushHistory();
        item.uppercase = upperChk.checked;
        renderCanvas();
      });
      upperLabel.append(upperChk, document.createTextNode('AA'));

      const verticalLabel = document.createElement('label');
      verticalLabel.className = 'check-label';
      const verticalChk = document.createElement('input');
      verticalChk.type = 'checkbox';
      verticalChk.checked = Boolean(item.verticalText);
      verticalChk.addEventListener('change', () => {
        pushHistory();
        item.verticalText = verticalChk.checked;
        renderCanvas();
      });
      verticalLabel.append(verticalChk, document.createTextNode(t('verticalTextLabel')));

      togglesRow.append(cleanLabel, showLabel, autoFitLabel, upperLabel, verticalLabel);

      // Per-bubble Typography Controls
      const styleRow = document.createElement('div');
      styleRow.className = 'card-style-row';

      // Font family
      const fWrap = document.createElement('label');
      fWrap.className = 'field-compact';
      const fSpan = document.createElement('span');
      fSpan.textContent = t('fontLabel');
      const fSelect = document.createElement('select');
      ['Comic Neue', 'Bangers', 'Noto Sans'].forEach((fname) => {
        const opt = document.createElement('option');
        opt.value = fname;
        opt.textContent = fname;
        opt.selected = item.fontFamily === fname;
        fSelect.appendChild(opt);
      });
      fSelect.addEventListener('change', () => {
        pushHistory();
        item.fontFamily = fSelect.value;
        renderCanvas();
      });
      fWrap.append(fSpan, fSelect);

      // Font size
      const sWrap = document.createElement('label');
      sWrap.className = 'field-compact';
      const sSpan = document.createElement('span');
      sSpan.textContent = t('sizeLabel');
      const sInput = document.createElement('input');
      sInput.type = 'number';
      sInput.min = '8';
      sInput.max = '140';
      sInput.value = String(item.fontSize);
      let sSnapTaken = false;
      sInput.addEventListener('focus', () => { sSnapTaken = false; });
      sInput.addEventListener('blur', () => { sSnapTaken = false; });
      sInput.addEventListener('input', () => {
        if (!sSnapTaken) {
          pushHistory();
          sSnapTaken = true;
        }
        item.fontSize = clamp(Number(sInput.value) || 14, 8, 140);
        renderCanvas();
      });
      sWrap.append(sSpan, sInput);

      // Line height
      const lhWrap = document.createElement('label');
      lhWrap.className = 'field-compact';
      const lhSpan = document.createElement('span');
      lhSpan.textContent = t('lineHeightLabel');
      const lhInput = document.createElement('input');
      lhInput.type = 'number';
      lhInput.min = '0.8';
      lhInput.max = '2.5';
      lhInput.step = '0.05';
      lhInput.value = String(item.lineHeight);
      let lhSnapTaken = false;
      lhInput.addEventListener('focus', () => { lhSnapTaken = false; });
      lhInput.addEventListener('blur', () => { lhSnapTaken = false; });
      lhInput.addEventListener('input', () => {
        if (!lhSnapTaken) {
          pushHistory();
          lhSnapTaken = true;
        }
        item.lineHeight = clamp(Number(lhInput.value) || 1.2, 0.8, 2.5);
        renderCanvas();
      });
      lhWrap.append(lhSpan, lhInput);

      // Color
      const cWrap = document.createElement('label');
      cWrap.className = 'field-compact';
      const cSpan = document.createElement('span');
      cSpan.textContent = t('colorLabel');
      const cInput = document.createElement('input');
      cInput.type = 'color';
      cInput.value = item.textColor || '#0F172A';
      let cSnapTaken = false;
      cInput.addEventListener('focus', () => { cSnapTaken = false; });
      cInput.addEventListener('blur', () => { cSnapTaken = false; });
      cInput.addEventListener('input', () => {
        if (!cSnapTaken) {
          pushHistory();
          cSnapTaken = true;
        }
        item.textColor = cInput.value;
        renderCanvas();
      });
      cWrap.append(cSpan, cInput);

      // Outline/Stroke Width
      const stWrap = document.createElement('label');
      stWrap.className = 'field-compact';
      const stSpan = document.createElement('span');
      stSpan.textContent = t('strokeLabel');
      const stInput = document.createElement('input');
      stInput.type = 'number';
      stInput.min = '0';
      stInput.max = '16';
      stInput.step = '0.5';
      stInput.value = String(item.strokeWidth || 0);
      let stSnapTaken = false;
      stInput.addEventListener('focus', () => { stSnapTaken = false; });
      stInput.addEventListener('blur', () => { stSnapTaken = false; });
      stInput.addEventListener('input', () => {
        if (!stSnapTaken) {
          pushHistory();
          stSnapTaken = true;
        }
        item.strokeWidth = clamp(Number(stInput.value) || 0, 0, 16);
        renderCanvas();
      });
      stWrap.append(stSpan, stInput);

      styleRow.append(fWrap, sWrap, lhWrap, cWrap, stWrap);

      card.addEventListener('focusin', () => {
        if (state.selectedId !== item.id) {
          selectBox(item.id, false);
        }
      });

      card.addEventListener('click', (e) => {
        if (e.target.closest('button, select, input, textarea')) return;
        selectBox(item.id, false);
      });

      card.append(header, origWrap, transWrap, togglesRow, styleRow);
      dom.cardsList.appendChild(card);
    });
  }

  // ------------------------------------------------------------------------
  // 13. Series Context & Continuity Tab
  // ------------------------------------------------------------------------
  function syncContextToUI() {
    const enabled = Boolean(state.context.enabled);
    if (dom.contextDisabledCard) dom.contextDisabledCard.hidden = enabled;
    if (dom.contextFieldsWrap) dom.contextFieldsWrap.hidden = !enabled;
    if (dom.contextLookupForm) dom.contextLookupForm.hidden = true;
    dom.ctxSeriesTitle.value = state.context.seriesTitle;
    dom.ctxToneNotes.value = state.context.toneNotes;
    dom.ctxRecurringTerms.value = state.context.recurringTerms;
    dom.ctxPrevSummary.value = state.context.previousSummary;
    renderGlossary();
  }

  async function lookupSeriesContextWithAI() {
    if (!state.apiKey || state.apiKey.trim().length < 10) {
      showToast(t('emptyApiHint'), 'info', 4500);
      openApiModal();
      return;
    }
    const title = (dom.lookupSeriesTitle?.value || '').trim();
    const author = (dom.lookupSeriesAuthor?.value || '').trim();
    if (!title) {
      showToast(t('ctxNeedTitleErr'), 'error');
      return;
    }
    const modelId = getActiveModel();
    const isHelium = modelId.toLowerCase() === 'gemini-helium';
    const prompt = `Provide concise translation context for the manga/comic "${title}"${author ? ` by ${author}` : ''} translated into ${state.targetLang}. Return ONLY valid JSON with this exact shape: {"toneNotes":"short genre/era/tone note","glossary":[{"source":"original name or term","target":"translated name + brief speech style"}],"recurringTerms":"key recurring terms, one per line"}. Keep it brief (max 8 glossary items).`;
    const makePayload = (useSearch) => {
      const generationConfig = isHelium
        ? { maxOutputTokens: 4096 }
        : { temperature: 0.2 };
      const body = {
        contents: [{ parts: [{ text: prompt }] }],
        generationConfig
      };
      if (useSearch) body.tools = [{ google_search: {} }];
      return body;
    };

    const btn = dom.btnLookupSearch;
    const origText = btn.textContent;
    btn.disabled = true;
    btn.textContent = t('ctxSearchingMsg');
    try {
      let data;
      try {
        data = await callGeminiApi(makePayload(true), modelId);
      } catch (err) {
        const msg = String(err?.message || '');
        if (/400|403|404/.test(msg) || /not found|unsupported|tool|search/i.test(msg)) {
          data = await callGeminiApi(makePayload(false), modelId);
        } else {
          throw err;
        }
      }
      const rawText = (data?.candidates?.[0]?.content?.parts || [])
        .map((p) => p.text || '')
        .join('\n');
      const parsed = parseGeminiJson(rawText);
      if (!parsed || typeof parsed !== 'object') {
        throw new Error(t('ctxLookupFailErr'));
      }
      state.context.enabled = true;
      state.context.seriesTitle = title;
      state.context.toneNotes = String(parsed.toneNotes || '');
      state.context.glossary = Array.isArray(parsed.glossary) && parsed.glossary.length
        ? parsed.glossary.map((g) => ({
            name: String(g.source || g.name || ''),
            style: String(g.target || g.style || '')
          }))
        : [{ name: '', style: '' }];
      state.context.recurringTerms = Array.isArray(parsed.recurringTerms)
        ? parsed.recurringTerms.join('\n')
        : String(parsed.recurringTerms || '');
      state.context.previousSummary = '';
      persistContext();
      syncContextToUI();
      showToast(t('ctxVerifyNotice'), 'info', 5500);
      trackEvent('scanlate_context_lookup');
    } catch (err) {
      showToast(err.message || t('ctxLookupFailErr'), 'error', 6000);
    } finally {
      btn.disabled = false;
      btn.textContent = origText;
    }
  }

  function renderGlossary() {
    dom.glossaryList.innerHTML = '';
    if (!state.context.glossary.length) {
      state.context.glossary.push({ name: '', style: '' });
    }
    state.context.glossary.forEach((entry, idx) => {
      const row = document.createElement('div');
      row.className = 'glossary-row';

      const nameIn = document.createElement('input');
      nameIn.type = 'text';
      nameIn.placeholder = t('charNamePlaceholder');
      nameIn.value = entry.name || '';
      nameIn.addEventListener('input', () => {
        state.context.glossary[idx].name = nameIn.value;
        persistContext();
      });

      const styleIn = document.createElement('input');
      styleIn.type = 'text';
      styleIn.placeholder = t('charStylePlaceholder');
      styleIn.value = entry.style || '';
      styleIn.addEventListener('input', () => {
        state.context.glossary[idx].style = styleIn.value;
        persistContext();
      });

      const delBtn = document.createElement('button');
      delBtn.type = 'button';
      delBtn.className = 'btn btn-xs btn-danger-ghost';
      delBtn.textContent = '×';
      delBtn.title = t('deleteCharAria');
      delBtn.setAttribute('aria-label', t('deleteCharAria'));
      delBtn.addEventListener('click', () => {
        state.context.glossary.splice(idx, 1);
        persistContext();
        renderGlossary();
      });

      row.append(nameIn, styleIn, delBtn);
      dom.glossaryList.appendChild(row);
    });
  }

  // ------------------------------------------------------------------------
  // 14. Procedural Demo Manga Page Generator (Instant Zero-Setup Mode)
  // ------------------------------------------------------------------------
  function drawSpeechBubble(ctx, cx, cy, rx, ry, tailTip, lines, fontSize = 22) {
    ctx.save();
    ctx.fillStyle = '#FFFFFF';
    ctx.strokeStyle = '#0F172A';
    ctx.lineWidth = 3.5;

    ctx.beginPath();
    ctx.ellipse(cx, cy, rx, ry, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    if (tailTip) {
      const [tx, ty] = tailTip;
      const dx = tx - cx;
      const dy = ty - cy;
      const angle = Math.atan2(dy, dx);
      const base1X = cx + Math.cos(angle - 0.25) * (rx * 0.78);
      const base1Y = cy + Math.sin(angle - 0.25) * (ry * 0.78);
      const base2X = cx + Math.cos(angle + 0.25) * (rx * 0.78);
      const base2Y = cy + Math.sin(angle + 0.25) * (ry * 0.78);

      ctx.beginPath();
      ctx.moveTo(base1X, base1Y);
      ctx.lineTo(tx, ty);
      ctx.lineTo(base2X, base2Y);
      ctx.closePath();
      ctx.fill();

      ctx.beginPath();
      ctx.moveTo(base1X, base1Y);
      ctx.lineTo(tx, ty);
      ctx.lineTo(base2X, base2Y);
      ctx.stroke();

      ctx.beginPath();
      ctx.ellipse(cx, cy, rx - 2, ry - 2, 0, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.fillStyle = '#0F172A';
    ctx.font = `700 ${fontSize}px "Noto Sans JP", "Noto Sans", sans-serif`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    const step = fontSize * 1.28;
    const startY = cy - ((lines.length - 1) * step) / 2;
    lines.forEach((line, i) => {
      ctx.fillText(line, cx, startY + i * step);
    });
    ctx.restore();
  }

  function drawThoughtCloud(ctx, cx, cy, rx, ry, lines, fontSize = 20) {
    ctx.save();
    ctx.fillStyle = '#FFFFFF';
    ctx.strokeStyle = '#0F172A';
    ctx.lineWidth = 3;
    ctx.setLineDash([7, 5]);
    ctx.beginPath();
    ctx.ellipse(cx, cy, rx, ry, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.setLineDash([]);

    for (const [dx, dy, r] of [[rx * 0.65, ry + 18, 8], [rx * 0.45, ry + 38, 5]]) {
      ctx.beginPath();
      ctx.arc(cx + dx, cy + dy, r, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    }

    ctx.fillStyle = '#0F172A';
    ctx.font = `600 ${fontSize}px "Noto Sans JP", "Noto Sans", sans-serif`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    const step = fontSize * 1.28;
    const startY = cy - ((lines.length - 1) * step) / 2;
    lines.forEach((line, i) => {
      ctx.fillText(line, cx, startY + i * step);
    });
    ctx.restore();
  }

  function loadDemoPage() {
    const W = 900;
    const H = 1280;
    const off = document.createElement('canvas');
    off.width = W;
    off.height = H;
    const g = off.getContext('2d');

    g.fillStyle = '#FFFFFF';
    g.fillRect(0, 0, W, H);

    function drawScreentone(x, y, w, h, spacing = 10, radius = 1.6, alpha = 0.25) {
      g.save();
      g.beginPath();
      g.rect(x, y, w, h);
      g.clip();
      g.fillStyle = `rgba(15, 23, 42, ${alpha})`;
      for (let py = y; py < y + h; py += spacing) {
        const offset = ((py / spacing) % 2) * (spacing / 2);
        for (let px = x + offset; px < x + w; px += spacing) {
          g.beginPath();
          g.arc(px, py, radius, 0, Math.PI * 2);
          g.fill();
        }
      }
      g.restore();
    }

    // ---------------- PANEL 1 (Top: Rooftop Skyline) ----------------
    const p1 = { x: 42, y: 42, w: 816, h: 360 };
    const skyGrad = g.createLinearGradient(0, p1.y, 0, p1.y + p1.h);
    skyGrad.addColorStop(0, '#0F172A');
    skyGrad.addColorStop(1, '#334155');
    g.fillStyle = skyGrad;
    g.fillRect(p1.x, p1.y, p1.w, p1.h);
    drawScreentone(p1.x, p1.y, p1.w, p1.h, 12, 1.5, 0.22);

    g.fillStyle = '#F8FAFC';
    g.beginPath();
    g.arc(210, 145, 42, 0, Math.PI * 2);
    g.fill();

    g.fillStyle = '#020617';
    const buildings = [
      [50, 240, 75, 162], [130, 210, 85, 192], [220, 255, 65, 147],
      [295, 195, 95, 207], [400, 250, 80, 152], [490, 225, 90, 177],
      [590, 260, 70, 142], [670, 180, 110, 222], [785, 245, 70, 157]
    ];
    for (const [bx, by, bw, bh] of buildings) {
      g.fillRect(bx, by, bw, bh);
    }

    g.fillStyle = '#0F172A';
    g.beginPath();
    g.arc(540, 232, 26, 0, Math.PI * 2);
    g.moveTo(500, 402);
    g.lineTo(516, 262);
    g.lineTo(564, 262);
    g.lineTo(585, 402);
    g.closePath();
    g.fill();

    g.strokeStyle = '#E2E8F0';
    g.lineWidth = 6;
    g.beginPath();
    g.moveTo(525, 268);
    g.quadraticCurveTo(440, 250, 390, 282);
    g.stroke();

    g.strokeStyle = '#0F172A';
    g.lineWidth = 4;
    g.strokeRect(p1.x, p1.y, p1.w, p1.h);

    g.fillStyle = '#FFFFFF';
    g.fillRect(626, 62, 210, 86);
    g.strokeStyle = '#0F172A';
    g.lineWidth = 3;
    g.strokeRect(626, 62, 210, 86);
    g.fillStyle = '#0F172A';
    g.font = '700 21px "Noto Sans JP", "Noto Sans", sans-serif';
    g.textAlign = 'center';
    g.textBaseline = 'middle';
    g.fillText('ネオ東京・第9区', 731, 91);
    g.fillText('午前2時14分', 731, 121);

    drawSpeechBubble(g, 330, 148, 125, 68, [468, 215], ['ようやく', '見つけたぞ…'], 22);

    // ---------------- PANEL 2 (Middle: Dramatic Close-up) ----------------
    const p2 = { x: 42, y: 426, w: 816, h: 390 };
    g.fillStyle = '#F8FAFC';
    g.fillRect(p2.x, p2.y, p2.w, p2.h);
    drawScreentone(p2.x, p2.y, p2.w, p2.h, 9, 1.3, 0.14);

    g.save();
    g.beginPath();
    g.rect(p2.x, p2.y, p2.w, p2.h);
    g.clip();
    g.strokeStyle = 'rgba(15, 23, 42, 0.22)';
    g.lineWidth = 2;
    for (let i = 0; i < 42; i++) {
      const ang = (i / 42) * Math.PI * 2;
      g.beginPath();
      g.moveTo(450 + Math.cos(ang) * 165, 620 + Math.sin(ang) * 140);
      g.lineTo(450 + Math.cos(ang) * 520, 620 + Math.sin(ang) * 420);
      g.stroke();
    }

    g.fillStyle = '#FFFFFF';
    g.strokeStyle = '#0F172A';
    g.lineWidth = 4;
    g.beginPath();
    g.moveTo(355, 520);
    g.lineTo(368, 665);
    g.lineTo(450, 725);
    g.lineTo(532, 665);
    g.lineTo(545, 520);
    g.closePath();
    g.fill();
    g.stroke();

    g.fillStyle = '#0F172A';
    g.beginPath();
    g.moveTo(335, 560);
    g.lineTo(350, 465);
    g.lineTo(400, 495);
    g.lineTo(445, 448);
    g.lineTo(492, 492);
    g.lineTo(545, 462);
    g.lineTo(568, 562);
    g.lineTo(530, 528);
    g.lineTo(485, 560);
    g.lineTo(450, 520);
    g.lineTo(412, 560);
    g.lineTo(372, 528);
    g.closePath();
    g.fill();

    g.lineWidth = 3.5;
    g.beginPath();
    g.moveTo(385, 580); g.lineTo(426, 592);
    g.moveTo(515, 580); g.lineTo(474, 592);
    g.stroke();
    g.fillRect(398, 595, 22, 12);
    g.fillRect(480, 595, 22, 12);
    g.beginPath();
    g.moveTo(432, 676); g.lineTo(468, 672);
    g.stroke();

    g.fillStyle = '#1E293B';
    g.beginPath();
    g.moveTo(335, 816);
    g.lineTo(375, 705);
    g.lineTo(450, 745);
    g.lineTo(525, 705);
    g.lineTo(565, 816);
    g.closePath();
    g.fill();
    g.restore();

    g.strokeStyle = '#0F172A';
    g.lineWidth = 4;
    g.strokeRect(p2.x, p2.y, p2.w, p2.h);

    drawSpeechBubble(g, 718, 545, 114, 78, [575, 618], ['今夜こそ', '決着をつける！'], 21);
    drawThoughtCloud(g, 178, 565, 112, 74, ['もう迷わない', 'はずだったのに…'], 19);

    // ---------------- PANEL 3 (Bottom: Action Slash + SFX) ----------------
    const p3 = { x: 42, y: 840, w: 816, h: 396 };
    g.fillStyle = '#0F172A';
    g.fillRect(p3.x, p3.y, p3.w, p3.h);
    drawScreentone(p3.x, p3.y, p3.w, p3.h, 11, 2.1, 0.35);

    g.save();
    g.beginPath();
    g.rect(p3.x, p3.y, p3.w, p3.h);
    g.clip();
    g.fillStyle = '#FFFFFF';
    g.beginPath();
    g.moveTo(70, 1200);
    g.lineTo(795, 860);
    g.lineTo(835, 895);
    g.lineTo(130, 1230);
    g.closePath();
    g.fill();
    g.restore();

    g.strokeStyle = '#0F172A';
    g.lineWidth = 4;
    g.strokeRect(p3.x, p3.y, p3.w, p3.h);

    g.save();
    g.translate(650, 1055);
    g.rotate(-0.18);
    g.font = '900 72px "Noto Sans JP", "Noto Sans", sans-serif';
    g.textAlign = 'center';
    g.textBaseline = 'middle';
    g.lineWidth = 10;
    g.strokeStyle = '#0F172A';
    g.strokeText('ドン!!', 0, 0);
    g.fillStyle = '#F8FAFC';
    g.fillText('ドン!!', 0, 0);
    g.restore();

    drawSpeechBubble(g, 240, 965, 130, 74, [395, 1045], ['これで', '終わりだ!!'], 23);

    const isIt = state.targetLang === 'Italian';
    const isJa = state.targetLang === 'Japanese';
    const vertDefault = isDefaultVerticalTarget();

    const demoBoxes = [
      {
        id: uid(),
        type: 'narration',
        box: [51, 700, 113, 924],
        originalText: 'ネオ東京・第9区 午前2時14分',
        translatedText: isJa ? 'ネオ東京・第9区\n午前2時14分' : (isIt ? 'Neo-Tokyo, Settore 9\n02:14 del mattino' : 'Neo-Tokyo, District 9\n2:14 AM'),
        cleanBubble: true,
        showText: true,
        verticalText: vertDefault,
        fontFamily: 'Noto Sans',
        fontSize: 16,
        lineHeight: 1.2,
        textColor: '#0F172A',
        strokeWidth: 0
      },
      {
        id: uid(),
        type: 'dialogue',
        box: [66, 234, 165, 499],
        originalText: 'ようやく見つけたぞ…',
        translatedText: isJa ? 'ようやく見つけたぞ…' : (isIt ? 'Finalmente ti ho trovato…' : 'I finally found you…'),
        cleanBubble: true,
        showText: true,
        verticalText: vertDefault,
        fontFamily: 'Comic Neue',
        fontSize: 20,
        lineHeight: 1.18,
        textColor: '#0F172A',
        strokeWidth: 0
      },
      {
        id: uid(),
        type: 'dialogue',
        box: [370, 678, 482, 917],
        originalText: '今夜こそ決着をつける！',
        translatedText: isJa ? '今夜こそ決着をつける！' : (isIt ? 'Stasera chiudiamo i conti!' : 'Tonight we settle this!'),
        cleanBubble: true,
        showText: true,
        verticalText: vertDefault,
        fontFamily: 'Comic Neue',
        fontSize: 19,
        lineHeight: 1.18,
        textColor: '#0F172A',
        strokeWidth: 0
      },
      {
        id: uid(),
        type: 'thought',
        box: [389, 80, 494, 315],
        originalText: 'もう迷わないはずだったのに…',
        translatedText: isJa ? 'もう迷わないはずだったのに…' : (isIt ? 'Avevo giurato di non esitare più…' : 'I swore I would never hesitate again…'),
        cleanBubble: true,
        showText: true,
        verticalText: vertDefault,
        fontFamily: 'Comic Neue',
        fontSize: 17,
        lineHeight: 1.2,
        textColor: '#334155',
        strokeWidth: 0
      },
      {
        id: uid(),
        type: 'sfx',
        box: [765, 575, 882, 872],
        originalText: 'ドン!!',
        translatedText: isJa ? 'ドン!!' : (isIt ? 'SBAM!!' : 'BOOM!!'),
        cleanBubble: false,
        showText: true,
        verticalText: false,
        fontFamily: 'Bangers',
        fontSize: 44,
        lineHeight: 1.0,
        textColor: '#FACC15',
        strokeWidth: 4
      },
      {
        id: uid(),
        type: 'dialogue',
        box: [701, 129, 807, 404],
        originalText: 'これで終わりだ!!',
        translatedText: isJa ? 'これで終わりだ!!' : (isIt ? 'È finita!!' : 'This ends now!!'),
        cleanBubble: true,
        showText: true,
        verticalText: vertDefault,
        fontFamily: 'Comic Neue',
        fontSize: 22,
        lineHeight: 1.15,
        textColor: '#0F172A',
        strokeWidth: 0
      }
    ];

    (async () => {
      try {
        if (state.batch.running) return;
        const { record } = await ingestImageSource(off, {
          name: 'demo_page_01.png',
          mimeType: 'image/png',
          isDemo: true,
          status: 'done',
          initialBoxes: demoBoxes
        });
        // Replace existing pages with demo if none or only demo loaded; otherwise append
        if (state.pages.length === 0 || (state.pages.length === 1 && state.pages[0].isDemo)) {
          state.pages.forEach((p) => { if (p.thumbUrl) URL.revokeObjectURL(p.thumbUrl); });
          state.pages = [record];
          state.activePageIndex = -1;
          await switchToPage(0, { skipSave: true, forceFit: true });
        } else {
          state.pages.push(record);
          await switchToPage(state.pages.length - 1, { forceFit: true });
        }
        showToast(t('toastDemoLoaded'), 'success');
        trackEvent('scanlate_demo_load');
      } catch (err) {
        showToast(err.message || t('errReadImageData'), 'error');
      } finally {
        resetCanvasMemory(off);
      }
    })();
  }

  // ------------------------------------------------------------------------
  // 15. Google Gemini API Integration (BYOK)
  // ------------------------------------------------------------------------
  function buildGeminiPrompt(ephemeralPrevSummary = '') {
    const dirDesc = state.readingDir === 'rtl'
      ? 'RTL (Right-to-Left, top-to-bottom within each panel, standard Japanese manga order)'
      : 'LTR (Left-to-Right, top-to-bottom within each panel, standard Western comic order)';

    const isAutoSource = !state.sourceLang || state.sourceLang === 'Auto';
    const sourceInstruction = isAutoSource
      ? `Automatically detect the original language(s) of the text on the page and translate everything into ${state.targetLang}.`
      : `Translate from ${state.sourceLang} into ${state.targetLang}.`;
    const origFieldDesc = isAutoSource
      ? `"original_text": accurate transcription in the automatically detected original language.`
      : `"original_text": accurate transcription in ${state.sourceLang}.`;

    const contextBlock = state.context.enabled
      ? [
          state.context.seriesTitle ? `Series Title: ${state.context.seriesTitle}` : '',
          state.context.toneNotes ? `Genre / Tone: ${state.context.toneNotes}` : '',
          (() => {
            const gl = state.context.glossary
              .filter((g) => g.name.trim() || g.style.trim())
              .map((g) => `- ${g.name.trim() || 'Character'}: ${g.style.trim()}`)
              .join('\n');
            return gl ? `Character Glossary:\n${gl}` : '';
          })(),
          state.context.recurringTerms ? `Recurring Terms:\n${state.context.recurringTerms}` : '',
          state.context.previousSummary ? `Previous Page Dialogue Summary (for narrative continuity):\n${state.context.previousSummary}` : ''
        ].filter(Boolean).join('\n\n')
      : (ephemeralPrevSummary ? `Previous Page Dialogue Summary (for narrative continuity):\n${ephemeralPrevSummary}` : '');

    return `You are an expert manga/comic translator, letterer, and visual OCR specialist.
Analyze this entire comic/manga page image. ${sourceInstruction}

Tasks:
1. Detect EVERY story text region on the page:
   - Include standard white speech/thought bubbles, colored narration boxes / caption frames (yellow, blue, pink, etc.), dark/black horror bubbles, speech balloons printed on yellowed, aged, or screentoned/halftone vintage paper, and sound effects (SFX).
   - CRITICAL GROUPING RULE: Always group ALL lines of text belonging to the SAME speech balloon or narration box into ONE single unified box. NEVER split multiple lines inside the same balloon into separate boxes.
   - IMPORTANT: Explicitly IGNORE corner page numbers, scanlation group logos/watermarks, credits, and website URLs at the bottom or edges of the page.
2. Order the detected items STRICTLY in reading order: ${dirDesc}.
3. For each unified region, provide:
   - "box_2d": normalized bounding box [ymin, xmin, ymax, xmax] on a 0 to 1000 integer scale enclosing ALL lines of text ink inside that balloon/caption.
   - "bubble_box": normalized bounding box [ymin, xmin, ymax, xmax] on a 0 to 1000 integer scale spanning the ENTIRE interior of the enclosing speech balloon or narration box (including open-sided bubbles touching a panel margin; if floating text without a bubble, equal to "box_2d"). For vertical Japanese/Chinese/Korean text inside a speech balloon, "bubble_box" MUST span the full horizontal width and vertical height of the speech balloon interior, NOT just the narrow vertical column of characters.
   - "type": one of "dialogue", "thought", "narration", "sfx".
   - ${origFieldDesc}
   - "translated_text": punchy, natural, idiomatic comic-book translation in ${state.targetLang} calibrated to fit cleanly inside the speech balloon without verbose filler.
4. Provide "page_summary": a concise 2-3 sentence summary in English (or ${state.targetLang}) of what happened and what was said on this page so it can serve as memory for the next page.

${contextBlock ? `--- SERIES CONTEXT & CONTINUITY ---\n${contextBlock}\n-----------------------------------` : ''}

Return ONLY valid JSON matching this exact structure:
{
  "items": [
    {
      "box_2d": [ymin, xmin, ymax, xmax],
      "bubble_box": [ymin, xmin, ymax, xmax],
      "type": "dialogue",
      "original_text": "...",
      "translated_text": "..."
    }
  ],
  "page_summary": "..."
}`;
  }

  function parseGeminiJson(rawText) {
    const cleaned = String(rawText || '').trim();
    try {
      return JSON.parse(cleaned);
    } catch {
      // continue
    }
    const fenceMatch = cleaned.match(/```(?:json)?\s*([\s\S]*?)```/i);
    if (fenceMatch && fenceMatch[1]) {
      try {
        return JSON.parse(fenceMatch[1].trim());
      } catch {
        // continue
      }
    }
    const firstBrace = cleaned.indexOf('{');
    const lastBrace = cleaned.lastIndexOf('}');
    if (firstBrace !== -1 && lastBrace > firstBrace) {
      try {
        return JSON.parse(cleaned.slice(firstBrace, lastBrace + 1));
      } catch {
        // continue
      }
    }
    return null;
  }

  async function callGeminiApi(payload, modelId, externalSignal = null) {
    const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(modelId)}:generateContent`;
    const timeoutMs = 90000;
    const controller = typeof AbortController === 'function' ? new AbortController() : null;
    let isTimeout = false;
    let isUserAbort = false;

    const onExternalAbort = () => {
      isUserAbort = true;
      if (controller) controller.abort();
    };

    if (externalSignal) {
      if (externalSignal.aborted) {
        const cancelErr = new Error('Cancelled');
        cancelErr.isBatchCancelled = true;
        throw cancelErr;
      }
      externalSignal.addEventListener('abort', onExternalAbort, { once: true });
    }

    const timeoutId = controller ? setTimeout(() => {
      isTimeout = true;
      controller.abort();
    }, timeoutMs) : null;

    let res;
    try {
      res = await fetch(endpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-goog-api-key': state.apiKey.trim()
        },
        body: JSON.stringify(payload),
        signal: controller ? controller.signal : undefined
      });
    } catch (err) {
      if (err && err.name === 'AbortError') {
        if (isUserAbort) {
          const cancelErr = new Error('Cancelled');
          cancelErr.isBatchCancelled = true;
          throw cancelErr;
        }
        if (isTimeout) {
          throw new Error(t('errTimeout', { sec: Math.round(timeoutMs / 1000) }));
        }
      }
      throw new Error(t('errNetwork'));
    } finally {
      if (timeoutId !== null) clearTimeout(timeoutId);
      if (externalSignal) {
        externalSignal.removeEventListener('abort', onExternalAbort);
      }
    }

    if (!res.ok) {
      let errMsg = '';
      try {
        const errBody = await res.json();
        errMsg = errBody?.error?.message || '';
      } catch {
        // ignore
      }
      if (res.status === 400 || res.status === 401 || res.status === 403) {
        if (/API key|permission|unauthorized|invalid/i.test(errMsg) || res.status !== 400) {
          throw new Error(t('errInvalidKey', { code: res.status }));
        }
      }
      if (res.status === 429) {
        const rateErr = new Error(t('errRateLimit'));
        rateErr.httpStatus = 429;
        throw rateErr;
      }
      if (res.status === 404) {
        throw new Error(t('errModelNotFound', { model: modelId }));
      }
      throw new Error(errMsg || `HTTP ${res.status}`);
    }

    return res.json();
  }

  async function fetchAvailableModels() {
    const tempKey = dom.inputApiKey.value.trim() || state.apiKey.trim();
    if (!tempKey) {
      dom.modelFetchStatus.hidden = false;
      dom.modelFetchStatus.className = 'field-note err';
      dom.modelFetchStatus.textContent = t('toastNoApiKey');
      return;
    }

    dom.btnRefreshModels.disabled = true;
    dom.modelFetchStatus.hidden = false;
    dom.modelFetchStatus.className = 'field-note';
    dom.modelFetchStatus.textContent = t('toastTestingApi');

    try {
      const res = await fetch('https://generativelanguage.googleapis.com/v1beta/models', {
        headers: { 'x-goog-api-key': tempKey }
      });
      if (!res.ok) {
        if (res.status === 400 || res.status === 401 || res.status === 403) {
          throw new Error(t('errInvalidKey', { code: res.status }));
        }
        if (res.status === 429) {
          throw new Error(t('errRateLimit'));
        }
        throw new Error(`HTTP ${res.status}`);
      }
      const data = await res.json();
      const models = Array.isArray(data.models) ? data.models : [];
      const filtered = models
        .filter((m) => {
          const methods = Array.isArray(m.supportedGenerationMethods) ? m.supportedGenerationMethods : [];
          const id = String(m.name || '').replace(/^models\//, '').toLowerCase();
          return (
            methods.includes('generateContent') &&
            id.includes('gemini') &&
            !/(embedding|imagen|veo|tts)/i.test(id)
          );
        })
        .map((m) => String(m.name || '').replace(/^models\//, ''))
        .sort();

      state.fetchedModels = filtered;
      safeStorageSet(STORAGE_KEYS.FETCHED_MODELS, JSON.stringify(filtered));
      renderFetchedModelsGroup();

      const hasCurrent = Array.from(dom.selectModel.options).some((opt) => opt.value === state.model);
      if (hasCurrent) {
        dom.selectModel.value = state.model;
        dom.customModelGroup.hidden = state.model !== 'custom';
      }

      dom.modelFetchStatus.className = 'field-note ok';
      dom.modelFetchStatus.textContent = t('modelsLoadedMsg', { n: filtered.length });
    } catch (err) {
      dom.modelFetchStatus.className = 'field-note err';
      dom.modelFetchStatus.textContent = err.message || t('errNetwork');
    } finally {
      dom.btnRefreshModels.disabled = false;
    }
  }

  async function testApiKey() {
    const tempKey = dom.inputApiKey.value.trim();
    const selectedModel = dom.selectModel.value === 'custom'
      ? (dom.inputCustomModel.value.trim() || DEFAULT_MODEL_ID)
      : dom.selectModel.value;

    if (!tempKey) {
      dom.apiTestStatus.className = 'api-test-status err';
      dom.apiTestStatus.textContent = t('toastNoApiKey');
      return;
    }

    dom.btnTestApi.disabled = true;
    dom.apiTestStatus.className = 'api-test-status';
    dom.apiTestStatus.textContent = t('toastTestingApi');

    const prevKey = state.apiKey;
    state.apiKey = tempKey;
    try {
      await callGeminiApi({
        contents: [{ parts: [{ text: 'Reply with OK' }] }],
        generationConfig: { maxOutputTokens: 8 }
      }, selectedModel);
      dom.apiTestStatus.className = 'api-test-status ok';
      dom.apiTestStatus.textContent = t('toastApiTestOk');
    } catch (err) {
      dom.apiTestStatus.className = 'api-test-status err';
      dom.apiTestStatus.textContent = err.message;
    } finally {
      state.apiKey = prevKey;
      dom.btnTestApi.disabled = false;
    }
  }

  function buildGeminiPayload(base64Data, mimeType, modelId, ephemeralPrevSummary = '') {
    const isHelium = modelId.toLowerCase() === 'gemini-helium';
    const generationConfig = {
      responseMimeType: 'application/json',
      responseSchema: {
        type: 'OBJECT',
        properties: {
          items: {
            type: 'ARRAY',
            items: {
              type: 'OBJECT',
              properties: {
                box_2d: {
                  type: 'ARRAY',
                  items: { type: 'INTEGER' }
                },
                bubble_box: {
                  type: 'ARRAY',
                  items: { type: 'INTEGER' }
                },
                type: {
                  type: 'STRING',
                  enum: ['dialogue', 'thought', 'narration', 'sfx']
                },
                original_text: { type: 'STRING' },
                translated_text: { type: 'STRING' }
              },
              required: ['box_2d', 'bubble_box', 'type', 'original_text', 'translated_text']
            }
          },
          page_summary: { type: 'STRING' }
        },
        required: ['items', 'page_summary']
      }
    };

    if (isHelium) {
      generationConfig.maxOutputTokens = 16384;
    } else {
      generationConfig.temperature = 0.2;
    }

    return {
      contents: [
        {
          parts: [
            { text: buildGeminiPrompt(ephemeralPrevSummary) },
            {
              inlineData: {
                mimeType: mimeType || 'image/png',
                data: base64Data
              }
            }
          ]
        }
      ],
      generationConfig
    };
  }

  function buildBoxesFromGeminiItems(items, rawData, imgW, imgH, imgKey) {
    const baseFontSize = Math.max(16, Math.round(imgW * 0.022));
    const explicitVerticalSource = ['Japanese', 'Chinese', 'Korean'].includes(state.sourceLang);
    const vertTargetDefault = isDefaultVerticalTarget();

    return items.map((rawItem) => {
      const b = Array.isArray(rawItem.box_2d) && rawItem.box_2d.length === 4
        ? rawItem.box_2d.map((n) => clamp(Math.round(Number(n) || 0), 0, 1000))
        : [100, 100, 220, 300];
      const ymin = Math.min(b[0], b[2]);
      const ymax = Math.max(b[0] + 20, b[2]);
      const xmin = Math.min(b[1], b[3]);
      const xmax = Math.max(b[1] + 20, b[3]);

      const type = ['dialogue', 'thought', 'narration', 'sfx'].includes(rawItem.type)
        ? rawItem.type
        : 'dialogue';

      const origStr = String(rawItem.original_text || '');
      const isVerticalSource = explicitVerticalSource || hasCjkNoSpace(origStr) || hasKorean(origStr);

      let textBox = [clamp(ymin, 0, 980), clamp(xmin, 0, 980), clamp(ymax, 20, 1000), clamp(xmax, 20, 1000)];
      let insetBubbleBox = null;

      if (Array.isArray(rawItem.bubble_box) && rawItem.bubble_box.length === 4) {
        const bb = rawItem.bubble_box.map((n) => clamp(Math.round(Number(n) || 0), 0, 1000));
        const bYmin = Math.min(bb[0], bb[2]);
        const bYmax = Math.max(bb[0] + 20, bb[2]);
        const bXmin = Math.min(bb[1], bb[3]);
        const bXmax = Math.max(bb[1] + 20, bb[3]);
        const padX = Math.round((bXmax - bXmin) * 0.05);
        const padY = Math.round((bYmax - bYmin) * 0.05);
        insetBubbleBox = [
          clamp(bYmin + padY, 0, 980),
          clamp(bXmin + padX, 0, 980),
          clamp(bYmax - padY, 20, 1000),
          clamp(bXmax - padX, 20, 1000)
        ];
      }

      let boxCoords = [...textBox];
      let cachedMask = null;

      const seedBox = insetBubbleBox
        ? [
            Math.min(textBox[0], insetBubbleBox[0]),
            Math.min(textBox[1], insetBubbleBox[1]),
            Math.max(textBox[2], insetBubbleBox[2]),
            Math.max(textBox[3], insetBubbleBox[3])
          ]
        : textBox;

      const bgInfo = analyzeBoxBackground(seedBox, rawData, imgW, imgH);

      if (type === 'dialogue' || type === 'thought' || type === 'narration') {
        const detected = detectBubbleInterior(seedBox, bgInfo, rawData, imgW, imgH);
        if (detected) {
          cachedMask = detected;
          if (detected.safeNormBox) {
            boxCoords = detected.safeNormBox;
          }
        }

        if (insetBubbleBox && (insetBubbleBox[3] - insetBubbleBox[1] > boxCoords[3] - boxCoords[1])) {
          boxCoords = [
            Math.min(boxCoords[0], insetBubbleBox[0]),
            insetBubbleBox[1],
            Math.max(boxCoords[2], insetBubbleBox[2]),
            insetBubbleBox[3]
          ];
        }

        if (isVerticalSource) {
          const pxW = ((boxCoords[3] - boxCoords[1]) / 1000) * imgW;
          const pxH = ((boxCoords[2] - boxCoords[0]) / 1000) * imgH;
          if (pxH > pxW * 1.45) {
            const targetPxW = Math.min(pxH * 0.72, imgW * 0.22);
            const targetNormW = Math.round((targetPxW / imgW) * 1000);
            const centerNormX = Math.round((boxCoords[1] + boxCoords[3]) / 2);
            const newXmin = clamp(Math.round(centerNormX - targetNormW / 2), 8, 980);
            const newXmax = clamp(Math.round(centerNormX + targetNormW / 2), 20, 992);
            if (newXmax - newXmin > boxCoords[3] - boxCoords[1]) {
              boxCoords = [boxCoords[0], newXmin, boxCoords[2], newXmax];
            }
          }
        }
      }

      const finalBg = analyzeBoxBackground(boxCoords, rawData, imgW, imgH);
      const isDarkBubble = finalBg.isDark;
      const isSfx = type === 'sfx';

      const resolvedTextColor = isDarkBubble
        ? '#FFFFFF'
        : (isSfx ? '#0F172A' : state.globalStyle.textColor);
      const resolvedStroke = isDarkBubble
        ? Math.max(2, isSfx ? 4 : state.globalStyle.strokeWidth)
        : (isSfx ? 4 : state.globalStyle.strokeWidth);

      const boxObj = createDefaultBox({
        type,
        box: boxCoords,
        originalText: origStr,
        translatedText: String(rawItem.translated_text || ''),
        cleanBubble: !isSfx,
        showText: true,
        autoFit: true,
        verticalText: !isSfx && vertTargetDefault,
        fontFamily: isSfx ? 'Bangers' : (type === 'narration' ? 'Noto Sans' : state.globalStyle.fontFamily),
        fontSize: isSfx ? Math.round(baseFontSize * 1.65) : baseFontSize,
        lineHeight: state.globalStyle.lineHeight,
        textColor: resolvedTextColor,
        strokeWidth: resolvedStroke
      });

      boxObj._cachedBg = finalBg;
      boxObj._bgKey = `${imgKey}_${boxCoords.join(',')}`;
      if (cachedMask) {
        boxObj._cachedMask = cachedMask;
        boxObj._maskKey = `${imgKey}_${boxCoords.join(',')}`;
      }
      return boxObj;
    });
  }

  function abortableSleep(ms, signal) {
    return new Promise((resolve) => {
      if (signal && signal.aborted) {
        resolve();
        return;
      }
      const timer = setTimeout(() => {
        if (signal) signal.removeEventListener('abort', onAbort);
        resolve();
      }, ms);
      const onAbort = () => {
        clearTimeout(timer);
        resolve();
      };
      if (signal) signal.addEventListener('abort', onAbort, { once: true });
    });
  }

  async function extractRawPixelBufferFromBlob(blob) {
    const decoded = await decodeImageFromBlob(blob);
    const c = document.createElement('canvas');
    try {
      c.width = decoded.width;
      c.height = decoded.height;
      const g = c.getContext('2d', { willReadFrequently: true });
      g.drawImage(decoded.source, 0, 0, decoded.width, decoded.height);
      const rawData = g.getImageData(0, 0, decoded.width, decoded.height).data;
      return { rawData, width: decoded.width, height: decoded.height };
    } finally {
      resetCanvasMemory(c);
      releaseDecodedImage(decoded);
    }
  }

  async function translatePageWithAI() {
    if (state.batch.running) return;
    const activePage = getActivePage();
    if (!state.image || !activePage) {
      showToast(t('toastNoImage'), 'warning');
      return;
    }
    if (!state.apiKey || !state.apiKey.trim()) {
      showToast(t('toastNoApiKey'), 'warning');
      openApiModal();
      return;
    }

    const modelId = getActiveModel();
    const targetPageId = activePage.id;
    let base64Data = '';
    try {
      const dataUrl = await blobToDataUrl(activePage.sourceBlob);
      base64Data = dataUrl.split(',')[1] || '';
    } catch {
      showToast(t('errReadImageData'), 'error');
      return;
    }
    if (!base64Data) {
      showToast(t('errReadImageData'), 'error');
      return;
    }

    const prevStatus = activePage.status;
    activePage.status = 'translating';
    activePage.errorMessage = '';
    renderPageStrip();
    renderThumbDrawer();

    dom.aiLoadingTitle.textContent = t('aiLoadingTitle');
    dom.aiLoadingSub.textContent = t('aiLoadingSub');
    dom.batchProgressTrack.hidden = true;
    dom.btnBatchCancel.hidden = true;
    dom.aiLoadingOverlay.hidden = false;
    dom.btnTranslateAI.disabled = true;

    try {
      const payload = buildGeminiPayload(base64Data, activePage.mimeType, modelId);
      base64Data = ''; // Release promptly
      const data = await callGeminiApi(payload, modelId);
      const finishReason = data?.candidates?.[0]?.finishReason;
      const rawText = data?.candidates?.[0]?.content?.parts?.[0]?.text || '';
      const parsed = parseGeminiJson(rawText);

      if (!parsed || !Array.isArray(parsed.items)) {
        if (finishReason && finishReason !== 'STOP') {
          throw new Error(t('errFinishReason', { reason: finishReason }));
        }
        throw new Error(t('errBadJson'));
      }

      const pageNow = state.pages.find((p) => p.id === targetPageId);
      if (!pageNow) return;

      const imgKey = `${pageNow.id}_${state.imageWidth}x${state.imageHeight}`;
      const newBoxes = buildBoxesFromGeminiItems(parsed.items, state.rawImageData, state.imageWidth, state.imageHeight, imgKey);

      if (getActivePage()?.id === targetPageId) {
        pushHistory();
        state.boxes = newBoxes;
        state.selectedId = state.boxes[0]?.id || null;
        renderCanvas();
        renderOverlay();
        renderCards();
      } else {
        pageNow.boxes = cloneBoxes(newBoxes);
        pageNow.selectedId = newBoxes[0]?.id || null;
      }

      pageNow.status = 'done';
      pageNow.errorMessage = '';

      if (parsed.page_summary && String(parsed.page_summary).trim()) {
        const sum = String(parsed.page_summary).trim();
        pageNow.summary = sum;
        if (state.context.enabled) {
          state.context.previousSummary = sum;
          dom.ctxPrevSummary.value = state.context.previousSummary;
          persistContext();
        }
      }

      updateToolbarButtons();
      renderPageStrip();
      renderThumbDrawer();
      showToast(t('toastAiDone', { n: newBoxes.length }), 'success');
      trackEvent('scanlate_ai_translate', { targetLang: state.targetLang });
    } catch (err) {
      const pageNow = state.pages.find((p) => p.id === targetPageId);
      if (pageNow) {
        pageNow.status = prevStatus === 'done' ? 'done' : 'error';
        pageNow.errorMessage = err.message || t('errNetwork');
      }
      renderPageStrip();
      renderThumbDrawer();
      showToast(err.message || t('errNetwork'), 'error', 6500);
    } finally {
      dom.aiLoadingOverlay.hidden = true;
      updateToolbarButtons();
    }
  }

  function requestCancelBatch() {
    if (!state.batch.running) return;
    state.batch.cancelRequested = true;
    if (state.batch.abortController) {
      try {
        state.batch.abortController.abort();
      } catch {
        // Ignore
      }
    }
  }

  async function runBatchTranslation(options = {}) {
    if (state.batch.running) return;
    if (!state.pages.length) {
      showToast(t('toastNoImage'), 'warning');
      return;
    }
    if (!state.apiKey || !state.apiKey.trim()) {
      showToast(t('toastNoApiKey'), 'warning');
      openApiModal();
      return;
    }

    syncActivePageState();

    // Queue by stable page.id; skip already-done pages
    const retryOnly = Boolean(options.retryOnlyErrors);
    const queueIds = state.pages
      .filter((p) => retryOnly ? p.status === 'error' : (p.status === 'pending' || p.status === 'error'))
      .map((p) => p.id);

    if (!queueIds.length) return;

    const modelId = getActiveModel();
    const controller = typeof AbortController === 'function' ? new AbortController() : null;

    state.batch.running = true;
    state.batch._ephemeralSummary = '';
    state.batch.cancelRequested = false;
    state.batch.abortController = controller;
    state.batch.currentPageId = null;
    state.batch.done = 0;
    state.batch.total = queueIds.length;

    dom.batchProgressTrack.hidden = false;
    dom.batchProgressBar.style.width = '0%';
    dom.btnBatchCancel.hidden = false;
    dom.aiLoadingOverlay.hidden = false;
    updateToolbarButtons();
    renderPageStrip();
    renderThumbDrawer();

    let hitRateLimit = false;
    let cancelled = false;

    try {
      for (let i = 0; i < queueIds.length; i++) {
        if (state.batch.cancelRequested) {
          cancelled = true;
          break;
        }

        const pageId = queueIds[i];
        const page = state.pages.find((p) => p.id === pageId);
        if (!page) continue; // Removed safely before processing
        if (page.status === 'done') continue;

        const prevStatus = page.status;
        const prevBoxesSnapshot = cloneBoxes(page.boxes);
        const prevSelectedSnapshot = page.selectedId;

        state.batch.currentPageId = pageId;
        page.status = 'translating';
        page.errorMessage = '';

        dom.aiLoadingTitle.textContent = t('batchProgressTitle', { cur: i + 1, total: queueIds.length });
        dom.aiLoadingSub.textContent = page.name;
        dom.batchProgressBar.style.width = `${Math.round((i / queueIds.length) * 100)}%`;
        renderPageStrip();
        renderThumbDrawer();

        try {
          const dataUrl = await blobToDataUrl(page.sourceBlob);
          const base64Data = dataUrl.split(',')[1] || '';
          if (!base64Data) throw new Error(t('errReadImageData'));

          if (state.batch.cancelRequested) {
            page.status = prevStatus;
            page.boxes = prevBoxesSnapshot;
            page.selectedId = prevSelectedSnapshot;
            cancelled = true;
            break;
          }

          const payload = buildGeminiPayload(base64Data, page.mimeType, modelId, state.batch._ephemeralSummary || '');
          const data = await callGeminiApi(payload, modelId, controller ? controller.signal : null);

          const finishReason = data?.candidates?.[0]?.finishReason;
          const rawText = data?.candidates?.[0]?.content?.parts?.[0]?.text || '';
          const parsed = parseGeminiJson(rawText);

          if (!parsed || !Array.isArray(parsed.items)) {
            if (finishReason && finishReason !== 'STOP') {
              throw new Error(t('errFinishReason', { reason: finishReason }));
            }
            throw new Error(t('errBadJson'));
          }

          // Re-verify page still exists after async API call
          const committedPage = state.pages.find((p) => p.id === pageId);
          if (!committedPage) continue;

          let newBoxes;
          const isActive = getActivePage()?.id === pageId;
          const imgKey = `${committedPage.id}_${committedPage.width}x${committedPage.height}`;
          if (isActive && state.rawImageData) {
            newBoxes = buildBoxesFromGeminiItems(parsed.items, state.rawImageData, state.imageWidth, state.imageHeight, imgKey);
          } else {
            const { rawData, width, height } = await extractRawPixelBufferFromBlob(committedPage.sourceBlob);
            committedPage.width = width;
            committedPage.height = height;
            const built = buildBoxesFromGeminiItems(parsed.items, rawData, width, height, `${committedPage.id}_${width}x${height}`);
            newBoxes = cloneBoxes(built);
          }

          if (isActive) {
            state.boxes = newBoxes;
            state.selectedId = newBoxes[0]?.id || null;
            committedPage.boxes = cloneBoxes(newBoxes);
            committedPage.selectedId = state.selectedId;
            renderCanvas();
            renderOverlay();
            renderCards();
          } else {
            committedPage.boxes = cloneBoxes(newBoxes);
            committedPage.selectedId = newBoxes[0]?.id || null;
          }

          committedPage.status = 'done';
          committedPage.errorMessage = '';
          state.batch.done++;

          if (parsed.page_summary && String(parsed.page_summary).trim()) {
            const sum = String(parsed.page_summary).trim();
            committedPage.summary = sum;
            state.batch._ephemeralSummary = sum;
            if (state.context.enabled) {
              state.context.previousSummary = sum;
              dom.ctxPrevSummary.value = sum;
              persistContext();
            }
          }

          dom.batchProgressBar.style.width = `${Math.round(((i + 1) / queueIds.length) * 100)}%`;
          renderPageStrip();
          renderThumbDrawer();

          // Abortable inter-request delay to minimize HTTP 429
          if (i < queueIds.length - 1 && !state.batch.cancelRequested) {
            await abortableSleep(state.batch.delayMs, controller ? controller.signal : null);
          }
        } catch (err) {
          const pageNow = state.pages.find((p) => p.id === pageId);
          if (err && err.isBatchCancelled) {
            if (pageNow) {
              pageNow.status = prevStatus;
              pageNow.boxes = prevBoxesSnapshot;
              pageNow.selectedId = prevSelectedSnapshot;
            }
            cancelled = true;
            break;
          }
          if (pageNow) {
            pageNow.status = 'error';
            pageNow.errorMessage = err.message || t('errNetwork');
          }
          renderPageStrip();
          renderThumbDrawer();
          if (err && err.httpStatus === 429) {
            hitRateLimit = true;
            break;
          }
        }
      }
    } finally {
      state.batch.running = false;
      state.batch.cancelRequested = false;
      state.batch.abortController = null;
      state.batch.currentPageId = null;

      dom.aiLoadingOverlay.hidden = true;
      dom.batchProgressTrack.hidden = true;
      dom.btnBatchCancel.hidden = true;
      updateToolbarButtons();
      renderPageStrip();
      renderThumbDrawer();
    }

    if (hitRateLimit) {
      showToast(t('toastBatchRateLimit'), 'error', 7000);
    } else if (cancelled) {
      showToast(t('toastBatchCancelled', { done: state.batch.done, total: state.batch.total }), 'warning', 5000);
    } else {
      showToast(t('toastBatchDone', { done: state.batch.done, total: state.batch.total }), state.batch.done === state.batch.total ? 'success' : 'warning', 5500);
      if (state.batch.done > 0) {
        trackEvent('scanlate_ai_batch', { pageCount: state.batch.done });
      }
    }
  }

  // ------------------------------------------------------------------------
  // 16. Export Final Page (PNG / JPG) & Zero-Dependency STORE ZIP Writer
  // ------------------------------------------------------------------------
  const CRC32_TABLE = (() => {
    const table = new Uint32Array(256);
    for (let i = 0; i < 256; i++) {
      let c = i;
      for (let k = 0; k < 8; k++) {
        c = (c & 1) ? (0xEDB88320 ^ (c >>> 1)) : (c >>> 1);
      }
      table[i] = c >>> 0;
    }
    return table;
  })();

  function computeCrc32(bytes) {
    let crc = 0xFFFFFFFF;
    for (let i = 0; i < bytes.length; i++) {
      crc = CRC32_TABLE[(crc ^ bytes[i]) & 0xFF] ^ (crc >>> 8);
    }
    return (crc ^ 0xFFFFFFFF) >>> 0;
  }

  function sanitizeZipFileName(name, ext, index, padLen, usedSet) {
    const rawBase = String(name || 'page')
      .replace(/\.[^.]+$/, '')
      .replace(/[\\/:*?"<>|\x00-\x1f]+/g, '_')
      .replace(/^\.+/, '')
      .trim() || 'page';
    const prefix = String(index + 1).padStart(padLen, '0');
    let candidate = `${prefix}_${rawBase}.${ext}`;
    let counter = 2;
    while (usedSet.has(candidate.toLowerCase())) {
      candidate = `${prefix}_${rawBase}_${counter}.${ext}`;
      counter++;
    }
    usedSet.add(candidate.toLowerCase());
    return candidate;
  }

  /**
   * Builds a STORE (method 0) ZIP archive from chunk arrays directly into a Blob
   * with UTF-8 general-purpose bit flag (0x0800) in both Local & Central headers.
   */
  function createStoreZipBlob(entries) {
    const encoder = new TextEncoder();
    const parts = [];
    const centralDir = [];
    let offset = 0;

    const now = new Date();
    const dosTime = ((now.getHours() & 0x1F) << 11) | ((now.getMinutes() & 0x3F) << 5) | ((now.getSeconds() >> 1) & 0x1F);
    const dosDate = (((Math.max(1980, now.getFullYear()) - 1980) & 0x7F) << 9) | (((now.getMonth() + 1) & 0x0F) << 5) | (now.getDate() & 0x1F);

    for (const entry of entries) {
      const nameBytes = encoder.encode(entry.name);
      const dataBytes = entry.bytes;
      const size = dataBytes.byteLength;
      const crc = computeCrc32(dataBytes);

      // Local File Header (30 bytes + name)
      const localHeader = new Uint8Array(30 + nameBytes.length);
      const lv = new DataView(localHeader.buffer);
      lv.setUint32(0, 0x04034B50, true); // signature
      lv.setUint16(4, 20, true);         // version needed
      lv.setUint16(6, 0x0800, true);     // UTF-8 filename flag
      lv.setUint16(8, 0, true);          // method: STORE
      lv.setUint16(10, dosTime, true);
      lv.setUint16(12, dosDate, true);
      lv.setUint32(14, crc, true);
      lv.setUint32(18, size, true);      // compressed size
      lv.setUint32(22, size, true);      // uncompressed size
      lv.setUint16(26, nameBytes.length, true);
      lv.setUint16(28, 0, true);         // extra length
      localHeader.set(nameBytes, 30);

      parts.push(localHeader, dataBytes);

      // Central Directory Header (46 bytes + name)
      const cdHeader = new Uint8Array(46 + nameBytes.length);
      const cv = new DataView(cdHeader.buffer);
      cv.setUint32(0, 0x02014B50, true); // signature
      cv.setUint16(4, 20, true);         // version made by
      cv.setUint16(6, 20, true);         // version needed
      cv.setUint16(8, 0x0800, true);     // UTF-8 filename flag
      cv.setUint16(10, 0, true);         // method: STORE
      cv.setUint16(12, dosTime, true);
      cv.setUint16(14, dosDate, true);
      cv.setUint32(16, crc, true);
      cv.setUint32(20, size, true);
      cv.setUint32(24, size, true);
      cv.setUint16(28, nameBytes.length, true);
      cv.setUint16(30, 0, true);         // extra
      cv.setUint16(32, 0, true);         // comment
      cv.setUint16(34, 0, true);         // disk
      cv.setUint16(36, 0, true);         // internal attrs
      cv.setUint32(38, 0, true);         // external attrs
      cv.setUint32(42, offset, true);    // local header offset
      cdHeader.set(nameBytes, 46);
      centralDir.push(cdHeader);

      offset += localHeader.byteLength + size;
    }

    let cdSize = 0;
    for (const cd of centralDir) {
      parts.push(cd);
      cdSize += cd.byteLength;
    }

    // End of Central Directory (22 bytes)
    const eocd = new Uint8Array(22);
    const ev = new DataView(eocd.buffer);
    ev.setUint32(0, 0x06054B50, true);
    ev.setUint16(4, 0, true);
    ev.setUint16(6, 0, true);
    ev.setUint16(8, entries.length, true);
    ev.setUint16(10, entries.length, true);
    ev.setUint32(12, cdSize, true);
    ev.setUint32(16, offset, true);
    ev.setUint16(20, 0, true);
    parts.push(eocd);

    return new Blob(parts, { type: 'application/zip' });
  }

  async function renderPageToBlob(page, format) {
    const isJpg = format === 'jpg';
    const mime = isJpg ? 'image/jpeg' : 'image/png';
    const quality = isJpg ? 0.92 : undefined;

    if (getActivePage()?.id === page.id && state.image) {
      renderCanvas();
      return canvasToBlobAsync(dom.pageCanvas, mime, quality);
    }

    const decoded = await decodeImageFromBlob(page.sourceBlob);
    const tempCanvas = document.createElement('canvas');
    try {
      const w = decoded.width;
      const h = decoded.height;
      tempCanvas.width = w;
      tempCanvas.height = h;
      const tempCtx = tempCanvas.getContext('2d', { willReadFrequently: true });
      tempCtx.drawImage(decoded.source, 0, 0, w, h);
      const rawData = tempCtx.getImageData(0, 0, w, h).data;
      const boxesCopy = cloneBoxes(page.boxes);
      renderPageToContext(tempCtx, decoded.source, rawData, w, h, boxesCopy, `${page.id}_${w}x${h}`);
      return await canvasToBlobAsync(tempCanvas, mime, quality);
    } finally {
      resetCanvasMemory(tempCanvas);
      releaseDecodedImage(decoded);
    }
  }

  async function exportAllPagesZip(format) {
    if (!state.pages.length) {
      showToast(t('toastNoImage'), 'warning');
      return;
    }
    syncActivePageState();

    const ext = format === 'jpg' ? 'jpg' : 'png';
    const padLen = Math.max(2, String(state.pages.length).length);
    const usedNames = new Set();
    const entries = [];

    dom.aiLoadingTitle.textContent = t('zipProgressMsg', { cur: 0, total: state.pages.length });
    dom.aiLoadingSub.textContent = '';
    dom.batchProgressTrack.hidden = false;
    dom.batchProgressBar.style.width = '0%';
    dom.btnBatchCancel.hidden = true;
    dom.aiLoadingOverlay.hidden = false;

    try {
      if (document.fonts && document.fonts.ready) {
        await document.fonts.ready;
      }

      for (let i = 0; i < state.pages.length; i++) {
        const page = state.pages[i];
        dom.aiLoadingTitle.textContent = t('zipProgressMsg', { cur: i + 1, total: state.pages.length });
        dom.aiLoadingSub.textContent = page.name;
        dom.batchProgressBar.style.width = `${Math.round(((i + 1) / state.pages.length) * 100)}%`;

        const blob = await renderPageToBlob(page, format);
        if (!blob) throw new Error(t('errReadImageData'));
        const bytes = new Uint8Array(await blob.arrayBuffer());
        const fileName = sanitizeZipFileName(page.name, ext, i, padLen, usedNames);
        entries.push({ name: fileName, bytes });
      }

      const zipBlob = createStoreZipBlob(entries);
      const url = URL.createObjectURL(zipBlob);
      const a = document.createElement('a');
      a.href = url;
      const slug = (state.context.seriesTitle || 'scanlate-studio-pages')
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '_')
        .replace(/^_+|_+$/g, '') || 'scanlate-studio-pages';
      a.download = `${slug}_${ext}.zip`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(() => URL.revokeObjectURL(url), 1500);
      showToast(t('toastZipExported', { n: entries.length, fmt: ext.toUpperCase() }), 'success');
      trackEvent('scanlate_export', { format: `zip-${ext}` });
    } catch (err) {
      showToast(err.message || t('errReadImageData'), 'error');
    } finally {
      dom.aiLoadingOverlay.hidden = true;
      dom.batchProgressTrack.hidden = true;
    }
  }

  function exportFinalPage(format) {
    if (format === 'zip-png') {
      exportAllPagesZip('png');
      return;
    }
    if (format === 'zip-jpg') {
      exportAllPagesZip('jpg');
      return;
    }
    if (!state.image) {
      showToast(t('toastNoImage'), 'warning');
      return;
    }
    renderCanvas();

    const isJpg = format === 'jpg';
    const mime = isJpg ? 'image/jpeg' : 'image/png';
    const ext = isJpg ? 'jpg' : 'png';
    const baseName = (!state.imageName || state.isDemo)
      ? 'scanlate-studio-page'
      : state.imageName.replace(/\.[^.]+$/, '');
    const quality = isJpg ? 0.92 : undefined;
    dom.pageCanvas.toBlob((blob) => {
      if (!blob) {
        showToast(t('errReadImageData'), 'error');
        return;
      }
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `${baseName}.${ext}`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(() => URL.revokeObjectURL(url), 1000);
      showToast(t('toastExported', { fmt: ext.toUpperCase() }), 'success');
      trackEvent('scanlate_export', { format: ext });
    }, mime, quality);
  }

  // ------------------------------------------------------------------------
  // 17. Modal Management
  // ------------------------------------------------------------------------
  function openApiModal() {
    dom.inputApiKey.value = state.apiKey;
    dom.inputApiKey.type = 'password';
    dom.btnToggleKeyVis.textContent = t('showBtn');

    renderFetchedModelsGroup();
    const availableValues = Array.from(dom.selectModel.options).map((opt) => opt.value);
    if (availableValues.includes(state.model) && state.model !== 'custom') {
      dom.selectModel.value = state.model;
      dom.customModelGroup.hidden = true;
    } else if (state.model === 'custom' || state.customModel) {
      dom.selectModel.value = 'custom';
      dom.customModelGroup.hidden = false;
    } else {
      dom.selectModel.value = DEFAULT_MODEL_ID;
      dom.customModelGroup.hidden = true;
    }
    dom.inputCustomModel.value = state.customModel;
    dom.apiTestStatus.textContent = '';
    dom.modelFetchStatus.hidden = true;
    dom.apiModal.hidden = false;
    dom.inputApiKey.focus();
  }

  function closeApiModal() {
    dom.apiModal.hidden = true;
    if (dom.btnApiSettings && typeof dom.btnApiSettings.focus === 'function') {
      dom.btnApiSettings.focus();
    }
  }

  // ------------------------------------------------------------------------
  // 17b. Camera Capture, Perspective Crop & Lightweight Scanner Filters
  // ------------------------------------------------------------------------
  const SCAN_PREVIEW_MAX_EDGE = 1280;
  const scanState = {
    open: false,
    mode: 'new', // 'new' | 'replace'
    decoded: null,
    fileName: 'scan.jpg',
    mimeType: 'image/jpeg',
    srcWidth: 0,
    srcHeight: 0,
    rotationSteps: 0, // 0, 1 (+90 CW), 2 (180), 3 (-90 CCW)
    previewWidth: 0,
    previewHeight: 0,
    basePreviewData: null,
    corners: [
      { x: 0, y: 0 },
      { x: 1, y: 0 },
      { x: 1, y: 1 },
      { x: 0, y: 1 }
    ],
    filter: 'original',
    strength: 65,
    dragCorner: -1,
    dragOffsetX: 0,
    dragOffsetY: 0,
    activePointerId: null,
    rafId: 0,
    busy: false,
    lastFocusEl: null
  };

  function defaultScanCorners() {
    return [
      { x: 0, y: 0 },
      { x: 1, y: 0 },
      { x: 1, y: 1 },
      { x: 0, y: 1 }
    ];
  }

  function resetScanFilterUI() {
    scanState.filter = 'original';
    scanState.strength = 65;
    if (dom.scanStrength) dom.scanStrength.value = '65';
    if (dom.scanStrengthVal) dom.scanStrengthVal.textContent = '65%';
    if (dom.scanFilterToggle) {
      dom.scanFilterToggle.querySelectorAll('.seg-btn').forEach((btn) => {
        btn.classList.toggle('active', btn.dataset.filter === 'original');
      });
    }
    if (dom.scanStrength) dom.scanStrength.disabled = true;
  }

  function updateScanQuadOverlay() {
    if (!dom.scanQuadSvg || !dom.scanQuadPoly) return;
    const w = Math.max(1, scanState.previewWidth);
    const h = Math.max(1, scanState.previewHeight);
    dom.scanQuadSvg.setAttribute('viewBox', `0 0 ${w} ${h}`);
    const svgRect = dom.scanQuadSvg.getBoundingClientRect();
    const pxScale = svgRect.width > 0 ? w / svgRect.width : 1;
    const dotR = (9 * pxScale).toFixed(2);
    const dotStroke = (2.5 * pxScale).toFixed(2);
    const hitR = (28 * pxScale).toFixed(2);
    const polyStroke = (2 * pxScale).toFixed(2);
    const pts = scanState.corners.map((c) => `${(c.x * w).toFixed(1)},${(c.y * h).toFixed(1)}`).join(' ');
    dom.scanQuadPoly.setAttribute('points', pts);
    dom.scanQuadPoly.setAttribute('stroke-width', polyStroke);
    dom.scanQuadSvg.querySelectorAll('.scan-handle').forEach((g) => {
      const idx = Number(g.dataset.corner);
      const c = scanState.corners[idx];
      if (!c) return;
      g.setAttribute('transform', `translate(${(c.x * w).toFixed(1)}, ${(c.y * h).toFixed(1)})`);
      const hit = g.querySelector('.scan-handle-hit');
      const dot = g.querySelector('.scan-handle-dot');
      if (hit) hit.setAttribute('r', hitR);
      if (dot) {
        dot.setAttribute('r', dotR);
        dot.setAttribute('stroke-width', dotStroke);
      }
    });
  }

  function detectScanPageCorners() {
    const src = scanState.basePreviewData;
    const sw = scanState.previewWidth;
    const sh = scanState.previewHeight;
    if (!src || sw < 16 || sh < 16) return null;
    const scale = Math.min(1, 220 / Math.max(sw, sh));
    const tw = Math.max(16, Math.round(sw * scale));
    const th = Math.max(16, Math.round(sh * scale));
    const n = tw * th;
    let lum = new Float32Array(n);
    let sat = new Float32Array(n);
    let mask = new Uint8Array(n);
    let visited = new Uint8Array(n);
    let stack = new Int32Array(n);
    try {
      const d = src.data;
      const mx = Math.max(2, Math.round(tw * 0.04));
      const my = Math.max(2, Math.round(th * 0.04));
      let bgSum = 0, bgSatSum = 0, bgCnt = 0;
      for (let y = 0; y < th; y++) {
        const sy = Math.min(sh - 1, Math.floor((y + 0.5) * sh / th));
        for (let x = 0; x < tw; x++) {
          const sx = Math.min(sw - 1, Math.floor((x + 0.5) * sw / tw));
          const p = (sy * sw + sx) * 4;
          const r = d[p], g = d[p + 1], b = d[p + 2];
          const l = 0.299 * r + 0.587 * g + 0.114 * b;
          const s = Math.max(r, g, b) - Math.min(r, g, b);
          const idx = y * tw + x;
          lum[idx] = l;
          sat[idx] = s;
          if (x < mx || x >= tw - mx || y < my || y >= th - my) {
            bgSum += l;
            bgSatSum += s;
            bgCnt++;
          }
        }
      }
      const bgLum = bgCnt ? bgSum / bgCnt : 0;
      const bgSat = bgCnt ? bgSatSum / bgCnt : 0;
      let fg = 0;
      for (let i = 0; i < n; i++) {
        if (lum[i] > bgLum + 22 && sat[i] < bgSat + 35) { mask[i] = 1; fg++; }
      }
      if (fg / n < 0.12 || fg / n > 0.96) {
        const hist = new Uint32Array(256);
        for (let i = 0; i < n; i++) hist[Math.min(255, Math.max(0, lum[i] | 0))]++;
        let total = 0, sumB = 0, wB = 0, maxVar = -1, thr = 128;
        for (let i = 0; i < 256; i++) total += i * hist[i];
        for (let i = 0; i < 256; i++) {
          wB += hist[i];
          if (!wB) continue;
          const wF = n - wB;
          if (!wF) break;
          sumB += i * hist[i];
          const mB = sumB / wB, mF = (total - sumB) / wF;
          const v = wB * wF * (mB - mF) * (mB - mF);
          if (v > maxVar) { maxVar = v; thr = i; }
        }
        const pickBright = bgLum <= thr;
        for (let i = 0; i < n; i++) mask[i] = pickBright ? (lum[i] > thr ? 1 : 0) : (lum[i] < thr ? 1 : 0);
      }
      let bestId = -1, bestArea = 0;
      const comp = new Int32Array(n);
      let compId = 0;
      for (let i = 0; i < n; i++) {
        if (!mask[i] || visited[i]) continue;
        compId++;
        let sp = 0, area = 0;
        stack[sp++] = i;
        visited[i] = 1;
        while (sp > 0) {
          const cur = stack[--sp];
          comp[cur] = compId;
          area++;
          const cx = cur % tw, cy = (cur - cx) / tw;
          if (cx > 0 && mask[cur - 1] && !visited[cur - 1]) { visited[cur - 1] = 1; stack[sp++] = cur - 1; }
          if (cx + 1 < tw && mask[cur + 1] && !visited[cur + 1]) { visited[cur + 1] = 1; stack[sp++] = cur + 1; }
          if (cy > 0 && mask[cur - tw] && !visited[cur - tw]) { visited[cur - tw] = 1; stack[sp++] = cur - tw; }
          if (cy + 1 < th && mask[cur + tw] && !visited[cur + tw]) { visited[cur + tw] = 1; stack[sp++] = cur + tw; }
        }
        if (area > bestArea) { bestArea = area; bestId = compId; }
      }
      const ratio = bestArea / n;
      if (bestId < 0 || ratio < 0.15 || ratio > 0.96) return null;
      let tlS = Infinity, trS = -Infinity, brS = -Infinity, blS = Infinity;
      let tl = null, tr = null, br = null, bl = null;
      for (let y = 0; y < th; y++) {
        for (let x = 0; x < tw; x++) {
          const i = y * tw + x;
          if (comp[i] !== bestId) continue;
          const isEdge = x === 0 || y === 0 || x === tw - 1 || y === th - 1
            || comp[i - 1] !== bestId || comp[i + 1] !== bestId
            || comp[i - tw] !== bestId || comp[i + tw] !== bestId;
          if (!isEdge) continue;
          const sum = x + y, diff = x - y;
          if (sum < tlS) { tlS = sum; tl = { x: x / (tw - 1), y: y / (th - 1) }; }
          if (diff > trS) { trS = diff; tr = { x: x / (tw - 1), y: y / (th - 1) }; }
          if (sum > brS) { brS = sum; br = { x: x / (tw - 1), y: y / (th - 1) }; }
          if (diff < blS) { blS = diff; bl = { x: x / (tw - 1), y: y / (th - 1) }; }
        }
      }
      if (!tl || !tr || !br || !bl) return null;
      const quad = [tl, tr, br, bl];
      let area2 = 0;
      for (let k = 0; k < 4; k++) {
        const a = quad[k], b = quad[(k + 1) % 4];
        if (Math.hypot(b.x - a.x, b.y - a.y) < 0.12) return null;
        area2 += a.x * b.y - b.x * a.y;
      }
      return (area2 * 0.5) > 0.12 ? quad : null;
    } finally {
      lum = null;
      sat = null;
      mask = null;
      visited = null;
      stack = null;
    }
  }

  /**
   * 2-pass separable box blur on a Float32Array (in-place via scratch buffer).
   */
  function boxBlur2Pass(arr, w, h, radius) {
    const tmp = new Float32Array(w * h);
    const r = Math.max(1, radius | 0);
    // Horizontal
    for (let y = 0; y < h; y++) {
      const row = y * w;
      let sum = 0;
      let count = 0;
      for (let x = 0; x <= Math.min(w - 1, r); x++) {
        sum += arr[row + x];
        count++;
      }
      for (let x = 0; x < w; x++) {
        tmp[row + x] = sum / count;
        const removeIdx = x - r;
        const addIdx = x + r + 1;
        if (removeIdx >= 0) { sum -= arr[row + removeIdx]; count--; }
        if (addIdx < w) { sum += arr[row + addIdx]; count++; }
      }
    }
    // Vertical
    for (let x = 0; x < w; x++) {
      let sum = 0;
      let count = 0;
      for (let y = 0; y <= Math.min(h - 1, r); y++) {
        sum += tmp[y * w + x];
        count++;
      }
      for (let y = 0; y < h; y++) {
        arr[y * w + x] = sum / count;
        const removeIdx = y - r;
        const addIdx = y + r + 1;
        if (removeIdx >= 0) { sum -= tmp[removeIdx * w + x]; count--; }
        if (addIdx < h) { sum += tmp[addIdx * w + x]; count++; }
      }
    }
  }

  /**
   * Computes a smooth illumination/background map at ~48px width using a
   * 2-pass separable box blur (pure JS TypedArray, zero ctx.filter).
   */
  function buildBackgroundLumaMap(data, w, h) {
    const smallW = Math.min(48, Math.max(8, w));
    const smallH = Math.max(8, Math.round(h * (smallW / w)));
    const bg = new Float32Array(smallW * smallH);
    const sx = w / smallW;
    const sy = h / smallH;

    for (let by = 0; by < smallH; by++) {
      const y0 = Math.min(h - 1, Math.floor((by + 0.5) * sy));
      const rowOff = y0 * w * 4;
      for (let bx = 0; bx < smallW; bx++) {
        const x0 = Math.min(w - 1, Math.floor((bx + 0.5) * sx));
        const idx = rowOff + x0 * 4;
        bg[by * smallW + bx] = 0.299 * data[idx] + 0.587 * data[idx + 1] + 0.114 * data[idx + 2];
      }
    }
    const radius = Math.max(2, Math.round(smallW * 0.08));
    boxBlur2Pass(bg, smallW, smallH, radius);
    return { bg, smallW, smallH };
  }

  function sampleBilinearLuma(map, nx, ny) {
    const { bg, smallW, smallH } = map;
    const fx = clamp(nx * (smallW - 1), 0, smallW - 1);
    const fy = clamp(ny * (smallH - 1), 0, smallH - 1);
    const x0 = Math.floor(fx);
    const y0 = Math.floor(fy);
    const x1 = Math.min(smallW - 1, x0 + 1);
    const y1 = Math.min(smallH - 1, y0 + 1);
    const dx = fx - x0;
    const dy = fy - y0;
    const v00 = bg[y0 * smallW + x0];
    const v10 = bg[y0 * smallW + x1];
    const v01 = bg[y1 * smallW + x0];
    const v11 = bg[y1 * smallW + x1];
    const top = v00 + (v10 - v00) * dx;
    const bot = v01 + (v11 - v01) * dx;
    return top + (bot - top) * dy;
  }

  /**
   * Applies lightweight scanner filter directly to an ImageData RGBA buffer.
   */
  function applyScanFilterInPlace(imgData, filter, strength) {
    const tNorm = clamp((Number(strength) || 0) / 100, 0, 1);
    if (filter === 'original' || tNorm <= 0) return;

    const data = imgData.data;
    const w = imgData.width;
    const h = imgData.height;
    const { bg, smallW, smallH } = buildBackgroundLumaMap(data, w, h);
    const map = { bg, smallW, smallH };

    if (filter === 'color') {
      const invW = w > 1 ? 1 / (w - 1) : 0;
      const invH = h > 1 ? 1 / (h - 1) : 0;
      const contrast = 1 + tNorm * 0.22;
      const blend = tNorm * 0.72;
      for (let y = 0; y < h; y++) {
        const ny = y * invH;
        const rowOff = y * w * 4;
        for (let x = 0; x < w; x++) {
          const i = rowOff + x * 4;
          const lumBg = Math.max(48, sampleBilinearLuma(map, x * invW, ny));
          const gain = clamp(244 / lumBg, 0.85, 1.85);
          const factor = 1 + (gain - 1) * blend;
          let r = data[i] * factor;
          let g = data[i + 1] * factor;
          let b = data[i + 2] * factor;
          // Mild contrast curve around midtone
          r = (r - 128) * contrast + 128 + tNorm * 8;
          g = (g - 128) * contrast + 128 + tNorm * 8;
          b = (b - 128) * contrast + 128 + tNorm * 8;
          data[i] = r < 0 ? 0 : (r > 255 ? 255 : r);
          data[i + 1] = g < 0 ? 0 : (g > 255 ? 255 : g);
          data[i + 2] = b < 0 ? 0 : (b > 255 ? 255 : b);
        }
      }
      return;
    }

    if (filter === 'bw') {
      const invW = w > 1 ? 1 / (w - 1) : 0;
      const invH = h > 1 ? 1 / (h - 1) : 0;
      // Black/white stretch points scaled by strength
      const blackPt = 35 + tNorm * 95;
      const whitePt = 248 - tNorm * 26;
      const span = Math.max(24, whitePt - blackPt);
      for (let y = 0; y < h; y++) {
        const ny = y * invH;
        const rowOff = y * w * 4;
        for (let x = 0; x < w; x++) {
          const i = rowOff + x * 4;
          const lum = 0.299 * data[i] + 0.587 * data[i + 1] + 0.114 * data[i + 2];
          const lumBg = Math.max(28, sampleBilinearLuma(map, x * invW, ny));
          // Divide original luma by local blurred background to remove lamp/spine shadows
          const norm = clamp((lum / lumBg) * 238, 0, 255);
          const stretched = clamp(((norm - blackPt) / span) * 255, 0, 255);
          const out = Math.round(norm + (stretched - norm) * (0.35 + tNorm * 0.65));
          data[i] = out;
          data[i + 1] = out;
          data[i + 2] = out;
        }
      }
    }
  }

  /**
   * Solves an 8x8 linear system A * x = b via Gaussian elimination with partial pivoting.
   * Used for exact 3x3 inverse homography computation.
   */
  function solveLinearSystem8x8(A, b) {
    const n = 8;
    const M = A.map((row, i) => [...row, b[i]]);
    for (let col = 0; col < n; col++) {
      let pivotRow = col;
      let maxAbs = Math.abs(M[col][col]);
      for (let r = col + 1; r < n; r++) {
        const v = Math.abs(M[r][col]);
        if (v > maxAbs) {
          maxAbs = v;
          pivotRow = r;
        }
      }
      if (maxAbs < 1e-10) return null;
      if (pivotRow !== col) {
        const tmp = M[col];
        M[col] = M[pivotRow];
        M[pivotRow] = tmp;
      }
      const diag = M[col][col];
      for (let r = col + 1; r < n; r++) {
        const factor = M[r][col] / diag;
        for (let c = col; c <= n; c++) {
          M[r][c] -= factor * M[col][c];
        }
      }
    }
    const x = new Array(n).fill(0);
    for (let r = n - 1; r >= 0; r--) {
      let sum = M[r][n];
      for (let c = r + 1; c < n; c++) {
        sum -= M[r][c] * x[c];
      }
      x[r] = sum / M[r][r];
    }
    return x;
  }

  /**
   * Computes 3x3 projective homography mapping destination rectangle (0,0)-(outW,outH)
   * to source quad points [TL, TR, BR, BL] in pixel coordinates.
   */
  function computeDestToSrcHomography(outW, outH, srcQuad) {
    const dst = [
      { x: 0, y: 0 },
      { x: outW, y: 0 },
      { x: outW, y: outH },
      { x: 0, y: outH }
    ];
    const A = [];
    const b = [];
    for (let i = 0; i < 4; i++) {
      const xd = dst[i].x;
      const yd = dst[i].y;
      const xs = srcQuad[i].x;
      const ys = srcQuad[i].y;
      A.push([xd, yd, 1, 0, 0, 0, -xd * xs, -yd * xs]);
      b.push(xs);
      A.push([0, 0, 0, xd, yd, 1, -xd * ys, -yd * ys]);
      b.push(ys);
    }
    return solveLinearSystem8x8(A, b);
  }

  function cornersAreFullFrame(corners, srcW, srcH, epsPx = 2) {
    const ex = epsPx / Math.max(1, srcW);
    const ey = epsPx / Math.max(1, srcH);
    return (
      Math.abs(corners[0].x - 0) <= ex && Math.abs(corners[0].y - 0) <= ey &&
      Math.abs(corners[1].x - 1) <= ex && Math.abs(corners[1].y - 0) <= ey &&
      Math.abs(corners[2].x - 1) <= ex && Math.abs(corners[2].y - 1) <= ey &&
      Math.abs(corners[3].x - 0) <= ex && Math.abs(corners[3].y - 1) <= ey
    );
  }

  /**
   * Warps srcImageData into a new canvas using inverse homography + bilinear interpolation.
   */
  function warpPerspectiveToCanvas(srcCanvas, corners, maxEdge = MAX_IMAGE_EDGE) {
    const srcW = srcCanvas.width;
    const srcH = srcCanvas.height;
    const sq = corners.map((c) => ({
      x: clamp(c.x, 0, 1) * srcW,
      y: clamp(c.y, 0, 1) * srcH
    }));
    const dist = (a, b) => Math.hypot(b.x - a.x, b.y - a.y);
    let outW = Math.max(16, Math.round(Math.max(dist(sq[0], sq[1]), dist(sq[3], sq[2]))));
    let outH = Math.max(16, Math.round(Math.max(dist(sq[0], sq[3]), dist(sq[1], sq[2]))));
    const longEdge = Math.max(outW, outH);
    if (longEdge > maxEdge) {
      const s = maxEdge / longEdge;
      outW = Math.max(16, Math.round(outW * s));
      outH = Math.max(16, Math.round(outH * s));
    }

    const H = computeDestToSrcHomography(outW - 1, outH - 1, sq.map((p) => ({
      x: clamp(p.x, 0, srcW - 1),
      y: clamp(p.y, 0, srcH - 1)
    })));
    if (!H) return null;

    const srcCtx = srcCanvas.getContext('2d', { willReadFrequently: true });
    const srcData = srcCtx.getImageData(0, 0, srcW, srcH).data;
    const outCanvas = document.createElement('canvas');
    outCanvas.width = outW;
    outCanvas.height = outH;
    const outCtx = outCanvas.getContext('2d');
    const outImg = outCtx.createImageData(outW, outH);
    const dstData = outImg.data;

    const [h0, h1, h2, h3, h4, h5, h6, h7] = H;
    const maxX = srcW - 1;
    const maxY = srcH - 1;

    for (let y = 0; y < outH; y++) {
      const rowOff = y * outW * 4;
      const wy = h1 * y + h2;
      const uy = h4 * y + h5;
      const dy = h7 * y + 1;
      for (let x = 0; x < outW; x++) {
        const denom = h6 * x + dy;
        const sx = clamp((h0 * x + wy) / denom, 0, maxX);
        const sy = clamp((h3 * x + uy) / denom, 0, maxY);
        const x0 = Math.floor(sx);
        const y0 = Math.floor(sy);
        const x1 = x0 < maxX ? x0 + 1 : x0;
        const y1 = y0 < maxY ? y0 + 1 : y0;
        const fx = sx - x0;
        const fy = sy - y0;
        const w00 = (1 - fx) * (1 - fy);
        const w10 = fx * (1 - fy);
        const w01 = (1 - fx) * fy;
        const w11 = fx * fy;

        const i00 = (y0 * srcW + x0) * 4;
        const i10 = (y0 * srcW + x1) * 4;
        const i01 = (y1 * srcW + x0) * 4;
        const i11 = (y1 * srcW + x1) * 4;
        const oi = rowOff + x * 4;

        dstData[oi] = srcData[i00] * w00 + srcData[i10] * w10 + srcData[i01] * w01 + srcData[i11] * w11;
        dstData[oi + 1] = srcData[i00 + 1] * w00 + srcData[i10 + 1] * w10 + srcData[i01 + 1] * w01 + srcData[i11 + 1] * w11;
        dstData[oi + 2] = srcData[i00 + 2] * w00 + srcData[i10 + 2] * w10 + srcData[i01 + 2] * w01 + srcData[i11 + 2] * w11;
        dstData[oi + 3] = 255;
      }
    }
    outCtx.putImageData(outImg, 0, 0);
    return outCanvas;
  }

  function drawRotatedSourceToCanvas(source, tw, th, rotationSteps, targetCanvas) {
    const steps = ((rotationSteps % 4) + 4) % 4;
    const swap = steps === 1 || steps === 3;
    targetCanvas.width = tw;
    targetCanvas.height = th;
    const ctx = targetCanvas.getContext('2d', { willReadFrequently: true });
    if (steps === 0) {
      ctx.drawImage(source, 0, 0, tw, th);
      return;
    }
    ctx.save();
    ctx.translate(tw / 2, th / 2);
    ctx.rotate((steps * Math.PI) / 2);
    const drawW = swap ? th : tw;
    const drawH = swap ? tw : th;
    ctx.drawImage(source, -drawW / 2, -drawH / 2, drawW, drawH);
    ctx.restore();
  }

  function rebuildScanPreview() {
    if (!scanState.open || !scanState.decoded || !dom.scanPreviewCanvas) return;
    const decoded = scanState.decoded;
    const swap = scanState.rotationSteps === 1 || scanState.rotationSteps === 3;
    const rotW = swap ? decoded.height : decoded.width;
    const rotH = swap ? decoded.width : decoded.height;
    const longEdge = Math.max(1, Math.max(rotW, rotH));
    const scale = Math.min(1, SCAN_PREVIEW_MAX_EDGE / longEdge);
    const pw = Math.max(1, Math.round(rotW * scale));
    const ph = Math.max(1, Math.round(rotH * scale));
    scanState.previewWidth = pw;
    scanState.previewHeight = ph;

    drawRotatedSourceToCanvas(decoded.source, pw, ph, scanState.rotationSteps, dom.scanPreviewCanvas);
    const pCtx = dom.scanPreviewCanvas.getContext('2d', { willReadFrequently: true });
    scanState.basePreviewData = pCtx.getImageData(0, 0, pw, ph);
    updateScanQuadOverlay();
    scheduleScanPreviewRender();
  }

  function rotateScanModal(delta) {
    if (!scanState.open || !scanState.decoded || scanState.busy) return;
    const dir = delta >= 0 ? 1 : -1;
    scanState.rotationSteps = (scanState.rotationSteps + (dir > 0 ? 1 : 3)) % 4;
    const c = scanState.corners;
    if (dir > 0) {
      // +90 CW: (x, y) -> (1 - y, x), cycle [BL, TL, TR, BR]
      scanState.corners = [
        { x: 1 - c[3].y, y: c[3].x },
        { x: 1 - c[0].y, y: c[0].x },
        { x: 1 - c[1].y, y: c[1].x },
        { x: 1 - c[2].y, y: c[2].x }
      ];
    } else {
      // -90 CCW: (x, y) -> (y, 1 - x), cycle [TR, BR, BL, TL]
      scanState.corners = [
        { x: c[1].y, y: 1 - c[1].x },
        { x: c[2].y, y: 1 - c[2].x },
        { x: c[3].y, y: 1 - c[3].x },
        { x: c[0].y, y: 1 - c[0].x }
      ];
    }
    rebuildScanPreview();
  }

  function scheduleScanPreviewRender() {
    if (!scanState.open || scanState.rafId) return;
    scanState.rafId = requestAnimationFrame(() => {
      scanState.rafId = 0;
      if (!scanState.open || !scanState.basePreviewData || !dom.scanPreviewCanvas) return;
      const pCtx = dom.scanPreviewCanvas.getContext('2d');
      const copy = new Uint8ClampedArray(scanState.basePreviewData.data);
      const working = new ImageData(copy, scanState.previewWidth, scanState.previewHeight);
      applyScanFilterInPlace(working, scanState.filter, scanState.strength);
      pCtx.putImageData(working, 0, 0);
    });
  }

  async function openScanModalWithBlob(blob, meta = {}) {
    if (!blob || scanState.open) return;
    const validTypes = ['image/png', 'image/jpeg', 'image/webp'];
    const mimeType = validTypes.includes(blob.type) ? blob.type : (validTypes.includes(meta.mimeType) ? meta.mimeType : 'image/jpeg');
    let decoded = null;
    try {
      decoded = await decodeImageFromBlob(blob);
    } catch {
      showToast(t('errReadImageData'), 'error');
      return;
    }

    scanState.lastFocusEl = document.activeElement;
    scanState.open = true;
    scanState.mode = meta.mode === 'replace' ? 'replace' : 'new';
    scanState.decoded = decoded;
    scanState.fileName = meta.name || blob.name || 'scan.jpg';
    scanState.mimeType = mimeType;
    scanState.srcWidth = decoded.width;
    scanState.srcHeight = decoded.height;
    scanState.rotationSteps = 0;
    scanState.corners = defaultScanCorners();
    scanState.dragCorner = -1;
    scanState.activePointerId = null;

    resetScanFilterUI();
    dom.scanModal.hidden = false;
    rebuildScanPreview();
    if (dom.btnScanApply) dom.btnScanApply.focus();
  }

  function closeScanModal() {
    if (scanState.rafId) {
      cancelAnimationFrame(scanState.rafId);
      scanState.rafId = 0;
    }
    scanState.open = false;
    scanState.dragCorner = -1;
    scanState.activePointerId = null;
    scanState.basePreviewData = null;
    if (scanState.decoded) {
      releaseDecodedImage(scanState.decoded);
      scanState.decoded = null;
    }
    resetCanvasMemory(dom.scanPreviewCanvas);
    if (dom.scanModal) dom.scanModal.hidden = true;
    const prev = scanState.lastFocusEl;
    scanState.lastFocusEl = null;
    if (prev && typeof prev.focus === 'function') {
      try { prev.focus(); } catch { /* ignore */ }
    }
  }

  async function applyScanResult(useAsIs = false) {
    if (!scanState.open || !scanState.decoded || scanState.busy) return;
    const mode = scanState.mode;
    const activePage = mode === 'replace' ? getActivePage() : null;

    if (mode === 'replace' && activePage && state.boxes.length > 0) {
      const ok = window.confirm(t('confirmRescanReplace'));
      if (!ok) return;
    }

    scanState.busy = true;
    if (dom.btnScanApply) dom.btnScanApply.disabled = true;
    if (dom.btnScanUseAsIs) dom.btnScanUseAsIs.disabled = true;

    let workCanvas = null;
    let outCanvas = null;
    try {
      const decoded = scanState.decoded;
      const steps = scanState.rotationSteps;
      const swap = steps === 1 || steps === 3;
      const rotW = swap ? decoded.height : decoded.width;
      const rotH = swap ? decoded.width : decoded.height;
      const longEdge = Math.max(rotW, rotH);
      const scale = Math.min(1, MAX_IMAGE_EDGE / Math.max(1, longEdge));
      const fullW = Math.max(1, Math.round(rotW * scale));
      const fullH = Math.max(1, Math.round(rotH * scale));

      workCanvas = document.createElement('canvas');
      drawRotatedSourceToCanvas(decoded.source, fullW, fullH, steps, workCanvas);

      if (!useAsIs && !cornersAreFullFrame(scanState.corners, fullW, fullH, 2)) {
        outCanvas = warpPerspectiveToCanvas(workCanvas, scanState.corners, MAX_IMAGE_EDGE);
      }
      const targetCanvas = outCanvas || workCanvas;

      if (!useAsIs && scanState.filter !== 'original' && scanState.strength > 0) {
        const tCtx = targetCanvas.getContext('2d', { willReadFrequently: true });
        const imgData = tCtx.getImageData(0, 0, targetCanvas.width, targetCanvas.height);
        applyScanFilterInPlace(imgData, scanState.filter, scanState.strength);
        tCtx.putImageData(imgData, 0, 0);
      }

      const outMime = (scanState.mimeType === 'image/png' || scanState.mimeType === 'image/webp')
        ? scanState.mimeType
        : 'image/jpeg';
      const { record } = await ingestImageSource(targetCanvas, {
        name: scanState.fileName,
        mimeType: outMime
      });

      closeScanModal();

      if (mode === 'replace' && activePage) {
        if (activePage.thumbUrl) URL.revokeObjectURL(activePage.thumbUrl);
        activePage.sourceBlob = record.sourceBlob;
        activePage.mimeType = record.mimeType;
        activePage.width = record.width;
        activePage.height = record.height;
        activePage.thumbUrl = record.thumbUrl;
        activePage.boxes = [];
        activePage.selectedId = null;
        activePage.history = [];
        activePage.status = 'pending';
        activePage.errorMessage = '';
        activePage.summary = '';
        await switchToPage(state.activePageIndex, { skipSave: true, forceFit: true });
        showToast(t('toastPageRescanned'), 'success');
      } else {
        const replacingDemo = state.pages.length === 1 && state.pages[0].isDemo;
        if (replacingDemo) {
          const old = state.pages[0];
          if (old.thumbUrl) URL.revokeObjectURL(old.thumbUrl);
          state.pages = [];
          state.activePageIndex = -1;
        }
        const newIdx = state.pages.length;
        state.pages.push(record);
        await switchToPage(newIdx, { skipSave: replacingDemo || newIdx === 0, forceFit: true });
        showToast(t('toastImageLoaded'), 'success');
      }
      trackEvent('scanlate_camera_scan');
    } catch {
      showToast(t('errReadImageData'), 'error');
    } finally {
      resetCanvasMemory(workCanvas);
      resetCanvasMemory(outCanvas);
      scanState.busy = false;
      if (dom.btnScanApply) dom.btnScanApply.disabled = false;
      if (dom.btnScanUseAsIs) dom.btnScanUseAsIs.disabled = false;
    }
  }

  function releaseScanDrag() {
    if (scanState.activePointerId !== null && dom.scanQuadSvg) {
      try {
        if (dom.scanQuadSvg.hasPointerCapture(scanState.activePointerId)) {
          dom.scanQuadSvg.releasePointerCapture(scanState.activePointerId);
        }
      } catch { /* ignore */ }
    }
    scanState.dragCorner = -1;
    scanState.activePointerId = null;
  }

  function bindScanEvents() {
    const triggerCamera = () => {
      if (state.batch.running || !dom.cameraInput) return;
      dom.cameraInput.click();
    };
    if (dom.btnEmptyCamera) dom.btnEmptyCamera.addEventListener('click', triggerCamera);
    if (dom.btnCameraAdd) dom.btnCameraAdd.addEventListener('click', triggerCamera);

    if (dom.cameraInput) {
      dom.cameraInput.addEventListener('change', (e) => {
        const file = e.target.files?.[0];
        e.target.value = '';
        if (!file) return;
        openScanModalWithBlob(file, { name: file.name || 'camera_page.jpg', mimeType: file.type, mode: 'new' });
      });
    }

    if (dom.btnScanActivePage) {
      dom.btnScanActivePage.addEventListener('click', () => {
        const active = getActivePage();
        if (!active || !active.sourceBlob) {
          showToast(t('toastNoImage'), 'warning');
          return;
        }
        openScanModalWithBlob(active.sourceBlob, { name: active.name, mimeType: active.mimeType, mode: 'replace' });
      });
    }

    if (dom.btnCloseScanModal) dom.btnCloseScanModal.addEventListener('click', closeScanModal);
    if (dom.scanModal) {
      dom.scanModal.addEventListener('click', (e) => {
        if (e.target === dom.scanModal) closeScanModal();
      });
    }

    if (dom.btnScanReset) {
      dom.btnScanReset.addEventListener('click', () => {
        scanState.corners = defaultScanCorners();
        updateScanQuadOverlay();
      });
    }
    if (dom.btnScanAuto) {
      dom.btnScanAuto.addEventListener('click', () => {
        const found = detectScanPageCorners();
        if (!found) {
          showToast(t('toastScanAutoNotFound'), 'warning');
          return;
        }
        scanState.corners = found;
        updateScanQuadOverlay();
      });
    }
    if (dom.btnScanRotateLeft) dom.btnScanRotateLeft.addEventListener('click', () => rotateScanModal(-1));
    if (dom.btnScanRotateRight) dom.btnScanRotateRight.addEventListener('click', () => rotateScanModal(1));
    if (dom.btnScanUseAsIs) dom.btnScanUseAsIs.addEventListener('click', () => applyScanResult(true));
    if (dom.btnScanApply) dom.btnScanApply.addEventListener('click', () => applyScanResult(false));

    if (dom.scanFilterToggle) {
      dom.scanFilterToggle.addEventListener('click', (e) => {
        const btn = e.target.closest('[data-filter]');
        if (!btn) return;
        scanState.filter = btn.dataset.filter || 'original';
        dom.scanFilterToggle.querySelectorAll('.seg-btn').forEach((b) => {
          b.classList.toggle('active', b === btn);
        });
        if (dom.scanStrength) dom.scanStrength.disabled = scanState.filter === 'original';
        scheduleScanPreviewRender();
      });
    }

    if (dom.scanStrength) {
      dom.scanStrength.addEventListener('input', () => {
        scanState.strength = clamp(Number(dom.scanStrength.value) || 0, 0, 100);
        if (dom.scanStrengthVal) dom.scanStrengthVal.textContent = `${scanState.strength}%`;
        scheduleScanPreviewRender();
      });
    }

    if (dom.scanQuadSvg) {
      dom.scanQuadSvg.addEventListener('pointerdown', (e) => {
        const rect = dom.scanQuadSvg.getBoundingClientRect();
        if (rect.width <= 0 || rect.height <= 0) return;
        const handle = e.target.closest('.scan-handle');
        let cornerIdx = handle ? Number(handle.dataset.corner) : -1;
        if (cornerIdx < 0) {
          let bestDist = 44;
          for (let i = 0; i < scanState.corners.length; i++) {
            const c = scanState.corners[i];
            const dist = Math.hypot(rect.left + c.x * rect.width - e.clientX, rect.top + c.y * rect.height - e.clientY);
            if (dist <= bestDist) {
              bestDist = dist;
              cornerIdx = i;
            }
          }
        }
        if (cornerIdx < 0 || !scanState.corners[cornerIdx]) return;
        e.preventDefault();
        const c = scanState.corners[cornerIdx];
        scanState.dragCorner = cornerIdx;
        scanState.dragOffsetX = (rect.left + c.x * rect.width - e.clientX) / rect.width;
        scanState.dragOffsetY = (rect.top + c.y * rect.height - e.clientY) / rect.height;
        scanState.activePointerId = e.pointerId;
        try { dom.scanQuadSvg.setPointerCapture(e.pointerId); } catch { /* ignore */ }
      });

      dom.scanQuadSvg.addEventListener('pointermove', (e) => {
        if (scanState.dragCorner < 0 || e.pointerId !== scanState.activePointerId) return;
        e.preventDefault();
        const rect = dom.scanQuadSvg.getBoundingClientRect();
        if (rect.width <= 0 || rect.height <= 0) return;
        const nx = clamp((e.clientX - rect.left) / rect.width + scanState.dragOffsetX, 0, 1);
        const ny = clamp((e.clientY - rect.top) / rect.height + scanState.dragOffsetY, 0, 1);
        scanState.corners[scanState.dragCorner] = { x: nx, y: ny };
        updateScanQuadOverlay();
      });

      dom.scanQuadSvg.addEventListener('pointerup', (e) => {
        if (e.pointerId === scanState.activePointerId) releaseScanDrag();
      });
      dom.scanQuadSvg.addEventListener('pointercancel', releaseScanDrag);
      dom.scanQuadSvg.addEventListener('lostpointercapture', releaseScanDrag);
    }

    window.addEventListener('resize', () => {
      if (scanState.open) updateScanQuadOverlay();
    });

    document.addEventListener('visibilitychange', () => {
      if (document.hidden && scanState.dragCorner >= 0) releaseScanDrag();
    });
  }

  // ------------------------------------------------------------------------
  // 18. Event Bindings
  // ------------------------------------------------------------------------
  function bindEvents() {
    dom.btnUpload.addEventListener('click', () => dom.fileInput.click());
    dom.btnEmptyUpload.addEventListener('click', () => dom.fileInput.click());
    dom.fileInput.addEventListener('change', (e) => {
      if (e.target.files?.length) addPagesFromFiles(e.target.files);
      e.target.value = '';
    });

    if (dom.btnPrevPage) {
      dom.btnPrevPage.addEventListener('click', () => {
        if (state.activePageIndex > 0) switchToPage(state.activePageIndex - 1);
      });
    }
    if (dom.btnNextPage) {
      dom.btnNextPage.addEventListener('click', () => {
        if (state.activePageIndex < state.pages.length - 1) switchToPage(state.activePageIndex + 1);
      });
    }
    if (dom.btnPagePill) {
      dom.btnPagePill.addEventListener('click', () => {
        state.thumbDrawerOpen = !state.thumbDrawerOpen;
        renderPageStrip();
        renderThumbDrawer();
      });
    }
    if (dom.btnAddPages) {
      dom.btnAddPages.addEventListener('click', () => dom.fileInput.click());
    }
    if (dom.btnRemovePage) {
      dom.btnRemovePage.addEventListener('click', () => {
        const active = getActivePage();
        if (active) removePageById(active.id);
      });
    }
    if (dom.btnMovePageLeft) {
      dom.btnMovePageLeft.addEventListener('click', () => moveActivePage(-1));
    }
    if (dom.btnMovePageRight) {
      dom.btnMovePageRight.addEventListener('click', () => moveActivePage(1));
    }
    if (dom.btnBatchTranslate) {
      dom.btnBatchTranslate.addEventListener('click', () => runBatchTranslation({ retryOnlyErrors: false }));
    }
    if (dom.btnBatchRetry) {
      dom.btnBatchRetry.addEventListener('click', () => runBatchTranslation({ retryOnlyErrors: true }));
    }
    if (dom.btnBatchCancel) {
      dom.btnBatchCancel.addEventListener('click', requestCancelBatch);
    }
    if (dom.btnBatchStopInline) {
      dom.btnBatchStopInline.addEventListener('click', requestCancelBatch);
    }

    dom.canvasViewport.addEventListener('dragover', (e) => {
      e.preventDefault();
      dom.canvasViewport.classList.add('drag-over');
    });
    dom.canvasViewport.addEventListener('dragleave', () => {
      dom.canvasViewport.classList.remove('drag-over');
    });
    dom.canvasViewport.addEventListener('drop', (e) => {
      e.preventDefault();
      dom.canvasViewport.classList.remove('drag-over');
      if (e.dataTransfer?.files?.length) addPagesFromFiles(e.dataTransfer.files);
    });

    window.addEventListener('paste', (e) => {
      const items = e.clipboardData?.items;
      if (!items) return;
      const pasted = [];
      for (const item of items) {
        if (item.type.startsWith('image/')) {
          const file = item.getAsFile();
          if (file) pasted.push(file);
        }
      }
      if (pasted.length) addPagesFromFiles(pasted);
    });

    dom.btnEmptyDemo.addEventListener('click', loadDemoPage);
    if (dom.emptyApiHint) {
      dom.emptyApiHint.addEventListener('click', openApiModal);
    }
    dom.btnTranslateAI.addEventListener('click', translatePageWithAI);

    dom.readingDirToggle.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-dir]');
      if (btn) setReadingDir(btn.dataset.dir);
    });

    const validSourceVals = Array.from(dom.sourceLang.options).map((o) => o.value);
    dom.sourceLang.value = validSourceVals.includes(state.sourceLang) ? state.sourceLang : 'Auto';
    state.sourceLang = dom.sourceLang.value;
    updateSwapLangButtonState();

    if (dom.swapLangBtn) {
      dom.swapLangBtn.addEventListener('click', () => {
        if (dom.sourceLang.value === 'Auto') return;
        const prevSrc = dom.sourceLang.value;
        const prevTgt = dom.targetLang.value;
        dom.sourceLang.value = prevTgt;
        dom.targetLang.value = prevSrc;
        state.sourceLang = prevTgt;
        state.targetLang = prevSrc;
        safeStorageSet(STORAGE_KEYS.SOURCE_LANG, state.sourceLang);
        safeStorageSet(STORAGE_KEYS.TARGET_LANG, state.targetLang);
        updateSwapLangButtonState();
      });
    }

    dom.sourceLang.addEventListener('change', () => {
      state.sourceLang = dom.sourceLang.value;
      safeStorageSet(STORAGE_KEYS.SOURCE_LANG, state.sourceLang);
      updateSwapLangButtonState();
    });

    const validTargetVals = Array.from(dom.targetLang.options).map((o) => o.value);
    dom.targetLang.value = validTargetVals.includes(state.targetLang) ? state.targetLang : 'Italian';
    state.targetLang = dom.targetLang.value;

    dom.targetLang.addEventListener('change', () => {
      state.targetLang = dom.targetLang.value;
      safeStorageSet(STORAGE_KEYS.TARGET_LANG, state.targetLang);
    });

    dom.uiLangToggle.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-uilang]');
      if (btn) setUiLang(btn.dataset.uilang);
    });
    dom.btnTheme.addEventListener('click', toggleTheme);

    dom.btnExportMenu.addEventListener('click', (e) => {
      e.stopPropagation();
      const isOpen = !dom.exportMenu.hidden;
      dom.exportMenu.hidden = isOpen;
      dom.btnExportMenu.setAttribute('aria-expanded', String(!isOpen));
    });
    dom.exportMenu.addEventListener('click', (e) => {
      const item = e.target.closest('[data-format]');
      if (item) {
        dom.exportMenu.hidden = true;
        dom.btnExportMenu.setAttribute('aria-expanded', 'false');
        exportFinalPage(item.dataset.format);
      }
    });
    document.addEventListener('click', (e) => {
      if (!dom.exportDropdown.contains(e.target)) {
        dom.exportMenu.hidden = true;
        dom.btnExportMenu.setAttribute('aria-expanded', 'false');
      }
    });

    dom.btnAddBox.addEventListener('click', addManualBox);
    if (dom.btnEditText) {
      dom.btnEditText.addEventListener('click', () => {
        if (!state.selectedId) return;
        dom.tabBtnTranslations.click();
        selectBox(state.selectedId, true, true);
      });
    }
    dom.btnUndo.addEventListener('click', undo);
    dom.btnDeleteSelected.addEventListener('click', () => {
      if (state.selectedId) deleteBoxById(state.selectedId);
    });
    dom.chkShowBoxes.addEventListener('change', () => {
      state.showBoxes = dom.chkShowBoxes.checked;
      renderOverlay();
    });

    dom.btnZoomIn.addEventListener('click', () => {
      const rect = dom.canvasViewport.getBoundingClientRect();
      zoomAtPoint(1.2, rect.left + rect.width / 2, rect.top + rect.height / 2);
    });
    dom.btnZoomOut.addEventListener('click', () => {
      const rect = dom.canvasViewport.getBoundingClientRect();
      zoomAtPoint(1 / 1.2, rect.left + rect.width / 2, rect.top + rect.height / 2);
    });
    dom.btnZoomFit.addEventListener('click', fitToViewport);

    function switchTab(tabName) {
      const isTrans = tabName === 'translations';
      dom.tabBtnTranslations.classList.toggle('active', isTrans);
      dom.tabBtnTranslations.setAttribute('aria-selected', String(isTrans));
      dom.tabTranslations.hidden = !isTrans;

      dom.tabBtnContext.classList.toggle('active', !isTrans);
      dom.tabBtnContext.setAttribute('aria-selected', String(!isTrans));
      dom.tabContext.hidden = isTrans;
    }
    dom.tabBtnTranslations.addEventListener('click', () => switchTab('translations'));
    dom.tabBtnContext.addEventListener('click', () => switchTab('context'));

    const syncGlobalStyle = () => {
      state.globalStyle.fontFamily = dom.globalFontFamily.value;
      state.globalStyle.fontSize = clamp(Number(dom.globalFontSize.value) || 18, 8, 140);
      state.globalStyle.lineHeight = clamp(Number(dom.globalLineHeight.value) || 1.08, 0.8, 2.5);
      state.globalStyle.textColor = dom.globalTextColor.value;
      state.globalStyle.strokeWidth = clamp(Number(dom.globalStrokeWidth.value) || 0, 0, 16);
    };
    [dom.globalFontFamily, dom.globalFontSize, dom.globalLineHeight, dom.globalTextColor, dom.globalStrokeWidth]
      .forEach((el) => el.addEventListener('input', syncGlobalStyle));

    const globalUpperBtn = document.getElementById('globalUppercase');
    if (globalUpperBtn) {
      globalUpperBtn.addEventListener('click', () => {
        state.globalStyle.uppercase = !state.globalStyle.uppercase;
        globalUpperBtn.classList.toggle('is-active', state.globalStyle.uppercase);
        globalUpperBtn.setAttribute('aria-pressed', String(state.globalStyle.uppercase));
        globalUpperBtn.textContent = state.globalStyle.uppercase ? 'AA' : 'Aa';
        if (state.boxes.length) {
          pushHistory();
          state.boxes.forEach((b) => {
            b.uppercase = state.globalStyle.uppercase;
          });
          renderCards();
          renderCanvas();
        }
      });
    }

    dom.btnApplyGlobalStyle.addEventListener('click', () => {
      syncGlobalStyle();
      if (!state.boxes.length) {
        showToast(t('toastNoBoxesToApply'), 'warning');
        return;
      }
      pushHistory();
      state.boxes.forEach((b) => {
        b.fontFamily = state.globalStyle.fontFamily;
        b.fontSize = state.globalStyle.fontSize;
        b.lineHeight = state.globalStyle.lineHeight;
        b.textColor = state.globalStyle.textColor;
        b.strokeWidth = state.globalStyle.strokeWidth;
        b.uppercase = state.globalStyle.uppercase;
      });
      renderCanvas();
      renderCards();
      showToast(t('toastAppliedAll'), 'success');
    });

    if (dom.btnOpenContextLookup) {
      dom.btnOpenContextLookup.addEventListener('click', () => {
        if (!state.apiKey || state.apiKey.trim().length < 10) {
          showToast(t('emptyApiHint'), 'info', 4500);
          openApiModal();
          return;
        }
        dom.contextDisabledCard.hidden = true;
        dom.contextLookupForm.hidden = false;
        dom.lookupSeriesTitle.value = state.context.seriesTitle || '';
        dom.lookupSeriesTitle.focus();
      });
    }
    if (dom.btnContextFillManually) {
      dom.btnContextFillManually.addEventListener('click', () => {
        state.context.enabled = true;
        persistContext();
        syncContextToUI();
      });
    }
    if (dom.btnLookupCancel) {
      dom.btnLookupCancel.addEventListener('click', () => {
        syncContextToUI();
      });
    }
    if (dom.btnLookupSearch) {
      dom.btnLookupSearch.addEventListener('click', lookupSeriesContextWithAI);
    }
    if (dom.btnDisableContext) {
      dom.btnDisableContext.addEventListener('click', () => {
        state.context.enabled = false;
        persistContext();
        syncContextToUI();
        showToast(t('ctxDisabledToast'), 'info');
      });
    }
    if (dom.btnClearContext) {
      dom.btnClearContext.addEventListener('click', () => {
        state.context = deepClone(DEFAULT_CONTEXT);
        persistContext();
        syncContextToUI();
        showToast(t('ctxClearedToast'), 'info');
      });
    }

    dom.ctxSeriesTitle.addEventListener('input', () => {
      const nextTitle = dom.ctxSeriesTitle.value;
      if (nextTitle !== state.context.seriesTitle) {
        state.context.previousSummary = '';
        dom.ctxPrevSummary.value = '';
      }
      state.context.seriesTitle = nextTitle;
      persistContext();
    });
    dom.ctxToneNotes.addEventListener('input', () => {
      state.context.toneNotes = dom.ctxToneNotes.value;
      persistContext();
    });
    dom.ctxRecurringTerms.addEventListener('input', () => {
      state.context.recurringTerms = dom.ctxRecurringTerms.value;
      persistContext();
    });
    dom.ctxPrevSummary.addEventListener('input', () => {
      state.context.previousSummary = dom.ctxPrevSummary.value;
      persistContext();
    });

    dom.btnAddCharacter.addEventListener('click', () => {
      state.context.glossary.push({ name: '', style: '' });
      persistContext();
      renderGlossary();
    });

    dom.btnToggleEditSummary.addEventListener('click', () => {
      const nextReadOnly = !dom.ctxPrevSummary.readOnly;
      dom.ctxPrevSummary.readOnly = nextReadOnly;
      dom.btnToggleEditSummary.textContent = nextReadOnly ? t('editMemoryBtn') : t('lockMemoryBtn');
      if (!nextReadOnly) dom.ctxPrevSummary.focus();
    });

    dom.btnClearMemory.addEventListener('click', () => {
      state.context.previousSummary = '';
      dom.ctxPrevSummary.value = '';
      persistContext();
      showToast(t('toastMemoryCleared'), 'info');
    });

    dom.btnExportContext.addEventListener('click', () => {
      const blob = new Blob([JSON.stringify(state.context, null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      const slug = (state.context.seriesTitle || 'series_context').toLowerCase().replace(/[^a-z0-9]+/g, '_');
      a.download = `${slug}.json`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      URL.revokeObjectURL(url);
      showToast(t('toastContextExported'), 'success');
    });

    dom.btnImportContext.addEventListener('click', () => dom.contextImportInput.click());
    dom.contextImportInput.addEventListener('change', (e) => {
      const file = e.target.files?.[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = (ev) => {
        try {
          const parsed = JSON.parse(ev.target.result);
          state.context = {
            enabled: true,
            seriesTitle: String(parsed.seriesTitle || ''),
            toneNotes: String(parsed.toneNotes || ''),
            glossary: Array.isArray(parsed.glossary) && parsed.glossary.length
              ? parsed.glossary.map((g) => ({ name: String(g.name || ''), style: String(g.style || '') }))
              : [{ name: '', style: '' }],
            recurringTerms: String(parsed.recurringTerms || ''),
            previousSummary: String(parsed.previousSummary || '')
          };
          persistContext();
          syncContextToUI();
          showToast(t('toastContextImported'), 'success');
        } catch {
          showToast(t('toastInvalidJson'), 'error');
        }
      };
      reader.readAsText(file);
      e.target.value = '';
    });

    dom.btnApiSettings.addEventListener('click', openApiModal);
    dom.btnCloseModal.addEventListener('click', closeApiModal);
    dom.btnCancelModal.addEventListener('click', closeApiModal);
    dom.apiModal.addEventListener('click', (e) => {
      if (e.target === dom.apiModal) closeApiModal();
    });

    dom.btnToggleKeyVis.addEventListener('click', () => {
      const isHidden = dom.inputApiKey.type === 'password';
      dom.inputApiKey.type = isHidden ? 'text' : 'password';
      dom.btnToggleKeyVis.textContent = isHidden ? t('hideBtn') : t('showBtn');
    });

    dom.selectModel.addEventListener('change', () => {
      dom.customModelGroup.hidden = dom.selectModel.value !== 'custom';
    });

    dom.btnRefreshModels.addEventListener('click', fetchAvailableModels);
    dom.btnTestApi.addEventListener('click', testApiKey);

    dom.btnSaveApi.addEventListener('click', () => {
      state.apiKey = dom.inputApiKey.value.trim();
      state.model = dom.selectModel.value;
      state.customModel = dom.inputCustomModel.value.trim();

      safeStorageSet(STORAGE_KEYS.API_KEY, state.apiKey);
      safeStorageSet(STORAGE_KEYS.MODEL, state.model);
      safeStorageSet(STORAGE_KEYS.CUSTOM_MODEL, state.customModel);

      updateApiStatusDot();
      closeApiModal();
      showToast(t('toastApiSaved'), 'success');
    });

    dom.btnClearApiKey.addEventListener('click', () => {
      state.apiKey = '';
      dom.inputApiKey.value = '';
      safeStorageRemove(STORAGE_KEYS.API_KEY);
      updateApiStatusDot();
      dom.apiTestStatus.textContent = '';
      showToast(t('toastApiRemoved'), 'info');
    });

    window.addEventListener('keydown', (e) => {
      const isTyping = ['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement?.tagName);

      if (e.code === 'Space' && !isTyping) {
        state.spaceDown = true;
        dom.canvasViewport.classList.add('panning');
      }

      if (e.key === 'Escape' && dom.scanModal && !dom.scanModal.hidden) {
        closeScanModal();
        return;
      }

      if (e.key === 'Tab' && dom.scanModal && !dom.scanModal.hidden) {
        const focusables = Array.from(
          dom.scanModal.querySelectorAll('button:not(:disabled), input:not(:disabled), select:not(:disabled), [tabindex]:not([tabindex="-1"])')
        ).filter((el) => el.offsetParent !== null);
        if (focusables.length) {
          const first = focusables[0];
          const last = focusables[focusables.length - 1];
          if (e.shiftKey && document.activeElement === first) {
            e.preventDefault();
            last.focus();
          } else if (!e.shiftKey && document.activeElement === last) {
            e.preventDefault();
            first.focus();
          }
        }
        return;
      }

      if (e.key === 'Escape' && !dom.apiModal.hidden) {
        closeApiModal();
        return;
      }

      if (e.key === 'Tab' && !dom.apiModal.hidden) {
        const focusables = Array.from(
          dom.apiModal.querySelectorAll('a[href], button:not(:disabled), input:not(:disabled), select:not(:disabled), textarea:not(:disabled), summary, [tabindex]:not([tabindex="-1"])')
        ).filter((el) => el.offsetParent !== null);
        if (focusables.length) {
          const first = focusables[0];
          const last = focusables[focusables.length - 1];
          if (e.shiftKey && document.activeElement === first) {
            e.preventDefault();
            last.focus();
          } else if (!e.shiftKey && document.activeElement === last) {
            e.preventDefault();
            first.focus();
          }
        }
        return;
      }

      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'z' && !isTyping) {
        e.preventDefault();
        undo();
        return;
      }

      if ((e.key === 'Delete' || e.key === 'Backspace') && !isTyping && state.selectedId) {
        e.preventDefault();
        deleteBoxById(state.selectedId);
      }
    });

    window.addEventListener('keyup', (e) => {
      if (e.code === 'Space') {
        state.spaceDown = false;
        dom.canvasViewport.classList.remove('panning');
      }
    });

    window.addEventListener('resize', () => {
      if (state.image) applyStageTransform();
    });
  }

  // ------------------------------------------------------------------------
  // 19. Initialization
  // ------------------------------------------------------------------------
  function init() {
    setUiLang(state.uiLang);
    setReadingDir(state.readingDir);
    updateSwapLangButtonState();
    updateThemeUI();
    updateApiStatusDot();
    syncContextToUI();
    renderPageStrip();
    renderThumbDrawer();
    updateToolbarButtons();
    bindEvents();
    bindScanEvents();
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(() => {
        if (state.image) renderCanvas();
      });
    }
  }

  init();
})();

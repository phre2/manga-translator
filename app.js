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
      brandSubtitle: 'Context-Aware Manga & Comic Page Translator',
      uploadBtn: 'Upload Image',
      uploadTooltip: 'Upload PNG, JPG, or WEBP page (or drag & drop / Ctrl+V)',
      demoBtn: 'Try Demo Page',
      demoTooltip: 'Load a procedural 3-panel sample manga page with pre-analyzed bubbles',
      aiTranslateBtn: 'AI Translate',
      aiTranslateTooltip: 'Detect, order, and translate all bubbles using your Gemini API key',
      dirRtl: 'RTL Manga',
      dirRtlTooltip: 'Right-to-Left reading order (Japanese Manga)',
      dirLtr: 'LTR Comic',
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
      themeCleanWhite: 'Clean White',
      themeAmoledDark: 'AMOLED Dark',
      themeTooltip: 'Toggle Clean White / AMOLED Dark theme',
      apiSettingsBtn: 'API Key',
      apiSettingsTooltip: 'Configure Google Gemini API Key (BYOK)',
      exportBtn: 'Export',
      exportTooltip: 'Export final cleaned & typeset page',
      exportPng: 'Export PNG (Lossless)',
      exportJpg: 'Export JPG (92% Quality)',
      addBoxBtn: 'Add Box',
      addBoxTooltip: 'Manually add a new text box (Offline Mode)',
      editTextBtn: 'Text',
      editTextTooltip: 'Jump to text editor for selected box (or double-tap box)',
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
      emptyDesc: 'Drop a PNG/JPG/WEBP page here, paste from clipboard (Ctrl+V), upload a file, or try the instant demo page with zero setup.',
      hintPaste: 'Paste',
      hintPan: 'Pan',
      hintZoom: 'Zoom',
      hintUndo: 'Undo',
      aiLoadingTitle: 'Analyzing page with Gemini...',
      aiLoadingSub: 'Detecting bubbles, reading order, and context-aware translations',
      tabTranslations: 'Translations',
      tabContext: 'Series Context',
      globalStyleTitle: 'Global Typesetting Defaults',
      applyAllBtn: 'Apply to All',
      applyAllTooltip: 'Apply these typography settings to every box on the page',
      fontLabel: 'Font',
      sizeLabel: 'Size',
      lineHeightLabel: 'Line H.',
      uppercaseLabel: 'Case',
      colorLabel: 'Color',
      strokeLabel: 'Outline',
      cardsEmptyText: 'No text boxes yet. Click "AI Translate", "Try Demo Page", or "+ Add Box" to start editing manually.',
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
      modelLite: 'gemini-3.5-flash-lite (Default — ultra-fast, highest free-tier quota)',
      modelHydrogen: 'gemini-4-hydrogen (Fast, accurate Gemini 4)',
      modelNeon: 'gemini-4-neon (Higher reasoning for dense pages)',
      modelHelium: 'Gemini Helium',
      modelCustom: 'Custom Model ID...',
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
      errReadImageData: 'Could not read image data.'
    },
    it: {
      brandSubtitle: 'Traduttore Contestuale di Tavole Manga e Fumetti',
      uploadBtn: 'Carica Immagine',
      uploadTooltip: 'Carica una pagina PNG, JPG o WEBP (o trascina / Ctrl+V)',
      demoBtn: 'Prova Pagina Demo',
      demoTooltip: 'Genera una pagina manga di esempio a 3 vignette con nuvolette già analizzate',
      aiTranslateBtn: 'Traduci con AI',
      aiTranslateTooltip: 'Rileva, ordina e traduci tutti i testi usando la tua chiave Gemini API',
      dirRtl: 'RTL Manga',
      dirRtlTooltip: 'Ordine di lettura da Destra a Sinistra (Manga giapponesi)',
      dirLtr: 'LTR Comic',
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
      themeCleanWhite: 'Clean White',
      themeAmoledDark: 'AMOLED Dark',
      themeTooltip: 'Alterna tema Clean White / AMOLED Dark',
      apiSettingsBtn: 'Chiave API',
      apiSettingsTooltip: 'Configura la chiave Google Gemini API (BYOK)',
      exportBtn: 'Esporta',
      exportTooltip: 'Esporta la pagina finale pulita e impaginata',
      exportPng: 'Esporta PNG (Senza perdita)',
      exportJpg: 'Esporta JPG (Qualità 92%)',
      addBoxBtn: 'Nuovo Box',
      addBoxTooltip: 'Aggiungi manualmente un box di testo (Modalità Offline)',
      editTextBtn: 'Testo',
      editTextTooltip: 'Vai al testo del box selezionato (oppure doppio tap sul balloon)',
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
      emptyDesc: 'Trascina qui un file PNG/JPG/WEBP, incolla dagli appunti (Ctrl+V), carica un file oppure prova subito la pagina demo senza configurazione.',
      hintPaste: 'Incolla',
      hintPan: 'Sposta',
      hintZoom: 'Zoom',
      hintUndo: 'Annulla',
      aiLoadingTitle: 'Analisi pagina con Gemini in corso...',
      aiLoadingSub: 'Rilevamento nuvolette, ordine di lettura e traduzione contestuale',
      tabTranslations: 'Traduzioni',
      tabContext: 'Contesto Serie',
      globalStyleTitle: 'Stile Tipografico Globale',
      applyAllBtn: 'Applica a Tutti',
      applyAllTooltip: 'Applica queste impostazioni tipografiche a tutti i box della pagina',
      fontLabel: 'Font',
      sizeLabel: 'Dim.',
      lineHeightLabel: 'Interl.',
      uppercaseLabel: 'Maiusc.',
      colorLabel: 'Colore',
      strokeLabel: 'Bordo',
      cardsEmptyText: 'Nessun box presente. Clicca "Traduci con AI", "Prova Pagina Demo" oppure "+ Nuovo Box" per iniziare offline.',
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
      modelLite: 'gemini-3.5-flash-lite (Predefinito — ultra-veloce, quota gratuita massima)',
      modelHydrogen: 'gemini-4-hydrogen (Gemini 4 veloce e preciso)',
      modelNeon: 'gemini-4-neon (Ragionamento avanzato per pagine dense)',
      modelHelium: 'Gemini Helium',
      modelCustom: 'ID Modello Personalizzato...',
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
      errReadImageData: 'Impossibile leggere i dati dell’immagine.'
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
    'gemini-4-neon',
    'gemini-helium'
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

    image: null,
    rawImageData: null,
    imageWidth: 0,
    imageHeight: 0,
    imageName: '',
    imageMimeType: 'image/png',
    imageDataUrl: '',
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
    fileInput: document.getElementById('fileInput'),
    btnUpload: document.getElementById('btnUpload'),
    btnEmptyUpload: document.getElementById('btnEmptyUpload'),
    btnDemo: document.getElementById('btnDemo'),
    btnEmptyDemo: document.getElementById('btnEmptyDemo'),
    btnTranslateAI: document.getElementById('btnTranslateAI'),

    readingDirToggle: document.getElementById('readingDirToggle'),
    sourceLang: document.getElementById('sourceLang'),
    swapLangBtn: document.getElementById('swapLangBtn'),
    targetLang: document.getElementById('targetLang'),
    uiLangToggle: document.getElementById('uiLangToggle'),

    btnTheme: document.getElementById('btnTheme'),
    themeIconSun: document.getElementById('themeIconSun'),
    themeIconMoon: document.getElementById('themeIconMoon'),
    themeLabel: document.getElementById('themeLabel'),

    btnApiSettings: document.getElementById('btnApiSettings'),
    apiStatusDot: document.getElementById('apiStatusDot'),

    exportDropdown: document.getElementById('exportDropdown'),
    btnExportMenu: document.getElementById('btnExportMenu'),
    exportMenu: document.getElementById('exportMenu'),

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
      return {
        seriesTitle: String(parsed.seriesTitle || ''),
        toneNotes: String(parsed.toneNotes || ''),
        glossary: Array.isArray(parsed.glossary) && parsed.glossary.length
          ? parsed.glossary.map((g) => ({ name: String(g.name || ''), style: String(g.style || '') }))
          : [{ name: '', style: '' }],
        recurringTerms: String(parsed.recurringTerms || ''),
        previousSummary: String(parsed.previousSummary || '')
      };
    } catch {
      return deepClone(DEFAULT_CONTEXT);
    }
  }

  function persistContext() {
    try {
      safeStorageSet(STORAGE_KEYS.CONTEXT, JSON.stringify(state.context));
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
    dom.themeLabel.textContent = isAmoled ? t('themeAmoledDark') : t('themeCleanWhite');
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
  }

  // ------------------------------------------------------------------------
  // 7. Undo History
  // ------------------------------------------------------------------------
  function pushHistory() {
    state.history.push({
      boxes: cloneBoxes(state.boxes),
      selectedId: state.selectedId
    });
    if (state.history.length > 40) {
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
    dom.btnUndo.disabled = state.history.length === 0;
    dom.btnDeleteSelected.disabled = !state.selectedId;
    if (dom.btnEditText) {
      dom.btnEditText.disabled = !state.selectedId;
    }
    dom.bubbleCountBadge.textContent = String(state.boxes.length);
  }

  // ------------------------------------------------------------------------
  // 8. Page Image Loading (Upload, Drag-Drop, Clipboard Paste)
  // ------------------------------------------------------------------------
  function loadImageFromDataUrl(dataUrl, name, mimeType, options = {}) {
    const img = new Image();
    img.onload = () => {
      state.image = img;
      state.imageWidth = img.naturalWidth;
      state.imageHeight = img.naturalHeight;
      state.imageName = name || 'page.png';
      state.imageMimeType = mimeType || 'image/png';
      state.imageDataUrl = dataUrl;
      state.isDemo = Boolean(options.isDemo);

      // Cache raw uncleaned pixel buffer for deterministic adaptive background & flood-fill
      try {
        const rawCanvas = document.createElement('canvas');
        rawCanvas.width = state.imageWidth;
        rawCanvas.height = state.imageHeight;
        const rawCtx = rawCanvas.getContext('2d', { willReadFrequently: true });
        rawCtx.drawImage(img, 0, 0, state.imageWidth, state.imageHeight);
        state.rawImageData = rawCtx.getImageData(0, 0, state.imageWidth, state.imageHeight).data;
      } catch {
        state.rawImageData = null;
      }

      dom.pageCanvas.width = state.imageWidth;
      dom.pageCanvas.height = state.imageHeight;
      dom.canvasStage.style.width = `${state.imageWidth}px`;
      dom.canvasStage.style.height = `${state.imageHeight}px`;

      dom.emptyState.hidden = true;
      dom.canvasStage.hidden = false;

      if (!options.keepBoxes) {
        state.boxes = options.initialBoxes ? cloneBoxes(options.initialBoxes) : [];
        state.selectedId = state.boxes.length ? state.boxes[0].id : null;
        state.history = [];
      }

      updatePageMeta();
      fitToViewport();
      renderCanvas();
      renderOverlay();
      renderCards();
      updateToolbarButtons();

      if (!options.silent) {
        showToast(options.isDemo ? t('toastDemoLoaded') : t('toastImageLoaded'), 'success');
      }
    };
    img.src = dataUrl;
  }

  function handleFileUpload(file) {
    if (!file) return;
    const validTypes = ['image/png', 'image/jpeg', 'image/webp'];
    if (!validTypes.includes(file.type)) {
      showToast(t('errInvalidImageType'), 'error');
      return;
    }
    const reader = new FileReader();
    reader.onload = (e) => {
      loadImageFromDataUrl(e.target.result, file.name, file.type);
    };
    reader.readAsDataURL(file);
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
  function normToPx(normBox) {
    const [ymin, xmin, ymax, xmax] = normBox;
    const x = (xmin / 1000) * state.imageWidth;
    const y = (ymin / 1000) * state.imageHeight;
    const w = Math.max(8, ((xmax - xmin) / 1000) * state.imageWidth);
    const h = Math.max(8, ((ymax - ymin) / 1000) * state.imageHeight);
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
   * Samples pixels along the inner perimeter of the box from rawImageData,
   * filters out border/letter ink outliers, and returns median RGB + luminance.
   */
  function analyzeBoxBackground(normBox) {
    const fallback = { r: 255, g: 255, b: 255, lum: 255, isDark: false, cssColor: 'rgb(255, 255, 255)' };
    if (!state.rawImageData || !state.imageWidth || !state.imageHeight) return fallback;

    const W = state.imageWidth;
    const H = state.imageHeight;
    const data = state.rawImageData;
    const { x, y, w, h } = normToPx(normBox);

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

  function detectBubbleInterior(normBox, bgInfo) {
    if (!state.rawImageData || !state.imageWidth || !state.imageHeight) return null;

    const bg = bgInfo || analyzeBoxBackground(normBox);
    const W = state.imageWidth;
    const H = state.imageHeight;
    const data = state.rawImageData;
    const { x, y, w, h } = normToPx(normBox);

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

  function renderVerticalText(ctx, item, displayText, x, y, w, h) {
    const fontWeight = item.type === 'sfx' || item.fontFamily === 'Bangers' || item.fontFamily === 'Comic Neue' || !item.fontFamily ? '700' : '600';
    const fontStyle = item.type === 'thought' ? 'italic' : 'normal';
    const lineHeightRatio = clamp(Number(item.lineHeight) || 1.15, 0.9, 2.5);
    const padX = Math.max(4, w * 0.05);
    const padY = Math.max(4, h * 0.05);
    const maxWidth = Math.max(14, w - padX * 2);
    const maxHeight = Math.max(14, h - padY * 2);

    const charCount = Math.max(1, Array.from(displayText.replace(/\s+/g, '')).length);
    const absMin = Math.max(8, Math.round(state.imageWidth * 0.008));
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

  function renderCanvas() {
    if (!state.image) return;
    ctx2d.clearRect(0, 0, state.imageWidth, state.imageHeight);
    ctx2d.drawImage(state.image, 0, 0, state.imageWidth, state.imageHeight);

    const imgKey = `${state.imageWidth}x${state.imageHeight}_${state.imageDataUrl.length}`;

    for (const item of state.boxes) {
      const { x, y, w, h } = normToPx(item.box);
      const boxKey = `${imgKey}_${item.box.join(',')}`;

      if (item._bgKey !== boxKey) {
        item._cachedBg = analyzeBoxBackground(item.box);
        item._bgKey = boxKey;
      }
      const bgInfo = item._cachedBg || { r: 255, g: 255, b: 255, lum: 255, isDark: false, cssColor: 'rgb(255, 255, 255)' };

      // 1. Adaptive Clean Bubble Mask (supports white, aged/yellowed, colored, and dark balloons)
      if (item.cleanBubble) {
        let usedFloodFill = false;
        if (item.type === 'dialogue' || item.type === 'thought' || item.type === 'narration') {
          if (item._maskKey !== boxKey) {
            item._cachedMask = detectBubbleInterior(item.box, bgInfo);
            item._maskKey = boxKey;
          }
          if (item._cachedMask) {
            stampMaskToCanvas(ctx2d, item._cachedMask);
            usedFloodFill = true;
          }
        }

        if (!usedFloodFill) {
          const bgColor = bgInfo.cssColor;
          const inset = Math.max(2, Math.min(w, h) * 0.03);
          ctx2d.save();
          ctx2d.fillStyle = bgColor;
          ctx2d.shadowColor = bgColor;
          ctx2d.shadowBlur = Math.max(2, Math.min(w, h) * 0.03);

          if (item.type === 'dialogue' || item.type === 'thought') {
            // Superellipse-like rounded box with inset cleans wide/vintage speech balloons cleanly without clipping outlines
            const cornerR = Math.min(w, h) * 0.32;
            drawRoundedRectPath(
              ctx2d,
              x + inset,
              y + inset,
              Math.max(4, w - inset * 2),
              Math.max(4, h - inset * 2),
              cornerR
            );
            ctx2d.fill();
          } else {
            drawRoundedRectPath(
              ctx2d,
              x + inset,
              y + inset,
              Math.max(4, w - inset * 2),
              Math.max(4, h - inset * 2),
              Math.min(8, Math.min(w, h) * 0.1)
            );
            ctx2d.fill();
          }
          ctx2d.restore();
        }
      }

      // 2. Typeset Translated Text (Horizontal or Vertical 縦書き + CJK-Aware Auto-Fit)
      if (item.showText && item.translatedText && item.translatedText.trim()) {
        ctx2d.save();

        const defaultUpper = item.type === 'sfx' || item.type === 'dialogue' || item.type === 'thought' || item.type === 'narration';
        const isUpper = item.uppercase !== undefined ? item.uppercase : (defaultUpper ? state.globalStyle.uppercase : false);
        const displayText = isUpper ? item.translatedText.toUpperCase() : item.translatedText;

        if (item.verticalText) {
          renderVerticalText(ctx2d, item, displayText, x, y, w, h);
          ctx2d.restore();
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
        const baseAbsMin = Math.max(6, Math.round(state.imageWidth * 0.006 * 10) / 10);

        // For CJK text, compute a readable minimum proportional to balloon height/area so text spreads cleanly across multiple lines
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
            ctx2d.font = `${fontStyle} ${fontWeight} ${trySize}px ${fontStack}`;

            if (!isCjkText) {
              let maxWordWidth = 0;
              for (let wi = 0; wi < words.length; wi++) {
                const ww = ctx2d.measureText(words[wi]).width;
                if (ww > maxWordWidth) maxWordWidth = ww;
              }
              if (maxWordWidth > maxWidth && trySize > minFontSize) {
                continue;
              }
            }

            const attempt = wrapLines(ctx2d, displayText, maxWidth, trySize <= minFontSize);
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
          ctx2d.font = `${fontStyle} ${fontWeight} ${fontSize}px ${fontStack}`;
          wrapped = wrapLines(ctx2d, displayText, maxWidth, true);
        }

        ctx2d.font = `${fontStyle} ${fontWeight} ${fontSize}px ${fontStack}`;
        ctx2d.textAlign = 'center';
        ctx2d.textBaseline = 'middle';

        const lines = wrapped ? wrapped.lines : [];
        const lineStep = fontSize * lineHeightRatio;
        const totalHeight = lines.length * lineStep;

        const centerX = x + w / 2;
        const startY = y + h / 2 - totalHeight / 2 + lineStep / 2;

        const strokeW = Number(item.strokeWidth) || 0;
        if (strokeW > 0) {
          ctx2d.lineJoin = 'round';
          ctx2d.miterLimit = 2;
          ctx2d.lineWidth = strokeW * 2;
          ctx2d.strokeStyle = getContrastStrokeColor(item.textColor);
        }

        ctx2d.fillStyle = item.textColor || '#0F172A';

        lines.forEach((line, idx) => {
          const ly = startY + idx * lineStep;
          if (strokeW > 0) {
            ctx2d.strokeText(line, centerX, ly);
          }
          ctx2d.fillText(line, centerX, ly);
        });

        ctx2d.restore();
      }
    }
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
    dom.ctxSeriesTitle.value = state.context.seriesTitle;
    dom.ctxToneNotes.value = state.context.toneNotes;
    dom.ctxRecurringTerms.value = state.context.recurringTerms;
    dom.ctxPrevSummary.value = state.context.previousSummary;
    renderGlossary();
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

    const dataUrl = off.toDataURL('image/png');
    loadImageFromDataUrl(dataUrl, 'demo_page_01.png', 'image/png', {
      isDemo: true,
      initialBoxes: demoBoxes
    });
  }

  // ------------------------------------------------------------------------
  // 15. Google Gemini API Integration (BYOK)
  // ------------------------------------------------------------------------
  function buildGeminiPrompt() {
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

    const glossaryLines = state.context.glossary
      .filter((g) => g.name.trim() || g.style.trim())
      .map((g) => `- ${g.name.trim() || 'Character'}: ${g.style.trim()}`)
      .join('\n');

    const contextBlock = [
      state.context.seriesTitle ? `Series Title: ${state.context.seriesTitle}` : '',
      state.context.toneNotes ? `Genre / Tone: ${state.context.toneNotes}` : '',
      glossaryLines ? `Character Glossary:\n${glossaryLines}` : '',
      state.context.recurringTerms ? `Recurring Terms:\n${state.context.recurringTerms}` : '',
      state.context.previousSummary ? `Previous Page Dialogue Summary (for narrative continuity):\n${state.context.previousSummary}` : ''
    ].filter(Boolean).join('\n\n');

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

  async function callGeminiApi(payload, modelId) {
    const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(modelId)}:generateContent`;
    const timeoutMs = 90000;
    const controller = typeof AbortController === 'function' ? new AbortController() : null;
    const timeoutId = controller ? setTimeout(() => controller.abort(), timeoutMs) : null;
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
        throw new Error(t('errTimeout', { sec: Math.round(timeoutMs / 1000) }));
      }
      throw new Error(t('errNetwork'));
    } finally {
      if (timeoutId !== null) clearTimeout(timeoutId);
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
        throw new Error(t('errRateLimit'));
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

  async function translatePageWithAI() {
    if (!state.image) {
      showToast(t('toastNoImage'), 'warning');
      return;
    }
    if (!state.apiKey || !state.apiKey.trim()) {
      showToast(t('toastNoApiKey'), 'warning');
      openApiModal();
      return;
    }

    const modelId = getActiveModel();
    const base64Data = state.imageDataUrl.split(',')[1];
    if (!base64Data) {
      showToast(t('errReadImageData'), 'error');
      return;
    }

    dom.aiLoadingOverlay.hidden = false;
    dom.btnTranslateAI.disabled = true;

    try {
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

      const payload = {
        contents: [
          {
            parts: [
              { text: buildGeminiPrompt() },
              {
                inlineData: {
                  mimeType: state.imageMimeType || 'image/png',
                  data: base64Data
                }
              }
            ]
          }
        ],
        generationConfig
      };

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

      pushHistory();
      const baseFontSize = Math.max(16, Math.round(state.imageWidth * 0.022));
      const explicitVerticalSource = ['Japanese', 'Chinese', 'Korean'].includes(state.sourceLang);
      const vertTargetDefault = isDefaultVerticalTarget();
      const imgKey = `${state.imageWidth}x${state.imageHeight}_${state.imageDataUrl.length}`;

      state.boxes = parsed.items.map((rawItem) => {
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

        const bgInfo = analyzeBoxBackground(seedBox);

        if (type === 'dialogue' || type === 'thought' || type === 'narration') {
          const detected = detectBubbleInterior(seedBox, bgInfo);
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
            const pxW = ((boxCoords[3] - boxCoords[1]) / 1000) * state.imageWidth;
            const pxH = ((boxCoords[2] - boxCoords[0]) / 1000) * state.imageHeight;
            if (pxH > pxW * 1.45) {
              const targetPxW = Math.min(pxH * 0.72, state.imageWidth * 0.22);
              const targetNormW = Math.round((targetPxW / state.imageWidth) * 1000);
              const centerNormX = Math.round((boxCoords[1] + boxCoords[3]) / 2);
              const newXmin = clamp(Math.round(centerNormX - targetNormW / 2), 8, 980);
              const newXmax = clamp(Math.round(centerNormX + targetNormW / 2), 20, 992);
              if (newXmax - newXmin > boxCoords[3] - boxCoords[1]) {
                boxCoords = [boxCoords[0], newXmin, boxCoords[2], newXmax];
              }
            }
          }
        }

        // Re-evaluate final box background luminance for auto dark-balloon text contrast
        const finalBg = analyzeBoxBackground(boxCoords);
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

      state.selectedId = state.boxes[0]?.id || null;

      if (parsed.page_summary) {
        state.context.previousSummary = String(parsed.page_summary).trim();
        dom.ctxPrevSummary.value = state.context.previousSummary;
        persistContext();
      }

      renderCanvas();
      renderOverlay();
      renderCards();
      updateToolbarButtons();
      showToast(t('toastAiDone', { n: state.boxes.length }), 'success');
    } catch (err) {
      showToast(err.message || t('errNetwork'), 'error', 6500);
    } finally {
      dom.aiLoadingOverlay.hidden = true;
      dom.btnTranslateAI.disabled = false;
    }
  }

  // ------------------------------------------------------------------------
  // 16. Export Final Page (PNG / JPG)
  // ------------------------------------------------------------------------
  function exportFinalPage(format) {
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
  // 18. Event Bindings
  // ------------------------------------------------------------------------
  function bindEvents() {
    dom.btnUpload.addEventListener('click', () => dom.fileInput.click());
    dom.btnEmptyUpload.addEventListener('click', () => dom.fileInput.click());
    dom.fileInput.addEventListener('change', (e) => {
      if (e.target.files?.[0]) handleFileUpload(e.target.files[0]);
      e.target.value = '';
    });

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
      const file = e.dataTransfer?.files?.[0];
      if (file) handleFileUpload(file);
    });

    window.addEventListener('paste', (e) => {
      const items = e.clipboardData?.items;
      if (!items) return;
      for (const item of items) {
        if (item.type.startsWith('image/')) {
          const file = item.getAsFile();
          if (file) {
            handleFileUpload(file);
            break;
          }
        }
      }
    });

    dom.btnDemo.addEventListener('click', loadDemoPage);
    dom.btnEmptyDemo.addEventListener('click', loadDemoPage);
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

    dom.ctxSeriesTitle.addEventListener('input', () => {
      state.context.seriesTitle = dom.ctxSeriesTitle.value;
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
    updateToolbarButtons();
    bindEvents();
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(() => {
        if (state.image) renderCanvas();
      });
    }
  }

  init();
})();

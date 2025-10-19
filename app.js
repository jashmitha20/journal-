(() => {
  const editorSection = document.getElementById('editor');
  const gateSection = document.getElementById('online-gate');
  const entryEl = document.getElementById('entry');
  const promptsEl = document.getElementById('prompts');
  const saveHintEl = document.getElementById('save-hint');

  const STORAGE_KEY = 'burrow-notes:entries';
  const CURRENT_KEY = 'burrow-notes:currentDate';
  const prompts = [
    'What are you grateful for today?',
    'What felt warm or comforting this week?',
    'What do you want to gently let go of?',
    'A small joy you noticed today?',
    'Write a note to your future self.',
    'What does “home” feel like right now?'
  ];

  function pickPrompt(){
    const idx = Math.floor(Math.random() * prompts.length);
    return prompts[idx];
  }

  function getTodayKey(){
    const d = new Date();
    return d.toISOString().slice(0,10); // YYYY-MM-DD
  }

  function loadEntries(){
    try { return JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}'); }
    catch { return {}; }
  }

  function saveEntries(map){
    localStorage.setItem(STORAGE_KEY, JSON.stringify(map));
  }

  function showEditor(){
    gateSection.hidden = true;
    editorSection.hidden = false;
    promptsEl.textContent = pickPrompt();
    // Load today
    const entries = loadEntries();
    const today = getTodayKey();
    const current = entries[today] || '';
    entryEl.value = current;
  }

  function showGate(){
    editorSection.hidden = true;
    gateSection.hidden = false;
  }

  function updateByNetwork(){
    if (navigator.onLine) { showGate(); } else { showEditor(); }
  }

  window.addEventListener('online', updateByNetwork);
  window.addEventListener('offline', updateByNetwork);
  document.addEventListener('visibilitychange', () => {
    // If returning focus and offline, ensure editor is visible
    if (document.visibilityState === 'visible') updateByNetwork();
  });

  // Autosave with debounce
  let t;
  entryEl?.addEventListener('input', () => {
    saveHintEl.textContent = 'Saving…';
    clearTimeout(t);
    t = setTimeout(() => {
      const entries = loadEntries();
      const today = getTodayKey();
      entries[today] = entryEl.value;
      saveEntries(entries);
      saveHintEl.textContent = 'Autosaved locally';
    }, 400);
  });

  // Service worker registration (for offline cache of static assets)
  if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('./sw.js').catch(() => {/* ignore */});
    });
  }

  // Initial render
  updateByNetwork();
})();

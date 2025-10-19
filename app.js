(() => {
  const editorSection = document.getElementById('editor');
  const gateSection = document.getElementById('online-gate');
  const entryEl = document.getElementById('entry');
  const promptsEl = document.getElementById('prompts');
  const saveHintEl = document.getElementById('save-hint');
  const currentDateEl = document.getElementById('current-date');
  const prevDayBtn = document.getElementById('prev-day');
  const nextDayBtn = document.getElementById('next-day');

  const STORAGE_KEY = 'burrow-notes:entries';
  const CURRENT_KEY = 'burrow-notes:currentDate';
  let currentDate = getTodayKey();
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

  function formatDateDisplay(dateKey){
    const d = new Date(dateKey + 'T00:00:00');
    const today = new Date().toISOString().slice(0,10);
    if (dateKey === today) return 'Today';
    const yesterday = new Date(Date.now() - 86400000).toISOString().slice(0,10);
    if (dateKey === yesterday) return 'Yesterday';
    return d.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' });
  }

  function changeDate(offset){
    const d = new Date(currentDate + 'T00:00:00');
    d.setDate(d.getDate() + offset);
    currentDate = d.toISOString().slice(0,10);
    loadCurrentEntry();
  }

  function loadEntries(){
    try { return JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}'); }
    catch { return {}; }
  }

  function saveEntries(map){
    localStorage.setItem(STORAGE_KEY, JSON.stringify(map));
  }

  function loadCurrentEntry(){
    const entries = loadEntries();
    const entry = entries[currentDate] || '';
    entryEl.value = entry;
    if (currentDateEl) currentDateEl.textContent = formatDateDisplay(currentDate);
    
    // Update save hint to show if there are existing entries
    const entryCount = Object.keys(entries).length;
    if (entryCount > 1) {
      saveHintEl.textContent = `${entryCount} entries saved locally`;
    } else if (entry) {
      saveHintEl.textContent = 'Entry saved locally';
    } else {
      saveHintEl.textContent = 'Start writing - auto-saves locally';
    }
  }

  function showEditor(){
    gateSection.hidden = true;
    editorSection.hidden = false;
    promptsEl.textContent = pickPrompt();
    currentDate = getTodayKey(); // Reset to today when opening editor
    loadCurrentEntry();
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
      entries[currentDate] = entryEl.value;
      saveEntries(entries);
      saveHintEl.textContent = 'Saved locally ✓';
    }, 400);
  });

  // Date navigation event listeners
  prevDayBtn?.addEventListener('click', () => {
    console.log('Previous day clicked');
    changeDate(-1);
  });
  nextDayBtn?.addEventListener('click', () => {
    console.log('Next day clicked');
    changeDate(1);
  });
  
  // Debug: Log if buttons are found
  console.log('Navigation buttons found:', { prevDayBtn: !!prevDayBtn, nextDayBtn: !!nextDayBtn });

  // Service worker registration (for offline cache of static assets)
  if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('./sw.js').catch(() => {/* ignore */});
    });
  }

  // Initial render
  updateByNetwork();
})();

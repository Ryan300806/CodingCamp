// ============================================================
// ── CONSTANTS & CONFIG ──────────────────────────────────────
// ============================================================
//
// Application-wide constants: Local Storage keys, timer
// duration, greeting hour ranges, and other shared config.
//
// STORAGE_KEYS  — keys used for localStorage read/write
// TIMER_DURATION — default Pomodoro session length in seconds
// GREETING_RANGES — hour boundaries for morning/afternoon/evening
//
// ============================================================

/** Keys used to read/write data from/to Local Storage. */
const STORAGE_KEYS = {
  TASKS: 'tasks',
  LINKS: 'quickLinks',
  THEME: 'theme',
  USERNAME: 'username',
};

/** Default Pomodoro session length in seconds (25 minutes). */
const TIMER_DURATION = 1500; // 25 minutes in seconds

// ============================================================
// ── LOCAL STORAGE HELPERS ───────────────────────────────────
// ============================================================
//
// Thin wrappers around localStorage that handle JSON
// serialisation/deserialisation and catch exceptions.
//
// isStorageAvailable() — returns boolean; performs write-test
// saveToStorage(key, value) — JSON.stringify + setItem; catches
//   StorageError and shows the warning banner
// loadFromStorage(key, defaultValue) — getItem + JSON.parse;
//   returns defaultValue if key absent or JSON is corrupt
//
// ============================================================

/**
 * Displays the storage unavailability warning banner.
 * Removes the "hidden" class from the #storage-warning element.
 */
function showStorageWarning() {
  const banner = document.getElementById('storage-warning');
  if (banner) banner.classList.remove('hidden');
}

/**
 * Tests whether localStorage is available and writable.
 * Performs a write-then-delete round-trip to confirm availability.
 * @returns {boolean} true if localStorage is available, false otherwise.
 */
function isStorageAvailable() {
  try {
    const testKey = '__storage_test__';
    localStorage.setItem(testKey, '1');
    localStorage.removeItem(testKey);
    return true;
  } catch (e) {
    return false;
  }
}

/**
 * Serializes a value to JSON and saves it to localStorage.
 * If saving fails (e.g. storage full or unavailable), shows the
 * warning banner instead of crashing.
 * @param {string} key   - The localStorage key to write to.
 * @param {*}      value - The value to serialize and store.
 */
function saveToStorage(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (e) {
    showStorageWarning();
  }
}

/**
 * Reads a value from localStorage and parses it from JSON.
 * Returns defaultValue if the key does not exist or if the
 * stored JSON is corrupt (parse error).
 * @param {string} key           - The localStorage key to read from.
 * @param {*}      [defaultValue=null] - Fallback value when key is absent or data is corrupt.
 * @returns {*} The parsed value, or defaultValue on failure.
 */
function loadFromStorage(key, defaultValue = null) {
  try {
    const raw = localStorage.getItem(key);
    return raw !== null ? JSON.parse(raw) : defaultValue;
  } catch (e) {
    console.warn(`[Storage] Failed to read key "${key}":`, e);
    return defaultValue;
  }
}

// ============================================================
// ── GREETING WIDGET ─────────────────────────────────────────
// ============================================================
//
// Displays a real-time clock (HH:MM:SS), today's date in
// Indonesian locale, and a time-of-day greeting.
//
// formatClock(date)           — returns "HH:MM:SS" string
// formatDate(date)            — returns "Hari, DD Bulan YYYY"
// getGreeting(hour)           — returns one of three greeting strings
// buildGreetingMessage(hour, username) — assembles full greeting
// updateGreeting()            — updates all greeting DOM nodes
// handleUsernameSetup()       — shows modal if no username saved
// initGreeting()              — bootstraps clock interval + username
//
// ============================================================

/** English day names, indexed by Date.getDay() (0 = Sunday). */
const DAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

/** English month names, indexed by Date.getMonth() (0 = January). */
const MONTHS = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December',
];

/**
 * Formats a Date object as a zero-padded HH:MM:SS string.
 * Each component is padded to two digits using String.padStart.
 * @param {Date} date - The Date object to format.
 * @returns {string} Time string in "HH:MM:SS" format, e.g. "07:04:59".
 */
function formatClock(date) {
  const hh = String(date.getHours()).padStart(2, '0');
  const mm = String(date.getMinutes()).padStart(2, '0');
  const ss = String(date.getSeconds()).padStart(2, '0');
  return `${hh}:${mm}:${ss}`;
}

/**
 * Formats a Date object as a full English date string.
 * Uses manually defined arrays for day and month names to ensure
 * consistent output regardless of browser locale settings.
 * @param {Date} date - The Date object to format.
 * @returns {string} Date string in "Day, Month DD, YYYY" format,
 *   e.g. "Tuesday, January 27, 2026".
 */
function formatDate(date) {
  const day = DAYS[date.getDay()];
  const dd = date.getDate();
  const month = MONTHS[date.getMonth()];
  const yyyy = date.getFullYear();
  return `${day}, ${month} ${dd}, ${yyyy}`;
}

/**
 * Returns the greeting string based on the hour.
 * @param {number} hour - Hour of the day (0-23).
 * @returns {string} One of three greetings.
 */
function getGreeting(hour) {
  if (hour >= 5 && hour < 12) {
    return 'Good Morning';
  } else if (hour >= 12 && hour < 18) {
    return 'Good Afternoon';
  } else {
    return 'Good Evening';
  }
}

/**
 * Assembles the full greeting message.
 * @param {number} hour - Current hour.
 * @param {string} username - User name.
 * @returns {string} Full greeting message.
 */
function buildGreetingMessage(hour, username) {
  const greeting = getGreeting(hour);
  if (username) {
    return `${greeting}, ${username}!`;
  }
  return `${greeting}!`;
}

/**
 * Updates clock, date, and greeting elements on the page.
 */
function updateGreeting() {
  const now = new Date();
  const clockElement = document.getElementById('clock');
  const dateElement = document.getElementById('date');
  const greetingTextElement = document.getElementById('greeting-text');
  const greetingIconElement = document.getElementById('greeting-icon');

  if (clockElement) clockElement.textContent = formatClock(now);
  if (dateElement) dateElement.textContent = formatDate(now);

  const hour = now.getHours();
  const username = loadFromStorage(STORAGE_KEYS.USERNAME, '');
  const greeting = getGreeting(hour);

  if (greetingTextElement) {
    greetingTextElement.textContent = buildGreetingMessage(hour, username);
  }

  if (greetingIconElement) {
    let icon = '🌙';
    if (greeting === 'Good Morning') {
      icon = '☀️';
    } else if (greeting === 'Good Afternoon') {
      icon = '🌤️';
    }
    greetingIconElement.textContent = icon;
  }
}

/**
 * Handles username modal display and input submission.
 */
function handleUsernameSetup() {
  const modal = document.getElementById('username-modal-overlay');
  const input = document.getElementById('username-input');
  const warning = document.getElementById('username-warning');
  const submitBtn = document.getElementById('username-submit-btn');

  const savedName = loadFromStorage(STORAGE_KEYS.USERNAME, '');
  if (!savedName) {
    if (modal) modal.classList.remove('hidden');
  } else {
    if (modal) modal.classList.add('hidden');
  }

  if (submitBtn && input) {
    const handleSave = () => {
      const name = input.value.trim();
      if (!name) {
        if (warning) warning.classList.remove('hidden');
      } else {
        if (warning) warning.classList.add('hidden');
        saveToStorage(STORAGE_KEYS.USERNAME, name);
        if (modal) modal.classList.add('hidden');
        updateGreeting();
      }
    };

    submitBtn.onclick = handleSave;

    input.onkeydown = (e) => {
      if (e.key === 'Enter') {
        handleSave();
      }
    };
  }
}

/**
 * Initializes clock interval and username setup.
 */
function initGreeting() {
  updateGreeting();
  setInterval(updateGreeting, 1000);
  handleUsernameSetup();
}

// ============================================================
// ── FOCUS TIMER ─────────────────────────────────────────────
// ============================================================
//
// Pomodoro-style 25-minute countdown timer.
//
// formatTimer(seconds)       — converts seconds to "MM:SS"
// startTimer()               — starts setInterval; disables Start btn
// stopTimer()                — clears interval; re-enables Start btn
// resetTimer()               — stops + resets remainingSeconds = 1500
// handleTimerTick()          — decrements by 1; triggers notification at 0
// playNotificationSound()    — optional Web Audio API beep
// initTimer()                — wires up button event listeners
//
// ============================================================

// ── Timer state (module-level, not exported) ────────────────
let timerInterval = null;
let remainingSeconds = TIMER_DURATION; // 1500
let isTimerRunning = false;

/**
 * Converts a number of seconds into a zero-padded "MM:SS" string.
 * @param {number} seconds - Total seconds to format (e.g. 1500 → "25:00").
 * @returns {string} The formatted time string in "MM:SS" format.
 */
function formatTimer(seconds) {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  const mm = String(mins).padStart(2, '0');
  const ss = String(secs).padStart(2, '0');
  return `${mm}:${ss}`;
}

/**
 * Starts the countdown timer.
 * If the timer is already running, this is a no-op.
 * Disables the Start button and enables the Stop button,
 * then begins a 1-second interval that calls handleTimerTick.
 */
function startTimer() {
  if (isTimerRunning) return;

  isTimerRunning = true;

  const startBtn = document.getElementById('timer-start-btn');
  const stopBtn = document.getElementById('timer-stop-btn');
  if (startBtn) startBtn.disabled = true;
  if (stopBtn) stopBtn.disabled = false;

  timerInterval = setInterval(handleTimerTick, 1000);
}

/**
 * Stops the countdown timer without resetting it.
 * Clears the running interval, re-enables Start, and disables Stop.
 */
function stopTimer() {
  clearInterval(timerInterval);
  timerInterval = null;
  isTimerRunning = false;

  const startBtn = document.getElementById('timer-start-btn');
  const stopBtn = document.getElementById('timer-stop-btn');
  if (startBtn) startBtn.disabled = false;
  if (stopBtn) stopBtn.disabled = true;
}

/**
 * Resets the timer back to the initial TIMER_DURATION (25:00).
 * Stops any running interval, resets remainingSeconds, updates
 * the display, and hides the completion notification.
 */
function resetTimer() {
  stopTimer();
  remainingSeconds = TIMER_DURATION;

  const display = document.getElementById('timer-display');
  if (display) display.textContent = '25:00';

  const notification = document.getElementById('timer-notification');
  if (notification) notification.classList.add('hidden');
}

/**
 * Plays a simple notification sound using Web Audio API oscillator.
 */
function playNotificationSound() {
  try {
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextClass) return;
    const ctx = new AudioContextClass();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.type = 'sine';
    osc.frequency.setValueAtTime(880, ctx.currentTime);

    gain.gain.setValueAtTime(0, ctx.currentTime);
    gain.gain.linearRampToValueAtTime(0.3, ctx.currentTime + 0.05);
    gain.gain.setValueAtTime(0.3, ctx.currentTime + 0.4);
    gain.gain.linearRampToValueAtTime(0, ctx.currentTime + 0.5);

    osc.start(ctx.currentTime);
    osc.stop(ctx.currentTime + 0.5);
  } catch (e) {
    console.warn('[Timer] Audio failed to play:', e);
  }
}

/**
 * Called once per second while the timer is running.
 * Decrements remainingSeconds by exactly 1, updates the display,
 * and — when the countdown reaches 0 — stops the timer and shows
 * the completion notification.
 */
function handleTimerTick() {
  remainingSeconds -= 1;

  const display = document.getElementById('timer-display');
  if (display) display.textContent = formatTimer(remainingSeconds);

  if (remainingSeconds <= 0) {
    stopTimer();

    const notification = document.getElementById('timer-notification');
    if (notification) notification.classList.remove('hidden');

    playNotificationSound();
    setTimeout(() => {
      alert('Sesi fokus selesai! Istirahatlah sejenak.');
    }, 100);
  }
}

/**
 * Initializes focus timer buttons event listeners.
 */
function initTimer() {
  const startBtn = document.getElementById('timer-start-btn');
  const stopBtn = document.getElementById('timer-stop-btn');
  const resetBtn = document.getElementById('timer-reset-btn');

  if (startBtn) startBtn.addEventListener('click', startTimer);
  if (stopBtn) stopBtn.addEventListener('click', stopTimer);
  if (resetBtn) resetBtn.addEventListener('click', resetTimer);
}

// ============================================================
// ── TO-DO LIST ──────────────────────────────────────────────
// ============================================================
//
// CRUD task manager with duplicate prevention and inline editing.
//
// loadTasks()                 — reads from storage key "tasks"
// saveTasks(tasks)            — writes tasks array to storage
// renderTasks(tasks)          — rebuilds the task list DOM
// addTask(text)               — validates, creates Task obj, saves, renders
// deleteTask(id)              — filters out task by id, saves, renders
// toggleTaskComplete(id)      — flips completed flag, saves, renders
// editTask(id, newText)       — validates newText; updates or cancels
// isDuplicateTask(text, tasks)— case-insensitive duplicate check
// initTodo()                  — loads, renders, wires input/button listeners
//
// ============================================================

let currentlyEditingTaskId = null;

function loadTasks() {
  return loadFromStorage(STORAGE_KEYS.TASKS, []);
}

function saveTasks(tasks) {
  saveToStorage(STORAGE_KEYS.TASKS, tasks);
}

function isDuplicateTask(text, tasks) {
  const normalizedText = text.trim().toLowerCase();
  return tasks.some(task => task.text.trim().toLowerCase() === normalizedText);
}

function renderTasks(tasks) {
  const listElement = document.getElementById('task-list');
  if (!listElement) return;

  listElement.innerHTML = '';
  
  tasks.forEach(task => {
    const li = document.createElement('li');
    li.className = 'task-item';
    li.dataset.id = task.id;

    if (currentlyEditingTaskId === task.id) {
      li.innerHTML = `
        <input type="text" class="task-edit-input" value="${task.text.replace(/"/g, '&quot;')}" aria-label="Edit task" />
        <button class="btn btn-primary btn-icon task-save-btn" aria-label="Save changes">💾</button>
        <button class="btn btn-secondary btn-icon task-cancel-btn" aria-label="Cancel editing">❌</button>
      `;
    } else {
      li.innerHTML = `
        <input type="checkbox" class="task-checkbox" ${task.completed ? 'checked' : ''} aria-label="Complete task" />
        <span class="task-text ${task.completed ? 'completed' : ''}">${task.text}</span>
        <button class="btn btn-secondary btn-icon task-edit-btn" aria-label="Edit task">✏️</button>
        <button class="btn btn-danger btn-icon task-delete-btn" aria-label="Delete task">🗑️</button>
      `;
    }

    listElement.appendChild(li);
  });
}

function addTask(text) {
  const trimmedText = text.trim();
  const warningElement = document.getElementById('todo-warning');

  if (!trimmedText) {
    if (warningElement) {
      warningElement.textContent = 'Tugas tidak boleh kosong.';
      warningElement.classList.remove('hidden');
    }
    return;
  }

  const tasks = loadTasks();
  if (isDuplicateTask(trimmedText, tasks)) {
    if (warningElement) {
      warningElement.textContent = 'Tugas sudah ada.';
      warningElement.classList.remove('hidden');
    }
    return;
  }

  if (warningElement) warningElement.classList.add('hidden');

  const newTask = {
    id: String(Date.now() + Math.random()),
    text: trimmedText,
    completed: false,
    createdAt: Date.now(),
  };

  tasks.push(newTask);
  saveTasks(tasks);
  renderTasks(tasks);

  const input = document.getElementById('todo-input');
  if (input) input.value = '';
}

function deleteTask(id) {
  let tasks = loadTasks();
  tasks = tasks.filter(task => task.id !== id);
  saveTasks(tasks);
  
  if (currentlyEditingTaskId === id) {
    currentlyEditingTaskId = null;
  }
  
  renderTasks(tasks);
}

function toggleTaskComplete(id) {
  const tasks = loadTasks();
  const task = tasks.find(t => t.id === id);
  if (task) {
    task.completed = !task.completed;
    saveTasks(tasks);
    renderTasks(tasks);
  }
}

function editTask(id, newText) {
  const trimmedText = newText.trim();
  const warningElement = document.getElementById('todo-warning');

  if (!trimmedText) {
    if (warningElement) {
      warningElement.textContent = 'Tugas tidak boleh kosong.';
      warningElement.classList.remove('hidden');
    }
    return;
  }

  const tasks = loadTasks();
  const otherTasks = tasks.filter(t => t.id !== id);
  if (isDuplicateTask(trimmedText, otherTasks)) {
    if (warningElement) {
      warningElement.textContent = 'Tugas sudah ada.';
      warningElement.classList.remove('hidden');
    }
    return;
  }

  if (warningElement) warningElement.classList.add('hidden');

  const task = tasks.find(t => t.id === id);
  if (task) {
    task.text = trimmedText;
    saveTasks(tasks);
  }

  currentlyEditingTaskId = null;
  renderTasks(tasks);
}

function initTodo() {
  const tasks = loadTasks();
  renderTasks(tasks);

  const addBtn = document.getElementById('todo-add-btn');
  const input = document.getElementById('todo-input');
  const listElement = document.getElementById('task-list');

  if (addBtn && input) {
    addBtn.addEventListener('click', () => {
      addTask(input.value);
    });

    input.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        addTask(input.value);
      }
    });
  }

  if (listElement) {
    listElement.addEventListener('click', (e) => {
      const target = e.target;
      const li = target.closest('.task-item');
      if (!li) return;

      const id = li.dataset.id;

      if (target.classList.contains('task-checkbox')) {
        toggleTaskComplete(id);
      } else if (target.classList.contains('task-delete-btn')) {
        deleteTask(id);
      } else if (target.classList.contains('task-edit-btn')) {
        currentlyEditingTaskId = id;
        renderTasks(loadTasks());
      } else if (target.classList.contains('task-cancel-btn')) {
        currentlyEditingTaskId = null;
        renderTasks(loadTasks());
      } else if (target.classList.contains('task-save-btn')) {
        const editInput = li.querySelector('.task-edit-input');
        if (editInput) {
          editTask(id, editInput.value);
        }
      }
    });

    listElement.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        const target = e.target;
        const li = target.closest('.task-item');
        if (!li) return;
        const id = li.dataset.id;

        if (target.classList.contains('task-edit-input')) {
          editTask(id, target.value);
        }
      }
    });
  }
}

// ============================================================
// ── QUICK LINKS ─────────────────────────────────────────────
// ============================================================
//
// Manages a set of saved URL shortcuts displayed as pill buttons.
//
// loadLinks()                 — reads from storage key "quickLinks"
// saveLinks(links)            — writes links array to storage
// renderLinks(links)          — rebuilds the links DOM
// addLink(name, url)          — validates, normalises URL, saves, renders
// deleteLink(id)              — filters out link by id, saves, renders
// normalizeURL(url)           — prepends "https://" if no protocol present
// initLinks()                 — loads, renders, wires button listener
//
// ============================================================

function loadLinks() {
  return loadFromStorage(STORAGE_KEYS.LINKS, []);
}

function saveLinks(links) {
  saveToStorage(STORAGE_KEYS.LINKS, links);
}

function normalizeURL(url) {
  const trimmed = url.trim();
  if (!/^https?:\/\//i.test(trimmed)) {
    return `https://${trimmed}`;
  }
  return trimmed;
}

function renderLinks(links) {
  const linksContainer = document.getElementById('links-list');
  if (!linksContainer) return;

  linksContainer.innerHTML = '';

  links.forEach(link => {
    const linkAnchor = document.createElement('a');
    linkAnchor.href = link.url;
    linkAnchor.target = '_blank';
    linkAnchor.rel = 'noopener noreferrer';
    linkAnchor.className = 'link-item';

    const nameSpan = document.createElement('span');
    nameSpan.textContent = link.name;
    linkAnchor.appendChild(nameSpan);

    const deleteBtn = document.createElement('button');
    deleteBtn.className = 'link-delete-btn';
    deleteBtn.dataset.id = link.id;
    deleteBtn.textContent = '×';
    deleteBtn.setAttribute('aria-label', `Hapus ${link.name}`);

    deleteBtn.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();
      deleteLink(link.id);
    });

    linkAnchor.appendChild(deleteBtn);
    linksContainer.appendChild(linkAnchor);
  });
}

function addLink(name, url) {
  const trimmedName = name.trim();
  const trimmedUrl = url.trim();
  const warningElement = document.getElementById('link-warning');

  if (!trimmedName || !trimmedUrl) {
    if (warningElement) {
      warningElement.textContent = 'Nama dan URL tidak boleh kosong.';
      warningElement.classList.remove('hidden');
    }
    return;
  }

  const normalizedUrl = normalizeURL(trimmedUrl);
  try {
    new URL(normalizedUrl);
  } catch (e) {
    if (warningElement) {
      warningElement.textContent = 'URL tidak valid.';
      warningElement.classList.remove('hidden');
    }
    return;
  }

  if (warningElement) warningElement.classList.add('hidden');

  const links = loadLinks();
  const newLink = {
    id: String(Date.now() + Math.random()),
    name: trimmedName,
    url: normalizedUrl,
  };

  links.push(newLink);
  saveLinks(links);
  renderLinks(links);

  const nameInput = document.getElementById('link-name-input');
  const urlInput = document.getElementById('link-url-input');
  if (nameInput) nameInput.value = '';
  if (urlInput) urlInput.value = '';
}

function deleteLink(id) {
  let links = loadLinks();
  links = links.filter(link => link.id !== id);
  saveLinks(links);
  renderLinks(links);
}

function initLinks() {
  const links = loadLinks();
  renderLinks(links);

  const addBtn = document.getElementById('link-add-btn');
  const nameInput = document.getElementById('link-name-input');
  const urlInput = document.getElementById('link-url-input');

  if (addBtn && nameInput && urlInput) {
    addBtn.addEventListener('click', () => {
      addLink(nameInput.value, urlInput.value);
    });

    const handleEnter = (e) => {
      if (e.key === 'Enter') {
        addLink(nameInput.value, urlInput.value);
      }
    };

    nameInput.addEventListener('keydown', handleEnter);
    urlInput.addEventListener('keydown', handleEnter);
  }
}

// ============================================================
// ── THEME MANAGER ───────────────────────────────────────────
// ============================================================
//
// Light/dark mode switcher backed by localStorage.
//
// applyTheme(theme)           — sets data-theme on <html>; saves to storage
// toggleTheme()               — reads current theme, applies its opposite
// initTheme()                 — reads stored preference or defaults to "light"
//
// ============================================================

/**
 * Applies the given theme to the application.
 * Sets the `data-theme` attribute on the <html> element,
 * saves the preference to Local Storage, and updates the
 * toggle button icon accordingly.
 * @param {'light'|'dark'} theme - The theme to apply.
 */
function applyTheme(theme) {
  document.documentElement.dataset.theme = theme;
  saveToStorage(STORAGE_KEYS.THEME, theme);

  const btn = document.getElementById('theme-toggle-btn');
  if (btn) {
    // Light mode shows moon icon (to switch to dark); dark mode shows sun icon (to switch to light)
    btn.textContent = theme === 'light' ? '🌙' : '☀️';
  }
}

/**
 * Toggles the current theme between 'light' and 'dark'.
 * Reads the active theme from the <html> element's data-theme attribute,
 * then calls applyTheme with the opposite value.
 */
function toggleTheme() {
  const currentTheme = document.documentElement.dataset.theme;
  const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
  applyTheme(newTheme);
}

/**
 * Initializes the Theme Manager on page load.
 * Reads the stored theme preference from Local Storage (defaulting to 'light'),
 * applies it, and wires up the click event listener on the toggle button.
 */
function initTheme() {
  const savedTheme = loadFromStorage(STORAGE_KEYS.THEME, 'light');
  applyTheme(savedTheme);

  const btn = document.getElementById('theme-toggle-btn');
  if (btn) {
    btn.addEventListener('click', toggleTheme);
  }
}

// ============================================================
// ── APP INIT ────────────────────────────────────────────────
// ============================================================
//
// Single DOMContentLoaded handler that bootstraps every module
// in the correct order: theme first (prevents flash of
// unstyled content), then greeting, timer, todo, and links.
//
document.addEventListener('DOMContentLoaded', () => {
  initTheme();
  initGreeting();
  initTimer();
  initTodo();
  initLinks();
});
//
// ============================================================

// ── MODULE EXPORTS (for unit / property-based tests) ────────
export {
  STORAGE_KEYS,
  TIMER_DURATION,
  isStorageAvailable,
  saveToStorage,
  loadFromStorage,
  showStorageWarning,
  applyTheme,
  toggleTheme,
  initTheme,
  DAYS,
  MONTHS,
  formatClock,
  formatDate,
  formatTimer,
  // Greeting functions
  getGreeting,
  buildGreetingMessage,
  updateGreeting,
  handleUsernameSetup,
  initGreeting,
  // Focus Timer functions
  playNotificationSound,
  initTimer,
  // To-do functions
  loadTasks,
  saveTasks,
  isDuplicateTask,
  renderTasks,
  addTask,
  deleteTask,
  toggleTaskComplete,
  editTask,
  initTodo,
  // Links functions
  loadLinks,
  saveLinks,
  normalizeURL,
  renderLinks,
  addLink,
  deleteLink,
  initLinks,
};

const STORAGE_KEY = 'eshkere.care.v0';

type InventoryStatus = 'owned' | 'planned';
interface Preferences {
  completed: Record<string, true>;
  inventory: Record<string, InventoryStatus>;
}

const emptyPreferences = (): Preferences => ({ completed: {}, inventory: {} });
const isStatus = (value: unknown): value is InventoryStatus => value === 'owned' || value === 'planned';

export function initCare(root: HTMLElement) {
  const all = <T extends HTMLElement>(selector: string) => Array.from(root.querySelectorAll<T>(selector));
  const panels = all<HTMLElement>('[data-module-panel]');
  const links = all<HTMLAnchorElement>('[data-module-link]');
  const checks = all<HTMLInputElement>('[data-step-id]');
  const inventory = all<HTMLSelectElement>('[data-supply-id]');
  const routines = all<HTMLElement>('[data-routine]').map((routine) => ({
    checks: Array.from(routine.querySelectorAll<HTMLInputElement>('[data-step-id]')),
    count: routine.querySelector<HTMLElement>('[data-routine-count]'),
    reset: routine.querySelector<HTMLButtonElement>('[data-reset-routine]'),
  }));
  const reset = root.querySelector<HTMLButtonElement>('[data-reset-all]');
  const status = root.querySelector<HTMLElement>('[data-reset-status]');
  const warning = root.querySelector<HTMLElement>('[data-storage-warning]');
  let preferences = emptyPreferences();
  let storageAvailable = true;

  const views = all<HTMLElement>('[data-view]');
  const tasks = all<HTMLAnchorElement>('.care-switch [data-task]');
  const looks = all<HTMLElement>('[data-look]');
  const lookLinks = all<HTMLAnchorElement>('[data-look-link]');
  const filters = all<HTMLInputElement>('[data-planned]');

  function selectFromUrl() {
    const hash = location.hash.slice(1);
    const target = document.getElementById(hash);
    const current = target?.closest<HTMLElement>('[data-module-panel]') ?? panels[0];
    const view = target?.closest<HTMLElement>('[data-view]') ?? current?.querySelector('[data-view]');
    for (const panel of panels) panel.hidden = panel !== current;
    for (const item of views) item.hidden = item !== view;
    for (const link of [...links, ...tasks]) {
      const active = link.dataset.moduleLink ? link.dataset.moduleLink === current?.id : link.hash === '#' + view?.id;
      if (active) link.setAttribute('aria-current', 'true');
      else link.removeAttribute('aria-current');
    }
    const look = target?.closest<HTMLElement>('[data-look]') ?? looks[0];
    for (const panel of looks) panel.hidden = panel !== look;
    for (const link of lookLinks) {
      if (link.hash === '#' + look?.id) link.setAttribute('aria-current', 'true');
      else link.removeAttribute('aria-current');
    }
    const map = current?.querySelector<HTMLElement>('.care-map');
    if (map) map.hidden = !view?.hasAttribute('data-routine');
  }

  function filterSupplies(filter: HTMLInputElement) {
    const kit = filter.closest('aside')!;
    let total = 0;
    for (const item of kit.querySelectorAll('li')) {
      const planned = item.querySelector('select')?.value === 'planned';
      if (planned) total++;
      item.hidden = filter.checked && !planned;
    }
    kit.querySelector('[data-total]')!.textContent = '(' + total + ')';
    kit.querySelector<HTMLElement>('[data-empty]')!.hidden = !filter.checked || total > 0;
  }
  for (const filter of filters) filter.addEventListener('change', () => filterSupplies(filter));

  function storageFailed() {
    storageAvailable = false;
    if (warning) warning.hidden = false;
  }

  function readPreferences(): Preferences {
    if (!storageAvailable) return preferences;
    let raw: string | null;
    try {
      raw = localStorage.getItem(STORAGE_KEY);
    } catch {
      storageFailed();
      return preferences;
    }

    const next = emptyPreferences();
    try {
      const saved: Partial<Preferences> | null = JSON.parse(raw ?? 'null');
      for (const { dataset: { stepId } } of checks) {
        if (stepId && saved?.completed?.[stepId] === true) next.completed[stepId] = true;
      }
      for (const { dataset: { supplyId } } of inventory) {
        if (!supplyId) continue;
        const value = saved?.inventory?.[supplyId];
        if (isStatus(value)) next.inventory[supplyId] = value;
      }
    } catch {
      // A malformed snapshot can be replaced by the next valid change.
    }
    return next;
  }

  function renderPreferences() {
    for (const check of checks) check.checked = !!preferences.completed[check.dataset.stepId ?? ''];
    for (const select of inventory) {
      select.value = preferences.inventory[select.dataset.supplyId ?? ''] ?? '';
      select.dataset.status = select.value;
    }
    filters.forEach(filterSupplies);
    for (const routine of routines) {
      const completed = routine.checks.filter((check) => check.checked).length;
      if (routine.count) {
        routine.count.textContent = `${completed} checked`;
        routine.count.hidden = false;
      }
      if (routine.reset) routine.reset.hidden = completed === 0;
    }
  }

  function updatePreferences(update: (next: Preferences) => void) {
    preferences = readPreferences();
    update(preferences);
    if (status) status.textContent = '';
    if (storageAvailable) {
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(preferences));
      } catch {
        storageFailed();
      }
    }
    renderPreferences();
  }

  for (const link of [...links, ...all<HTMLAnchorElement>('[data-task]')]) {
    link.addEventListener('click', (event) => {
      if (event.button !== 0 || event.metaKey || event.ctrlKey || event.altKey || event.shiftKey) return;
      event.preventDefault();
      if (location.hash !== link.hash) history.pushState(null, '', link.hash);
      selectFromUrl();
      const look = document.getElementById(link.hash.slice(1))?.closest<HTMLElement>('[data-look]');
      if (look) {
        look.querySelector('h3')?.focus({ preventScroll: true });
        root.querySelector('[data-look-nav]')?.scrollIntoView({ block: 'start', behavior: 'instant' });
        return;
      }
      if (link.closest('[data-view]')) {
        tasks.find(task => task.hasAttribute('aria-current'))?.focus({ preventScroll: true });
      }
      if (root.getBoundingClientRect().top < 0) window.scrollTo({ top: 0, behavior: 'instant' });
    });
  }
  window.addEventListener('hashchange', selectFromUrl);

  for (const check of checks) {
    const id = check.dataset.stepId;
    if (!id) continue;
    check.addEventListener('change', () => updatePreferences(({ completed }) => {
      if (check.checked) completed[id] = true;
      else delete completed[id];
    }));
  }
  for (const select of inventory) {
    const id = select.dataset.supplyId;
    if (!id) continue;
    select.addEventListener('change', () => updatePreferences(({ inventory }) => {
      if (isStatus(select.value)) inventory[id] = select.value;
      else delete inventory[id];
    }));
  }
  for (const routine of routines) {
    routine.reset?.addEventListener('click', () => {
      updatePreferences(({ completed }) => {
        for (const { dataset: { stepId } } of routine.checks) if (stepId) delete completed[stepId];
      });
      routine.checks[0]?.focus();
    });
  }

  reset?.addEventListener('click', () => {
    if (!window.confirm('Clear completion and inventory status for all Care modules?')) return;
    preferences = emptyPreferences();
    try {
      localStorage.removeItem(STORAGE_KEY);
      if (status) status.textContent = 'Care data reset.';
    } catch {
      storageFailed();
      if (status) status.textContent = 'This page was reset. Saved data could not be cleared.';
    }
    renderPreferences();
  });

  window.addEventListener('storage', (event) => {
    if (event.key !== STORAGE_KEY && event.key !== null) return;
    preferences = readPreferences();
    if (status) status.textContent = '';
    renderPreferences();
  });

  selectFromUrl();
  preferences = readPreferences();
  renderPreferences();
  for (const control of all<HTMLElement>('[data-state-control], [data-reset-all]')) control.hidden = false;
  root.dataset.enhanced = '';
}


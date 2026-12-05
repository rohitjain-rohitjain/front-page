// Front Page: background script.
//
// 1. "Open on every new tab": when you open a new tab and the setting is Yes,
//    the tab is switched to Front Page. When it is No, nothing happens and
//    Chrome's normal new tab page stays.
// 2. Clicking the toolbar icon always opens Front Page.
// 3. X panel: opens X profiles in slim, real Chrome windows (your normal X
//    login works there), docked beside the Front Page window or floating.

const PAGE = chrome.runtime.getURL('newtab.html');

/* ---------------- 1 & 2: new tab and toolbar icon ---------------- */
const NEW_TAB = /^(chrome|edge|brave):\/\/(newtab|new-tab-page)\/?$/i;
const handled = new Set();

async function newTabEnabled() {
  const r = await chrome.storage.local.get('fp_newtab');
  return r.fp_newtab !== false;          // default: Yes
}
async function maybeOpen(tab) {
  const url = tab.pendingUrl || tab.url || '';
  if (!NEW_TAB.test(url) || handled.has(tab.id)) return;
  if (!(await newTabEnabled())) return;
  handled.add(tab.id);
  chrome.tabs.update(tab.id, { url: PAGE });
}
chrome.tabs.onCreated.addListener(maybeOpen);
chrome.tabs.onUpdated.addListener((id, info, tab) => { if (info.url) maybeOpen(tab); });
chrome.tabs.onRemoved.addListener(id => handled.delete(id));
chrome.action.onClicked.addListener(() => chrome.tabs.create({ url: PAGE }));

/* ---------------- 3: X panel as docked windows ---------------- */
const SOCIAL_KEY = 'fp_social_v1';
const XWIN_KEY = 'fp_xwin';               // session: open X windows and the docked Front Page window
const WIDTHS = { s: 380, m: 460, l: 560 };
const profileUrl = h => 'https://x.com/' + encodeURIComponent(h);

async function getSocial() {
  const r = await chrome.storage.local.get(SOCIAL_KEY);
  return { on: false, placement: 'dock', width: 'm', slots: 1, handles: ['elonmusk', 'sama'], pick: ['elonmusk', 'sama'], reloadMin: 0, floatBounds: {}, ...(r[SOCIAL_KEY] || {}) };
}
async function setSocial(patch) {
  const s = { ...(await getSocial()), ...patch };
  await chrome.storage.local.set({ [SOCIAL_KEY]: s });
  return s;
}
async function getXwin() { return (await chrome.storage.session.get(XWIN_KEY))[XWIN_KEY] || { wins: [], main: null }; }
async function setXwin(v) { await chrome.storage.session.set({ [XWIN_KEY]: v }); }
let busy = false;   // ignore our own window closes while rebuilding

async function showX(mainWinId) {
  const s = await getSocial();
  await closeXWindows(true);   // start clean: close any X windows and restore Front Page's size
  const handles = s.handles.filter(Boolean);
  if (!handles.length) return;
  const n = Math.min(s.slots, 2, handles.length);
  const W = WIDTHS[s.width] || WIDTHS.m;
  const state = { wins: [], main: null };

  let area;   // where the X windows go
  if (s.placement === 'dock' && mainWinId) {
    const main = await chrome.windows.get(mainWinId);
    const prev = { left: main.left, top: main.top, width: main.width, height: main.height, state: main.state };
    if (main.state !== 'normal') await chrome.windows.update(mainWinId, { state: 'normal' });
    const mainW = Math.max(prev.width - W, 600);
    await chrome.windows.update(mainWinId, { left: prev.left, top: prev.top, width: mainW, height: prev.height });
    state.main = { id: mainWinId, prev };
    await setXwin(state);     // saved now, so Hide can always restore Front Page's size
    area = { left: prev.left + mainW, top: prev.top, width: W, height: prev.height };
  }

  for (let i = 0; i < n; i++) {
    const h = handles.includes(s.pick[i]) ? s.pick[i] : handles[i];
    let b;
    if (area) {
      const hh = Math.floor(area.height / n);
      b = { left: area.left, top: area.top + i * hh, width: area.width, height: hh };
    } else {
      b = s.floatBounds[i] || { left: 40 + i * 30, top: 60 + i * 30, width: W, height: 900 };
    }
    // Chrome refuses positions that are mostly off-screen (e.g. a saved spot on a
    // second display that isn't connected now). Then open at the default spot.
    let w;
    try { w = await chrome.windows.create({ url: profileUrl(h), type: 'popup', focused: i === 0, ...b }); }
    catch (e) { w = await chrome.windows.create({ url: profileUrl(h), type: 'popup', focused: i === 0, width: b.width, height: Math.min(b.height, 800) })
                  .catch(() => chrome.windows.create({ url: profileUrl(h), type: 'popup', focused: i === 0 })); }
    state.wins.push({ id: w.id, tabId: w.tabs && w.tabs[0] && w.tabs[0].id, slot: i, handle: h });
  }
  await setXwin(state);
  await setSocial({ on: true });
  setReloadAlarm(s.reloadMin);
}

// After a browser restart the X windows are gone, so start with the panel off.
chrome.runtime.onStartup.addListener(() => setSocial({ on: false }));

async function closeXWindows(restoreMain = true) {
  busy = true;
  const st = await getXwin();
  for (const w of st.wins) { try { await chrome.windows.remove(w.id); } catch (e) {} }
  if (restoreMain && st.main) {
    const p = st.main.prev;
    try {
      if (p.state === 'maximized' || p.state === 'fullscreen') await chrome.windows.update(st.main.id, { state: p.state });
      else await chrome.windows.update(st.main.id, { left: p.left, top: p.top, width: p.width, height: p.height });
    } catch (e) {}
  }
  await setXwin({ wins: [], main: null });
  busy = false;
}

async function hideX() {
  await closeXWindows(true);
  await setSocial({ on: false });
  chrome.alarms.clear('xreload');
}

async function pickX(slot, handle) {
  const s = await getSocial();
  const pick = [...s.pick]; pick[slot] = handle;
  await setSocial({ pick });
  const st = await getXwin();
  const w = st.wins.find(x => x.slot === slot);
  if (w && w.tabId) { await chrome.tabs.update(w.tabId, { url: profileUrl(handle) }); w.handle = handle; await setXwin(st); }
}

async function reloadX() {
  const st = await getXwin();
  for (const w of st.wins) {
    try { const win = await chrome.windows.get(w.id); if (win.state !== 'minimized' && w.tabId) chrome.tabs.reload(w.tabId); } catch (e) {}
  }
}
function setReloadAlarm(min) {
  chrome.alarms.clear('xreload');
  if (min) chrome.alarms.create('xreload', { periodInMinutes: min });
}
chrome.alarms.onAlarm.addListener(a => { if (a.name === 'xreload') reloadX(); });

// You closed an X window yourself: forget it. If none are left, switch the
// panel to Hide and give the Front Page window its full size back.
chrome.windows.onRemoved.addListener(async id => {
  if (busy) return;
  const st = await getXwin();
  if (!st.wins.some(w => w.id === id)) return;
  st.wins = st.wins.filter(w => w.id !== id);
  await setXwin(st);
  if (!st.wins.length) await hideX();
});
// Floating mode: remember where you put each X window.
chrome.windows.onBoundsChanged.addListener(async win => {
  const st = await getXwin();
  const w = st.wins.find(x => x.id === win.id);
  if (!w) return;
  const s = await getSocial();
  if (s.placement !== 'float') return;
  const floatBounds = { ...s.floatBounds, [w.slot]: { left: win.left, top: win.top, width: win.width, height: win.height } };
  await setSocial({ floatBounds });
});

chrome.runtime.onMessage.addListener((msg, sender, reply) => {
  if (!msg || !msg.x) return;
  const mainWin = sender.tab && sender.tab.windowId;
  const run = {
    show: () => showX(mainWin),
    hide: () => hideX(),
    pick: () => pickX(msg.slot, msg.handle),
    reload: () => reloadX(),
    apply: async () => { const s = await getSocial(); setReloadAlarm(s.on ? s.reloadMin : 0); if (s.on) await showX((await getXwin()).main?.id || mainWin); },
    status: async () => (await getXwin()).wins.length
  }[msg.x];
  if (!run) return;
  Promise.resolve(run()).then(r => reply({ ok: true, r })).catch(e => reply({ ok: false, err: e.message }));
  return true;
});

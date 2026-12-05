/* Front Page: X panel controls.

   "𝕏 panel: Show" opens your chosen X profile in a slim, real Chrome window
   (no tabs or toolbar). Because it is an ordinary Chrome window, your normal
   X login works. Placement:
     Dock     : the window sits beside Front Page, and the Front Page window
                narrows to make room. Hide gives it its full size back.
     Floating : the window opens where you last put it (e.g. on your second
                display) and remembers its position.
   The windows themselves are opened and tracked by background.js. */

const SOCIAL_KEY = 'fp_social_v1';
const MAX_HANDLES = 3, MAX_SLOTS = 2;
const hasRuntime = typeof chrome !== 'undefined' && chrome.runtime && chrome.runtime.sendMessage;

let social = { on: false, placement: 'dock', width: 'm', slots: 1, handles: ['elonmusk', 'sama'], pick: ['elonmusk', 'sama'], reloadMin: 0, floatBounds: {} };

const cleanHandle = h => (h || '').trim().replace(/^https?:\/\/(www\.)?(x|twitter)\.com\//i, '').replace(/^@/, '').split(/[/?#\s]/)[0];
const xSend = msg => hasRuntime ? chrome.runtime.sendMessage({ ...msg }).catch(() => null) : Promise.resolve(null);

async function initSocial() {
  const saved = await sget(SOCIAL_KEY);
  if (saved) social = { ...social, ...saved };
  // If the switch says Show but no X window is actually open (e.g. after a restart), set it to Hide.
  if (social.on) { const r = await xSend({ x: 'status' }); if (!r || !r.r) { social.on = false; await sset(SOCIAL_KEY, social); } }
  showSwitch();
  wireSocial();
  if (hasRuntime && chrome.storage && chrome.storage.onChanged) {
    chrome.storage.onChanged.addListener((ch, area) => {
      if (area === 'local' && ch[SOCIAL_KEY]) { social = { ...social, ...ch[SOCIAL_KEY].newValue }; showSwitch(); }
    });
  }
}

function showSwitch() {
  document.querySelectorAll('#xSeg button').forEach(b => b.classList.toggle('on', (b.dataset.x === '1') === !!social.on));
}

function renderXMenu() {
  const seg = (id, opts, cur) => `<div class="seg small" id="${id}">${opts.map(([v, l]) => `<button data-v="${v}" class="${String(cur) === String(v) ? 'on' : ''}">${l}</button>`).join('')}</div>`;
  const handles = social.handles;
  const slots = Math.min(social.slots, MAX_SLOTS);
  const picks = Array.from({ length: slots }, (_, i) => `
    <div class="soc-row"><span>${slots > 1 ? (i === 0 ? 'Top window' : 'Bottom window') : 'Showing'}</span>
      <select data-pick="${i}">${handles.map(h => `<option value="${esc(h)}" ${h === social.pick[i] ? 'selected' : ''}>@${esc(h)}</option>`).join('')}</select>
    </div>`).join('');
  $('xMenu').innerHTML = `
    <div class="lm-title">𝕏 panel</div>
    ${picks}
    <label class="x-lab">Saved profiles (up to ${MAX_HANDLES})
      <input id="socHandles" value="${esc(handles.map(h => '@' + h).join(', '))}" placeholder="@elonmusk, @sama" autocomplete="off">
    </label>
    <div class="soc-row"><span>Windows at once</span>${seg('socSlots', [[1, '1'], [2, '2']], social.slots)}</div>
    <div class="soc-row"><span>Placement</span>${seg('socPlace', [['dock', 'Dock beside'], ['float', 'Floating']], social.placement)}</div>
    <div class="soc-row"><span>Width</span>${seg('socWidth', [['s', 'S'], ['m', 'M'], ['l', 'L']], social.width)}</div>
    <div class="soc-row"><span>Reload every</span>${seg('socReload', [[0, 'Off'], [5, '5 min'], [10, '10 min']], social.reloadMin)}</div>
    <div class="x-actions">
      <button class="primary" id="socSave">Save</button>
      <button class="soc-icon" id="socReloadNow" title="Reload the X window now">↻ Reload X</button>
    </div>
    <p class="lm-note">The X profile opens in a slim, real Chrome window, so your X login works. "Dock beside" narrows this window to make room, and Hide restores it. "Floating" remembers where you put the window, e.g. on your second display. One window is lightest on memory and battery.</p>`;
}

function wireSocial() {
  $('xSeg').addEventListener('click', async e => {
    const b = e.target.closest('button'); if (!b) return;
    const on = b.dataset.x === '1';
    social.on = on; showSwitch();
    if (!hasRuntime) return;
    await xSend({ x: on ? 'show' : 'hide' });
  });
  $('xGear').addEventListener('click', e => {
    e.stopPropagation();
    const m = $('xMenu');
    if (m.hidden) renderXMenu();
    m.hidden = !m.hidden;
  });
  document.addEventListener('click', e => { if (!e.target.closest('.x-wrap')) $('xMenu').hidden = true; });

  const menu = $('xMenu');
  menu.addEventListener('click', async e => {
    const b = e.target.closest('button'); if (!b) return;
    const segEl = b.closest('.seg');
    if (segEl && b.dataset.v !== undefined) { segEl.querySelectorAll('button').forEach(x => x.classList.toggle('on', x === b)); return; }
    if (b.id === 'socReloadNow') { xSend({ x: 'reload' }); return; }
    if (b.id === 'socSave') {
      const val = id => $(id).querySelector('.on')?.dataset.v;
      const handles = [...new Set($('socHandles').value.split(/[,\s]+/).map(cleanHandle).filter(Boolean))].slice(0, MAX_HANDLES);
      social.handles = handles.length ? handles : social.handles;
      social.slots = Math.min(+val('socSlots') || 1, MAX_SLOTS);
      social.placement = val('socPlace') || 'dock';
      social.width = val('socWidth') || 'm';
      social.reloadMin = +val('socReload') || 0;
      social.pick = Array.from({ length: MAX_SLOTS }, (_, i) => social.handles.includes(social.pick[i]) ? social.pick[i] : social.handles[i] || social.handles[0]);
      await sset(SOCIAL_KEY, social);
      menu.hidden = true;
      await xSend({ x: 'apply' });
    }
  });
  menu.addEventListener('change', async e => {
    const i = e.target.dataset.pick; if (i === undefined) return;
    social.pick[+i] = e.target.value;
    await sset(SOCIAL_KEY, social);
    xSend({ x: 'pick', slot: +i, handle: e.target.value });
  });
}

initSocial();

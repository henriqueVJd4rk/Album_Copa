'use strict';

if ('serviceWorker' in navigator) {
  navigator.serviceWorker.register('sw.js').catch(console.error);
}

// ── Estado ────────────────────────────────────────────────────────────────────
const KEY = 'copa2026_owned';
let owned = new Set(JSON.parse(localStorage.getItem(KEY) || '[]'));
let currentFilter = 'all';
let searchQuery = '';
let deferredPrompt = null;

const TOTAL = STICKERS.length + FWC_STICKERS.length + EXTRAS.length + COCA.length;

function save() {
  localStorage.setItem(KEY, JSON.stringify([...owned]));
}

function toggle(id) {
  const wasOwned = owned.has(id);
  if (wasOwned) {
    owned.delete(id);
  } else {
    owned.add(id);
    // mensagem do toast
    if (typeof id === 'number') {
      const s = STICKERS.find(x => x.num === id);
      showToast(`${s.flag} ${s.country} · ${s.label} colada! ✅`);
    } else if (id.startsWith('FWC')) {
      const f = FWC_STICKERS.find(x => x.id === id);
      showToast(`${f.emoji} ${f.label} colada! ✅`);
    } else if (id.startsWith('E')) {
      const e = EXTRAS.find(x => x.id === id);
      showToast(`${e.emoji} ${e.label} colada! ✅`);
    } else {
      const c = COCA.find(x => x.id === id);
      showToast(`${c.emoji} ${c.label} colada! ✅`);
    }
  }
  save();
  renderAll();
}

// ── Cards de figurinha ────────────────────────────────────────────────────────
function stickerCard(id, displayNum, emoji, label, sublabel, shiny) {
  const on = owned.has(id);
  const idAttr = typeof id === 'string' ? `"${id}"` : id;
  return `
    <div class="sticker-card${on ? ' owned' : ''}${shiny ? ' shiny' : ''}" onclick="toggle(${idAttr})">
      <div class="sticker-num">${displayNum}</div>
      <div class="sticker-emoji">${emoji}</div>
      <div class="sticker-name">${label}</div>
      ${sublabel ? `<div class="sticker-country">${sublabel}</div>` : ''}
    </div>`;
}

// ── Aba Álbum ─────────────────────────────────────────────────────────────────
function renderAlbum() {
  let list = STICKERS;

  if (searchQuery) {
    const q = searchQuery.toLowerCase();
    list = list.filter(s =>
      s.country.toLowerCase().includes(q) ||
      s.code.toLowerCase().includes(q) ||
      s.label.toLowerCase().includes(q)
    );
  }
  if (currentFilter === 'owned')   list = list.filter(s => owned.has(s.num));
  if (currentFilter === 'missing') list = list.filter(s => !owned.has(s.num));

  const grid = document.getElementById('album-grid');
  if (!list.length) {
    grid.innerHTML = '<div class="empty-msg">Nenhuma figurinha encontrada 😕</div>';
    return;
  }

  // Agrupa por seleção para exibir seção com cabeçalho
  const byTeam = {};
  list.forEach(s => {
    if (!byTeam[s.country]) byTeam[s.country] = [];
    byTeam[s.country].push(s);
  });

  grid.innerHTML = Object.entries(byTeam).map(([country, stickers]) => {
    const team = stickers[0];
    const ownedCount = stickers.filter(s => owned.has(s.num)).length;
    const pct = Math.round(ownedCount / stickers.length * 100);
    const cards = stickers.map(s =>
      stickerCard(s.num, s.displayNum, s.emoji, s.label, null, s.shiny)
    ).join('');
    return `
      <div class="team-section">
        <div class="team-section-header">
          <span class="team-section-flag">${team.flag}</span>
          <span class="team-section-name">${country}</span>
          <span class="team-section-code">${team.code}</span>
          <span class="team-section-progress">${ownedCount}/${stickers.length}</span>
          <div class="team-section-bar"><div class="team-section-fill" style="width:${pct}%"></div></div>
        </div>
        <div class="team-sticker-grid">${cards}</div>
      </div>`;
  }).join('');
}

// ── Aba Grupos ────────────────────────────────────────────────────────────────
function renderGrupos() {
  document.getElementById('grupos-grid').innerHTML = GRUPOS.map(grupo => {
    const groupNums = STICKERS.filter(s => s.grupo === grupo.id).map(s => s.num);
    const groupOwned = groupNums.filter(n => owned.has(n));

    const teamsHTML = grupo.teams.map(team => {
      const nums = STICKERS.filter(s => s.grupo === grupo.id && s.country === team.name).map(s => s.num);
      const teamOwned = nums.filter(n => owned.has(n));
      const pct = nums.length ? Math.round(teamOwned.length / nums.length * 100) : 0;
      return `
        <div class="team-row">
          <div class="team-code-col">${team.code}</div>
          <div class="team-info">
            <div class="team-name">${team.flag} ${team.name}</div>
            <div class="team-stickers">${teamOwned.length}/${nums.length} figurinhas · ${pct}%</div>
            <div class="team-mini-bar"><div class="team-mini-fill" style="width:${pct}%"></div></div>
          </div>
        </div>`;
    }).join('');

    const groupPct = groupNums.length ? Math.round(groupOwned.length / groupNums.length * 100) : 0;
    return `
      <div class="grupo-card">
        <div class="grupo-header">
          <div class="grupo-name">Grupo ${grupo.id}</div>
          <div class="grupo-progress">${groupOwned.length}/${groupNums.length} · ${groupPct}%</div>
        </div>
        <div class="grupo-teams">${teamsHTML}</div>
      </div>`;
  }).join('');
}

// ── Aba Extras ────────────────────────────────────────────────────────────────
function renderExtras() {
  // FWC
  document.getElementById('fwc-grid').innerHTML = FWC_STICKERS.map(f =>
    stickerCard(f.id, f.id.replace('FWC',''), f.emoji, f.label, null, false)
  ).join('');

  // Especiais Copa
  document.getElementById('extras-grid').innerHTML = EXTRAS.map(e =>
    stickerCard(e.id, e.id.replace('E',''), e.emoji, e.label, null, e.shiny)
  ).join('');

  // Coca-Cola
  document.getElementById('coca-grid').innerHTML = COCA.map(c =>
    stickerCard(c.id, c.id.replace('CC',''), c.emoji, c.label, null, c.shiny)
  ).join('');
}

// ── Progresso geral ───────────────────────────────────────────────────────────
function renderProgress() {
  const filled = owned.size;
  document.getElementById('count-filled').textContent = filled;
  document.getElementById('count-total').textContent = TOTAL;
  document.getElementById('progress-fill').style.width = (filled / TOTAL * 100) + '%';
}

function renderAll() {
  renderProgress();
  renderAlbum();
  renderGrupos();
  renderExtras();
}

// ── Abas ──────────────────────────────────────────────────────────────────────
document.querySelectorAll('.tab').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.tab').forEach(t => t.classList.remove('active'));
    document.querySelectorAll('.tab-content').forEach(tc => tc.classList.remove('active'));
    btn.classList.add('active');
    document.getElementById('tab-' + btn.dataset.tab).classList.add('active');
  });
});

// ── Filtros e busca ───────────────────────────────────────────────────────────
document.querySelectorAll('.filter-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    currentFilter = btn.dataset.filter;
    renderAlbum();
  });
});

document.getElementById('search').addEventListener('input', e => {
  searchQuery = e.target.value;
  renderAlbum();
});

// ── Toast ─────────────────────────────────────────────────────────────────────
function showToast(msg) {
  document.querySelector('.toast')?.remove();
  const t = document.createElement('div');
  t.className = 'toast';
  t.textContent = msg;
  document.body.appendChild(t);
  requestAnimationFrame(() => requestAnimationFrame(() => t.classList.add('show')));
  setTimeout(() => { t.classList.remove('show'); setTimeout(() => t.remove(), 300); }, 2200);
}

// ── PWA Install ───────────────────────────────────────────────────────────────
window.addEventListener('beforeinstallprompt', e => {
  e.preventDefault();
  deferredPrompt = e;
  document.getElementById('install-btn').style.display = 'inline-block';
});

document.getElementById('install-btn').addEventListener('click', async () => {
  if (!deferredPrompt) return;
  deferredPrompt.prompt();
  await deferredPrompt.userChoice;
  deferredPrompt = null;
  document.getElementById('install-btn').style.display = 'none';
});

window.addEventListener('appinstalled', () => {
  document.getElementById('install-btn').style.display = 'none';
});

// ── Init ──────────────────────────────────────────────────────────────────────
renderAll();

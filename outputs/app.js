const XP_PER_RAND = 1000;
const VOUCHER_VALUE = 50;
const VOUCHER_XP = VOUCHER_VALUE * XP_PER_RAND;

const icons = {
  activity:
    '<svg viewBox="0 0 24 24" fill="none"><path d="M22 12h-4l-3 8-6-16-3 8H2"/></svg>',
  camera:
    '<svg viewBox="0 0 24 24" fill="none"><path d="M14.5 4l1.5 3H20a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2h4l1.5-3z"/><circle cx="12" cy="13" r="3"/></svg>',
  check: '<svg viewBox="0 0 24 24" fill="none"><path d="M20 6L9 17l-5-5"/></svg>',
  chevron: '<svg viewBox="0 0 24 24" fill="none"><path d="M9 18l6-6-6-6"/></svg>',
  heart:
    '<svg viewBox="0 0 24 24" fill="none"><path d="M19.5 13.5L12 21l-7.5-7.5a5 5 0 0 1 7.1-7.1l.4.4.4-.4a5 5 0 0 1 7.1 7.1z"/><path d="M3 12h4l2-3 3 6 2-3h7"/></svg>',
  home:
    '<svg viewBox="0 0 24 24" fill="none"><path d="M3 11l9-8 9 8"/><path d="M5 10v10h14V10"/><path d="M10 20v-6h4v6"/></svg>',
  map:
    '<svg viewBox="0 0 24 24" fill="none"><path d="M9 18l-6 3V6l6-3 6 3 6-3v15l-6 3z"/><path d="M9 3v15"/><path d="M15 6v15"/></svg>',
  chat:
    '<svg viewBox="0 0 24 24" fill="none"><path d="M21 15a2 2 0 0 1-2 2H8l-5 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>',
  pill:
    '<svg viewBox="0 0 24 24" fill="none"><path d="M10 21l11-11a5 5 0 0 0-7-7L3 14a5 5 0 0 0 7 7z"/><path d="M8 8l8 8"/></svg>',
  shop:
    '<svg viewBox="0 0 24 24" fill="none"><path d="M4 10h16l-1-5H5z"/><path d="M5 10v10h14V10"/><path d="M9 20v-5h6v5"/></svg>',
  shopping:
    '<svg viewBox="0 0 24 24" fill="none"><path d="M6 7h12l-1 14H7z"/><path d="M9 7a3 3 0 0 1 6 0"/></svg>',
  sparkles:
    '<svg viewBox="0 0 24 24" fill="none"><path d="M12 3l1.7 4.6L18 9.3l-4.3 1.7L12 16l-1.7-5L6 9.3l4.3-1.7z"/><path d="M19 15l.8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8z"/><path d="M5 14l.7 1.6L7 16l-1.3.4L5 18l-.7-1.6L3 16l1.3-.4z"/></svg>',
  trophy:
    '<svg viewBox="0 0 24 24" fill="none"><path d="M8 21h8"/><path d="M12 17v4"/><path d="M7 4h10v5a5 5 0 0 1-10 0z"/><path d="M7 6H4a3 3 0 0 0 3 3"/><path d="M17 6h3a3 3 0 0 1-3 3"/></svg>',
  wallet:
    '<svg viewBox="0 0 24 24" fill="none"><path d="M3 7h18v14H3z"/><path d="M3 7l3-4h13v4"/><path d="M16 14h5"/></svg>',
};

const state = {
  activeTab: 'home',
  townshipHealth: 76,
  avatarEnergy: 71,
  xp: 42800,
  streak: 6,
  quests: [
    {
      id: 'steps',
      title: 'Sync 3,000 steps',
      body: 'Pulled from the phone health app.',
      xp: 50,
      icon: 'activity',
      type: 'health',
      done: false,
    },
    {
      id: 'mama',
      title: 'Mama Zanele — Upload photo',
      body: 'Upload a photo of a healthy purchase from Mama Zanele Spaza',
      xp: 120,
      icon: 'camera',
      type: 'health',
      done: false,
    },
      {
        id: 'fresh',
        title: 'Kasi Fresh Veg',
        body: 'Choose a healthy lunch ingredient',
        xp: 140,
        icon: 'shopping',
        type: 'community',
        done: false,
      },
      /*{
        id: 'meds',
        title: 'Log medication',
        body: 'Log medication to keep your streak alive',
        xp: 90,
        icon: 'pill',
        type: 'health',
        done: false,
      },*/
    {
      id: 'spaza',
      title: 'Support a local spaza',
      body: 'Buy essentials from a nearby small business.',
      xp: 120,
      icon: 'shop',
      type: 'community',
      done: false,
    },
    {
      id: 'vendor',
      title: 'Help a street vendor',
      body: 'Complete a community support quest for extra XP.',
      xp: 100,
      icon: 'shopping',
      type: 'community',
      done: false,
    },
  ],
};

const businesses = [
  { name: 'Log Medication', task: 'Log medication to keep your streak alive', xp: 120 },
  { name: 'Upload photo', task: 'Upload a photo of a healthy purchase from Mama Zanele Spaza', xp: 120 },
];

// community messages
state.communityMessages = [
  { author: 'Neo M.', text: 'Walked to the spaza today — feeling healthier!', time: '2h ago' },
  { author: 'Lerato K.', text: 'Voucher redeemed for airtime, very useful.', time: '1d ago' },
];

const cityItems = [
  ['clinic', 'Clinic'],
  ['spaza', 'Spaza'],
  ['school', 'School'],
  ['field', 'Soccer Field'],
  ['homes', 'Homes'],
  ['hall', 'Community Hall'],
];

// sample leaderboard data (top 10)
const leaderboard = [
  { name: 'Lerato K.', xp: 56250 },
  { name: 'Neo M.', xp: 42800 },
  { name: 'Anele S.', xp: 38920 },
  { name: 'Zanele P.', xp: 37210 },
  { name: 'Sipho M.', xp: 35100 },
  { name: 'Thandi R.', xp: 32750 },
  { name: 'Bongani T.', xp: 31040 },
  { name: 'Lindiwe N.', xp: 29810 },
  { name: 'Mpho D.', xp: 28500 },
  { name: 'Kgosi B.', xp: 27000 },
];

const panel = document.querySelector('#panel');
const rankLabel = document.querySelector('#rankLabel');
const xpLabel = document.querySelector('#xpLabel');
const sceneSky = document.querySelector('#sceneSky');
const avatar = document.querySelector('#avatar');
const townshipHealthLabel = document.querySelector('#townshipHealthLabel');
const avatarEnergyLabel = document.querySelector('#avatarEnergyLabel');
const townshipHealthBar = document.querySelector('#townshipHealthBar');
const avatarEnergyBar = document.querySelector('#avatarEnergyBar');


function clamp(value, min, max) {
  return Math.min(Math.max(value, min), max);
}

function icon(name) {
  return `<span class="icon" aria-hidden="true">${icons[name] || icons.sparkles}</span>`;
}

function getRank() {
  if (state.xp >= 75000) return 'Township Hero';
  if (state.xp >= 50000) return 'Gold Guardian';
  if (state.xp >= 30000) return 'Silver Guardian';
  return 'Bronze Guardian';
}

function getVoucherProgress() {
  return clamp((state.xp / VOUCHER_XP) * 100, 0, 100);
}

function formatNumber(value) {
  return value.toLocaleString();
}

function updateShell() {
  const fade = clamp(100 - state.townshipHealth, 0, 100);
  rankLabel.textContent = getRank();
  xpLabel.textContent = `${formatNumber(state.xp)} XP`;
  townshipHealthLabel.textContent = `${state.townshipHealth}%`;
  avatarEnergyLabel.textContent = `${state.avatarEnergy}%`;
  townshipHealthBar.style.width = `${state.townshipHealth}%`;
  avatarEnergyBar.style.width = `${state.avatarEnergy}%`;
  sceneSky.style.filter = `grayscale(${fade}%) saturate(${120 - fade * 0.7}%) brightness(${1 - fade / 420})`;
  avatar.classList.toggle('tired', state.avatarEnergy <= 25);
  avatar.classList.remove('mood-low', 'mood-mid', 'mood-high');
  if (state.avatarEnergy > 25 && state.avatarEnergy <= 50) {
    avatar.classList.add('mood-low');
  } else if (state.avatarEnergy > 50 && state.avatarEnergy <= 75) {
    avatar.classList.add('mood-mid');
  } else if (state.avatarEnergy > 75) {
    avatar.classList.add('mood-high');
  }

  document.querySelectorAll('.tab').forEach((button) => {
    button.classList.toggle('active', button.dataset.tab === state.activeTab);
  });
}

function switchPanel(html) {
  panel.classList.remove('is-switching');
  panel.innerHTML = html;
  window.requestAnimationFrame(() => panel.classList.add('is-switching'));
}

function renderHome() {
  const voucherProgress = Math.round(getVoucherProgress());
  const cityState =
    state.townshipHealth > 70 ? 'The township is glowing' : 'The township needs attention';

  switchPanel(`
    <div class="view-grid">
      ${infoCard('heart', 'Energy', `${state.avatarEnergy}%`)}
      ${infoCard('sparkles', 'Streak', `${state.streak} days`)}
      ${infoCard('trophy', 'Rank', getRank())}
      ${infoCard('wallet', 'Voucher', `${voucherProgress}%`)}

      <article class="wide-card">
        <div>
          <p>Health app sync</p>
          <h2>Steps update automatically</h2>
          <span>No manual step entry required once Apple Health, Google Fit, Samsung Health, or Expo Pedometer is connected.</span>
        </div>
        ${icon('activity')}
      </article>

      <article class="wide-card warm">
        <div>
          <p>Today's city state</p>
          <h2>${cityState}</h2>
          <span>${formatNumber(state.xp)} XP earned. Medication logs, walks, and community support all protect the color.</span>
        </div>
        ${icon('chevron')}
      </article>
    </div>
  `);
}

function infoCard(iconName, label, value) {
  return `
    <article class="info-card">
      ${icon(iconName)}
      <span>${label}</span>
      <strong>${value}</strong>
    </article>
  `;
}

function renderQuests() {
  const questCards = state.quests
    .map(
      (quest) => `
        <article class="quest-card ${quest.done ? 'done' : ''}">
          <div class="quest-icon">${icon(quest.icon)}</div>
          <div>
            <strong>${quest.title}</strong>
            <span>${quest.body}</span>
            <p>+${quest.xp} XP</p>
          </div>
          <button data-complete="${quest.id}" ${quest.done ? 'disabled' : ''} type="button" title="Complete quest">
            ${icon(quest.done ? 'check' : 'chevron')}
          </button>
        </article>
      `,
    )
    .join('');

  const businessCards = businesses
    .map(
      (business) => `
        <article>
          ${icon('shop')}
          <strong>${business.name}</strong>
          <span>${business.task}</span>
          <p>+${business.xp} XP</p>
        </article>
      `,
    )
    .join('');

  switchPanel(`
    <div class="quest-list">
      <div class="section-title">
        <p>Daily and community quests</p>
        <h2>Earn XP by staying active and supporting local businesses</h2>
      </div>
      ${questCards}
      <div class="business-strip">${businessCards}</div>
    </div>
  `);
}

function renderMap() {
  const tiles = cityItems
    .map(
      ([key, label]) => `
        <div class="map-tile ${key}">
          <span>${label}</span>
        </div>
      `,
    )
    .join('');

  switchPanel(`
    <div class="map-view">
      <div class="section-title">
        <p>Township map</p>
        <h2>Every completed action brings color back to the kasi</h2>
      </div>
      <div class="mini-map" style="--fade: ${100 - state.townshipHealth}%">
        ${tiles}
      </div>
      <div class="upgrade-row">
        <span>Level 20: community center restored</span>
        <span>Level 30: soccer field upgraded</span>
      </div>
    </div>
  `);
}

function renderWallet() {
  const progress = getVoucherProgress();
  const canRedeem = state.xp >= VOUCHER_XP;
  const buttonText = canRedeem
    ? 'Redeem voucher'
    : `${Math.ceil((VOUCHER_XP - state.xp) / XP_PER_RAND)} rand worth of XP left`;

  switchPanel(`
    <div class="wallet-view">
      <div class="section-title">
        <p>Voucher wallet</p>
        <h2>R1 equals 1,000 XP. R50 vouchers need 50,000 XP.</h2>
      </div>
      <article class="voucher-card">
        <div>
          <p>Available reward</p>
          <h2>R50 Shoprite or airtime voucher</h2>
          <span>${formatNumber(state.xp)} / ${formatNumber(VOUCHER_XP)} XP</span>
        </div>
        <div class="voucher-value">R50</div>
      </article>
      <div class="voucher-progress"><i style="width: ${progress}%"></i></div>
      <button class="redeem-button" ${canRedeem ? '' : 'disabled'} id="redeemButton" type="button">
        ${buttonText}
      </button>
      <div class="reward-list">
        <span>Shoprite voucher</span>
        <span>Airtime voucher</span>
        <span>Local shop rewards</span>
      </div>
    </div>
  `);
}

function renderLeaderboard() {
  // sort descending and take top 10
  const sorted = leaderboard.slice().sort((a, b) => b.xp - a.xp).slice(0, 10);
  const rows = sorted
    .map((user, idx) => {
      const rank = idx + 1;
      const cls = rank <= 3 ? `top-${rank}` : '';
      return `
        <div class="leaderboard-item ${cls}">
          <div class="rank">${rank}</div>
          <div class="meta">
            <strong>${user.name}</strong>
            <span class="xp">${formatNumber(user.xp)} XP</span>
          </div>
        </div>
      `;
    })
    .join('');

  switchPanel(`
    <div class="leaderboard-view">
      <div class="section-title">
        <p>Leaderboard</p>
        <h2>Top contributors and movers</h2>
      </div>
      <div class="leaderboard-list">
        ${rows}
      </div>
      <div class="leaderboard-note">
        <small>Top 3 highlighted. Top 10 shown.</small>
      </div>
    </div>
  `);
}

function renderCommunity() {
  const messages = state.communityMessages
    .map(
      (m) => `
        <div class="community-message">
          <strong>${m.author}</strong>
          <span class="time">${m.time}</span>
          <p>${m.text}</p>
        </div>
      `,
    )
    .join('');

  switchPanel(`
    <div class="community-view">
      <div class="section-title">
        <p>Community</p>
        <h2>Share your journey and feedback</h2>
      </div>
      <div class="message-list">
        ${messages}
      </div>
      <form id="communityForm">
        <label>
          <span class="visually-hidden">Message</span>
          <textarea name="message" placeholder="How is KasiQuest helping you today?" required></textarea>
        </label>
        <button class="primary-button" type="submit">Post message</button>
      </form>
    </div>
  `);
}

function render() {
  updateShell();

  if (state.activeTab === 'home') renderHome();
  if (state.activeTab === 'quests') renderQuests();
  if (state.activeTab === 'map') renderMap();
  if (state.activeTab === 'community') renderCommunity();
  if (state.activeTab === 'leaderboard') renderLeaderboard();
  if (state.activeTab === 'wallet') renderWallet();
}

function completeQuest(id) {
  const quest = state.quests.find((item) => item.id === id);
  if (!quest || quest.done) return;

  quest.done = true;
  state.xp += quest.xp;
  state.townshipHealth = clamp(state.townshipHealth + (quest.type === 'community' ? 7 : 5), 0, 100);
  state.avatarEnergy = clamp(state.avatarEnergy + 4, 0, 100);
  if (id === 'meds') state.streak += 1;
  render();
}

function simulateInactiveDay() {
  state.townshipHealth = clamp(state.townshipHealth - 18, 0, 100);
  state.avatarEnergy = clamp(state.avatarEnergy - 12, 0, 100);
  state.streak = 0;
  render();
}

function restoreStreak() {
  state.townshipHealth = clamp(state.townshipHealth + 10, 0, 100);
  state.avatarEnergy = clamp(state.avatarEnergy + 8, 0, 100);
  state.xp += 250;
  state.streak += 1;
  render();
}

function redeemVoucher() {
  if (state.xp < VOUCHER_XP) return;
  state.xp -= VOUCHER_XP;
  render();
}

function hydrateStaticIcons() {
  document.querySelectorAll('[data-icon]').forEach((node) => {
    node.innerHTML = icons[node.dataset.icon] || icons.sparkles;
  });
}

document.querySelector('#restoreButton').addEventListener('click', restoreStreak);
document.querySelector('#inactiveButton').addEventListener('click', simulateInactiveDay);

document.querySelector('.tab-bar').addEventListener('click', (event) => {
  const tab = event.target.closest('[data-tab]');
  if (!tab) return;
  state.activeTab = tab.dataset.tab;
  render();
});

panel.addEventListener('click', (event) => {
  const questButton = event.target.closest('[data-complete]');
  if (questButton) completeQuest(questButton.dataset.complete);

  if (event.target.closest('#redeemButton')) redeemVoucher();
});

// handle community form submissions
panel.addEventListener('submit', (event) => {
  if (!event.target || event.target.id !== 'communityForm') return;
  event.preventDefault();
  const form = event.target;
  const text = (form.message && form.message.value || '').trim();
  if (!text) return;
  state.communityMessages.unshift({ author: 'You', text, time: 'just now' });
  form.reset();
  render();
});

hydrateStaticIcons();
render();

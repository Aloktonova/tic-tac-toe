/* ===== FIREBASE CONFIG ===== */
const firebaseConfig = {
  apiKey: "AIzaSyB-voWV6lb7JK_gSs_XyzHqpWD78PcMBZk",
  authDomain: "tic-tac-toe-a19ae.firebaseapp.com",
  databaseURL: "https://tic-tac-toe-a19ae-default-rtdb.firebaseio.com",
  projectId: "tic-tac-toe-a19ae",
  storageBucket: "tic-tac-toe-a19ae.firebasestorage.app",
  messagingSenderId: "353669749306",
  appId: "1:353669749306:web:158045cfc536ed324df303"
};

/* ===== CONSTANTS ===== */
const WINNING_COMBOS = [
  [0, 1, 2], [3, 4, 5], [6, 7, 8], // rows
  [0, 3, 6], [1, 4, 7], [2, 5, 8], // cols
  [0, 4, 8], [2, 4, 6]              // diagonals
];

const AI_MOVE_DELAY_MS = 420; // brief pause so AI feels more natural
const BATTLE_SEARCH_TIMEOUT_MS = 3000; // fall back to bot after this many ms
const QUEUE_ENTRY_MAX_AGE_MS = 30000; // queue entries older than 30s are stale
const PROFILE_CACHE_MS = 60000; // cache user profile for 1 minute
const DAILY_LOGIN_REWARD_COINS = 50;
const MONTHLY_MS = 2592000000; // 30 days in ms
const WEEKLY_MS = 604800000; // 7 days in ms

// Referral system configuration
// IMPORTANT: Make sure your bot has a
// Mini App configured in BotFather.
// Go to BotFather → /mybots → Bot Settings
// → Mini App → Set URL to your GitHub Pages URL
// The app name "app" must match what BotFather shows.
// Check with: https://t.me/Tictocgame22_bot/app
const REFERRAL_BOT_USERNAME = 'Tictocgame22_bot';
const TELEGRAM_MINI_APP_NAME = 'app';
const REFERRAL_COIN_TIERS = [50, 70, 100]; // coins for 1st, 2nd, 3rd+ referral
const WALLPAPER_STORAGE_KEY = 'wallpaper';
// Backend endpoint that returns { invoiceUrl } for Telegram Stars purchases.
// Configure it globally as window.__TG_STARS_INVOICE_ENDPOINT__ before loading script.js.
const TELEGRAM_STARS_INVOICE_ENDPOINT = window.__TG_STARS_INVOICE_ENDPOINT__ || '';
const BACKEND_URL = "https://tic-tac-toe-alpha-six-65.vercel.app";
const ADMIN_TELEGRAM_ID = '1529689011';

const AUTO_NOTIFY = {
  DAILY_COINS: '🪙 You claimed your daily 50 coins reward!',
  TOURNAMENT_STARTED: '🏆 Tournament is live! Join now and climb the leaderboard.',
  TOURNAMENT_ENDED: '🏁 Tournament has ended. Check the final leaderboard!',
  TOURNAMENT_JOINED: '⚔️ You joined the tournament. Good luck!',
  DAILY_CHALLENGE: '🎮 Daily Challenge is ready! Play now and earn rewards.'
};

const AVATAR_COLORS = [
  '#7c3aed', '#4f46e5', '#818cf8', '#6d28d9',
  '#5b21b6', '#4338ca', '#3730a3', '#312e81'
];

const BOT_NAMES = [
  'Alex K.', 'Maria S.', 'Chen W.', 'Sofia L.', 'Lucas M.',
  'Aisha O.', 'Ivan P.', 'Yuki T.', 'Emma R.', 'Omar H.',
  'Nina B.', 'Carlos V.', 'Priya N.', 'Jake D.', 'Zoe F.'
];

const BOT_COUNTRIES = [
  'US', 'GB', 'DE', 'FR', 'JP', 'BR', 'IN', 'RU',
  'ES', 'IT', 'KR', 'AU', 'CA', 'MX', 'TR', 'PL', 'UA', 'NL'
];

class SoundEngine {
  constructor() {
    this.ctx = null;
    this.initialized = false;
    this.masterGain = null;
  }

  init() {
    if (this.initialized) return;
    const AudioContext = window.AudioContext || window.webkitAudioContext;
    if (!AudioContext) return;
    this.ctx = new AudioContext();
    this.masterGain = this.ctx.createGain();
    this.masterGain.gain.value = 0.4;
    this.masterGain.connect(this.ctx.destination);
    this.initialized = true;
  }

  ensureRunning() {
    if (!this.initialized) this.init();
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
  }

  playClick() {
    this.ensureRunning();
    if (!this.ctx || !this.masterGain) return;
    const t = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(1200, t);
    osc.frequency.exponentialRampToValueAtTime(600, t + 0.05);

    gain.gain.setValueAtTime(0.3, t);
    gain.gain.exponentialRampToValueAtTime(0.001, t + 0.08);

    osc.connect(gain);
    gain.connect(this.masterGain);
    osc.start(t);
    osc.stop(t + 0.1);
  }

  playHover() {
    this.ensureRunning();
    if (!this.ctx || !this.masterGain) return;
    const t = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    osc.type = 'triangle';
    osc.frequency.setValueAtTime(3000, t);
    osc.frequency.exponentialRampToValueAtTime(3500, t + 0.03);

    gain.gain.setValueAtTime(0.05, t);
    gain.gain.exponentialRampToValueAtTime(0.001, t + 0.04);

    osc.connect(gain);
    gain.connect(this.masterGain);
    osc.start(t);
    osc.stop(t + 0.05);
  }

  playInvalid() {
    this.ensureRunning();
    if (!this.ctx || !this.masterGain) return;
    const t = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(150, t);
    osc.frequency.linearRampToValueAtTime(100, t + 0.15);

    gain.gain.setValueAtTime(0.2, t);
    gain.gain.exponentialRampToValueAtTime(0.001, t + 0.2);

    osc.connect(gain);
    gain.connect(this.masterGain);
    osc.start(t);
    osc.stop(t + 0.2);
  }

  playWin() {
    this.ensureRunning();
    if (!this.ctx || !this.masterGain) return;
    const baseTime = this.ctx.currentTime;
    const notes = [523.25, 659.25, 783.99, 1046.5];

    notes.forEach((freq, i) => {
      const t = baseTime + i * 0.08;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, t);

      gain.gain.setValueAtTime(0, t);
      gain.gain.linearRampToValueAtTime(0.25, t + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.001, t + 0.6);

      osc.connect(gain);
      gain.connect(this.masterGain);
      osc.start(t);
      osc.stop(t + 0.7);
    });
  }

  playDraw() {
    this.ensureRunning();
    if (!this.ctx || !this.masterGain) return;
    const t = this.ctx.currentTime;

    [440, 440].forEach((freq, i) => {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      const start = t + i * 0.15;

      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, start);

      gain.gain.setValueAtTime(0.2, start);
      gain.gain.exponentialRampToValueAtTime(0.001, start + 0.3);

      osc.connect(gain);
      gain.connect(this.masterGain);
      osc.start(start);
      osc.stop(start + 0.35);
    });
  }

  playMatchStart() {
    this.ensureRunning();
    if (!this.ctx || !this.masterGain) return;
    const t = this.ctx.currentTime;
    const notes = [880, 1100, 1320, 1760];

    notes.forEach((freq, i) => {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      const start = t + i * 0.06;

      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, start);

      gain.gain.setValueAtTime(0, start);
      gain.gain.linearRampToValueAtTime(0.15, start + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.001, start + 0.25);

      osc.connect(gain);
      gain.connect(this.masterGain);
      osc.start(start);
      osc.stop(start + 0.3);
    });
  }

  playCoin() {
    this.ensureRunning();
    if (!this.ctx || !this.masterGain) return;
    const t = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(2000, t);
    osc.frequency.exponentialRampToValueAtTime(4000, t + 0.1);

    gain.gain.setValueAtTime(0.2, t);
    gain.gain.exponentialRampToValueAtTime(0.001, t + 0.3);

    osc.connect(gain);
    gain.connect(this.masterGain);
    osc.start(t);
    osc.stop(t + 0.35);
  }
}

class ParticleSystem {
  constructor() {
    this.canvas = null;
    this.ctx = null;
    this.particles = [];
    this.running = false;
    this.dpr = window.devicePixelRatio || 1;
    this.width = window.innerWidth;
    this.height = window.innerHeight;
    this.initCanvas();
  }

  initCanvas() {
    this.canvas = document.createElement('canvas');
    this.canvas.id = 'particle-overlay';
    this.canvas.style.cssText = `
      position: fixed;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      pointer-events: none;
      z-index: 9999;
    `;
    document.body.appendChild(this.canvas);
    this.ctx = this.canvas.getContext('2d');
    this.resize();
    window.addEventListener('resize', () => this.resize());
  }

  resize() {
    const w = window.innerWidth;
    const h = window.innerHeight;
    this.canvas.width = w * this.dpr;
    this.canvas.height = h * this.dpr;
    this.ctx.setTransform(1, 0, 0, 1, 0, 0);
    this.ctx.scale(this.dpr, this.dpr);
    this.width = w;
    this.height = h;
  }

  dust(x, y, player) {
    const colors = player === 'x'
      ? ['#6366f1', '#818cf8', '#4f46e5', '#a5b4fc']
      : ['#f472b6', '#f9a8d4', '#db2777', '#fbcfe8'];

    for (let i = 0; i < 12; i++) {
      const angle = (Math.PI * 2 * i) / 12 + (Math.random() - 0.5) * 0.5;
      const speed = 1.5 + Math.random() * 3;

      this.particles.push({
        x,
        y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 1,
        life: 1,
        decay: 0.03 + Math.random() * 0.02,
        size: 2 + Math.random() * 3,
        color: colors[Math.floor(Math.random() * colors.length)],
        type: 'dust',
        rotation: Math.random() * 360,
        rotationSpeed: (Math.random() - 0.5) * 10,
        gravity: 0.15
      });
    }
    this.startLoop();
  }

  confetti(x, y) {
    const colors = [
      '#6366f1', '#8b5cf6', '#f472b6', '#22c55e',
      '#eab308', '#06b6d4', '#f97316', '#ec4899'
    ];
    const shapes = ['square', 'circle', 'triangle'];

    for (let i = 0; i < 100; i++) {
      const angle = Math.random() * Math.PI * 2;
      const speed = 3 + Math.random() * 8;

      this.particles.push({
        x,
        y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 3,
        life: 1,
        decay: 0.005 + Math.random() * 0.01,
        size: 4 + Math.random() * 6,
        color: colors[Math.floor(Math.random() * colors.length)],
        type: 'confetti',
        shape: shapes[Math.floor(Math.random() * shapes.length)],
        rotation: Math.random() * 360,
        rotationSpeed: (Math.random() - 0.5) * 15,
        gravity: 0.25,
        wobble: Math.random() * Math.PI * 2,
        wobbleSpeed: 3 + Math.random() * 4
      });
    }
    this.startLoop();
  }

  ambient() {
    for (let i = 0; i < 3; i++) {
      this.particles.push({
        x: Math.random() * this.width,
        y: this.height + 10,
        vx: (Math.random() - 0.5) * 0.3,
        vy: -(0.3 + Math.random() * 0.5),
        life: 1,
        decay: 0.002 + Math.random() * 0.003,
        size: 1 + Math.random() * 2,
        color: `rgba(99, 102, 241, ${0.2 + Math.random() * 0.3})`,
        type: 'ambient',
        rotation: 0,
        rotationSpeed: 0,
        gravity: 0
      });
    }
    this.startLoop();
  }

  startLoop() {
    if (this.running) return;
    this.running = true;
    this.animate();
  }

  animate() {
    if (this.particles.length === 0) {
      this.ctx.clearRect(0, 0, this.width, this.height);
      this.running = false;
      return;
    }

    this.ctx.clearRect(0, 0, this.width, this.height);

    for (let i = this.particles.length - 1; i >= 0; i--) {
      const p = this.particles[i];

      p.x += p.vx;
      p.y += p.vy;
      p.vy += p.gravity;
      p.life -= p.decay;
      p.rotation += p.rotationSpeed;

      if (p.type === 'confetti') {
        p.wobble += p.wobbleSpeed * 0.016;
        p.vx += Math.sin(p.wobble) * 0.1;
      }

      p.vx *= 0.99;
      p.vy *= 0.99;

      if (p.life <= 0) {
        this.particles.splice(i, 1);
        continue;
      }

      this.ctx.save();
      this.ctx.globalAlpha = p.life;
      this.ctx.translate(p.x, p.y);
      this.ctx.rotate((p.rotation * Math.PI) / 180);
      this.ctx.fillStyle = p.color;

      if (p.type === 'ambient') {
        this.ctx.shadowBlur = 8;
        this.ctx.shadowColor = p.color;
        this.ctx.beginPath();
        this.ctx.arc(0, 0, p.size, 0, Math.PI * 2);
        this.ctx.fill();
      } else if (p.shape === 'circle' || p.type === 'dust') {
        this.ctx.beginPath();
        this.ctx.arc(0, 0, p.size, 0, Math.PI * 2);
        this.ctx.fill();
      } else if (p.shape === 'square') {
        this.ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size);
      } else if (p.shape === 'triangle') {
        this.ctx.beginPath();
        this.ctx.moveTo(0, -p.size);
        this.ctx.lineTo(-p.size, p.size);
        this.ctx.lineTo(p.size, p.size);
        this.ctx.closePath();
        this.ctx.fill();
      }

      this.ctx.restore();
    }

    requestAnimationFrame(() => this.animate());
  }

  clearAmbient() {
    this.particles = this.particles.filter(p => p.type !== 'ambient');
  }
}

const sfx = new SoundEngine();
let particles = null;

function getAnimationHooks() {
  return window.TTTAnimations || null;
}

function getAnimationSfx() {
  return getAnimationHooks()?.sfx || sfx;
}

function getAnimationParticles() {
  return getAnimationHooks()?.particles || particles;
}

function getAnimationController() {
  return getAnimationHooks()?.anim || null;
}

const WALLPAPERS = [
  {
    id: 'none',
    name: 'Simple Blue',
    priceType: 'free',
    price: 0,
    thumbnail: null,
    fullImage: null
  },
  {
    id: 'galaxy',
    name: 'Galaxy',
    priceType: 'stars',
    price: 35,
    thumbnail: 'assets/wp-galaxy.jpg',
    fullImage: 'assets/wp-galaxy.jpg'
  },
  {
    id: 'sakura',
    name: 'Sakura',
    priceType: 'stars',
    price: 35,
    thumbnail: 'assets/wp-sakura.jpg',
    fullImage: 'assets/wp-sakura.jpg'
  },
  {
    id: 'ocean',
    name: 'Ocean',
    priceType: 'stars',
    price: 35,
    thumbnail: 'assets/wp-ocean.jpg',
    fullImage: 'assets/wp-ocean.jpg'
  },
  {
    id: 'forest',
    name: 'Forest',
    priceType: 'stars',
    price: 35,
    thumbnail: 'assets/wp-forest.jpg',
    fullImage: 'assets/wp-forest.jpg'
  },
  {
    id: 'fire',
    name: 'Fire',
    priceType: 'stars',
    price: 35,
    thumbnail: 'assets/wp-fire.jpg',
    fullImage: 'assets/wp-fire.jpg'
  },
  {
    id: 'aurora',
    name: 'Aurora',
    priceType: 'stars',
    price: 35,
    thumbnail: 'assets/wp-aurora.jpg',
    fullImage: 'assets/wp-aurora.jpg'
  },
  {
    id: 'samurai',
    name: 'Samurai',
    priceType: 'stars',
    price: 35,
    thumbnail: 'assets/wp-samurai.jpg',
    fullImage: 'assets/wp-samurai.jpg'
  },
  {
    id: 'moonlight',
    name: 'Moonlight',
    priceType: 'stars',
    price: 35,
    thumbnail: 'assets/wp-moonlight.jpg',
    fullImage: 'assets/wp-moonlight.jpg'
  },
  {
    id: 'meadow',
    name: 'Meadow',
    priceType: 'stars',
    price: 35,
    thumbnail: 'assets/wp-meadow.jpg',
    fullImage: 'assets/wp-meadow.jpg'
  },
  {
    id: 'castle',
    name: 'Dark Castle',
    priceType: 'stars',
    price: 35,
    thumbnail: 'assets/wp-castle.jpg',
    fullImage: 'assets/wp-castle.jpg'
  },
  {
    id: 'neon',
    name: 'Neon City',
    priceType: 'stars',
    price: 35,
    thumbnail: 'assets/wp-neon.jpg',
    fullImage: 'assets/wp-neon.jpg'
  }
];

const STORE_ITEMS_COINS = [
  {
    id: "theme_gold",
    name: "Gold Theme",
    desc: "Gold colored X and O marks",
    price: 200,
    icon: "🌟"
  },
  {
    id: "theme_fire",
    name: "Fire Theme",
    desc: "Flaming red X and O marks",
    price: 200,
    icon: "🔥"
  },
  {
    id: "theme_ice",
    name: "Ice Theme",
    desc: "Icy blue X and O marks",
    price: 200,
    icon: "❄️"
  },
  {
    id: "border_gold",
    name: "Gold Profile Border",
    desc: "Golden frame on your avatar",
    price: 300,
    icon: "👑"
  },
  {
    id: "border_purple",
    name: "Purple Profile Border",
    desc: "Purple frame on your avatar",
    price: 150,
    icon: "💜"
  },
  {
    id: "xp_boost_small",
    name: "XP Boost 24h",
    desc: "Double XP for 24 hours",
    price: 100,
    icon: "⚡"
  }
];

const STORE_ITEMS_STARS = [
  {
    id: "xp_boost_week",
    name: "XP Boost 7 Days",
    desc: "Double XP for one week",
    price: 25,
    icon: "⚡"
  },
  {
    id: "badge_champion",
    name: "Champion Badge",
    desc: "Exclusive badge on profile",
    price: 50,
    icon: "🏆"
  },
  {
    id: "animated_marks",
    name: "Animated X & O",
    desc: "Animated marks on the board",
    price: 75,
    icon: "✨"
  }
];

const ACHIEVEMENTS = [
  {
    id: "first_match",
    icon: "⭐",
    title: "First Match",
    desc: "Complete your first game",
    reward: 50,
    check: (stats) => stats.games >= 1
  },
  {
    id: "join_channel",
    icon: "📢",
    title: "Community Member",
    desc: "Join @tictactoeclub channel",
    reward: 50,
    // IMPORTANT: Add @Tictocgame22_bot as admin
    // to @tictactoeclub channel for membership
    // verification to work.
    // Steps:
    // 1. Open t.me/tictactoeclub
    // 2. Go to channel settings
    // 3. Add administrators
    // 4. Search @Tictocgame22_bot
    // 5. Add as admin (read access is enough)
    check: null
  },
  {
    id: "daily_login",
    icon: "📅",
    title: "Daily Player",
    desc: "Log in today",
    reward: 50,
    check: () => true
  },
  {
    id: "level_5",
    icon: "🏅",
    title: "Rising Star",
    desc: "Reach Level 5",
    reward: 100,
    check: (stats) => stats.level >= 5
  },
  {
    id: "level_10",
    icon: "🏆",
    title: "Veteran",
    desc: "Reach Level 10",
    reward: 200,
    check: (stats) => stats.level >= 10
  },
  {
    id: "invite_1",
    icon: "👥",
    title: "Recruiter",
    desc: "Invite 1 friend",
    reward: 50,
    check: (stats) => stats.referralCount >= 1
  },
  {
    id: "invite_3",
    icon: "🌟",
    title: "Ambassador",
    desc: "Invite 3 friends",
    reward: 150,
    check: (stats) => stats.referralCount >= 3
  },
  {
    id: "wins_10",
    icon: "⚔️",
    title: "Fighter",
    desc: "Win 10 games",
    reward: 100,
    check: (stats) => stats.wins >= 10
  },
  {
    id: "wins_50",
    icon: "👑",
    title: "Champion",
    desc: "Win 50 games",
    reward: 300,
    check: (stats) => stats.wins >= 50
  }
];

/* ===== LISTENER REGISTRY ===== */
const activeListeners = {};

function attachListener(key, ref, event, fn) {
  // PHASE 3: Log for debugging listener leaks
  if (activeListeners[key]) {
    console.log('[Listener] Replacing existing listener:', key);
    activeListeners[key].ref.off(
      activeListeners[key].event,
      activeListeners[key].fn
    );
    delete activeListeners[key];
  }
  console.log('[Listener] Attaching listener:', key);
  ref.on(event, fn);
  activeListeners[key] = { ref, event, fn };
}

function detachListener(key) {
  if (!activeListeners[key]) return;
  console.log('[Listener] Detaching listener:', key);
  activeListeners[key].ref.off(
    activeListeners[key].event,
    activeListeners[key].fn
  );
  delete activeListeners[key];
}

function detachAllListeners() {
  // PHASE 3: Log all detachments for debugging
  const keys = Object.keys(activeListeners);
  if (keys.length > 0) {
    console.log('[Listener] Detaching all listeners:', keys);
  }
  keys.forEach(key => {
    detachListener(key);
  });
}

// PHASE 3: Helper to get current listeners for debugging
function getActiveListenerKeys() {
  return Object.keys(activeListeners);
}

/* ===== USER PROFILE CACHE - PHASE 6: Improved caching ===== */
// PHASE 6: Support multiple cached profiles instead of just one
// Uses FIFO eviction: when cache reaches size limit, oldest entry is removed
// For true LRU behavior, would need to update timestamp on access
const profileCache = new Map(); // { uid: { profile, timestamp } }
const PROFILE_CACHE_SIZE = 10; // Keep up to 10 profiles cached

async function getUserProfile(uid) {
  const now = Date.now();
  
  // PHASE 6: Check if profile is cached and still fresh
  if (profileCache.has(uid)) {
    const cached = profileCache.get(uid);
    if (now - cached.timestamp < PROFILE_CACHE_MS) {
      return cached.profile;
    }
  }
  
  const snap = await db.ref('users/' + uid).once('value');
  const profile = snap.val() || {};
  
  // PHASE 6: Store in cache with FIFO eviction (remove oldest when full)
  profileCache.set(uid, { profile, timestamp: now });
  if (profileCache.size > PROFILE_CACHE_SIZE) {
    // Remove oldest entry (simple FIFO)
    const firstKey = profileCache.keys().next().value;
    profileCache.delete(firstKey);
  }
  
  return profile;
}

function invalidateProfileCache(uid = null) {
  // PHASE 6: Invalidate specific profile or all
  if (uid) {
    profileCache.delete(uid);
  } else {
    profileCache.clear();
  }
}

function getTodayDateKey() {
  return new Date().toISOString().slice(0, 10);
}

function getWeeklyTournamentId(timestamp = Date.now()) {
  const date = new Date(timestamp);
  const utcDate = new Date(
    Date.UTC(
      date.getUTCFullYear(),
      date.getUTCMonth(),
      date.getUTCDate()
    )
  );
  const isoDay = utcDate.getUTCDay() || 7;
  utcDate.setUTCDate(utcDate.getUTCDate() + 4 - isoDay);
  const isoYear = utcDate.getUTCFullYear();
  const yearStart = new Date(Date.UTC(isoYear, 0, 1));
  const week = Math.ceil((((utcDate - yearStart) / 86400000) + 1) / 7);
  return "weekly_" + isoYear + "_w" + String(week).padStart(2, "0");
}

function getWeeklyTournamentWindow(timestamp = Date.now()) {
  const now = new Date(timestamp);
  const day = now.getUTCDay() || 7; // Mon=1..Sun=7
  const start = new Date(Date.UTC(
    now.getUTCFullYear(),
    now.getUTCMonth(),
    now.getUTCDate() - (day - 1),
    0, 0, 0, 0
  ));
  const end = new Date(start.getTime() + WEEKLY_MS);
  return { startAt: start.getTime(), endAt: end.getTime() };
}

/* ===== STATE ===== */
let db = null;

let currentUser = {
  id: null,
  name: 'Player',
  xp: 0,
  wins: 0,
  losses: 0,
  draws: 0,
  games: 0,
  xpBoostExpiry: 0,
  country: '',
  telegramId: null
};

// Game state
let gameMode    = null; // 'ai' | 'online'
let aiDifficulty = 'medium';
let botDifficulty = 'medium';
let aiTurnTimer  = null;
let board        = Array(9).fill('');
let lastRenderedBoard = Array(9).fill('');
let currentTurn  = 'X';
let gameOver     = false;
let playerMark   = 'X';  // current user's mark in online
let playerXWins  = 0;
let playerOWins  = 0;
let xpAwarded    = false;
let roomFirstTurn = 'X'; // tracks who starts each round in online mode

// Firebase refs
let roomId         = null;
let roomListenerRef = null;
let chatListenerRef = null;
let queueRef        = null;

// Battle state
let battleTimer    = null;
let battleCancelled = false;
let dotsInterval   = null;
let inBattleQueue  = false; // true while waiting in Firebase queue

// Settings state
let settingsStatsRef = null;

// Wallpaper state
let currentWallpaper = 'none';
// Populated from Firebase after login; never persisted in localStorage
let purchasedWallpapers = [];
let previewingWallpaper = null;

// Language
const SUPPORTED_LANGS = ['en', 'ru', 'es', 'fr', 'de', 'ar', 'zh'];
let lang = 'en';
// Migrate old 'language' key to 'lang'
if (!localStorage.getItem('lang') && localStorage.getItem('language')) {
  try {
    localStorage.setItem('lang', localStorage.getItem('language'));
    localStorage.removeItem('language');
  } catch (e) {}
}

// Telegram photo URL (in-memory only, not persisted)
let tgPhotoUrl = null;

// Online: waiting for second player to join
let waitingForOpponent = false;
let ambientInterval = null;

// Battle bot name (set when playing against a named bot, null for normal AI)
let battleBotName = null;

// Coin / referral state
let userCoins = 0;
let userReferralCount = 0;
let ownedItems = new Set();
let activeTheme = "default";
let activeBorder = "none";
let activeAnimatedMarks = false;
let activeBattleTournamentId = null;
let battleActiveTab = 'matchmaking';
let activeTournamentMeta = null;
let tournamentCountdownTimer = null;
let hasJoinedCurrentTournament = false;
let tournamentJoinInProgress = false; // PHASE 2: Prevent concurrent join attempts
let tournamentEndHandledForId = null;

function getFirstGrapheme(str) {
  const trimmed = String(str || '').trim();
  if (!trimmed) return 'P';
  const chars = Array.from(trimmed);
  return chars[0] ? chars[0].toUpperCase() : 'P';
}

/* ===== TRANSLATIONS ===== */
const TRANSLATIONS = {
  en: {
    home: 'Home', battle: 'Battle', store: 'Store', leaderboard: 'Leaderboard', settings: 'Settings',
    playAI: 'Play with Computer', playFriends: 'Play with Friends',
    yourTurn: 'Your Turn', aiThinking: 'Computer is thinking...',
    waitingFriend: 'Waiting for friend...', opponentTurn: "Opponent's Turn",
    cancelBattle: 'Cancel', cancelWait: 'Cancel',
    searchingOpponent: 'Searching for opponent...',
    yourName: 'Your Name', language: 'Language', backToHome: 'Back to Home',
    save: 'Save', level: 'Level', wins: 'Wins', losses: 'Losses', draws: 'Draws',
    wallpaper: 'Wallpaper', soundTitle: '🔊 Sound & Music', bgMusic: 'Background Music',
    sfx: 'Sound Effects', masterVol: 'Master Volume', musicVol: 'Music Volume',
    playAgain: 'Play Again', leaderboardTitle: 'Leaderboard', msgPlaceholder: 'Message...',
    shareLink: 'Share Link', send: 'Send', nameInputPlaceholder: 'Enter your name'
  },
  ru: {
    home: 'Главная', battle: 'Битва', store: 'Магазин', leaderboard: 'Рейтинг', settings: 'Настройки',
    playAI: 'Против компьютера', playFriends: 'Играть с другом',
    yourTurn: 'Ваш ход', aiThinking: 'Компьютер думает...',
    waitingFriend: 'Ожидание друга...', opponentTurn: 'Ход соперника',
    cancelBattle: 'Отмена', cancelWait: 'Отмена',
    searchingOpponent: 'Поиск соперника...',
    yourName: 'Ваше имя', language: 'Язык', backToHome: 'На главную',
    save: 'Сохранить', level: 'Уровень', wins: 'Победы', losses: 'Поражения', draws: 'Ничьи',
    wallpaper: 'Обои', soundTitle: '🔊 Звук и музыка', bgMusic: 'Фоновая музыка',
    sfx: 'Звуковые эффекты', masterVol: 'Общая громкость', musicVol: 'Громкость музыки',
    playAgain: 'Играть снова', leaderboardTitle: 'Рейтинг', msgPlaceholder: 'Сообщение...',
    shareLink: 'Поделиться', send: 'Отправить', nameInputPlaceholder: 'Введите имя'
  },
  es: {
    home: 'Inicio', battle: 'Batalla', store: 'Tienda', leaderboard: 'Clasificación', settings: 'Ajustes',
    playAI: 'Jugar con la IA', playFriends: 'Jugar con amigos',
    yourTurn: 'Tu turno', aiThinking: 'La computadora está pensando...',
    waitingFriend: 'Esperando al amigo...', opponentTurn: 'Turno del rival',
    cancelBattle: 'Cancelar', cancelWait: 'Cancelar',
    searchingOpponent: 'Buscando rival...',
    yourName: 'Tu nombre', language: 'Idioma', backToHome: 'Volver al inicio',
    save: 'Guardar', level: 'Nivel', wins: 'Victorias', losses: 'Derrotas', draws: 'Empates',
    wallpaper: 'Fondo', soundTitle: '🔊 Sonido y música', bgMusic: 'Música de fondo',
    sfx: 'Efectos de sonido', masterVol: 'Volumen maestro', musicVol: 'Volumen de música',
    playAgain: 'Jugar de nuevo', leaderboardTitle: 'Clasificación', msgPlaceholder: 'Mensaje...',
    shareLink: 'Compartir enlace', send: 'Enviar', nameInputPlaceholder: 'Ingresa tu nombre'
  },
  fr: {
    home: 'Accueil', battle: 'Bataille', store: 'Boutique', leaderboard: 'Classement', settings: 'Paramètres',
    playAI: "Jouer contre l'IA", playFriends: 'Jouer avec des amis',
    yourTurn: 'Votre tour', aiThinking: "L'ordinateur réfléchit...",
    waitingFriend: "En attente de l'ami...", opponentTurn: "Tour de l'adversaire",
    cancelBattle: 'Annuler', cancelWait: 'Annuler',
    searchingOpponent: "Recherche d'adversaire...",
    yourName: 'Votre nom', language: 'Langue', backToHome: "Retour à l'accueil",
    save: 'Enregistrer', level: 'Niveau', wins: 'Victoires', losses: 'Défaites', draws: 'Nuls',
    wallpaper: "Fond d'écran", soundTitle: '🔊 Son et musique', bgMusic: 'Musique de fond',
    sfx: 'Effets sonores', masterVol: 'Volume principal', musicVol: 'Volume musique',
    playAgain: 'Rejouer', leaderboardTitle: 'Classement', msgPlaceholder: 'Message...',
    shareLink: 'Partager le lien', send: 'Envoyer', nameInputPlaceholder: 'Entrez votre nom'
  },
  de: {
    home: 'Startseite', battle: 'Kampf', store: 'Shop', leaderboard: 'Rangliste', settings: 'Einstellungen',
    playAI: 'Gegen KI spielen', playFriends: 'Mit Freunden spielen',
    yourTurn: 'Dein Zug', aiThinking: 'Computer denkt...',
    waitingFriend: 'Warte auf Freund...', opponentTurn: 'Zug des Gegners',
    cancelBattle: 'Abbrechen', cancelWait: 'Abbrechen',
    searchingOpponent: 'Suche Gegner...',
    yourName: 'Dein Name', language: 'Sprache', backToHome: 'Zur Startseite',
    save: 'Speichern', level: 'Level', wins: 'Siege', losses: 'Niederlagen', draws: 'Unentschieden',
    wallpaper: 'Hintergrund', soundTitle: '🔊 Ton & Musik', bgMusic: 'Hintergrundmusik',
    sfx: 'Soundeffekte', masterVol: 'Gesamtlautstärke', musicVol: 'Musiklautstärke',
    playAgain: 'Nochmal spielen', leaderboardTitle: 'Rangliste', msgPlaceholder: 'Nachricht...',
    shareLink: 'Link teilen', send: 'Senden', nameInputPlaceholder: 'Namen eingeben'
  },
  ar: {
    home: 'الرئيسية', battle: 'معركة', store: 'المتجر', leaderboard: 'المتصدرون', settings: 'الإعدادات',
    playAI: 'العب مع الكمبيوتر', playFriends: 'العب مع أصدقاء',
    yourTurn: 'دورك', aiThinking: 'الكمبيوتر يفكر...',
    waitingFriend: 'بانتظار الصديق...', opponentTurn: 'دور الخصم',
    cancelBattle: 'إلغاء', cancelWait: 'إلغاء',
    searchingOpponent: 'البحث عن خصم...',
    yourName: 'اسمك', language: 'اللغة', backToHome: 'العودة للرئيسية',
    save: 'حفظ', level: 'المستوى', wins: 'فوز', losses: 'خسارة', draws: 'تعادل',
    wallpaper: 'الخلفية', soundTitle: '🔊 الصوت والموسيقى', bgMusic: 'موسيقى الخلفية',
    sfx: 'المؤثرات الصوتية', masterVol: 'مستوى الصوت', musicVol: 'صوت الموسيقى',
    playAgain: 'العب مرة أخرى', leaderboardTitle: 'المتصدرون', msgPlaceholder: 'رسالة...',
    shareLink: 'مشاركة الرابط', send: 'إرسال', nameInputPlaceholder: 'أدخل اسمك'
  },
  zh: {
    home: '首页', battle: '对战', store: '商店', leaderboard: '排行榜', settings: '设置',
    playAI: '与电脑对战', playFriends: '与朋友对战',
    yourTurn: '你的回合', aiThinking: '电脑思考中...',
    waitingFriend: '等待朋友...', opponentTurn: '对手回合',
    cancelBattle: '取消', cancelWait: '取消',
    searchingOpponent: '正在寻找对手...',
    yourName: '您的名字', language: '语言', backToHome: '返回首页',
    save: '保存', level: '等级', wins: '胜', losses: '负', draws: '平',
    wallpaper: '壁纸', soundTitle: '🔊 音效与音乐', bgMusic: '背景音乐',
    sfx: '音效', masterVol: '主音量', musicVol: '音乐音量',
    playAgain: '再玩一次', leaderboardTitle: '排行榜', msgPlaceholder: '消息...',
    shareLink: '分享链接', send: '发送', nameInputPlaceholder: '输入您的名字'
  }
};

/* ===== INIT ===== */
document.addEventListener('DOMContentLoaded', async () => {
  particles = getAnimationHooks()?.particles || new ParticleSystem();
  initTelegram();
  initFirebase();
  setupEventListeners();
  initializeAdminButton();
  showScreen('home');
  await identifyUser();
  await loadUserLanguage();
  renderRulesDefault(); // render default rules immediately
  checkUrlParams();
  applyTranslations();
  loadSavedWallpaper();
  handleReferralOnStart();
});

function initTelegram() {
  try {
    const tg = window.Telegram?.WebApp;
    if (tg) {
      tg.ready();
      tg.expand();
      
      // PHASE 7: Add safe-area support for notch/status bar
      document.documentElement.style.setProperty(
        '--safe-area-top',
        (tg.safeAreaInset?.top || 0) + 'px'
      );
      document.documentElement.style.setProperty(
        '--safe-area-bottom',
        (tg.safeAreaInset?.bottom || 0) + 'px'
      );
      document.documentElement.style.setProperty(
        '--safe-area-left',
        (tg.safeAreaInset?.left || 0) + 'px'
      );
      document.documentElement.style.setProperty(
        '--safe-area-right',
        (tg.safeAreaInset?.right || 0) + 'px'
      );
      
      // PHASE 7: Handle back button for navigation
      if (tg.BackButton) {
        tg.BackButton.onClick(() => {
          const backBtn = document.querySelector('.screen.active .back-btn:not(.hidden)');
          if (backBtn) {
            backBtn.click();
          } else {
            showScreen('home');
            setBottomNavActive('home');
          }
        });
      }
      
      const tgUser = tg.initDataUnsafe?.user;
      if (tgUser?.photo_url) {
        tgPhotoUrl = tgUser.photo_url;
      }
    }
  } catch (e) {
    console.warn('Telegram init:', e);
  }
}

/* PHASE 7: Telegram haptic feedback helper */
function triggerHaptic(type = 'light') {
  try {
    const hf = window.Telegram?.WebApp?.HapticFeedback;
    if (hf && type === 'light') {
      hf.impactOccurred('light');
    } else if (hf && type === 'medium') {
      hf.impactOccurred('medium');
    } else if (hf && type === 'heavy') {
      hf.impactOccurred('heavy');
    } else if (hf && type === 'success') {
      hf.notificationOccurred('success');
    } else if (hf && type === 'warning') {
      hf.notificationOccurred('warning');
    } else if (hf && type === 'error') {
      hf.notificationOccurred('error');
    }
  } catch (e) {
    // Silently fail if haptic not available
  }
}

function initFirebase() {
  try {
    if (!firebase.apps.length) {
      firebase.initializeApp(firebaseConfig);
    }
    db = firebase.database();
  } catch (e) {
    console.warn('Firebase init failed — AI-only mode:', e);
    db = null;
  }
}

/* ===== TRANSLATIONS ===== */
function applyTranslations() {
  const t = TRANSLATIONS[lang] || TRANSLATIONS.en;

  // Nav labels (all instances in every screen)
  document.querySelectorAll('.nav-btn[data-screen="home"] .nav-label').forEach(el => { el.textContent = t.home; });
  document.querySelectorAll('.nav-btn[data-screen="battle"] .nav-label').forEach(el => { el.textContent = t.battle; });
  document.querySelectorAll('.nav-btn[data-screen="store"] .nav-label').forEach(el => { el.textContent = t.store; });
  document.querySelectorAll('.nav-btn[data-screen="leaderboard"] .nav-label').forEach(el => { el.textContent = t.leaderboard; });
  document.querySelectorAll('.nav-btn[data-screen="settings"] .nav-label').forEach(el => { el.textContent = t.settings; });

  // Home screen buttons
  const btnPlayAI = document.getElementById('btn-play-ai');
  if (btnPlayAI) btnPlayAI.textContent = t.playAI;
  const btnPlayOnline = document.getElementById('btn-play-online');
  if (btnPlayOnline) btnPlayOnline.textContent = t.playFriends;

  // Battle modal
  const battleSubtitle = document.querySelector('.battle-subtitle');
  if (battleSubtitle) battleSubtitle.textContent = t.searchingOpponent;
  const cancelBattleBtn = document.getElementById('btn-cancel-battle');
  if (cancelBattleBtn) cancelBattleBtn.textContent = t.cancelBattle;

  // Waiting screen cancel
  const cancelWaitBtn = document.getElementById('btn-cancel-wait');
  if (cancelWaitBtn) cancelWaitBtn.textContent = t.cancelWait;

  // Settings modal labels
  const yourNameLabel = document.querySelector('label[for="settings-name-input"]');
  if (yourNameLabel) yourNameLabel.textContent = t.yourName;
  const saveBtn = document.getElementById('btn-save-name');
  if (saveBtn) saveBtn.textContent = t.save;
  const langLabel = document.querySelector('label[for="settings-language"]');
  if (langLabel) langLabel.textContent = t.language;
  const settingsHomeBtn = document.getElementById('btn-settings-home');
  if (settingsHomeBtn) settingsHomeBtn.textContent = t.backToHome;

  // Settings stats & wallpaper labels
  const settingsModal = document.getElementById('screen-settings');
  if (settingsModal) {
    const statLabels = settingsModal.querySelectorAll('.stat-box .stat-label');
    if (statLabels[0]) statLabels[0].textContent = t.wins;
    if (statLabels[1]) statLabels[1].textContent = t.losses;
    if (statLabels[2]) statLabels[2].textContent = t.draws;
    const wpLabel = settingsModal.querySelectorAll('.settings-label');
    wpLabel.forEach(lbl => {
      if (!lbl.getAttribute('for') && lbl.textContent.trim().toLowerCase().includes('wallpaper') || lbl.dataset.i18nKey === 'wallpaper') {
        lbl.dataset.i18nKey = 'wallpaper';
        lbl.textContent = t.wallpaper;
      }
    });
    const xpLevelSpan = document.getElementById('settings-level')?.parentElement;
    if (xpLevelSpan && xpLevelSpan.firstChild && xpLevelSpan.firstChild.nodeType === Node.TEXT_NODE) {
      xpLevelSpan.firstChild.textContent = t.level + ' ';
    }
  }

  // Sound & Music labels (injected by animations.js)
  document.querySelectorAll('[data-i18n-sound]').forEach(el => {
    const key = el.getAttribute('data-i18n-sound');
    if (t[key]) el.textContent = t[key];
  });

  // Input placeholders
  const nameInput = document.getElementById('settings-name-input');
  if (nameInput) nameInput.placeholder = t.nameInputPlaceholder;
  const chatInput = document.getElementById('chat-input');
  if (chatInput) chatInput.placeholder = t.msgPlaceholder;

  // Game screen buttons
  const inviteBtn = document.getElementById('btn-invite');
  if (inviteBtn) inviteBtn.textContent = t.shareLink;
  const sendBtn = document.getElementById('btn-send-chat');
  if (sendBtn) sendBtn.textContent = t.send;
  const playAgainBtn = document.getElementById('btn-play-again');
  if (playAgainBtn) playAgainBtn.textContent = t.playAgain;
}

/* ===== LANGUAGE HELPERS ===== */
function normalizeLangCode(code) {
  if (!code) return null;
  const lower = String(code).toLowerCase().split('-')[0].split('_')[0];
  if (SUPPORTED_LANGS.includes(lower)) return lower;
  return null;
}

function ensureNormalizedUserId() {
  return currentUser.id || null;
}

function saveLanguage(langCode) {
  // Save to localStorage (device-specific)
  try {
    localStorage.setItem("lang", langCode);
  } catch(e) {}

  // Save to this user's own Firebase document only
  const uid = ensureNormalizedUserId();
  if (uid && db) {
    db.ref("users/" + uid + "/language")
      .set(langCode)
      .catch(e => console.error("saveLanguage Firebase error:", e));
  }
}

function setLanguage(langCode, persist = true) {
  const normalized = normalizeLangCode(langCode) || "en";
  lang = normalized;
  document.documentElement.lang = normalized;
  document.documentElement.dir = normalized === "ar" ? "rtl" : "ltr";
  applyTranslations();
  if (persist) {
    saveLanguage(normalized);
  }
}

async function loadUserLanguage() {
  // Priority 1: localStorage (instant, device-local)
  try {
    const stored = localStorage.getItem("lang");
    if (stored && SUPPORTED_LANGS.includes(stored)) {
      setLanguage(stored, false);
      return;
    }
  } catch(e) {}

  // Priority 2: user's own Firebase document
  const uid = ensureNormalizedUserId();
  if (uid && db) {
    try {
      const snap = await db
        .ref("users/" + uid + "/language")
        .once("value");
      const fbLang = snap.val();
      if (fbLang && SUPPORTED_LANGS.includes(fbLang)) {
        setLanguage(fbLang, false);
        try {
          localStorage.setItem("lang", fbLang);
        } catch(e) {}
        return;
      }
    } catch(e) {
      console.error("loadUserLanguage Firebase:", e);
    }
  }

  // Priority 3: Telegram user language code
  const tgLang = normalizeLangCode(
    window.Telegram?.WebApp?.initDataUnsafe?.user?.language_code
  );
  if (tgLang) {
    setLanguage(tgLang, false);
    return;
  }

  // Priority 4: default to English
  setLanguage("en", false);
}

/* ===== SHARE GAME LINK ===== */
function buildInviteLink(roomId) {
  const startParam = 'room_' + roomId;
  return 'https://t.me/' + REFERRAL_BOT_USERNAME + '/' + TELEGRAM_MINI_APP_NAME
    + '?startapp=' + startParam;
}

function buildBrowserRoomUrl(roomId) {
  return window.location.origin + window.location.pathname + '#room=' + encodeURIComponent(roomId);
}

function shareGameLink(rId) {
  const tg = window.Telegram?.WebApp;
  const tgUrl = buildInviteLink(rId);
  const text = 'Join my Tic Tac Toe game! Can you beat me? 🎮';
  const shareUrl = 'https://t.me/share/url?url=' + encodeURIComponent(tgUrl) + '&text=' + encodeURIComponent(text);

  triggerHaptic('light');

  if (tg && tg.initData && tg.openTelegramLink) {
    tg.openTelegramLink(shareUrl);
    return;
  }

  const fallbackUrl = buildBrowserRoomUrl(rId);
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(fallbackUrl)
      .then(() => showToast('Room invite link copied!'))
      .catch(() => showToast('Share room link: ' + fallbackUrl));
  } else {
    showToast('Room link ready: #room=' + rId);
  }
}

/* ===== DEVELOPER TELEGRAM ===== */
function openDeveloperTelegram() {
  const url = 'https://t.me/alokmaurya22';

  triggerHaptic('light');

  if (window.Telegram?.WebApp?.initData && window.Telegram?.WebApp?.openTelegramLink) {
    window.Telegram.WebApp.openTelegramLink(url);
  } else {
    window.open(url, '_blank', 'noopener,noreferrer');
  }
}

/* ===== COUNTRY FLAG (name or code → emoji) ===== */
function getCountryFlag(countryValue) {
  if (!countryValue) return '';

  const nameToCode = {
    'India': 'IN', 'United States': 'US', 'Russia': 'RU', 'Brazil': 'BR',
    'Germany': 'DE', 'France': 'FR', 'Japan': 'JP', 'South Korea': 'KR',
    'United Kingdom': 'GB', 'Australia': 'AU', 'Canada': 'CA', 'Mexico': 'MX',
    'Italy': 'IT', 'Spain': 'ES', 'Netherlands': 'NL', 'Turkey': 'TR',
    'Argentina': 'AR', 'Poland': 'PL', 'Sweden': 'SE', 'Nigeria': 'NG',
    'Indonesia': 'ID', 'Pakistan': 'PK', 'Bangladesh': 'BD', 'Philippines': 'PH',
    'Vietnam': 'VN', 'Thailand': 'TH', 'Egypt': 'EG', 'Iran': 'IR',
    'Saudi Arabia': 'SA', 'United Arab Emirates': 'AE', 'China': 'CN',
    'Ukraine': 'UA', 'Romania': 'RO', 'Czech Republic': 'CZ',
    'Portugal': 'PT', 'Greece': 'GR'
  };

  const code = (nameToCode[countryValue] || String(countryValue)).toUpperCase().slice(0, 2);
  if (!/^[A-Z]{2}$/.test(code)) return '';

  // Unicode regional indicator A = 0x1F1E6 = 127462, ASCII 'A' = 65, offset = 127397
  return code.replace(/./g, c => String.fromCodePoint(127397 + c.charCodeAt(0)));
}

/* ===== USER IDENTITY ===== */
async function identifyUser() {
  try {
    const tg = window.Telegram?.WebApp;
    const tgUser = tg?.initDataUnsafe?.user;

    if (tgUser?.id) {
      currentUser.id = String(tgUser.id);
      const parts = [tgUser.first_name];
      if (tgUser.last_name) parts.push(tgUser.last_name);
      currentUser.name = parts.join(' ').trim() || tgUser.username || 'Player';
    } else {
      let fid = localStorage.getItem('fallbackId');
      if (!fid) {
        fid = 'u_' + Math.random().toString(36).slice(2, 11);
        localStorage.setItem('fallbackId', fid);
      }
      currentUser.id = fid;
      const storedName = localStorage.getItem('fallbackName');
      currentUser.name = storedName || ('Player ' + fid.slice(-4));
    }

    updateHomeUI();

    if (!db) return;

    // Load existing user data
    const snap = await db.ref('users/' + currentUser.id).once('value');
    if (snap.exists()) {
      const d = snap.val();
      currentUser.xp             = d.xp             ?? 0;
      currentUser.wins           = d.wins           ?? 0;
      currentUser.losses         = d.losses         ?? 0;
      currentUser.draws          = d.draws          ?? 0;
      currentUser.games          = d.games          ?? 0;
      currentUser.current_streak = d.current_streak ?? 0;
      currentUser.best_streak    = d.best_streak    ?? 0;
      currentUser.xpBoostExpiry  = d.xpBoostExpiry  ?? 0;
      currentUser.country        = d.country        || '';
      userCoins                  = d.coins          ?? 0;
      userReferralCount          = d.referralCount  ?? 0;

      // Load owned store items
      const ownedData = d.ownedItems || {};
      ownedItems = new Set(Object.keys(ownedData)
        .filter(k => ownedData[k] === true));
      const hasAnimatedMarks = ownedItems.has("animated_marks");
      activeAnimatedMarks = typeof d.activeAnimatedMarks === "boolean"
        ? d.activeAnimatedMarks
        : false;
      document.body.classList.toggle("animated-marks", activeAnimatedMarks && hasAnimatedMarks);

      // Restore active theme and border
      activeTheme = d.activeTheme || "default";
      activeBorder = d.activeBorder || "none";

      // Apply saved theme and border
      applyTheme(activeTheme);
      applyBorder(activeBorder);

      // Apply XP boost if still active, otherwise clear stale expiry
      if (Date.now() < (d.xpBoostExpiry || 0)) {
        applyXpBoostIndicator(d.xpBoostExpiry);
      } else if ((d.xpBoostExpiry || 0) > 0) {
        currentUser.xpBoostExpiry = 0;
        clearXpBoostIndicator();
        db.ref("users/" + currentUser.id + "/xpBoostExpiry")
          .set(0).catch(() => {});
      }

      // Load per-user purchased wallpapers from Firebase.
      // Backward compatible with older path `unlockedWallpapers`.
      const wpData = d.ownedWallpapers || d.unlockedWallpapers || {};
      purchasedWallpapers = Object.keys(wpData).filter(k => wpData[k] === true);

      // Load per-user selected wallpaper from Firebase (fallback to localStorage then 'none')
      if (d.selectedWallpaper && isWallpaperUnlocked(d.selectedWallpaper)) {
        currentWallpaper = d.selectedWallpaper;
      } else {
        try {
          const localWp = localStorage.getItem(WALLPAPER_STORAGE_KEY) || 'none';
          currentWallpaper = isWallpaperUnlocked(localWp) ? localWp : 'none';
        } catch (e) {
          currentWallpaper = 'none';
        }
      }
    }

    // Real-time coins listener so UI updates instantly when coins are awarded
    const coinsRef = db.ref('users/' + currentUser.id + '/coins');
    const coinsListener = snap => {
      userCoins = snap.val() ?? 0;
      updateCoinsDisplay();
    };
    attachListener('userCoins', coinsRef, 'value', coinsListener);

    // Update / create user doc
    const updates = { name: currentUser.name, lastActive: Date.now() };
    const telegramUser = window.Telegram?.WebApp?.initDataUnsafe?.user;
    if (telegramUser) {
      updates.telegramId = String(telegramUser.id);
      if (telegramUser.username) {
        updates.telegramUsername = telegramUser.username;
      }
    }
    if (!snap.exists()) updates.createdAt = Date.now();
    await db.ref('users/' + currentUser.id).update(updates);

    // Fetch country (once per day)
    const today         = new Date().toDateString();
    const lastFetch     = localStorage.getItem('countryFetchDate');
    const storedCountry = localStorage.getItem('userCountry');
    if (storedCountry && lastFetch === today) {
      currentUser.country = storedCountry;
    } else {
      fetchCountry(); // non-blocking
    }

  } catch (e) {
    console.warn('User init error:', e);
  }
}

async function fetchCountry() {
  try {
    const controller = typeof AbortController !== 'undefined' ? new AbortController() : null;
    const timeoutId = controller ? setTimeout(() => controller.abort(), 5000) : null;
    const res  = await fetch('https://ipapi.co/json/', controller ? { signal: controller.signal } : undefined);
    if (timeoutId) clearTimeout(timeoutId);
    const data = await res.json();
    if (data.country_code) {
      currentUser.country = data.country_code;
      localStorage.setItem('userCountry',    data.country_code);
      localStorage.setItem('countryFetchDate', new Date().toDateString());
      if (db) {
        await db.ref('users/' + currentUser.id).update({ country: data.country_code });
      }
    }
  } catch (e) {
    console.warn('Country fetch:', e);
  }
}

function countryToFlag(code) {
  const clean = String(code || '').trim().toUpperCase();
  if (!/^[A-Z]{2}$/.test(clean)) return '🌍';
  return String.fromCodePoint(
    ...[...clean].map(c => 0x1F1E6 - 65 + c.charCodeAt(0))
  );
}

/* ===== SCREEN MANAGEMENT ===== */
function startAmbientParticles() {
  if (ambientInterval) return;
  ambientInterval = setInterval(() => {
    const homeScreen = document.getElementById('screen-home');
    if (!homeScreen || homeScreen.classList.contains('hidden')) {
      stopAmbientParticles();
      return;
    }
    getAnimationParticles()?.ambient();
  }, 300);
}

function stopAmbientParticles() {
  if (ambientInterval) {
    clearInterval(ambientInterval);
    ambientInterval = null;
  }
  getAnimationParticles()?.clearAmbient();
}

function showMenu() {
  startAmbientParticles();
}

function applyTurnIndicator() {
  const animController = getAnimationController();
  if (!animController?.setTurnIndicator) return;
  const playerXCard = document.getElementById('player-x-info');
  const playerOCard = document.getElementById('player-o-info');
  if (currentTurn === 'X') {
    animController.setTurnIndicator(playerXCard, playerOCard);
  } else if (currentTurn === 'O') {
    animController.setTurnIndicator(playerOCard, playerXCard);
  }
}

function playTurnSwitchFeedback(previousTurn, nextTurn) {
  if (!previousTurn || !nextTurn || previousTurn === nextTurn || gameOver) return;
  getAnimationSfx().playTurnSwitch?.();
  applyTurnIndicator();
}

function updateTelegramBackButton(screenName) {
  const backBtn = window.Telegram?.WebApp?.BackButton;
  if (!backBtn) return;
  try {
    if (screenName === 'home') backBtn.hide();
    else backBtn.show();
  } catch (e) {}
}

function showScreen(name) {
  const screens = Array.from(document.querySelectorAll('.screen'));
  const targetScreen = document.getElementById('screen-' + name);
  if (!targetScreen) return;

  updateTelegramBackButton(name);

  const currentActive = screens.find(screen => !screen.classList.contains('hidden') && screen !== targetScreen)
    || document.querySelector('.screen.active');
  const animController = getAnimationController();

  if (animController?.transitionScreen && currentActive && currentActive !== targetScreen) {
    screens.forEach(screen => {
      if (screen !== targetScreen && screen !== currentActive) {
        screen.classList.add('hidden');
        screen.classList.remove('active');
      }
    });
    currentActive.classList.remove('hidden');
    targetScreen.classList.remove('hidden');
    animController.transitionScreen(currentActive, targetScreen, () => {
      if (name === 'home') showMenu();
      else stopAmbientParticles();
    });
    return;
  }

  screens.forEach(screen => {
    screen.classList.add('hidden');
    screen.classList.remove('active');
  });
  targetScreen.classList.remove('hidden');
  targetScreen.classList.add('active');
  if (name === 'home') showMenu();
  else stopAmbientParticles();
}

function setBottomNavActive(screen) {
  document.querySelectorAll('.nav-btn').forEach(b => {
    b.classList.toggle('active', b.dataset.screen === screen);
  });
}

/* ===== HOME UI ===== */
function updateHomeUI() {
  const avatarEl   = document.getElementById('home-avatar');
  const usernameEl = document.getElementById('home-username');
  usernameEl.textContent = currentUser.name;
  applyAvatarToEl(avatarEl, currentUser.name);
}

function applyAvatarToEl(el, name) {
  if (!el) return;
  let safeUrl = null;
  if (tgPhotoUrl) {
    try {
      const u = new URL(tgPhotoUrl);
      if (u.protocol === 'https:' || u.protocol === 'http:') {
        safeUrl = u.href;
      }
    } catch (e) {}
  }
  if (safeUrl) {
    el.style.backgroundImage = 'url("' + safeUrl.replace(/"/g, '%22') + '")';
    el.style.backgroundSize  = 'cover';
    el.style.backgroundPosition = 'center';
    el.textContent = '';
  } else {
    el.textContent = getFirstGrapheme(name);
    el.style.backgroundImage = '';
    setAvatarColor(el, name);
  }
}

function setAvatarColor(el, name) {
  const idx = (String(name || '').codePointAt(0) || 0) % AVATAR_COLORS.length;
  el.style.background = AVATAR_COLORS[idx];
}

/* ===== URL PARAMS (invite link) ===== */
function getRoomIdFromUrl() {
  const startParam = window.Telegram?.WebApp?.initDataUnsafe?.start_param;
  if (startParam && startParam.startsWith('room_')) {
    return startParam.replace('room_', '');
  }

  const hash = window.location.hash;
  if (hash.startsWith('#room=')) {
    return hash.replace('#room=', '').trim();
  }

  return null;
}

function checkUrlParams() {
  try {
    const inviteRoom = getRoomIdFromUrl();
    if (inviteRoom) joinRoomAsO(inviteRoom);
  } catch (e) {
    console.warn('URL params:', e);
  }
}

function formatDifficultyLabel(diff) {
  const labels = {
    easy: 'Easy',
    medium: 'Medium',
    hard: 'Hard',
    adaptive: 'Adaptive'
  };
  return labels[diff] || 'Medium';
}

/* ===== EVENT LISTENERS ===== */
function setupEventListeners() {
  // Home — avatar opens profile screen, not settings
  const userAvatarBtn = document.getElementById('user-avatar-btn');
  userAvatarBtn.addEventListener('click', openProfile);
  userAvatarBtn.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      openProfile();
    }
  });

  // Keyboard shortcut for admin panel: Ctrl+Shift+A
  document.addEventListener('keydown', (e) => {
    if (e.ctrlKey && e.shiftKey && e.key === 'A') {
      e.preventDefault();
      const telegramId = window.Telegram?.WebApp?.initDataUnsafe?.user?.id;
      if (String(telegramId) === ADMIN_TELEGRAM_ID) {
        openAdminPanel();
      } else {
        console.warn('[Admin] Unauthorized keyboard shortcut attempt');
      }
    }
  });

  document.getElementById('btn-play-ai').addEventListener('click', startAIGame);
  document.getElementById('btn-play-online').addEventListener('click', startFriendsGame);
  document.getElementById('btn-battle-start-matchmaking')?.addEventListener('click', startBattleSearch);
  document.getElementById('battle-tab-matchmaking')?.addEventListener('click', () => switchBattleTab('matchmaking'));
  document.getElementById('battle-tab-tournament')?.addEventListener('click', () => switchBattleTab('tournament'));
  document.getElementById('tournamentJoinBtn')?.addEventListener('click', joinCurrentTournament);

  // Developer Telegram link in about section
  const devLinkBtn = document.getElementById('dev-link-btn');
  if (devLinkBtn) devLinkBtn.addEventListener('click', openDeveloperTelegram);

  // Profile screen back button
  document.getElementById('btn-profile-back').addEventListener('click', () => {
    showScreen('home');
    setBottomNavActive('home');
  });

  // Game
  document.getElementById('btn-back').addEventListener('click', leaveGame);
  const playAgainBtn = document.getElementById('btn-play-again');
  if (playAgainBtn) {
    playAgainBtn.onclick = () => {
      if (gameMode === 'ai') {
        restartGame();
      } else if (gameMode === 'online' && roomId) {
        restartOnlineMatch();
      } else {
        goHome();
      }
    };
  }
  document.getElementById('btn-invite').addEventListener('click', handleInvite);
  document.getElementById('btn-send-chat').addEventListener('click', sendChatMessage);
  document.getElementById('chat-input').addEventListener('keydown', e => {
    if (e.key === 'Enter') sendChatMessage();
  });

  // Difficulty dropdown
  const diffBtn  = document.getElementById('difficulty-btn');
  const diffMenu = document.getElementById('difficulty-menu');

  const toggleDifficultyMenu = (e) => {
    e.stopPropagation();
    const isOpen = !diffMenu.classList.contains('hidden');
    diffMenu.classList.toggle('hidden', isOpen);
    diffBtn.classList.toggle('open', !isOpen);
  };
  diffBtn.addEventListener('click', toggleDifficultyMenu);
  diffBtn.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      toggleDifficultyMenu(e);
    }
  });

  document.querySelectorAll('.difficulty-option').forEach(opt => {
    opt.addEventListener('click', () => {
      aiDifficulty = opt.dataset.value;
      const label = formatDifficultyLabel(aiDifficulty);
      document.getElementById('difficulty-label').textContent = label;
      diffMenu.classList.add('hidden');
      diffBtn.classList.remove('open');
      document.querySelectorAll('.difficulty-option').forEach(o => o.classList.remove('selected'));
      opt.classList.add('selected');
      if (gameMode === 'ai' && !battleBotName) {
        const oppEl = document.getElementById('player-o-name');
        if (oppEl) oppEl.textContent = 'AI (' + label + ')';
      }
    });
  });

  document.addEventListener('click', () => {
    diffMenu.classList.add('hidden');
    diffBtn.classList.remove('open');
  });

  // Board clicks and keyboard
  const boardEl = document.getElementById('game-board');
  boardEl.addEventListener('click', e => {
    const cell = e.target.closest('.cell');
    if (cell) handleCellClick(parseInt(cell.dataset.index, 10));
  });
  boardEl.addEventListener('keydown', e => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      const cell = e.target.closest('.cell');
      if (cell) handleCellClick(parseInt(cell.dataset.index, 10));
    }
  });
  boardEl.addEventListener('mouseover', e => {
    const cell = e.target.closest('.cell');
    if (!cell) return;
    const index = parseInt(cell.dataset.index, 10);
    if (!Number.isInteger(index)) return;
    if (board[index] !== '' || gameOver) return;
    if (gameMode === 'ai' && currentTurn !== 'X') return;
    if (gameMode === 'online' && currentTurn !== playerMark) return;
    getAnimationSfx().playHover?.();
  });

  // Waiting (old online screen)
  document.getElementById('btn-cancel-wait').addEventListener('click', cancelWaiting);

  // Battle modal cancel
  document.getElementById('btn-cancel-battle').addEventListener('click', cancelBattleSearch);

  // Leaderboard tabs
  document.querySelectorAll('.lb-tab').forEach(tab => {
    tab.addEventListener('click', () => {
      document.querySelectorAll('.lb-tab').forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      loadLeaderboard(tab.dataset.tab);
    });
  });

  // Leaderboard help modal
  document.getElementById('leaderboardHelpBtn')
    ?.addEventListener('click', () => {
      document.getElementById('leaderboardHelpModal')?.classList.remove('hidden');
    });
  document.getElementById('closeHelpBtn')
    ?.addEventListener('click', () => {
      document.getElementById('leaderboardHelpModal')?.classList.add('hidden');
    });
  document.getElementById('leaderboardHelpModal')
    ?.addEventListener('click', (e) => {
      if (e.target.id === 'leaderboardHelpModal') {
        e.target.classList.add('hidden');
      }
    });

  // Tournament guide modal
  document.getElementById('closeTournamentGuideBtn')
    ?.addEventListener('click', () => {
      document.getElementById('tournamentGuideModal')?.classList.add('hidden');
      localStorage.setItem('hasSeenTournamentGuide', 'true');
    });
  document.getElementById('tournamentGuideModal')
    ?.addEventListener('click', (e) => {
      if (e.target.id === 'tournamentGuideModal') {
        e.target.classList.add('hidden');
        localStorage.setItem('hasSeenTournamentGuide', 'true');
      }
    });

  // Bottom nav (all nav instances)
  document.querySelectorAll('.nav-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const screen = btn.dataset.screen;

      if (screen === 'battle') {
        openBattleScreen();
        return;
      }

      if (screen === 'settings') {
        cleanupAllGameListeners();
        openSettings();
        return;
      }

      if (screen === 'leaderboard') {
        cleanupAllGameListeners();
        const activeTab = document.querySelector('.lb-tab.active')?.dataset.tab || 'lifetime';
        loadLeaderboard(activeTab);
      }

      if (screen === 'store') {
        cleanupAllGameListeners();
        showScreen('store');
        renderStore();
        setBottomNavActive('store');
        return;
      }

      if (screen === 'admin') {
        cleanupAllGameListeners();
        openAdminPanel();
        setBottomNavActive('admin');
        return;
      }

      if (screen !== 'battle') {
        cleanupTournamentBattleListeners();
      }
      showScreen(screen);
      setBottomNavActive(screen);
    });
  });

  // Settings modal
  document.getElementById('settings-close').addEventListener('click', closeSettings);
  document.getElementById('modal-settings').addEventListener('click', e => {
    if (e.target.id === 'modal-settings') closeSettings();
  });
  document.getElementById('btn-settings-home').addEventListener('click', () => {
    closeSettings();
    showScreen('home');
    setBottomNavActive('home');
  });
  document.getElementById('btn-save-name').addEventListener('click', saveName);
  document.getElementById('settings-language').addEventListener('change', e => {
    setLanguage(e.target.value, true);
  });

  setupAdminPanelListeners();

  // Admin Panel buttons
  const btnAdminBack = document.getElementById('btn-admin-back');
  if (btnAdminBack) {
    btnAdminBack.addEventListener('click', closeAdminPanel);
  }

  const btnAdminSendTest = document.getElementById('btn-admin-send-test');
  if (btnAdminSendTest) {
    btnAdminSendTest.addEventListener('click', sendAdminTestNotification);
  }

  const btnAdminRefresh = document.getElementById('btn-admin-refresh-stats');
  if (btnAdminRefresh) {
    btnAdminRefresh.addEventListener('click', loadAdminPanelData);
  }

  const btnAdminRetry = document.getElementById('btn-admin-retry-failed');
  if (btnAdminRetry) {
    btnAdminRetry.addEventListener('click', retryAdminFailedSends);
  }

  // Wallpaper preview modal
  document.getElementById('closeWpPreviewBtn')
    ?.addEventListener('click', closeWallpaperPreview);
  document.getElementById('wallpaperPreviewModal')
    ?.addEventListener('click', (e) => {
      if (e.target.id === 'wallpaperPreviewModal') {
        closeWallpaperPreview();
      }
    });

  // Wallpaper purchase modal
  document.getElementById('wp-purchase-close')
    ?.addEventListener('click', closePurchaseModal);
  document.getElementById('wp-purchase-cancel')
    ?.addEventListener('click', closePurchaseModal);
  document.getElementById('modal-wp-purchase')
    ?.addEventListener('click', (e) => {
      if (e.target.id === 'modal-wp-purchase') {
        closePurchaseModal();
      }
    });
}

/* ===== AI GAME ===== */
function playMatchStartFeedback() {
  getAnimationSfx().playMatchStart?.();
  applyTurnIndicator();
  setTimeout(() => {
    getAnimationController()?.animateBoardEntrance?.();
  }, 100);
}

function startAIGame() {
  clearTimeout(aiTurnTimer);
  aiTurnTimer  = null;
  gameMode     = 'ai';
  xpAwarded    = false;
  playerMark   = 'X';
  playerXWins  = 0;
  playerOWins  = 0;
  board        = Array(9).fill('');
  currentTurn  = 'X';
  gameOver     = false;
  battleBotName = null;

  document.getElementById('difficulty-container').classList.remove('hidden');
  document.getElementById('difficulty-label').textContent = formatDifficultyLabel(aiDifficulty);
  document.querySelectorAll('.difficulty-option').forEach(o => {
    o.classList.toggle('selected', o.dataset.value === aiDifficulty);
  });
  document.getElementById('btn-invite').classList.add('hidden');
  document.getElementById('chat-container').classList.add('hidden');
  document.getElementById('result-overlay').classList.add('hidden');

  document.getElementById('player-x-name').textContent = currentUser.name;
  document.getElementById('player-o-name').textContent = 'AI (' + formatDifficultyLabel(aiDifficulty) + ')';
  document.getElementById('player-x-wins').textContent = '0';
  document.getElementById('player-o-wins').textContent = '0';

  resetBoard();
  renderBoard();
  setStatus('Your Turn');
  updateActiveTurn();
  playMatchStartFeedback();
  showScreen('game');
  applyTheme(activeTheme);
  applyBorder(activeBorder);
}

/* ===== PLAY WITH FRIENDS (private room) ===== */
async function startFriendsGame() {
  if (!db) {
    showToast('Online play requires an internet connection.');
    return;
  }

  try {
    // Create a new room with only playerX filled in
    const roomRef   = db.ref('rooms').push();
    const newRoomId = roomRef.key;

    await roomRef.set({
      playerX: currentUser.id,
      playerO: null,
      board:   Array(9).fill(''),
      turn:    'X',
      winner:  null,
      winningCells: null,
      playerXWins: 0,
      playerOWins: 0,
      createdAt: Date.now(),
      players: {
        X: { id: currentUser.id, name: currentUser.name }
      },
      stats: { matchId: Date.now(), awardedKey: null }
    });

    waitingForOpponent = true;
    joinRoom(newRoomId, 'X');
    shareGameLink(newRoomId);
  } catch (e) {
    console.warn('startFriendsGame error:', e);
    showToast('Could not create room. Please try again.');
  }
}

/* ===== ONLINE MATCHMAKING ===== */
async function startOnlineMatchmaking() {
  if (!db) {
    showToast('Online play requires an internet connection.');
    return;
  }

  showScreen('waiting');

  try {
    // Look for a waiting player (not ourselves)
    const queueSnap = await db.ref('queue')
      .orderByChild('status').equalTo('waiting').once('value');

    let matchMade = false;

    if (queueSnap.exists()) {
      const entries = queueSnap.val();
      const candidates = Object.entries(entries).filter(([uid]) => uid !== currentUser.id);

      for (const [opponentId] of candidates) {
        // Atomic claim via transaction
        const opRef = db.ref('queue/' + opponentId);
        const txResult = await opRef.transaction(data => {
          if (data && data.status === 'waiting') {
            return { ...data, status: 'taken' };
          }
          return undefined; // abort
        });

        if (!txResult.committed) continue;

        // Create the room
        const opUserSnap = await db.ref('users/' + opponentId).once('value');
        const opUser     = opUserSnap.val() || {};

        const roomRef  = db.ref('rooms').push();
        const newRoomId = roomRef.key;
        const emptyBoard = Array(9).fill('');

        await roomRef.set({
          playerX: opponentId,
          playerO: currentUser.id,
          board:   emptyBoard,
          turn:    'X',
          winner:  null,
          winningCells: null,
          playerXWins: 0,
          playerOWins: 0,
          createdAt: Date.now(),
          players: {
            X: { id: opponentId, name: opUser.name || 'Player' },
            O: { id: currentUser.id, name: currentUser.name }
          },
          stats: { matchId: Date.now(), awardedKey: null }
        });

        // Notify opponent
        await opRef.update({ status: 'matched', roomId: newRoomId });

        matchMade = true;
        joinRoom(newRoomId, 'O');
        break;
      }
    }

    if (!matchMade) {
      // Add self to queue and wait
      await db.ref('queue/' + currentUser.id).set({
        userId:    currentUser.id,
        timestamp: Date.now(),
        status:    'waiting'
      });
      listenForMatch();
    }

  } catch (e) {
    console.warn('Matchmaking error:', e);
    showScreen('home');
  }
}

function listenForMatch() {
  if (!db) return;
  queueRef = db.ref('queue/' + currentUser.id);
  const matchListenerFn = async snap => {
    if (!snap.exists()) return;
    const data = snap.val();
    if (data.status === 'matched' && data.roomId) {
      detachListener('queue');
      joinRoom(data.roomId, 'X');
    }
  };
  attachListener('queue', queueRef, 'value', matchListenerFn);
}

function cleanupQueueListener() {
  detachListener('queue');
  queueRef = null;
}

function cancelWaiting() {
  cleanupQueueListener();
  if (db) {
    db.ref('queue/' + currentUser.id).remove().catch(() => {});
  }
  showScreen('home');
}

/* ===== ROOM MANAGEMENT ===== */
function updateShareButtonVisibility() {
  const show = waitingForOpponent && playerMark === 'X';
  document.getElementById('btn-invite').classList.toggle('hidden', !show);
}

function joinRoom(rId, mark) {
  roomId       = rId;
  playerMark  = mark;
  gameMode    = 'online';
  xpAwarded   = false;
  playerXWins = 0;
  playerOWins = 0;
  board       = Array(9).fill('');
  currentTurn = 'X';
  gameOver    = false;
  roomFirstTurn = 'X';
  battleBotName = null;

  document.getElementById('difficulty-container').classList.add('hidden');
  updateShareButtonVisibility();
  document.getElementById('chat-container').classList.remove('hidden');
  document.getElementById('result-overlay').classList.add('hidden');
  document.getElementById('chat-messages').innerHTML = '';

  resetBoard();
  showScreen('game');
  playMatchStartFeedback();
  applyTheme(activeTheme);
  applyBorder(activeBorder);
  listenToRoom();
}

async function restartOnlineMatch() {
  if (!db || !roomId) {
    goHome();
    return;
  }
  try {
    roomFirstTurn = roomFirstTurn === 'X' ? 'O' : 'X';
    await db.ref('rooms/' + roomId).update({
      board: Array(9).fill(''),
      turn: roomFirstTurn,
      winner: null,
      winningCells: null,
      firstTurn: roomFirstTurn,
      'stats/matchId': Date.now(),
      'stats/awardedKey': null,
      'stats/tournamentAwardedMatchId': null
    });
    xpAwarded = false;
    gameOver = false;
    resetBoard();
    document.getElementById('result-overlay').classList.add('hidden');
    listenToRoom();
  } catch (e) {
    console.warn('Online rematch error:', e);
    goHome();
  }
}

async function joinRoomAsO(rId) {
  if (!db) return;
  try {
    const snap = await db.ref('rooms/' + rId).once('value');
    if (!snap.exists()) return;
    const room = snap.val();

    // Determine our mark
    const mark = (room.players?.X?.id === currentUser.id) ? 'X' : 'O';

    // Register as O if slot is free
    if (!room.players?.O && mark === 'O') {
      await db.ref('rooms/' + rId).update({
        playerO: currentUser.id,
        'players/O': { id: currentUser.id, name: currentUser.name }
      });
    }

    joinRoom(rId, mark);
  } catch (e) {
    console.warn('joinRoomAsO:', e);
  }
}

function listenToRoom() {
  if (!db || !roomId) return;
  cleanupRoomListener();

  const roomRef = db.ref('rooms/' + roomId);
  const roomValueListener = snap => {
    if (!snap.exists()) return;
    renderOnlineRoom(snap.val());
  };
  attachListener('room', roomRef, 'value', roomValueListener);

  const chatRef = db.ref('rooms/' + roomId + '/messages').limitToLast(50);
  const chatChildListener = snap => appendChatMessage(snap.val());
  attachListener('chat', chatRef, 'child_added', chatChildListener);
}

function cleanupRoomListener() {
  detachListener('room');
  detachListener('chat');
}

function cleanupAllGameListeners() {
  console.log('[Listener] Cleaning up all game listeners');
  detachListener('room');
  detachListener('chat');
  detachListener('queue');
  cleanupTournamentBattleListeners();
  queueRef = null;
}

function renderOnlineRoom(room) {
  const wasGameOver = gameOver;
  const previousTurn = currentTurn;
  board = normalizeBoard(room.board);
  currentTurn  = room.turn || 'X';
  playerXWins  = room.playerXWins || 0;
  playerOWins  = room.playerOWins || 0;
  if (room.firstTurn) roomFirstTurn = room.firstTurn;

  if (!validateBoardState(board)) {
    console.error('[GameValidation] Received invalid board state from server');
    return;
  }

  const pX = room.players?.X || {};
  const pO = room.players?.O || {};

  document.getElementById('player-x-name').textContent = pX.name || 'Player X';
  document.getElementById('player-o-name').textContent = pO.name || 'Waiting...';
  document.getElementById('player-x-wins').textContent = playerXWins;
  document.getElementById('player-o-wins').textContent = playerOWins;

  const winCells = normalizeArrayField(room.winningCells);

  if (waitingForOpponent && room.playerO) {
    waitingForOpponent = false;
    updateShareButtonVisibility();
  }

  if (room.winner) {
    const boardCheck = checkWinner(board);
    if (!boardCheck || boardCheck.winner !== room.winner) {
      console.warn('[GameValidation] Winner mismatch. Expected:', boardCheck?.winner, 'Got:', room.winner);
    }

    let outcome;
    if (room.winner === 'draw')         outcome = 'draw';
    else if (room.winner === playerMark) outcome = 'win';
    else                                 outcome = 'lose';

    gameOver = true;
    renderBoard(winCells);
    if (!wasGameOver) {
      const winningCells = winCells.map(i => document.querySelector('.cell[data-index="' + i + '"]')).filter(Boolean);
      playGameEndEffects(room.winner, winningCells, outcome, winCells);
    }

    setStatus({ win: 'You Win! 🎉', lose: 'You Lose! 😔', draw: "It's a Draw! 🤝" }[outcome]);
    showResultOverlay(outcome);

    if (!xpAwarded) {
      xpAwarded = true;
      const opponentName = playerMark === 'X' ? (pO.name || 'Opponent') : (pX.name || 'Opponent');
      awardXP(outcome, { opponent: opponentName, mode: 'online' });
      awardTournamentPointsForRoom(roomId, room, outcome);
    }
  } else {
    if (wasGameOver) {
      xpAwarded = false;
      resetBoard();
    }
    gameOver = false;
    renderBoard();

    if (!room.players?.O || !room.playerO) {
      setStatus('Waiting for friend...');
    } else if (currentTurn === playerMark) {
      setStatus('Your Turn');
    } else {
      setStatus("Opponent's Turn");
    }
    updateActiveTurn();
    playTurnSwitchFeedback(previousTurn, currentTurn);
    document.getElementById('result-overlay').classList.add('hidden');
  }
}

/* ===== BOARD RENDERING ===== */
function renderBoard(winCells) {
  const cells = document.querySelectorAll('.cell');
  const animController = getAnimationController();

  const shouldDisable = gameOver
    || (gameMode === 'ai'     && currentTurn === 'O')
    || (gameMode === 'online' && currentTurn !== playerMark);

  cells.forEach((cell, i) => {
    cell.className = 'cell';
    const val = board[i];
    let markEl = cell.querySelector('.cell-mark');
    if (!markEl) {
      markEl = document.createElement('span');
      markEl.className = 'cell-mark';
      markEl.setAttribute('aria-hidden', 'true');
      cell.appendChild(markEl);
    }

    if (val === 'X') {
      markEl.textContent = '✕';
      cell.dataset.mark = 'x';
      cell.dataset.player = 'x';
      cell.classList.add('x-cell', 'taken', 'disabled', 'occupied');
    } else if (val === 'O') {
      markEl.textContent = '○';
      cell.dataset.mark = 'o';
      cell.dataset.player = 'o';
      cell.classList.add('o-cell', 'taken', 'disabled', 'occupied');
    } else {
      markEl.textContent = '';
      markEl.classList.remove('placed');
      cell.removeAttribute('data-mark');
      cell.dataset.player = '';
      if (shouldDisable) cell.classList.add('disabled');
    }

    if (val && lastRenderedBoard[i] !== val) {
      markEl.classList.remove('placed');
      void markEl.offsetWidth;
      markEl.classList.add('placed');
      animController?.animateMarkPlacement?.(cell, val.toLowerCase());
    }

    if (val && activeAnimatedMarks && ownedItems.has("animated_marks")) {
      cell.classList.add("mark-animated");
      void cell.offsetWidth;
    }

    if (winCells && winCells.includes(i)) cell.classList.add('winning');
  });
  lastRenderedBoard = [...board];

  if (activeTheme && activeTheme !== "default") {
    applyTheme(activeTheme);
  }
}

function updateActiveTurn() {
  document.getElementById('player-x-info').classList.toggle('active-turn', currentTurn === 'X');
  document.getElementById('player-o-info').classList.toggle('active-turn', currentTurn === 'O');
  applyTurnIndicator();
}

function setStatus(text) {
  document.getElementById('game-status').textContent = text;
}

function clearWinLineOverlay() {
  const svg = document.getElementById('win-line-overlay');
  if (!svg) return;
  svg.classList.add('hidden');
  svg.classList.remove('lose-line');
}

function drawWinLineOverlay(winCellIndices, isLoss = false) {
  const svg = document.getElementById('win-line-overlay');
  const line = document.getElementById('win-line-svg');
  if (!svg || !line || !Array.isArray(winCellIndices) || winCellIndices.length < 3) return;

  const first = winCellIndices[0];
  const last = winCellIndices[winCellIndices.length - 1];
  const coord = idx => ({
    x: (idx % 3) * 100 + 50,
    y: Math.floor(idx / 3) * 100 + 50
  });
  const p1 = coord(first);
  const p2 = coord(last);

  line.setAttribute('x1', String(p1.x));
  line.setAttribute('y1', String(p1.y));
  line.setAttribute('x2', String(p2.x));
  line.setAttribute('y2', String(p2.y));

  svg.classList.toggle('lose-line', Boolean(isLoss));
  svg.classList.remove('hidden');
  // Restart SVG draw animation cleanly
  const clone = line.cloneNode(true);
  line.parentNode.replaceChild(clone, line);
}

function resetBoard() {
  clearWinLineOverlay();
  getAnimationController()?.clearWin?.();
  document.querySelectorAll('.cell').forEach(cell => {
    cell.classList.remove('occupied', 'winner', 'winning', 'shake', 'taken', 'x-cell', 'o-cell', 'mark-animated', 'disabled');
    cell.removeAttribute('data-mark');
    cell.dataset.player = '';
    let markEl = cell.querySelector('.cell-mark');
    if (!markEl) {
      markEl = document.createElement('span');
      markEl.className = 'cell-mark';
      markEl.setAttribute('aria-hidden', 'true');
      cell.appendChild(markEl);
    }
    markEl.textContent = '';
    markEl.classList.remove('placed');
  });
  lastRenderedBoard = Array(9).fill('');
}

function getCellCenter(index) {
  const cell = document.querySelector('.cell[data-index="' + index + '"]');
  if (!cell) return { cell: null, x: null, y: null };
  const rect = cell.getBoundingClientRect();
  return {
    cell,
    x: rect.left + rect.width / 2,
    y: rect.top + rect.height / 2
  };
}

function getBoardCenter() {
  const boardEl = document.getElementById('game-board');
  if (!boardEl) return null;
  const rect = boardEl.getBoundingClientRect();
  return { x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 };
}

function playInvalidMoveFeedback(cell) {
  getAnimationSfx().playInvalid?.();
  if (!cell) return;
  const animController = getAnimationController();
  if (animController?.shakeCell) {
    animController.shakeCell(cell);
    return;
  }
  cell.classList.remove('shake');
  void cell.offsetWidth;
  cell.classList.add('shake');
  setTimeout(() => cell.classList.remove('shake'), 400);
}

function playGameEndEffects(winner, winningCells = [], outcome = 'win', winIndices = []) {
  const animSfx = getAnimationSfx();
  const animParticles = getAnimationParticles();
  const animController = getAnimationController();
  if (winner === 'draw' || outcome === 'draw') {
    animSfx.playDraw?.();
    return;
  }

  if (winIndices.length >= 3) {
    drawWinLineOverlay(winIndices, outcome === 'lose');
  }

  if (outcome === 'lose') {
    animSfx.playDraw?.();
    const scoreEl = document.getElementById(winner === 'X' ? 'player-x-wins' : 'player-o-wins');
    if (scoreEl) {
      const scoreValue = Number.parseInt(scoreEl.textContent || '0', 10) || 0;
      animController?.animateScore?.(scoreEl, scoreValue);
    }
    return;
  }

  animSfx.playWin?.();
  if (winningCells.length) {
    animController?.animateWin?.(winningCells);
    animParticles?.winLineGlow?.(winningCells);
  }
  const boardCenter = getBoardCenter();
  if (boardCenter) {
    animParticles?.confetti?.(boardCenter.x, boardCenter.y);
  }
  const scoreEl = document.getElementById(winner === 'X' ? 'player-x-wins' : 'player-o-wins');
  if (scoreEl) {
    const scoreValue = Number.parseInt(scoreEl.textContent || '0', 10) || 0;
    animController?.animateScore?.(scoreEl, scoreValue);
  }
}

/* ===== CELL CLICK ===== */
function handleCellClick(index) {
  const { cell, x, y } = getCellCenter(index);
  if (gameOver || board[index] !== '') {
    playInvalidMoveFeedback(cell);
    return;
  }

  triggerHaptic('light');

  if (gameMode === 'ai') {
    if (currentTurn !== 'X') {
      playInvalidMoveFeedback(cell);
      return;
    }
  } else if (gameMode === 'online') {
    if (currentTurn !== playerMark) {
      playInvalidMoveFeedback(cell);
      return;
    }
  } else {
    playInvalidMoveFeedback(cell);
    return;
  }

  getAnimationSfx().playClick?.();
  if (x !== null && y !== null) {
    getAnimationParticles()?.dust?.(x, y, currentTurn.toLowerCase());
  }

  if (gameMode === 'ai') {
    processAIGameMove(index, 'X');
  } else {
    makeOnlineMove(index);
  }
}

/* ===== AI GAME LOGIC ===== */
function processAIGameMove(index, mark) {
  if (board[index] !== '') return;

  board[index] = mark;
  const result = checkWinner(board);

  if (result) {
    clearTimeout(aiTurnTimer);
    aiTurnTimer = null;
    gameOver = true;
    currentTurn = mark; // keep for renderBoard disabled logic
    renderBoard(result.cells);
    updateActiveTurn();

    let outcome;
    if (result.winner === 'draw') {
      outcome = 'draw';
      setStatus("It's a Draw! 🤝");
    } else if (result.winner === playerMark) {
      outcome = 'win';
      playerXWins++;
      document.getElementById('player-x-wins').textContent = playerXWins;
      setStatus('You Win! 🎉');
    } else {
      outcome = 'lose';
      playerOWins++;
      document.getElementById('player-o-wins').textContent = playerOWins;
      setStatus(battleBotName ? battleBotName + ' Wins!' : 'AI Wins! 🤖');
    }

    const winningCells = result.cells.map(i => document.querySelector('.cell[data-index="' + i + '"]')).filter(Boolean);
    playGameEndEffects(result.winner, winningCells, outcome, result.cells);
    showResultOverlay(outcome);
    if (!xpAwarded) {
      xpAwarded = true;
      const oppName = battleBotName || ('AI (' + formatDifficultyLabel(aiDifficulty) + ')');
      awardXP(outcome, {
        opponent: oppName,
        mode: battleBotName ? 'battle' : 'ai',
        difficulty: battleBotName ? botDifficulty : aiDifficulty
      });
    }
    return;
  }

  const previousTurn = currentTurn;
  currentTurn = mark === 'X' ? 'O' : 'X';
  renderBoard();
  updateActiveTurn();
  playTurnSwitchFeedback(previousTurn, currentTurn);

  if (mark === 'X') {
    const thinkingText = battleBotName
      ? battleBotName + ' is thinking...'
      : 'Computer is thinking...';
    setStatus(thinkingText);
    clearTimeout(aiTurnTimer);
    aiTurnTimer = setTimeout(doAITurn, AI_MOVE_DELAY_MS);
  } else {
    setStatus('Your Turn');
  }
}

function doAITurn() {
  aiTurnTimer = null;
  if (gameOver || gameMode !== 'ai') return;
  const idx = getAIMove(board);
  if (idx !== null && idx !== undefined) {
    processAIGameMove(idx, 'O');
  }
}

/* ===== AI MOVE SELECTION ===== */
function getAdaptiveSkillProbability() {
  const games = currentUser.games || 0;
  const winRate = games > 0 ? (currentUser.wins || 0) / games : 0.5;
  const sessionLead = (playerXWins - playerOWins) * 0.12;
  const streakBoost = Math.min((currentUser.current_streak || 0) * 0.06, 0.24);
  return Math.max(0.3, Math.min(0.96, 0.45 + winRate * 0.35 + sessionLead + streakBoost));
}

function getAIMove(b) {
  const effectiveDiff = battleBotName ? botDifficulty : aiDifficulty;
  if (effectiveDiff === 'easy') {
    return randomMove(b);
  }
  if (effectiveDiff === 'medium') {
    return Math.random() < 0.5 ? minimaxMove(b) : randomMove(b);
  }
  if (effectiveDiff === 'adaptive') {
    const prob = getAdaptiveSkillProbability();
    return Math.random() < prob ? minimaxMove(b) : randomMove(b);
  }
  return minimaxMove(b);
}

function randomMove(b) {
  const empties = b.map((v, i) => v === '' ? i : -1).filter(v => v >= 0);
  return empties.length ? empties[Math.floor(Math.random() * empties.length)] : null;
}

function minimaxMove(b) {
  let bestScore = -Infinity;
  let bestMove  = null;

  for (let i = 0; i < 9; i++) {
    if (b[i] === '') {
      b[i] = 'O';
      const score = minimax(b, 0, false, -Infinity, Infinity);
      b[i] = '';
      if (score > bestScore) { bestScore = score; bestMove = i; }
    }
  }
  return bestMove;
}

function minimax(b, depth, isMax, alpha, beta) {
  const res = checkWinner(b);
  if (res) {
    if (res.winner === 'O')    return 10 - depth;
    if (res.winner === 'X')    return depth - 10;
    return 0;
  }

  if (isMax) {
    let best = -Infinity;
    for (let i = 0; i < 9; i++) {
      if (b[i] === '') {
        b[i] = 'O';
        best = Math.max(best, minimax(b, depth + 1, false, alpha, beta));
        b[i] = '';
        alpha = Math.max(alpha, best);
        if (beta <= alpha) break;
      }
    }
    return best;
  } else {
    let best = Infinity;
    for (let i = 0; i < 9; i++) {
      if (b[i] === '') {
        b[i] = 'X';
        best = Math.min(best, minimax(b, depth + 1, true, alpha, beta));
        b[i] = '';
        beta = Math.min(beta, best);
        if (beta <= alpha) break;
      }
    }
    return best;
  }
}

/* ===== WIN DETECTION ===== */
function checkWinner(b) {
  for (const combo of WINNING_COMBOS) {
    const [i0, i1, i2] = combo;
    if (b[i0] && b[i0] === b[i1] && b[i0] === b[i2]) {
      return { winner: b[i0], cells: combo };
    }
  }
  if (b.every(v => v !== '')) return { winner: 'draw', cells: [] };
  return null;
}

// PHASE 4: Game state validation to prevent cheating
function validateBoardState(board) {
  if (!Array.isArray(board) || board.length !== 9) {
    console.warn('[GameValidation] Invalid board length:', board?.length);
    return false;
  }

  const xCount = board.filter(cell => cell === 'X').length;
  const oCount = board.filter(cell => cell === 'O').length;

  if (Math.abs(xCount - oCount) > 1) {
    console.warn('[GameValidation] Invalid move count. X:', xCount, 'O:', oCount);
    return false;
  }

  let winners = 0;
  for (const combo of WINNING_COMBOS) {
    const [i0, i1, i2] = combo;
    if (board[i0] && board[i0] === board[i1] && board[i0] === board[i2]) {
      winners++;
    }
  }
  if (winners > 1) {
    console.warn('[GameValidation] Multiple winners detected');
    return false;
  }

  for (const cell of board) {
    if (cell !== '' && cell !== 'X' && cell !== 'O') {
      console.warn('[GameValidation] Invalid cell value:', cell);
      return false;
    }
  }

  return true;
}

function validateMoveIndex(index) {
  return Number.isInteger(index) && index >= 0 && index < 9;
}

/* ===== ONLINE MOVE ===== */
async function makeOnlineMove(index) {
  if (!db || !roomId || gameOver || board[index] !== '') return;

  if (!validateMoveIndex(index)) {
    console.warn('[GameValidation] Invalid move index:', index);
    return;
  }

  const newBoard = [...board];
  newBoard[index] = playerMark;

  if (!validateBoardState(newBoard)) {
    console.warn('[GameValidation] Invalid board state after move');
    return;
  }

  const result   = checkWinner(newBoard);
  const nextTurn = playerMark === 'X' ? 'O' : 'X';

  let update;
  if (!result) {
    update = { board: newBoard, turn: nextTurn };
  } else if (result.winner === 'draw') {
    update = { board: newBoard, winner: 'draw', turn: null };
  } else {
    update = {
      board:        newBoard,
      winner:       result.winner,
      winningCells: result.cells,
      turn:         null
    };
    if (result.winner === 'X') {
      update.playerXWins = firebase.database.ServerValue.increment(1);
    } else {
      update.playerOWins = firebase.database.ServerValue.increment(1);
    }
  }

  try {
    if (!update.stats) update.stats = {};
    update.stats.lastUpdateAt = Date.now();
    await db.ref('rooms/' + roomId).update(update);
  } catch (e) {
    console.warn('Online move error:', e);
  }
}

/* ===== RESULT OVERLAY ===== */
function showResultOverlay(outcome) {
  const emojiMap  = { win: '🎉', lose: '😔', draw: '🤝' };
  const textMap   = { win: 'You Win!', lose: 'You Lose!', draw: "It's a Draw!" };
  const colorMap  = { win: 'var(--accent-green)', lose: 'var(--accent-red)', draw: 'var(--accent-orange)' };

  document.getElementById('result-emoji').textContent = emojiMap[outcome];
  const textEl = document.getElementById('result-text');
  textEl.textContent  = textMap[outcome];
  textEl.style.color  = colorMap[outcome];

  const boost    = getActiveXpBoostExpiry() > 0;
  const xpAmounts = { win: boost ? 20 : 10, draw: boost ? 14 : 7, lose: boost ? 10 : 5 };
  document.getElementById('result-xp').textContent =
    '+' + xpAmounts[outcome] + ' XP' + (boost ? ' ⚡ 2x Boost' : '');

  if (outcome === 'win') {
    triggerHaptic('success');
  } else if (outcome === 'lose') {
    triggerHaptic('warning');
  } else if (outcome === 'draw') {
    triggerHaptic('light');
  }

  document.getElementById('result-overlay').classList.remove('hidden');
}

/* ===== PLAY AGAIN ===== */
function restartGame() {
  clearTimeout(aiTurnTimer);
  aiTurnTimer = null;
  board       = Array(9).fill('');
  resetBoard();
  currentTurn = 'X';
  gameOver    = false;
  xpAwarded   = false;
  renderBoard();
  setStatus('Your Turn');
  updateActiveTurn();
  document.getElementById('result-overlay').classList.add('hidden');
}

function goHome() {
  document.getElementById('result-overlay').classList.add('hidden');
  leaveGame();
}

/* ===== LEAVE GAME ===== */
function leaveGame() {
  clearTimeout(aiTurnTimer);
  aiTurnTimer = null;
  cleanupRoomListener();
  cleanupQueueListener();
  roomId             = null;
  gameMode           = null;
  gameOver           = false;
  board              = Array(9).fill('');
  waitingForOpponent = false;
  showScreen('home');
  setBottomNavActive('home');
}

/* ===== MATCH HISTORY ===== */
function getMatchHistoryStorageKey() {
  return 'ttt_match_history_' + (currentUser.id || 'guest');
}

function loadLocalMatchHistory() {
  try {
    const raw = localStorage.getItem(getMatchHistoryStorageKey());
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch (e) {
    return [];
  }
}

function saveMatchHistoryEntry(entry) {
  const history = loadLocalMatchHistory();
  history.unshift(entry);
  const trimmed = history.slice(0, 20);
  try {
    localStorage.setItem(getMatchHistoryStorageKey(), JSON.stringify(trimmed));
  } catch (e) {}

  if (db && currentUser.id) {
    db.ref('users/' + currentUser.id + '/matchHistory').push(entry).catch(() => {});
  }
}

function formatRelativeMatchTime(ts) {
  const diffSec = Math.max(0, Math.floor((Date.now() - (ts || 0)) / 1000));
  if (diffSec < 60) return 'Just now';
  if (diffSec < 3600) return Math.floor(diffSec / 60) + 'm ago';
  if (diffSec < 86400) return Math.floor(diffSec / 3600) + 'h ago';
  return Math.floor(diffSec / 86400) + 'd ago';
}

function renderMatchHistory(entries) {
  const container = document.getElementById('matchHistoryList');
  if (!container) return;

  const list = Array.isArray(entries) && entries.length
    ? entries.slice(0, 15)
    : loadLocalMatchHistory().slice(0, 15);

  if (!list.length) {
    container.innerHTML = '<div class="match-history-empty">No matches played yet. Play a game to start your history!</div>';
    return;
  }

  container.innerHTML = '';
  const badgeMap = { win: 'W', loss: 'L', draw: 'D' };
  list.forEach(item => {
    const row = document.createElement('div');
    row.className = 'match-history-row';

    const left = document.createElement('div');
    left.className = 'match-history-left';

    const badge = document.createElement('div');
    const resultKey = item.result === 'lose' ? 'loss' : (item.result || 'draw');
    badge.className = 'match-result-badge ' + resultKey;
    badge.textContent = badgeMap[resultKey] || 'D';

    const meta = document.createElement('div');
    meta.className = 'match-history-meta';

    const opp = document.createElement('div');
    opp.className = 'match-history-opponent';
    opp.textContent = 'vs ' + (item.opponent || 'Opponent');

    const sub = document.createElement('div');
    sub.className = 'match-history-sub';
    const modeLabel = item.mode === 'online' ? 'Online' : (item.mode === 'battle' ? 'Battle Arena' : 'Computer');
    sub.textContent = modeLabel + ' • ' + formatRelativeMatchTime(item.timestamp);

    meta.appendChild(opp);
    meta.appendChild(sub);
    left.appendChild(badge);
    left.appendChild(meta);

    const xpEl = document.createElement('div');
    xpEl.className = 'match-history-xp';
    xpEl.textContent = '+' + (item.xp || 0) + ' XP';

    row.appendChild(left);
    row.appendChild(xpEl);
    container.appendChild(row);
  });
}

/* ===== XP SYSTEM ===== */
async function awardXP(outcome, meta = {}) {
  const boost = getActiveXpBoostExpiry() > 0;
  const xpMap = { win: boost ? 20 : 10, draw: boost ? 14 : 7, lose: boost ? 10 : 5 };
  const xpGain = xpMap[outcome] || 0;

  currentUser.xp     = (currentUser.xp     || 0) + xpGain;
  currentUser.games  = (currentUser.games  || 0) + 1;
  if (outcome === 'win') {
    currentUser.wins = (currentUser.wins || 0) + 1;
    currentUser.current_streak = (currentUser.current_streak || 0) + 1;
    currentUser.best_streak = Math.max(currentUser.best_streak || 0, currentUser.current_streak);
  } else if (outcome === 'lose') {
    currentUser.losses = (currentUser.losses || 0) + 1;
    currentUser.current_streak = 0;
  } else if (outcome === 'draw') {
    currentUser.draws = (currentUser.draws || 0) + 1;
  }

  saveMatchHistoryEntry({
    opponent: meta.opponent || 'Computer',
    result: outcome === 'lose' ? 'loss' : outcome,
    mode: meta.mode || (gameMode === 'online' ? 'online' : 'ai'),
    xp: xpGain,
    timestamp: Date.now()
  });

  if (!db) return;
  try {
    await db.ref('users/' + currentUser.id).update({
      xp:             currentUser.xp,
      wins:           currentUser.wins,
      losses:         currentUser.losses,
      draws:          currentUser.draws,
      games:          currentUser.games,
      current_streak: currentUser.current_streak || 0,
      best_streak:    currentUser.best_streak || 0,
      lastActive:     Date.now()
    });
    invalidateProfileCache();
  } catch (e) {
    console.warn('XP update error:', e);
  }
}

/* ===== INVITE / SHARE ===== */
function handleInvite() {
  if (!roomId) return;
  shareGameLink(roomId);
}

/* ===== CHAT ===== */
async function sendChatMessage() {
  if (!db || !roomId) return;
  const input = document.getElementById('chat-input');
  const text  = input.value.trim();
  if (!text) return;
  input.value = '';

  try {
    await db.ref('rooms/' + roomId + '/messages').push({
      userId: currentUser.id,
      name:   currentUser.name,
      text:   text,
      time:   Date.now()
    });
  } catch (e) {
    console.warn('Chat send error:', e);
  }
}

function appendChatMessage(msg) {
  const container = document.getElementById('chat-messages');
  const div = document.createElement('div');
  div.className = 'chat-msg';

  const senderSpan = document.createElement('span');
  senderSpan.className = 'msg-sender';
  senderSpan.textContent = (msg.name || 'Player') + ':';

  const textSpan = document.createElement('span');
  textSpan.className = 'msg-text';
  textSpan.textContent = ' ' + (msg.text || '');

  div.appendChild(senderSpan);
  div.appendChild(textSpan);
  container.appendChild(div);

  // Cap at 50 messages
  while (container.children.length > 50) {
    container.removeChild(container.firstChild);
  }
  container.scrollTop = container.scrollHeight;
}

/* ===== AVATAR COLOR ===== */
function getAvatarColor(name) {
  const colors = [
    '#7c3aed', '#4f46e5', '#0891b2',
    '#059669', '#d97706', '#dc2626',
    '#db2777', '#a21caf', '#2563eb'
  ];
  let hash = 0;
  for (let i = 0; i < name.length; i++) {
    hash = name.charCodeAt(i) + hash;
  }
  return colors[Math.abs(hash) % colors.length];
}

/* ===== LEADERBOARD ===== */

function calculatePoints(userData) {
  const wins   = userData.wins        || 0;
  const draws  = userData.draws       || 0;
  const losses = userData.losses      || 0;
  const streak = userData.best_streak || 0;

  // Base points
  const base = (wins * 100) + (draws * 40) - (losses * 10);

  // Streak bonus (one-time best streak reward)
  let streakBonus = 0;
  if (streak >= 10) streakBonus = 75;
  else if (streak >= 5) streakBonus = 30;
  else if (streak >= 3) streakBonus = 15;

  // Tie-breaker: wins/games ratio multiplied by 10
  const games = wins + draws + losses;
  const ratio = games > 0 ? Math.round((wins / games) * 10) : 0;

  return Math.max(0, base + streakBonus + ratio);
}

function makeLetterAvatar(name, size) {
  const letter = getFirstGrapheme(name || '?');
  const bg = getLetterAvatarBg(name);
  const div = document.createElement('div');
  div.className = 'letter-avatar';
  div.style.width           = size + 'px';
  div.style.height          = size + 'px';
  div.style.background      = bg;
  div.style.borderRadius    = '50%';
  div.style.display         = 'flex';
  div.style.alignItems      = 'center';
  div.style.justifyContent  = 'center';
  div.style.fontSize        = Math.round(size * 0.4) + 'px';
  div.style.fontWeight      = '800';
  div.style.color           = '#fff';
  div.style.flexShrink      = '0';
  div.innerText = letter;
  return div;
}

function getLetterAvatarBg(name) {
  const colors = [
    '#7c3aed', '#4f46e5', '#0891b2',
    '#059669', '#d97706', '#dc2626',
    '#db2777', '#2563eb', '#0f766e'
  ];
  let hash = 0;
  for (let i = 0; i < (name || '').length; i++) {
    hash += (name || '').charCodeAt(i);
  }
  return colors[hash % colors.length];
}

async function loadLeaderboard(tab) {
  tab = tab || 'lifetime';

  const podiumEl = document.getElementById('lb-podium');
  const listEl   = document.getElementById('lb-list');
  if (!podiumEl || !listEl) return;

  podiumEl.innerHTML = '<div class="loading-text">Loading...</div>';
  listEl.innerHTML   = '';

  if (!db) {
    podiumEl.innerHTML = '<div class="loading-text">Leaderboard requires an internet connection.</div>';
    return;
  }

  try {
    let snap;
    if (tab === 'monthly' || tab === 'weekly') {
      const cutoff = Date.now() - (tab === 'weekly' ? WEEKLY_MS : MONTHLY_MS);
      snap = await db.ref('users').orderByChild('lastActive').startAt(cutoff).limitToLast(100).once('value');
    } else {
      snap = await db.ref('users').orderByChild('wins').limitToLast(50).once('value');
    }

    let users = [];
    snap.forEach(child => {
      const d = child.val();
      if (d) users.push({ id: child.key, ...d });
    });

    if (tab === 'monthly') {
      users = users.filter(u => u.lastActive && (Date.now() - u.lastActive < MONTHLY_MS));
    } else if (tab === 'weekly') {
      users = users.filter(u => u.lastActive && (Date.now() - u.lastActive < WEEKLY_MS));
    }

    users.sort((a, b) => calculatePoints(b) - calculatePoints(a));

    if (!users.length) {
      podiumEl.innerHTML = '';
      const emptyMsg = document.createElement('div');
      emptyMsg.className = 'empty-leaderboard-msg';
      emptyMsg.innerHTML =
        '<svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">' +
          '<polyline points="6 9 6 2 18 2 18 9"/>' +
          '<path d="M4 9a2 2 0 0 0 0 4h2a6 6 0 0 0 12 0h2a2 2 0 0 0 0-4"/>' +
          '<line x1="9" y1="17" x2="9" y2="22"/><line x1="15" y1="17" x2="15" y2="22"/>' +
          '<line x1="7" y1="22" x2="17" y2="22"/>' +
        '</svg>' +
        '<p>No players active this period yet.<br>Play a game to appear here!</p>';
      podiumEl.appendChild(emptyMsg);
      listEl.innerHTML = '';
      updateLbProfileCard([]);
      return;
    }

    updateLbProfileCard(users);

    // Build podium (top 3)
    podiumEl.innerHTML = '';
    const podiumOrder  = [1, 0, 2]; // [#2, #1, #3] display order
    const podiumColors = [
      { border: '#f59e0b', glow: 'rgba(245,158,11,0.5)',  label: '🥇' },
      { border: '#94a3b8', glow: 'rgba(148,163,184,0.4)', label: '🥈' },
      { border: '#b45309', glow: 'rgba(180,83,9,0.4)',    label: '🥉' }
    ];
    const top3 = users.slice(0, 3);

    const podiumWrap = document.createElement('div');
    podiumWrap.className = 'lb-podium-inner';

    podiumOrder.forEach(rankIdx => {
      if (rankIdx >= top3.length) {
        const empty = document.createElement('div');
        empty.className = 'lb-podium-slot empty';
        podiumWrap.appendChild(empty);
        return;
      }
      const user  = top3[rankIdx];
      const rank  = rankIdx + 1;
      const color = podiumColors[rankIdx];
      const isMe  = user.id === currentUser.id;
      const score = calculatePoints(user);

      const slot = document.createElement('div');
      slot.className = 'lb-podium-slot rank-' + rank + (isMe ? ' me' : '');
      slot.style.setProperty('--pod-border', color.border);
      slot.style.setProperty('--pod-glow',   color.glow);

      const rankDiv = document.createElement('div');
      rankDiv.className   = 'pod-rank';
      rankDiv.textContent = color.label;

      const avatarDiv = makeLetterAvatar(user.name || 'Player', 64);
      avatarDiv.classList.add('pod-avatar');

      const nameDiv = document.createElement('div');
      nameDiv.className   = 'pod-name';
      nameDiv.textContent = user.name || 'Player';

      const scoreDiv = document.createElement('div');
      scoreDiv.className   = 'pod-score';
      scoreDiv.textContent = score + ' pts';

      slot.appendChild(rankDiv);
      slot.appendChild(avatarDiv);
      slot.appendChild(nameDiv);
      slot.appendChild(scoreDiv);
      podiumWrap.appendChild(slot);
    });
    podiumEl.appendChild(podiumWrap);

    // Build scrollable list (rank 4+)
    listEl.innerHTML = '';
    users.slice(3).forEach((user, i) => {
      const rank  = i + 4;
      const isMe  = user.id === currentUser.id;
      const score = calculatePoints(user);
      const flag  = getCountryFlag(user.country || '');

      const row = document.createElement('div');
      row.className = 'lb-row' + (isMe ? ' lb-row-me' : '');
      row.setAttribute('role', 'listitem');

      const rankDiv = document.createElement('div');
      rankDiv.className   = 'lb-row-rank';
      rankDiv.textContent = rank;

      const avatarDiv = makeLetterAvatar(user.name || 'Player', 48);
      avatarDiv.classList.add('lb-row-avatar');

      const nameDiv = document.createElement('div');
      nameDiv.className = 'lb-row-name';
      if (flag) {
        const flagSpan = document.createElement('span');
        flagSpan.className   = 'lb-flag';
        flagSpan.textContent = flag;
        nameDiv.appendChild(flagSpan);
      }
      nameDiv.appendChild(document.createTextNode(user.name || 'Player'));

      const scoreDiv = document.createElement('div');
      scoreDiv.className   = 'lb-row-score';
      scoreDiv.textContent = score + ' pts';

      row.appendChild(rankDiv);
      row.appendChild(avatarDiv);
      row.appendChild(nameDiv);
      row.appendChild(scoreDiv);
      listEl.appendChild(row);
    });

  } catch (e) {
    console.warn('Leaderboard error:', e);
    podiumEl.innerHTML = '<div class="loading-text">Failed to load leaderboard.</div>';
  }
}

function updateLbProfileCard(users) {
  const nameEl   = document.getElementById('lb-my-name');
  const pointsEl = document.getElementById('lb-my-points');
  const rankEl   = document.getElementById('lb-my-rank');
  const avatarEl = document.getElementById('lb-my-avatar');
  if (!nameEl) return;

  nameEl.textContent = currentUser.name || 'Player';

  // Letter avatar only — no profile photos in leaderboard
  const name   = currentUser.name || 'P';
  const letter = getFirstGrapheme(name);
  avatarEl.style.background      = getLetterAvatarBg(name);
  avatarEl.style.backgroundImage = '';
  avatarEl.textContent           = letter;

  const myIdx = users.findIndex(u => u.id === currentUser.id);
  if (myIdx >= 0) {
    pointsEl.textContent = calculatePoints(users[myIdx]) + ' pts';
    rankEl.textContent   = '#' + (myIdx + 1);
  } else {
    pointsEl.textContent = calculatePoints(currentUser) + ' pts';
    rankEl.textContent   = '#–';
  }
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

/* ===== WALLPAPER SYSTEM ===== */
const WALLPAPER_GRADIENTS = {
  none: "linear-gradient(135deg, #1e1b4b, #0d0f2b)",
  galaxy: "radial-gradient(ellipse at top, #1a0533, #0d0221, #000510)",
  ocean: "linear-gradient(180deg, #082f49, #0c4a6e, #0369a1)",
  forest: "linear-gradient(180deg, #020d07, #052e16, #14532d)",
  fire: "radial-gradient(ellipse at bottom, #991b1b, #7f1d1d, #450a0a)",
  aurora: "linear-gradient(135deg, #0f0c29, #302b63, #24243e)",
  neon: "radial-gradient(ellipse at 30% 80%, #4f46e5, transparent), radial-gradient(ellipse at 70% 20%, #7c3aed, transparent), #0f0c29",
  sakura: "linear-gradient(135deg, #831843, #9d174d, #be185d)",
  samurai: "linear-gradient(135deg, #450a0a, #1e1b4b, #09090b)",
  moonlight: "linear-gradient(180deg, #0f172a, #1e293b, #334155)",
  meadow: "linear-gradient(180deg, #064e3b, #047857, #065f46)",
  castle: "linear-gradient(180deg, #111827, #1f2937, #312e81)"
};

function isWallpaperUnlocked(id) {
  const wp = WALLPAPERS.find(w => w.id === id);
  if (!wp) return false;
  if (wp.priceType === 'free') return true;
  return purchasedWallpapers.includes(id);
}

function renderWallpaperPicker() {
  const carousel = document.getElementById('wallpaperCarousel');
  if (!carousel) return;
  carousel.innerHTML = '';

  WALLPAPERS.forEach(wp => {
    const card = document.createElement('div');
    card.className = 'wallpaper-card';
    const unlocked = isWallpaperUnlocked(wp.id);

    if (!unlocked) card.classList.add('locked');
    if (currentWallpaper === wp.id) {
      card.classList.add('selected');
    }

    if (wp.thumbnail) {
      const img = document.createElement('img');
      img.className = 'wp-thumb';
      img.alt = wp.name;
      img.loading = 'lazy';
      img.onerror = function() {
        this.style.display = "none";
        card.style.background = WALLPAPER_GRADIENTS[wp.id] || WALLPAPER_GRADIENTS.none;
      };
      img.src = wp.thumbnail;
      card.appendChild(img);
    } else {
      card.classList.add('wp-none');
    }

    const overlay = document.createElement('div');
    overlay.className = 'wallpaper-card-overlay';

    const nameEl = document.createElement('div');
    nameEl.className = 'wallpaper-card-name';
    nameEl.innerText = wp.name;
    overlay.appendChild(nameEl);

    if (!unlocked && wp.price > 0) {
      const priceEl = document.createElement('div');
      priceEl.className = 'wallpaper-card-price';
      priceEl.innerText = wp.priceType === 'coins' ? (wp.price + ' coins') : (wp.price + ' ⭐');
      overlay.appendChild(priceEl);
    }
    card.appendChild(overlay);

    if (!unlocked) {
      const lockEl = document.createElement('div');
      lockEl.className = 'wallpaper-lock-icon';
      lockEl.innerHTML = '<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>';
      card.appendChild(lockEl);
    }

    if (currentWallpaper === wp.id) {
      const badge = document.createElement('div');
      badge.className = 'wallpaper-selected-badge';
      badge.innerText = '✓';
      card.appendChild(badge);
    }

    card.onclick = () => openWallpaperPreview(wp);
    carousel.appendChild(card);
  });
}

function openWallpaperPreview(wp) {
  previewingWallpaper = wp;
  const modal = document.getElementById('wallpaperPreviewModal');
  const img = document.getElementById('wpPreviewImg');
  const wrap = img?.parentElement;
  const nameEl = document.getElementById('wpPreviewName');
  const priceEl = document.getElementById('wpPreviewPrice');
  const actionBtn = document.getElementById('wpActionBtn');
  if (!modal) return;
  const unlocked = isWallpaperUnlocked(wp.id);

  if (wrap) {
    wrap.style.background = WALLPAPER_GRADIENTS[wp.id] || WALLPAPER_GRADIENTS.none;
  }

  if (img && wp.fullImage) {
    img.style.display = '';
    img.onerror = function() {
      this.style.display = "none";
    };
    img.src = wp.fullImage;
    img.classList.toggle('blurred', !unlocked);
  } else if (img) {
    img.style.display = 'none';
    img.src = '';
  }

  if (nameEl) nameEl.innerText = wp.name;

  if (priceEl) {
    if (!unlocked && wp.price > 0) {
      priceEl.innerText = wp.priceType === 'coins' ? (wp.price + ' coins') : (wp.price + ' ⭐ Stars');
      priceEl.classList.remove('hidden');
    } else {
      priceEl.classList.add('hidden');
    }
  }

  if (actionBtn) {
    if (unlocked) {
      actionBtn.innerText = currentWallpaper === wp.id ? 'Applied ✓' : 'Apply';
      actionBtn.className = 'wp-action-btn btn-apply';
      actionBtn.onclick = () => {
        applyWallpaper(wp.id);
        closeWallpaperPreview();
        renderWallpaperPicker();
      };
    } else if (wp.priceType === 'coins') {
      actionBtn.innerText = 'Buy for ' + wp.price + ' coins';
      actionBtn.className = 'wp-action-btn btn-unlock';
      actionBtn.onclick = () => {
        closeWallpaperPreview();
        purchaseWithCoins(wp);
      };
    } else {
      actionBtn.innerText = 'Unlock for ' + wp.price + ' ⭐';
      actionBtn.className = 'wp-action-btn btn-unlock';
      actionBtn.onclick = () => {
        closeWallpaperPreview();
        showPurchaseModal(wp);
      };
    }
  }

  modal.classList.remove('hidden');
}

function closeWallpaperPreview() {
  const modal = document.getElementById('wallpaperPreviewModal');
  if (modal) modal.classList.add('hidden');
  previewingWallpaper = null;
}

function showPurchaseModal(wp) {
  const modal = document.getElementById('modal-wp-purchase');
  if (!modal) return;
  const titleEl = document.getElementById('wp-purchase-title');
  const priceEl = document.getElementById('wp-purchase-price');
  const confirmBtn = document.getElementById('wp-purchase-confirm');
  if (titleEl) titleEl.innerText = 'Unlock ' + wp.name;
  if (priceEl) priceEl.innerText = wp.price + ' ⭐ Stars';
  if (confirmBtn) {
    confirmBtn.disabled = false;
    confirmBtn.textContent = 'Pay with Stars ⭐';
    confirmBtn.onclick = async () => {
      await purchaseWallpaper(wp);
      closePurchaseModal();
    };
  }
  modal.classList.remove('hidden');
}

function closePurchaseModal() {
  const modal = document.getElementById('modal-wp-purchase');
  if (modal) modal.classList.add('hidden');
}

async function getTelegramStarsInvoiceUrl(wp) {
  if (!TELEGRAM_STARS_INVOICE_ENDPOINT) {
    throw new Error('Missing window.__TG_STARS_INVOICE_ENDPOINT__');
  }

  const tg = window.Telegram?.WebApp;
  const uid = ensureNormalizedUserId();
  if (!uid) {
    throw new Error('Missing Telegram user id');
  }
  const res = await fetch(TELEGRAM_STARS_INVOICE_ENDPOINT, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      telegramUserId: uid,
      itemType: 'wallpaper',
      wallpaperId: wp.id,
      starsAmount: wp.price,
      initData: tg?.initData || ''
    })
  });

  if (!res.ok) {
    throw new Error('Invoice endpoint failed with status ' + res.status);
  }

  const data = await res.json();
  return typeof data?.invoiceUrl === 'string' ? data.invoiceUrl.trim() : '';
}

async function purchaseWallpaper(wallpaper) {
  const tgApp = window.Telegram?.WebApp;
  const uid = ensureNormalizedUserId();

  if (!uid) {
    showToast("Cannot verify your identity");
    return;
  }

  const buyBtn = document.getElementById("wp-purchase-confirm");
  if (buyBtn) {
    buyBtn.disabled = true;
    buyBtn.innerText = "Loading...";
  }

  try {
    const headers = { "Content-Type": "application/json" };
    if (tgApp?.initData) headers["x-telegram-init-data"] = tgApp.initData;

    const response = await fetch(
      BACKEND_URL + "/api/create-invoice",
      {
        method: "POST",
        headers,
        body: JSON.stringify({
          wallpaperId: wallpaper.id,
          wallpaperName: wallpaper.name,
          price: wallpaper.price,
          userId: uid
        })
      }
    );

    const data = await response.json();

    if (!data.invoiceLink) {
      throw new Error(data.error || "No invoice link received");
    }

    if (buyBtn) {
      buyBtn.disabled = false;
      buyBtn.innerText = "Pay with Stars ⭐";
    }

    if (tgApp && tgApp.openInvoice) {
      try {
        tgApp.openInvoice(
          data.invoiceLink,
          (status) => {
            console.log("Payment status:", status);
            if (status === "paid") {
              confirmStarsWallpaperFulfillment(wallpaper.id).catch((error) => {
                console.warn("[Stars] Fulfillment confirmation pending:", error);
                showToast("Payment received. Your wallpaper will appear after verification.");
              });
            } else if (status === "cancelled") {
              showToast("Purchase cancelled");
            } else if (status === "failed") {
              showToast("Payment failed. Try again.");
            } else {
              showToast("Status: " + status);
            }
          }
        );
      } catch (invoiceErr) {
        console.error("openInvoice error:", invoiceErr);
        showToast("Cannot open payment: " + invoiceErr.message);
      }
    } else {
      window.open(data.invoiceLink, "_blank", "noopener,noreferrer");
    }

  } catch (e) {
    console.error("purchaseWallpaper:", e);
    showToast("Error: " + (e.message || "Connection failed"));
    if (buyBtn) {
      buyBtn.disabled = false;
      buyBtn.innerText = "Pay with Stars ⭐";
    }
  }
}

async function unlockWallpaper(id) {
  const uid = ensureNormalizedUserId();
  if (!uid || !db) {
    throw new Error('User or database unavailable');
  }

  if (!purchasedWallpapers.includes(id)) {
    await db.ref('users/' + uid + '/unlockedWallpapers/' + id).set(true);
    purchasedWallpapers.push(id);
  }
  applyWallpaper(id);
  renderWallpaperPicker();
}

async function confirmStarsWallpaperFulfillment(id) {
  const uid = ensureNormalizedUserId();
  if (!uid || !db) throw new Error("Account or database unavailable");

  // Telegram's invoice callback is not the entitlement authority. The webhook
  // writes the entitlement after verifying the successful_payment update.
  const snapshot = await db.ref("users/" + uid + "/unlockedWallpapers/" + id).once("value");
  if (snapshot.val() !== true) {
    showToast("Payment received. Verifying your unlock…");
    throw new Error("Server fulfillment is not visible yet");
  }

  if (!purchasedWallpapers.includes(id)) purchasedWallpapers.push(id);
  applyWallpaper(id);
  renderWallpaperPicker();
  showToast("Wallpaper unlocked!");
  closeWallpaperPreview();
  closePurchaseModal();
}

async function handlePurchaseSuccess(id) {
  const unlockedWallpapers = new Set(purchasedWallpapers);
  unlockedWallpapers.add(id);
  purchasedWallpapers = Array.from(unlockedWallpapers);
  const uid = ensureNormalizedUserId();
  if (uid && db) {
    db.ref('users/' + uid + '/unlockedWallpapers/' + id).set(true).catch(() => {});
  }
  applyWallpaper(id);
  renderWallpaperPicker();
  showToast('Purchase successful!');
  closeWallpaperPreview();
  closePurchaseModal();
}

function applyWallpaper(wallpaperId) {
  const targetId = isWallpaperUnlocked(wallpaperId) ? wallpaperId : 'none';
  currentWallpaper = targetId;
  try {
    localStorage.setItem(WALLPAPER_STORAGE_KEY, targetId);
  } catch (e) {}

  const uid = ensureNormalizedUserId();
  if (uid && db) {
    db.ref('users/' + uid + '/selectedWallpaper').set(targetId).catch(() => {});
  }

  const el = document.getElementById("globalWallpaper");
  if (!el) return;

  const wp = WALLPAPERS.find(w => w.id === targetId);

  if (!wp || !wp.fullImage) {
    el.style.backgroundImage = "none";
    el.style.opacity = "0";
  } else {
    const safePath = wp.fullImage.replace(/'/g, "%27");
    el.style.backgroundImage = "url('" + safePath + "')";
    el.style.backgroundSize = "cover";
    el.style.backgroundPosition = "center";
    el.style.backgroundRepeat = "no-repeat";
    el.style.opacity = "1";
  }

  renderWallpaperPicker();
}

function loadSavedWallpaper() {
  let target = currentWallpaper || "none";
  if (target === "none") {
    try {
      target = localStorage.getItem(WALLPAPER_STORAGE_KEY) || "none";
    } catch (e) {}
  }
  applyWallpaper(isWallpaperUnlocked(target) ? target : "none");
}

/* ===== RULES ===== */
function renderRulesDefault() {
  const defaultSections = [
    {
      title: 'Objective',
      content: 'Be the first player to get 3 of your marks in a row — horizontally, vertically, or diagonally.'
    },
    {
      title: 'How to Play',
      items: [
        'The game is played on a 3×3 grid.',
        'Player X always goes first.',
        'Players take turns placing their mark (X or O) on an empty cell.',
        'The first player to align 3 marks wins the game.',
        'If all 9 cells are filled with no winner, the game is a draw.'
      ]
    },
    {
      title: 'Game Modes',
      items: [
        '🤖 Play with Computer – Challenge the AI at Easy, Medium, Hard, or Adaptive difficulty.',
        '🌐 Play with Friends – Match with a random opponent online, or send an invite link.'
      ]
    },
    {
      title: 'XP & Levels',
      items: [
        'Win: +10 XP  (20 XP with 2× Boost)',
        'Draw: +7 XP  (14 XP with 2× Boost)',
        'Loss: +5 XP  (10 XP with 2× Boost)',
        'Level up every 100 XP.',
        'Purchase a 7-day 2× XP Boost via your profile.'
      ]
    },
    {
      title: 'Tips',
      items: [
        'Control the center cell for the best strategic position.',
        'Watch out for opponent forks — two winning threats at once.',
        'A draw is always possible with perfect play from both sides.'
      ]
    }
  ];

  const container = document.getElementById('rules-content');
  container.innerHTML = '';

  defaultSections.forEach(sec => {
    const section = document.createElement('div');
    section.className = 'rules-section';
    if (sec.title) {
      const h = document.createElement('h3');
      h.textContent = sec.title;
      section.appendChild(h);
    }
    if (sec.content) {
      const p = document.createElement('p');
      p.textContent = sec.content;
      section.appendChild(p);
    }
    if (sec.items) {
      const ul = document.createElement('ul');
      sec.items.forEach(item => {
        const li = document.createElement('li');
        li.textContent = item;
        ul.appendChild(li);
      });
      section.appendChild(ul);
    }
    container.appendChild(section);
  });
}

/* ===== WEEKLY TOURNAMENT (BATTLE) ===== */
function openBattleScreen(tab = 'matchmaking') {
  showScreen('battle');
  setBottomNavActive('battle');
  switchBattleTab(tab, tab !== 'tournament');
  if (tab === 'tournament') {
    initBattleTournamentUi();
  }
}

function switchBattleTab(tab, skipInit = false) {
  battleActiveTab = (tab === 'tournament') ? 'tournament' : 'matchmaking';
  document.getElementById('battle-tab-matchmaking')?.classList.toggle('active', battleActiveTab === 'matchmaking');
  document.getElementById('battle-tab-tournament')?.classList.toggle('active', battleActiveTab === 'tournament');
  document.getElementById('battle-panel-matchmaking')?.classList.toggle('hidden', battleActiveTab !== 'matchmaking');
  document.getElementById('battle-panel-tournament')?.classList.toggle('hidden', battleActiveTab !== 'tournament');

  if (battleActiveTab === 'matchmaking') {
    cleanupTournamentBattleListeners();
  } else if (!skipInit && battleActiveTab === 'tournament') {
    initBattleTournamentUi();
  }
}

async function initBattleTournamentUi() {
  if (!db || !currentUser.id) return;
  try {
    if (!localStorage.getItem('hasSeenTournamentGuide')) {
      document.getElementById('tournamentGuideModal')?.classList.remove('hidden');
    }

    activeTournamentMeta = await ensureCurrentTournament();
    renderTournamentMeta(activeTournamentMeta);
    listenToCurrentTournament();
  } catch (e) {
    console.warn('Tournament init error:', e);
  }
}

async function ensureCurrentTournament() {
  if (!db) return null;
  const currentRef = db.ref('tournaments/current');
  const existingSnap = await currentRef.once('value');
  if (existingSnap.exists()) {
    const existing = existingSnap.val() || {};
    if (!existing.id || !existing.endAt || !existing.season) {
      const fixed = buildFreshTournamentMeta(existing.season || 1);
      await currentRef.update({
        id: existing.id || fixed.id,
        season: existing.season || fixed.season,
        startAt: existing.startAt || fixed.startAt,
        endAt: existing.endAt || fixed.endAt,
        playerCount: existing.playerCount || 0
      });
      return { ...fixed, ...existing };
    }
    return existing;
  }
  const fresh = buildFreshTournamentMeta(1);
  await currentRef.set({
    ...fresh,
    players: {},
    leaderboard: {}
  });
  return fresh;
}

function buildFreshTournamentMeta(season) {
  const now = Date.now();
  const windowRange = getWeeklyTournamentWindow(now);
  return {
    id: getWeeklyTournamentId(now),
    season: season || 1,
    startAt: windowRange.startAt,
    endAt: windowRange.endAt,
    playerCount: 0,
    status: 'active',
    resetMode: 'server_or_admin'
  };
}

function listenToCurrentTournament() {
  if (!db) return;

  const currentRef = db.ref('tournaments/current');
  attachListener('tournamentCurrent', currentRef, 'value', snap => {
    try {
      const tournament = snap.val() || null;
      if (tournament && typeof tournament !== 'object') return;
      activeTournamentMeta = tournament;
      renderTournamentMeta(tournament);
    } catch (err) {
      console.error('[Tournament] Error processing tournament meta:', err);
    }
  });

  const topRef = db.ref('tournaments/current/leaderboard').orderByChild('points').limitToLast(10);
  attachListener('tournamentTop10', topRef, 'value', snap => {
    try {
      const rows = [];
      snap.forEach(child => {
        const val = child.val() || {};
        const uid = child.key;
        if (uid && typeof val.points === 'number') {
          rows.push({ uid, ...val });
        }
      });
      rows.sort((a, b) => (b.points || 0) - (a.points || 0));
      renderTournamentTop10(rows);
    } catch (err) {
      console.error('[Tournament] Error processing top 10:', err);
    }
  });

  const myRef = db.ref('tournaments/current/leaderboard/' + currentUser.id);
  attachListener('tournamentMyRow', myRef, 'value', snap => {
    try {
      const myData = snap.exists() ? snap.val() : null;
      hasJoinedCurrentTournament = !!myData;
      updateTournamentJoinButton();
      updateTournamentMyRankCard(myData);
    } catch (err) {
      console.error('[Tournament] Error processing user row:', err);
    }
  });
}

function cleanupTournamentBattleListeners() {
  detachListener('tournamentCurrent');
  detachListener('tournamentTop10');
  detachListener('tournamentMyRow');
  if (tournamentCountdownTimer) {
    clearInterval(tournamentCountdownTimer);
    tournamentCountdownTimer = null;
  }
}

function renderTournamentMeta(meta) {
  const seasonEl = document.getElementById('tournamentSeason');
  const countEl = document.getElementById('tournamentPlayersJoined');
  if (!seasonEl) return;
  seasonEl.textContent = 'Season #' + (meta?.season || 1);
  countEl.textContent = String(meta?.playerCount || 0);
  updateTournamentJoinButton();
  startTournamentCountdown(meta?.endAt || null);
}

function isTournamentEnded(meta = activeTournamentMeta) {
  return Boolean(meta?.endAt && meta.endAt <= Date.now());
}

function updateTournamentJoinButton() {
  const btn = document.getElementById('tournamentJoinBtn');
  if (!btn) return;
  if (isTournamentEnded()) {
    btn.textContent = 'Tournament Ended';
    btn.disabled = true;
    return;
  }
  btn.textContent = hasJoinedCurrentTournament ? 'Joined ✓' : 'Join Tournament';
  btn.disabled = hasJoinedCurrentTournament;
}

function startTournamentCountdown(endAt) {
  if (tournamentCountdownTimer) {
    clearInterval(tournamentCountdownTimer);
    tournamentCountdownTimer = null;
  }
  const tick = () => {
    const el = document.getElementById('tournamentCountdown');
    if (!el) return;
    if (!endAt) {
      el.textContent = '--:--:--';
      return;
    }
    const diff = endAt - Date.now();
    if (diff <= 0) {
      el.textContent = 'Season Ended';
      updateTournamentJoinButton();
      const tid = activeTournamentMeta?.id;
      if (tid && tournamentEndHandledForId !== tid) {
        tournamentEndHandledForId = tid;
        tryTournamentResetWhenEnded();
      }
      return;
    }
    const days = Math.floor(diff / 86400000);
    const hrs = Math.floor((diff % 86400000) / 3600000);
    const mins = Math.floor((diff % 3600000) / 60000);
    const secs = Math.floor((diff % 60000) / 1000);
    const timePart = String(hrs).padStart(2, '0') + ':' + String(mins).padStart(2, '0') + ':' + String(secs).padStart(2, '0');
    el.textContent = days > 0 ? (days + 'd ' + timePart) : timePart;
  };
  tick();
  tournamentCountdownTimer = setInterval(tick, 1000);
}

async function joinCurrentTournament() {
  if (!db || !currentUser.id) return;
  
  console.log('[Tournament] Join initiated by:', currentUser.id, currentUser.name);
  
  // PHASE 2: Prevent concurrent join attempts
  if (tournamentJoinInProgress) {
    showToast('Join request in progress...');
    return;
  }
  
  try {
    tournamentJoinInProgress = true;
    const meta = activeTournamentMeta || await ensureCurrentTournament();
    if (!meta?.id) {
      console.error('[Tournament] No active tournament found');
      showToast('❌ No active tournament found.');
      return;
    }

    console.log('[Tournament] Tournament found:', { id: meta.id, season: meta.season, endAt: meta.endAt });

    // PHASE 2: Validate tournament is still active
    if (meta.endAt && meta.endAt <= Date.now()) {
      console.warn('[Tournament] Tournament has ended');
      showToast('❌ Tournament has ended.');
      return;
    }

    // PHASE 2: First transaction - idempotent player registration
    const playerRef = db.ref('tournaments/current/players/' + currentUser.id);
    console.log('[Tournament] Starting player registration transaction');
    
    const result = await playerRef.transaction(current => {
      console.log('[Tournament] Player transaction check - current value:', current);
      if (current) return undefined;
      return {
        uid: currentUser.id,
        name: currentUser.name || 'Player',
        wins: 0,
        losses: 0,
        draws: 0,
        best_streak: 0, // One-time bonus applied in calculatePoints() for this tournament season
        joinedAt: Date.now()
      };
    });

    const playerAlreadyExists = !!result.snapshot?.val();
    console.log('[Tournament] Player transaction result:', { committed: result.committed, playerAlreadyExists });
    
    if (!result.committed) {
      if (!playerAlreadyExists) {
        // PHASE 2: Better error feedback
        console.error('[Tournament] Player join transaction failed, player data:', result.snapshot?.val());
        showToast('❌ Could not join tournament. Please try again.');
        return;
      }
      // PHASE 2: Player already joined - treat as success
      console.log('[Tournament] Player already joined - resuming');
      hasJoinedCurrentTournament = true;
      updateTournamentJoinButton();
      showToast('✓ Already joined this tournament');
      return;
    }

    console.log('[Tournament] Player registration successful');

    // PHASE 2: Second transaction - atomic leaderboard entry
    const playerData = {
      uid: currentUser.id,
      name: currentUser.name || 'Player',
      wins: 0,
      losses: 0,
      draws: 0,
      best_streak: 0,
      points: 0,
      updatedAt: Date.now()
    };

    console.log('[Tournament] Starting leaderboard entry transaction');
    const lbRef = db.ref('tournaments/current/leaderboard/' + currentUser.id);
    const lbResult = await lbRef.transaction(current => {
      console.log('[Tournament] Leaderboard transaction check - current value:', current);
      if (current) return undefined; // Player already in tournament
      return playerData;
    });

    console.log('[Tournament] Leaderboard transaction result:', { committed: lbResult.committed });

    // PHASE 2: Only increment playerCount if this was the first time joining
    if (lbResult.committed) {
      try {
        console.log('[Tournament] Incrementing player count');
        await db.ref('tournaments/current').update({
          playerCount: firebase.database.ServerValue.increment(1)
        });
        console.log('[Tournament] Player count incremented');
      } catch (countErr) {
        console.error('[Tournament] Error incrementing player count:', countErr);
        // Non-critical, continue
      }
    }

    hasJoinedCurrentTournament = true;
    updateTournamentJoinButton();
    showToast('🎮 Welcome to the tournament! Play now to earn points.');
    sendAutoNotification(currentUser.id, AUTO_NOTIFY.TOURNAMENT_JOINED, 'tournament_join');
    console.log('[Tournament] Join completed successfully');
  } catch (err) {
    console.error('[Tournament] Join error:', err?.message || err);
    showToast('❌ Join failed. Please try again.');
  } finally {
    tournamentJoinInProgress = false;
  }
}

function renderTournamentTop10(rows) {
  const list = document.getElementById('tournamentTopList');
  if (!list) return;
  
  console.log('[Tournament] Rendering top 10 leaderboard, rows:', rows.length);
  
  if (!rows.length) {
    console.log('[Tournament] No leaderboard rows to display');
    list.innerHTML = '<div class="loading-text">No participants yet. Join now!</div>';
    return;
  }
  
  list.innerHTML = '';
  rows.slice(0, 10).forEach((row, idx) => {
    const name = row.name || 'Player';
    const letter = getFirstGrapheme(name);
    const item = document.createElement('div');
    item.className = 'tournament-top-row' + (row.uid === currentUser.id ? ' me' : '');

    const rank = document.createElement('div');
    rank.className = 'tournament-top-rank';
    rank.textContent = String(idx + 1);

    const avatar = document.createElement('div');
    avatar.className = 'tournament-top-avatar';
    avatar.style.background = getLetterAvatarBg(name);
    avatar.textContent = letter;

    const playerName = document.createElement('div');
    playerName.className = 'tournament-top-name';
    playerName.textContent = name;

    const points = document.createElement('div');
    points.className = 'tournament-top-points';
    const pointsValue = row.points || 0;
    points.textContent = String(pointsValue) + ' pts';
    points.title = 'Points: ' + pointsValue;

    const record = document.createElement('div');
    record.className = 'tournament-top-record';
    record.textContent = 'W' + (row.wins || 0) + '/L' + (row.losses || 0);
    record.title = 'Wins: ' + (row.wins || 0) + ', Losses: ' + (row.losses || 0);

    item.appendChild(rank);
    item.appendChild(avatar);
    item.appendChild(playerName);
    item.appendChild(points);
    item.appendChild(record);
    list.appendChild(item);
  });
}

async function updateTournamentMyRankCard(myData) {
  const rankEl = document.getElementById('tournamentMyRank');
  const pointsEl = document.getElementById('tournamentMyPoints');
  const recordEl = document.getElementById('tournamentMyRecord');
  if (!rankEl || !pointsEl || !recordEl) return;

  if (!myData) {
    rankEl.textContent = '#–';
    pointsEl.textContent = '0 pts';
    recordEl.textContent = 'W0 / L0';
    return;
  }

  const points = myData.points ?? calculatePoints(myData);
  pointsEl.textContent = points + ' pts';
  recordEl.textContent = 'W' + (myData.wins || 0) + ' / L' + (myData.losses || 0);

  try {
    const higherSnap = await db.ref('tournaments/current/leaderboard')
      .orderByChild('points')
      .startAt(points + 1)
      .once('value');
    const myRank = higherSnap.numChildren() + 1;
    rankEl.textContent = '#' + myRank;
  } catch (e) {
    console.error('[Tournament] Error calculating rank:', e);
    rankEl.textContent = '#–';
  }
}

async function awardTournamentPointsForRoom(activeRoomId, room, roomOutcome) {
  if (!db || !activeRoomId || !room || !room.players || gameMode !== 'online') return;
  if (!hasJoinedCurrentTournament) return;

  const matchId = room.stats?.matchId;
  if (!matchId) return;

  try {
    const tourSnap = await db.ref('tournaments/current').once('value');
    if (!tourSnap.exists()) return;
    const tournament = tourSnap.val() || {};
    if (tournament.endAt && tournament.endAt <= Date.now()) return;

    if (!validateBoardState(room.board)) return;
    const boardCheck = checkWinner(room.board);
    if (!boardCheck || boardCheck.winner !== room.winner) return;

    const guardRef = db.ref('rooms/' + activeRoomId + '/stats/tournamentAwardedMatchId');
    const guardResult = await guardRef.transaction(current => {
      if (current === matchId) return undefined;
      return matchId;
    });
    if (!guardResult.committed) return;

    const players = [
      { mark: 'X', data: room.players.X },
      { mark: 'O', data: room.players.O }
    ].filter(p => p?.data?.id);

    if (players.length === 0) return;

    for (const player of players) {
      const uid = player.data.id;
      if (!uid) continue;

      try {
        const playerSnap = await db.ref('tournaments/current/players/' + uid).once('value');
        if (!playerSnap.exists()) continue;

        const playerData = playerSnap.val() || {};
        const outcome = (room.winner === 'draw')
          ? 'draw'
          : (room.winner === player.mark ? 'win' : 'lose');

        const updates = {
          name: player?.data?.name || 'Player',
          updatedAt: Date.now()
        };
        if (outcome === 'win') updates.wins = firebase.database.ServerValue.increment(1);
        if (outcome === 'lose') updates.losses = firebase.database.ServerValue.increment(1);
        if (outcome === 'draw') updates.draws = firebase.database.ServerValue.increment(1);

        await db.ref('tournaments/current/players/' + uid).update(updates);

        const prevWins = playerData.wins || 0;
        const prevLosses = playerData.losses || 0;
        const prevDraws = playerData.draws || 0;
        const bestStreak = playerData.best_streak || 0;

        const oldPoints = calculatePoints({
          wins: prevWins,
          losses: prevLosses,
          draws: prevDraws,
          best_streak: bestStreak
        });

        const newWins = prevWins + (outcome === 'win' ? 1 : 0);
        const newLosses = prevLosses + (outcome === 'lose' ? 1 : 0);
        const newDraws = prevDraws + (outcome === 'draw' ? 1 : 0);

        const newPoints = calculatePoints({
          wins: newWins,
          losses: newLosses,
          draws: newDraws,
          best_streak: bestStreak
        });

        const leaderboardUpdate = {
          uid,
          name: playerData.name || player?.data?.name || 'Player',
          wins: newWins,
          losses: newLosses,
          draws: newDraws,
          best_streak: bestStreak,
          points: newPoints,
          updatedAt: Date.now()
        };

        await db.ref('tournaments/current/leaderboard/' + uid).update(leaderboardUpdate);

        if (uid === currentUser.id) {
          const pointDelta = newPoints - oldPoints;
          const prefix = pointDelta >= 0 ? '+' : '';
          const icon = outcome === 'win' ? '🏆' : (outcome === 'draw' ? '🤝' : '📉');
          showToast(`${icon} ${prefix}${pointDelta} tournament points!`);
        }
      } catch (playerErr) {
        console.error('[Tournament] Error awarding to player', uid, ':', playerErr?.message || playerErr);
      }
    }
  } catch (e) {
    console.error('[Tournament] Award error:', e?.message || e);
  }
}

async function tryTournamentResetWhenEnded() {
  if (!isAdminUser() || !db) return;
  const reset = await runWeeklyTournamentResetAsAdmin();
  if (reset) {
    activeTournamentMeta = await ensureCurrentTournament();
    renderTournamentMeta(activeTournamentMeta);
    listenToCurrentTournament();
  }
}

async function runWeeklyTournamentResetAsAdmin() {
  if (!db || !currentUser.id) return false;
  let lockAcquired = false;
  const lockRef = db.ref('tournaments/reset_lock');
  try {
    const adminSnap = await db.ref('users/' + currentUser.id + '/isTournamentAdmin').once('value');
    if (!adminSnap.val() && !isAdminUser()) return false;

    const currentSnap = await db.ref('tournaments/current').once('value');
    if (!currentSnap.exists()) return false;
    const current = currentSnap.val() || {};
    if ((current.endAt || 0) > Date.now()) return false;

    // Abort transaction if lock already exists by returning undefined, preventing concurrent resets.
    const lockTx = await lockRef.transaction(lock => lock ? undefined : { by: currentUser.id, at: Date.now() });
    if (!lockTx.committed) return false;
    lockAcquired = true;

    if (isAdminUser()) {
      await sendAdminBroadcastToAll('', AUTO_NOTIFY.TOURNAMENT_ENDED, 'tournament');
    }

    const archiveKey = 'season_' + (current.season || 1) + '_' + Date.now();
    await db.ref('tournaments/history/' + archiveKey).set({
      ...current,
      archivedAt: Date.now()
    });

    const next = buildFreshTournamentMeta((current.season || 1) + 1);
    await db.ref('tournaments/current').set({
      ...next,
      players: {},
      leaderboard: {}
    });

    if (isAdminUser()) {
      await sendAdminBroadcastToAll('', AUTO_NOTIFY.TOURNAMENT_STARTED, 'tournament');
    }

    return true;
  } catch (e) {
    console.warn('Tournament weekly reset error:', e);
    return false;
  } finally {
    if (lockAcquired) {
      await lockRef.remove().catch(() => {});
    }
  }
}

/* ===== BATTLE TAB ===== */
function startBattleSearch() {
  cleanupTournamentBattleListeners();
  battleCancelled = false;
  activeBattleTournamentId = activeTournamentMeta?.id || getWeeklyTournamentId();
  document.getElementById('modal-battle').classList.remove('hidden');
  document.body.style.pointerEvents = 'none';
  document.getElementById('modal-battle').style.pointerEvents = 'auto';
  startDotsAnimation();

  if (!db) {
    battleTimer = setTimeout(() => {
      if (!battleCancelled) startBotGame();
    }, BATTLE_SEARCH_TIMEOUT_MS);
    return;
  }

  // Add to Firebase queue for free weekly tournament
  db.ref('queue/' + currentUser.id).set({
    userId:     currentUser.id,
    timestamp:  Date.now(),
    status:     'waiting',
    entry_paid: false,
    tournament_id: activeBattleTournamentId,
    entry_type: "weekly_free"
  }).then(() => {
    inBattleQueue = true;
    db.ref('queue/' + currentUser.id).onDisconnect().remove();
    searchBattleOpponent();
  }).catch(e => {
    console.warn('Battle queue error:', e);
    battleTimer = setTimeout(() => {
      if (!battleCancelled) startBotGame();
    }, BATTLE_SEARCH_TIMEOUT_MS);
  });

  // Timeout → bot fallback
  battleTimer = setTimeout(() => {
    if (!battleCancelled) {
      detachListener('queue');
      inBattleQueue = false;
      if (db) db.ref('queue/' + currentUser.id).remove().catch(() => {});
      startBotGame();
    }
  }, BATTLE_SEARCH_TIMEOUT_MS);
}

async function searchBattleOpponent() {
  if (!db || battleCancelled) return;
  try {
    const queueSnap = await db.ref('queue')
      .orderByChild('status').equalTo('waiting').once('value');

    if (battleCancelled) return;

    if (queueSnap.exists()) {
      const entries = queueSnap.val();
      const now = Date.now();
      const candidates = [];

      Object.entries(entries).forEach(([uid, d]) => {
        if (uid === currentUser.id) return;
        if (!d || d.status !== 'waiting') return;
        if ((d.tournament_id || null) !== activeBattleTournamentId) return;
        const age = now - (d.timestamp || 0);
        if (age > QUEUE_ENTRY_MAX_AGE_MS) {
          // Delete stale entry silently
          db.ref('queue/' + uid).remove().catch(() => {});
          return;
        }
        candidates.push({ uid, data: d });
      });

      for (const { uid: opponentId } of candidates) {
        const opRef = db.ref('queue/' + opponentId);
        const txResult = await opRef.transaction(data => {
          if (data && data.status === 'waiting') {
            return { ...data, status: 'taken' };
          }
          return undefined;
        });

        if (!txResult.committed || battleCancelled) continue;

        clearTimeout(battleTimer);
        inBattleQueue = false;
        detachListener('queue');

        const opUserSnap = await db.ref('users/' + opponentId).once('value');
        const opUser     = opUserSnap.val() || {};

        const roomRef   = db.ref('rooms').push();
        const newRoomId = roomRef.key;

        await roomRef.set({
          playerX: opponentId,
          playerO: currentUser.id,
          board:   Array(9).fill(''),
          turn:    'X',
          winner:  null,
          winningCells: null,
          playerXWins: 0,
          playerOWins: 0,
          createdAt: Date.now(),
          tournament_id: activeBattleTournamentId,
          players: {
            X: { id: opponentId, name: opUser.name || 'Player' },
            O: { id: currentUser.id, name: currentUser.name }
          },
          stats: { matchId: Date.now(), awardedKey: null }
        });

        await opRef.update({ status: 'matched', roomId: newRoomId });

        activeBattleTournamentId = null;
        hideBattleModal();
        joinRoom(newRoomId, 'O');
        return;
      }
    }

    // No immediate opponent — listen for match signal
    listenForBattleMatch();

  } catch (e) {
    console.warn('Battle search error:', e);
  }
}

function listenForBattleMatch() {
  if (!db || battleCancelled) return;
  queueRef = db.ref('queue/' + currentUser.id);
  const battleQueueListenerFn = snap => {
    if (!snap.exists() || battleCancelled) return;
    const data = snap.val();
    if (data.status === 'matched' && data.roomId) {
      clearTimeout(battleTimer);
      inBattleQueue = false;
      detachListener('queue');
      activeBattleTournamentId = null;
      hideBattleModal();
      joinRoom(data.roomId, 'X');
    }
  };
  attachListener('queue', queueRef, 'value', battleQueueListenerFn);
}

function cancelBattleSearch() {
  battleCancelled = true;
  activeBattleTournamentId = null;
  clearTimeout(battleTimer);
  stopDotsAnimation();
  detachListener('queue');
  inBattleQueue = false;
  if (db) db.ref('queue/' + currentUser.id).remove().catch(() => {});
  hideBattleModal();
  showScreen('home');
  document.querySelectorAll('.nav-btn').forEach(b => {
    b.classList.toggle('active', b.dataset.screen === 'home');
  });
}

function startBotGame() {
  clearTimeout(aiTurnTimer);
  aiTurnTimer = null;
  activeBattleTournamentId = null;
  hideBattleModal();

  const botIdx      = Math.floor(Math.random() * BOT_NAMES.length);
  const countryIdx  = Math.floor(Math.random() * BOT_COUNTRIES.length);
  const botName     = countryToFlag(BOT_COUNTRIES[countryIdx]) + ' ' + BOT_NAMES[botIdx];

  gameMode      = 'ai';
  xpAwarded     = false;
  playerMark    = 'X';
  playerXWins   = 0;
  playerOWins   = 0;
  board         = Array(9).fill('');
  currentTurn   = 'X';
  gameOver      = false;
  botDifficulty = 'medium';
  battleBotName = botName;

  document.getElementById('difficulty-container').classList.add('hidden');
  document.getElementById('btn-invite').classList.add('hidden');
  document.getElementById('chat-container').classList.add('hidden');
  document.getElementById('result-overlay').classList.add('hidden');

  document.getElementById('player-x-name').textContent = currentUser.name;
  document.getElementById('player-o-name').textContent = botName;
  document.getElementById('player-x-wins').textContent = '0';
  document.getElementById('player-o-wins').textContent = '0';

  resetBoard();
  renderBoard();
  setStatus('Your Turn');
  updateActiveTurn();
  playMatchStartFeedback();
  showScreen('game');
}

function hideBattleModal() {
  document.getElementById('modal-battle').classList.add('hidden');
  document.body.style.pointerEvents = 'auto';
  stopDotsAnimation();
}

function startDotsAnimation() {
  stopDotsAnimation();
  const spans = document.querySelectorAll('.dots-animation span');
  let step = 0;
  dotsInterval = setInterval(() => {
    spans.forEach((s, i) => {
      s.style.opacity = (i === step % 3) ? '1' : '0.3';
      s.style.transform = (i === step % 3) ? 'scale(1.2)' : 'scale(0.8)';
    });
    step++;
  }, 350);
}

function stopDotsAnimation() {
  if (dotsInterval) {
    clearInterval(dotsInterval);
    dotsInterval = null;
  }
}

/* ===== SETTINGS MODAL ===== */
function openSettings() {
  document.getElementById('settings-name-input').value = currentUser.name;

  const langSelect = document.getElementById('settings-language');
  if (langSelect) langSelect.value = lang;

  populateSettingsStats();

  if (db) {
    db.ref('users/' + currentUser.id).once('value').then(snap => {
      if (!snap.exists()) return;
      const d = snap.val();
      currentUser.xp     = d.xp     ?? currentUser.xp;
      currentUser.wins   = d.wins   ?? currentUser.wins;
      currentUser.losses = d.losses ?? currentUser.losses;
      currentUser.draws  = d.draws  ?? currentUser.draws;
      currentUser.games  = d.games  ?? currentUser.games;
      populateSettingsStats();
    }).catch(e => console.warn('Settings stats error:', e));
  }

  document.getElementById('modal-settings').classList.remove('hidden');
  document.body.style.pointerEvents = 'auto';
  renderWallpaperPicker();
}

function populateSettingsStats() {
  const xp       = currentUser.xp || 0;
  const level    = Math.floor(xp / 100);
  const progress = xp % 100;

  document.getElementById('settings-level').textContent   = level;
  document.getElementById('settings-xp-text').textContent = progress + ' / 100 XP';
  const bar = document.getElementById('settings-xp-bar');
  bar.style.width = progress + '%';
  bar.parentElement.setAttribute('aria-valuenow', progress);

  document.getElementById('settings-wins').textContent   = currentUser.wins   || 0;
  document.getElementById('settings-losses').textContent = currentUser.losses || 0;
  document.getElementById('settings-draws').textContent  = currentUser.draws  || 0;
}

function closeSettings() {
  document.getElementById('modal-settings').classList.add('hidden');
  document.body.style.pointerEvents = 'auto';
}

function detachSettingsListener() {
  if (settingsStatsRef) {
    settingsStatsRef.off('value');
    settingsStatsRef = null;
  }
}

async function saveName() {
  const input   = document.getElementById('settings-name-input');
  const newName = input.value.trim();
  if (!newName) return;

  currentUser.name = newName;
  localStorage.setItem('fallbackName', newName);
  updateHomeUI();

  if (db) {
    try {
      await db.ref('users/' + currentUser.id).update({ name: newName });
      invalidateProfileCache();
      showToast('Name saved!');
    } catch (e) {
      console.warn('Save name error:', e);
      showToast('Name updated locally.');
    }
  } else {
    showToast('Name saved!');
  }
}

/* ===== ADMIN BUTTON INITIALIZATION ===== */
function initializeAdminButton() {
  const adminBtnMobile = document.getElementById('btn-admin-nav-mobile');
  if (!adminBtnMobile) return;

  const telegramId = window.Telegram?.WebApp?.initDataUnsafe?.user?.id;
  if (String(telegramId) === ADMIN_TELEGRAM_ID) {
    adminBtnMobile.classList.remove('hidden');
  } else {
    adminBtnMobile.classList.add('hidden');
  }
}

/* ===== NOTIFICATIONS ===== */
function getAdminTelegramId() {
  return window.Telegram?.WebApp?.initDataUnsafe?.user?.id;
}

function getAdminHeaders(json = true) {
  const headers = { 'x-telegram-id': String(getAdminTelegramId() || '') };
  const initData = window.Telegram?.WebApp?.initData;
  if (initData) headers['x-telegram-init-data'] = initData;
  if (json) headers['Content-Type'] = 'application/json';
  return headers;
}

function isAdminUser() {
  return String(getAdminTelegramId()) === ADMIN_TELEGRAM_ID;
}

/** Fire-and-forget Telegram push to one user (self or admin). */
function sendAutoNotification(userId, message, autoType = 'auto') {
  const tg = window.Telegram?.WebApp;
  const telegramId = getAdminTelegramId();
  if (!telegramId || !tg?.initData || !userId || !message) return;
  fetch(`${BACKEND_URL}/api/send-notification`, {
    method: 'POST',
    headers: getAdminHeaders(),
    body: JSON.stringify({ userId, message, autoType })
  }).catch(err => console.warn('[Notify]', err.message));
}

async function parseApiResponse(response) {
  const raw = await response.text();
  try {
    return { ok: response.ok, status: response.status, data: JSON.parse(raw), raw };
  } catch {
    return {
      ok: false,
      status: response.status,
      data: null,
      raw,
      parseError: true
    };
  }
}

function formatAdminTimestamp(ms) {
  if (!ms) return '—';
  try {
    return new Date(ms).toLocaleString();
  } catch {
    return '—';
  }
}

function showAdminBroadcastStatus(message, isError) {
  const el = document.getElementById('admin-broadcast-status');
  if (!el) return;
  el.textContent = message;
  el.classList.remove('hidden', 'is-error', 'is-success');
  el.classList.add(isError ? 'is-error' : 'is-success');
}

/** Admin-only broadcast to all registered users. */
async function sendAdminBroadcastToAll(title, message, logCategory = 'manual') {
  if (!isAdminUser()) return { ok: false, error: 'Admin access required' };
  try {
    const response = await fetch(`${BACKEND_URL}/api/send-to-all`, {
      method: 'POST',
      headers: getAdminHeaders(),
      body: JSON.stringify({
        title: title || '',
        message: message || '',
        logCategory
      })
    });
    const parsed = await parseApiResponse(response);
    if (!parsed.data) {
      return {
        ok: false,
        error: parsed.parseError
          ? `Server returned non-JSON (HTTP ${parsed.status}). Deploy backend or check URL.`
          : `Invalid response (HTTP ${parsed.status})`
      };
    }
    return { ...parsed.data, httpOk: parsed.ok, status: parsed.status };
  } catch (e) {
    return { ok: false, error: e.message || 'Network error' };
  }
}

/* ===== ADMIN PANEL ===== */
let pendingAdminBroadcast = null;

function setupAdminPanelListeners() {
  document.getElementById('btn-admin-send-everyone')
    ?.addEventListener('click', openAdminBroadcastConfirmModal);
  document.getElementById('admin-broadcast-confirm-close')
    ?.addEventListener('click', closeAdminBroadcastConfirmModal);
  document.getElementById('btn-admin-broadcast-cancel')
    ?.addEventListener('click', closeAdminBroadcastConfirmModal);
  document.getElementById('btn-admin-broadcast-confirm')
    ?.addEventListener('click', executeAdminBroadcast);
  document.getElementById('modal-admin-broadcast-confirm')
    ?.addEventListener('click', e => {
      if (e.target.id === 'modal-admin-broadcast-confirm') closeAdminBroadcastConfirmModal();
    });
}

function openAdminPanel() {
  const adminScreen = document.getElementById('screen-admin');
  if (!adminScreen) return;

  const telegramId = getAdminTelegramId();
  if (String(telegramId) !== ADMIN_TELEGRAM_ID) {
    showToast('Admin access denied');
    console.warn('[Admin] Unauthorized access attempt from Telegram ID:', telegramId);
    return;
  }

  showScreen('admin');
  loadAdminPanelData();
}

function closeAdminPanel() {
  setBottomNavActive('home');
  showScreen('home');
}

async function loadAdminPanelData() {
  await Promise.all([
    loadAdminStats(),
    loadAdminNotificationDashboard()
  ]);
}

async function loadAdminStats() {
  try {
    if (!getAdminTelegramId()) return;
    const response = await fetch(`${BACKEND_URL}/api/admin-stats`, {
      headers: getAdminHeaders(false)
    });
    if (!response.ok) return;

    const parsed = await parseApiResponse(response);
    if (!parsed.data?.ok || !parsed.data.stats) return;

    const stats = parsed.data.stats;
    document.getElementById('admin-stat-sent').textContent = stats.sent || 0;
    document.getElementById('admin-stat-failed').textContent = stats.failed || 0;
    document.getElementById('admin-stat-rate').textContent = (stats.successRate || 0) + '%';
  } catch (e) {
    console.error('[Admin] Error loading stats:', e.message);
  }
}

async function loadAdminNotificationDashboard() {
  const tbody = document.getElementById('admin-recent-sends-body');
  if (!getAdminTelegramId()) {
    if (tbody) {
      tbody.innerHTML = '<tr><td colspan="5" class="admin-empty-text">Open in Telegram to use admin tools.</td></tr>';
    }
    return;
  }

  try {
    const response = await fetch(`${BACKEND_URL}/api/notification-admin`, {
      headers: getAdminHeaders(false)
    });
    const parsed = await parseApiResponse(response);

    if (!parsed.ok || !parsed.data?.ok) {
      const errMsg = parsed.data?.error || parsed.raw?.slice(0, 120) || `HTTP ${parsed.status}`;
      if (tbody) {
        tbody.innerHTML = `<tr><td colspan="5" class="admin-empty-text admin-text-error">${htmlEncode(errMsg)}</td></tr>`;
      }
      showAdminBroadcastStatus('Could not load dashboard: ' + errMsg, true);
      return;
    }

    const { recent, autoStatus, config } = parsed.data;

    const dc = document.getElementById('admin-status-daily-challenge');
    const tr = document.getElementById('admin-status-tournament');
    const dl = document.getElementById('admin-status-daily-login');
    const rc = document.getElementById('admin-status-recipients');

    if (dc) dc.textContent = formatAdminTimestamp(autoStatus?.lastDailyChallengeSentAt);
    if (tr) tr.textContent = formatAdminTimestamp(autoStatus?.lastTournamentSentAt);
    if (dl) dl.textContent = formatAdminTimestamp(autoStatus?.lastDailyLoginSentAt);
    if (rc) {
      const n = config?.registeredTelegramUsers;
      rc.textContent = n == null ? '—' : String(n);
      if (!config?.hasBotToken) {
        rc.textContent += ' (⚠ missing BOT_TOKEN)';
      }
    }

    if (!tbody) return;

    if (!recent?.length) {
      tbody.innerHTML = '<tr><td colspan="5" class="admin-empty-text">No sends logged yet.</td></tr>';
      return;
    }

    tbody.innerHTML = recent.map(row => {
      const statusClass = row.status === 'Success' ? 'status-ok'
        : row.status === 'Partial' ? 'status-partial' : 'status-fail';
      const received = row.successCount != null
        ? `${row.successCount}/${row.recipients ?? 0}`
        : String(row.recipients ?? 0);
      return `<tr>
        <td>${htmlEncode(row.type || '—')}</td>
        <td>${htmlEncode(row.title || '—')}</td>
        <td>${htmlEncode(formatAdminTimestamp(row.sentAt))}</td>
        <td>${htmlEncode(received)}</td>
        <td class="${statusClass}">${htmlEncode(row.status || '—')}</td>
      </tr>`;
    }).join('');
  } catch (e) {
    console.error('[Admin] dashboard:', e.message);
    if (tbody) {
      tbody.innerHTML = `<tr><td colspan="5" class="admin-empty-text admin-text-error">${htmlEncode(e.message)}</td></tr>`;
    }
  }
}

function buildAdminBroadcastPayload() {
  const title = document.getElementById('admin-broadcast-title')?.value.trim() || '';
  const message = document.getElementById('admin-broadcast-message')?.value.trim() || '';
  if (!message) return null;
  return { title, message };
}

function openAdminBroadcastConfirmModal() {
  if (!isAdminUser()) {
    showToast('Admin access required');
    return;
  }

  const payload = buildAdminBroadcastPayload();
  if (!payload) {
    showToast('Enter a message body');
    return;
  }

  pendingAdminBroadcast = payload;
  document.getElementById('admin-broadcast-confirm-text').textContent =
    'Send this notification to all registered users?';

  const preview = payload.title
    ? payload.title + '\n\n' + payload.message
    : payload.message;
  document.getElementById('admin-broadcast-confirm-preview').textContent = preview;
  document.getElementById('admin-broadcast-result').classList.add('hidden');
  document.getElementById('admin-broadcast-result').textContent = '';
  document.getElementById('modal-admin-broadcast-confirm')?.classList.remove('hidden');
}

function closeAdminBroadcastConfirmModal() {
  document.getElementById('modal-admin-broadcast-confirm')?.classList.add('hidden');
  pendingAdminBroadcast = null;
}

async function executeAdminBroadcast() {
  if (!pendingAdminBroadcast || !isAdminUser()) {
    showAdminBroadcastStatus('Admin access required. Open the app in Telegram.', true);
    return;
  }

  if (!getAdminTelegramId()) {
    showAdminBroadcastStatus('Telegram user ID missing. Open this Mini App inside Telegram.', true);
    return;
  }

  const confirmBtn = document.getElementById('btn-admin-broadcast-confirm');
  if (confirmBtn) confirmBtn.disabled = true;

  showAdminBroadcastStatus('Sending to all registered users…', false);
  showToast('Sending broadcast…');

  try {
    const response = await fetch(`${BACKEND_URL}/api/send-to-all`, {
      method: 'POST',
      headers: getAdminHeaders(),
      body: JSON.stringify({
        ...pendingAdminBroadcast,
        logCategory: 'manual'
      })
    });

    const parsed = await parseApiResponse(response);
    const resultEl = document.getElementById('admin-broadcast-result');

    if (!parsed.data) {
      const err = parsed.parseError
        ? `Server error (HTTP ${parsed.status}). Is the backend deployed with /api/send-to-all?`
        : `Unexpected response (HTTP ${parsed.status})`;
      showAdminBroadcastStatus('✗ ' + err, true);
      if (resultEl) {
        resultEl.textContent = err;
        resultEl.classList.remove('hidden');
      }
      showToast('✗ ' + err);
      return;
    }

    const data = parsed.data;

    if (parsed.ok && data.ok) {
      const summary = `Sent to ${data.sent} of ${data.total} users` +
        (data.failed ? ` (${data.failed} failed)` : '');
      const detail = data.warning ? ` Warning: ${data.warning}` : '';
      const errDetail = data.lastError ? ` Last error: ${data.lastError}` : '';
      const fullMsg = '✓ ' + summary + detail + errDetail;

      showAdminBroadcastStatus(fullMsg, !!(data.failed && !data.sent));
      if (resultEl) {
        resultEl.textContent = fullMsg;
        resultEl.classList.remove('hidden');
      }
      showToast(fullMsg);
      await loadAdminPanelData();
      closeAdminBroadcastConfirmModal();
    } else {
      const err = data.error || data.details || `HTTP ${parsed.status}`;
      showAdminBroadcastStatus('✗ Broadcast failed: ' + err, true);
      if (resultEl) {
        resultEl.textContent = '✗ ' + err;
        resultEl.classList.remove('hidden');
      }
      showToast('✗ ' + err);
    }
  } catch (e) {
    console.error('[Admin] broadcast:', e.message);
    showAdminBroadcastStatus('✗ Network error: ' + e.message, true);
    showToast('✗ Network error: ' + e.message);
  } finally {
    if (confirmBtn) confirmBtn.disabled = false;
  }
}

async function sendAdminTestNotification() {
  try {
    const telegramId = getAdminTelegramId();
    if (!telegramId) {
      showToast('Telegram ID not available');
      return;
    }

    const response = await fetch(`${BACKEND_URL}/api/admin-send-test`, {
      method: 'POST',
      headers: getAdminHeaders(),
      body: JSON.stringify({
        userId: currentUser.id,
        message: '🧪 Test Notification from Admin Panel\n\nIf you see this, notifications are working!',
        templateName: 'test'
      })
    });

    if (response.ok) {
      await response.json();
      showToast('✓ Test notification sent!');
      loadAdminPanelData();
    } else {
      const parsed = await parseApiResponse(response);
      showToast('✗ Failed to send test: ' + (parsed.data?.error || `HTTP ${response.status}`));
    }
  } catch (e) {
    console.error('[Admin] Error sending test:', e.message);
    showToast('Error sending test notification');
  }
}

async function retryAdminFailedSends() {
  try {
    const telegramId = getAdminTelegramId();
    if (!telegramId) {
      showToast('Telegram ID not available');
      return;
    }

    showToast('🔄 Retrying failed sends...');

    const statsRes = await fetch(`${BACKEND_URL}/api/admin-stats`, {
      headers: getAdminHeaders(false)
    });
    if (!statsRes.ok) {
      showToast('Failed to fetch recent logs');
      return;
    }

    const data = await statsRes.json();
    if (!data.stats || !data.stats.recentLogs) {
      showToast('No recent logs found');
      return;
    }

    const failedLogs = data.stats.recentLogs.filter(log => !log.success);
    if (failedLogs.length === 0) {
      showToast('✓ No failed sends to retry');
      return;
    }

    let retryCount = 0;

    for (const log of failedLogs) {
      try {
        const retryRes = await fetch(`${BACKEND_URL}/api/admin-send-test`, {
          method: 'POST',
          headers: getAdminHeaders(),
          body: JSON.stringify({
            userId: log.uid,
            message: log.message || 'Retry notification',
            templateName: log.templateUsed || 'dailyReminder'
          })
        });

        if (retryRes.ok) {
          retryCount++;
        }
      } catch (e) {
        console.error('[Admin] Error retrying failed send:', e.message);
      }
    }

    showToast(`✓ Retried ${retryCount}/${failedLogs.length} failed sends`);
    loadAdminStats();
  } catch (e) {
    console.error('[Admin] Error retrying failed sends:', e.message);
    showToast('Error retrying failed sends');
  }
}

/* ===== HELPERS ===== */
function htmlEncode(str) {
  if (!str) return '';
  const div = document.createElement('div');
  div.textContent = str;
  return div.innerHTML;
}

function normalizeBoard(raw) {
  const arr = Array(9).fill('');
  if (!raw) return arr;
  for (let i = 0; i < 9; i++) {
    arr[i] = raw[i] || '';
  }
  return arr;
}

function normalizeArrayField(raw) {
  if (!raw) return null;
  if (Array.isArray(raw)) return raw;
  // Firebase may return an object with numeric string keys
  return Object.keys(raw).sort((a, b) => Number(a) - Number(b)).map(k => raw[k]);
}

let toastTimer = null;
function showToast(msg) {
  let toast = document.getElementById('toast-msg');
  if (!toast) {
    toast = document.createElement('div');
    toast.id = 'toast-msg';
    toast.style.cssText = [
      'position:fixed', 'bottom:80px', 'left:50%', 'transform:translateX(-50%)',
      'background:#333', 'color:#fff', 'padding:10px 20px', 'border-radius:20px',
      'font-size:14px', 'z-index:9999', 'pointer-events:none',
      'transition:opacity 0.3s', 'max-width:320px', 'text-align:center'
    ].join(';');
    document.body.appendChild(toast);
  }
  toast.textContent = msg;
  toast.style.opacity = '1';
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => { toast.style.opacity = '0'; }, 2500);
}

/* ===== PROFILE SCREEN ===== */
function openProfile() {
  showScreen('profile');
  document.querySelectorAll('.nav-btn').forEach(b => b.classList.remove('active'));
  loadProfile();
}

async function loadProfile() {
  // Show current in-memory data immediately
  renderProfileUI(currentUser, null);

  if (!db) return;
  try {
    const snap = await db.ref('users/' + currentUser.id).once('value');
    const d    = snap.exists() ? snap.val() : {};

    const merged = {
      name:           d.name           || currentUser.name,
      xp:             d.xp             ?? currentUser.xp             ?? 0,
      wins:           d.wins           ?? currentUser.wins           ?? 0,
      losses:         d.losses         ?? currentUser.losses         ?? 0,
      draws:          d.draws          ?? currentUser.draws          ?? 0,
      games:          d.games          ?? currentUser.games          ?? 0,
      best_streak:    d.best_streak    ?? 0,
      current_streak: d.current_streak ?? 0,
      coins:          d.coins          ?? 0,
      lastDailyLoginClaimDate: d.lastDailyLoginClaimDate || '',
      referralCount:  d.referralCount  ?? 0
    };

    const achievements = d.achievements || {};
    renderProfileUI(merged, achievements);

    // Load & render match history from RTDB if present
    if (d.matchHistory && typeof d.matchHistory === 'object') {
      const historyList = Object.values(d.matchHistory)
        .filter(Boolean)
        .sort((a, b) => (b.ts || 0) - (a.ts || 0))
        .slice(0, 10);
      renderMatchHistory(historyList);
    } else {
      renderMatchHistory();
    }

    // Load referral stats
    db.ref('users/' + currentUser.id + '/referralCount')
      .once('value')
      .then(refSnap => {
        const count = refSnap.val() || 0;
        userReferralCount = count;
        const countEl = document.getElementById('referralCount');
        if (countEl) countEl.innerText = count;

        // Calculate total coins earned from referrals using tier table
        let totalCoins = 0;
        for (let i = 1; i <= count; i++) {
          totalCoins += REFERRAL_COIN_TIERS[Math.min(i - 1, REFERRAL_COIN_TIERS.length - 1)];
        }
        const coinsEl = document.getElementById('referralCoinsEarned');
        if (coinsEl) coinsEl.innerText = totalCoins;

        renderAchievements(
          {
            wins: merged.wins || 0,
            losses: merged.losses || 0,
            draws: merged.draws || 0,
            games: merged.games || 0,
            level: Math.floor((merged.xp || 0) / 100),
            referralCount: count
          },
          getClaimedAchievementIds(achievements),
          merged
        );
      });
  } catch (e) {
    console.warn('loadProfile error:', e);
  }
}

function renderProfileUI(data, achievements) {
  // Avatar
  const avatarEl = document.getElementById('profile-avatar');
  applyAvatarToEl(avatarEl, data.name || 'P');
  applyBorder(activeBorder);

  // Name
  document.getElementById('profile-name').textContent = data.name || 'Player';
  if (ownedItems.has("badge_champion")) {
    applyChampionBadge();
  } else {
    document.querySelector(".champion-badge")?.remove();
  }

  // Level & XP
  const xp       = data.xp || 0;
  const level    = Math.floor(xp / 100);
  const xpInLevel = xp % 100;
  const xpNeeded = 100;

  document.getElementById('profile-level-badge').textContent = 'Level ' + level;
  document.getElementById('profile-xp-text').textContent     = xpInLevel + ' / ' + xpNeeded + ' XP';
  const bar = document.getElementById('profile-xp-bar');
  bar.style.width = (xpInLevel / xpNeeded * 100) + '%';
  bar.parentElement.setAttribute('aria-valuenow', xpInLevel);

  // Stats
  const wins    = data.wins   || 0;
  const losses  = data.losses || 0;
  const draws   = data.draws  || 0;
  const games   = data.games  || 0;
  const winRate = games > 0 ? Math.round(wins / games * 100) : 0;
  const streak  = data.best_streak || 0;

  document.getElementById('profile-wins').textContent    = wins;
  document.getElementById('profile-losses').textContent  = losses;
  document.getElementById('profile-draws').textContent   = draws;
  document.getElementById('profile-games').textContent   = games;
  document.getElementById('profile-winrate').textContent = winRate + '%';
  document.getElementById('profile-streak').textContent  = streak;

  // Coins — sync in-memory value then update all display elements
  userCoins = data.coins ?? userCoins;
  updateCoinsDisplay();

  // Render match history (cached/local fallback before Firebase resolves)
  renderMatchHistory();

  // Achievements
  renderAchievements(
    {
      wins,
      losses,
      draws,
      games,
      level,
      referralCount: data.referralCount || userReferralCount || 0
    },
    getClaimedAchievementIds(achievements),
    data
  );
}

function getClaimedAchievementIds(achievements) {
  if (!achievements || typeof achievements !== 'object') {
    return [];
  }
  return Object.keys(achievements).filter(id => {
    const value = achievements[id];
    return value === true || !!(value && value.claimed);
  });
}

function renderAchievements(userStats, claimedIds, userData = {}) {
  const list = document.getElementById("achievementsList");
  if (!list) return;
  list.innerHTML = "";
  const todayKey = getTodayDateKey();
  const dailyClaimed = userData.lastDailyLoginClaimDate === todayKey;

  ACHIEVEMENTS.forEach(ach => {
    const claimed = ach.id === "daily_login"
      ? dailyClaimed
      : claimedIds.includes(ach.id);
    const completed = ach.id === "join_channel"
      ? !claimed
      : ach.id === "daily_login"
        ? !dailyClaimed
        : ach.check
          ? ach.check(userStats)
          : false;

    const card = document.createElement("div");
    card.className = "achievement-card"
      + (claimed ? " claimed" : "")
      + (completed && !claimed ? " ready" : "");

    card.innerHTML = `
      <div class="ach-icon">${ach.icon}</div>
      <div class="ach-info">
        <div class="ach-title">${ach.title}</div>
        <div class="ach-desc">${ach.desc}</div>
        <div class="ach-reward">+${ach.reward} coins</div>
      </div>
      <div class="ach-action">
        ${claimed
          ? '<span class="ach-done">✓</span>'
          : completed
            ? `<button class="ach-claim-btn" onclick="claimAchievement('${ach.id}')">Claim</button>`
            : '<span class="ach-locked">🔒</span>'
        }
      </div>
    `;
    list.appendChild(card);
  });
}

async function loadUnlockedAchievements() {
  await loadProfile();
}

async function claimAchievement(achievementId) {
  const uid = ensureNormalizedUserId();
  if (!uid) return;
  const achievement = ACHIEVEMENTS.find(
    item => item.id === achievementId
  );
  if (!achievement) {
    showToast("Achievement not found.");
    return;
  }
  const reward = achievement.reward;

  if (achievementId === "daily_login") {
    if (!db) return;
    const todayKey = getTodayDateKey();
    try {
      const tx = await db.ref("users/" + uid).transaction(current => {
        const user = current || {};
        if (user.lastDailyLoginClaimDate === todayKey) {
          return undefined;
        }
        user.lastDailyLoginClaimDate = todayKey;
        user.coins = (user.coins || 0) + DAILY_LOGIN_REWARD_COINS;
        const achievements = user.achievements || {};
        achievements.daily_login = {
          claimed: true,
          claimedAt: Date.now()
        };
        user.achievements = achievements;
        return user;
      });

      if (!tx.committed) {
        showToast("Daily coins already claimed today.");
        return;
      }

      const updated = tx.snapshot?.val() || {};
      userCoins = updated.coins || userCoins;
      updateCoinsDisplay();
      showToast("+" + DAILY_LOGIN_REWARD_COINS + " coins! Daily reward claimed!");
      sendAutoNotification(uid, AUTO_NOTIFY.DAILY_COINS, 'daily_login');
      loadUnlockedAchievements();
      return;
    } catch (e) {
      console.error("daily_login claim:", e);
      showToast("Failed to claim daily reward.");
      return;
    }
  }

  if (achievementId === "join_channel") {
    // Verify channel membership via backend
    const telegramId = window.Telegram?.WebApp
      ?.initDataUnsafe?.user?.id;

    if (!telegramId) {
      showToast("Open app in Telegram to verify");
      return;
    }

    try {
      const res = await fetch(
        BACKEND_URL + "/api/check-channel",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "x-telegram-init-data": window.Telegram?.WebApp?.initData || ""
          },
          body: JSON.stringify({
            userId: uid,
            telegramId: telegramId
          })
        }
      );
      const data = await res.json();

      if (!data.isMember) {
        showToast("Join @tictactoeclub first!");
        if (window.Telegram?.WebApp?.initData && window.Telegram?.WebApp?.openTelegramLink) {
          window.Telegram.WebApp.openTelegramLink(
            "https://t.me/tictactoeclub"
          );
        } else {
          window.open("https://t.me/tictactoeclub", "_blank", "noopener,noreferrer");
        }
        return;
      }

      showToast("+" + reward + " coins! Achievement claimed!");
      loadUnlockedAchievements();
      return;
    } catch(e) {
      showToast("Error checking membership");
      return;
    }
  }

  // For other achievements - save to Firebase
  if (!db) return;
  try {
    await db.ref(
      "users/" + uid + "/achievements/"
      + achievementId
    ).set({ claimed: true, claimedAt: Date.now() });

    // Award coins
    await db.ref("users/" + uid + "/coins")
      .transaction(current => (current || 0) + reward);

    showToast("+" + reward + " coins! Achievement claimed!");
    loadUnlockedAchievements();
  } catch(e) {
    console.error("claimAchievement:", e);
    showToast("Failed to claim. Try again.");
  }
}

function renderStore() {
  const coinsGrid = document.getElementById(
    "storeCoinsGrid"
  );
  const starsGrid = document.getElementById(
    "storeStarsGrid"
  );
  const balanceEl = document.getElementById(
    "storeCoinsBalance"
  );
  if (balanceEl) balanceEl.innerText = userCoins + " coins";

  if (coinsGrid) {
    coinsGrid.innerHTML = "";
    STORE_ITEMS_COINS.forEach(item => {
      const card = document.createElement("div");
      card.className = "store-card";
      const owned = ownedItems.has(item.id);
      const isTheme = item.id.startsWith("theme_");
      const isBorder = item.id.startsWith("border_");
      const isAnimated = item.id === "animated_marks";
      const canDeactivate = isTheme || isBorder || isAnimated;
      const isActive = isTheme
        ? activeTheme === item.id
        : (isBorder ? activeBorder === item.id : (isAnimated ? activeAnimatedMarks : false));
      let btnHtml = '';
      if (!owned) {
        btnHtml = `<button class="store-buy-btn"
            onclick="buyStoreItem('${item.id}', 'coins')">
            ${item.price} coins
           </button>`;
      } else if (isActive && canDeactivate) {
        btnHtml = `<button class="store-buy-btn active-btn"
            onclick="deactivateStoreItem('${item.id}')">
            Deactivate
           </button>`;
      } else if (isActive) {
        btnHtml = `<button class="store-buy-btn active-btn" disabled>
            Active ✓
           </button>`;
      } else {
        btnHtml = `<button class="store-buy-btn owned-btn"
            onclick="buyStoreItem('${item.id}', 'coins')">
            Use
           </button>`;
      }
      card.innerHTML = `
        <div class="store-item-icon">${item.icon}</div>
        <div class="store-item-name">${item.name}</div>
        <div class="store-item-desc">${item.desc}</div>
        ${btnHtml}
      `;
      coinsGrid.appendChild(card);
    });
  }

  if (starsGrid) {
    starsGrid.innerHTML = "";
    STORE_ITEMS_STARS.forEach(item => {
      const card = document.createElement("div");
      card.className = "store-card";
      const owned = ownedItems.has(item.id);
      const isTheme = item.id.startsWith("theme_");
      const isBorder = item.id.startsWith("border_");
      const isAnimated = item.id === "animated_marks";
      const canDeactivate = isTheme || isBorder || isAnimated;
      const isActive = isTheme
        ? activeTheme === item.id
        : (isBorder ? activeBorder === item.id : (isAnimated ? activeAnimatedMarks : false));
      let btnHtml = '';
      if (!owned) {
        btnHtml = `<button class="store-buy-btn stars-btn"
            onclick="buyStoreItem('${item.id}', 'stars')">
            ${item.price} ⭐
           </button>`;
      } else if (isActive && canDeactivate) {
        btnHtml = `<button class="store-buy-btn active-btn"
            onclick="deactivateStoreItem('${item.id}')">
            Deactivate
           </button>`;
      } else if (isActive) {
        btnHtml = `<button class="store-buy-btn active-btn" disabled>
            Active ✓
           </button>`;
      } else {
        btnHtml = `<button class="store-buy-btn owned-btn"
            onclick="buyStoreItem('${item.id}', 'stars')">
            Use
           </button>`;
      }
      card.innerHTML = `
        <div class="store-item-icon">${item.icon}</div>
        <div class="store-item-name">${item.name}</div>
        <div class="store-item-desc">${item.desc}</div>
        ${btnHtml}
      `;
      starsGrid.appendChild(card);
    });
  }
}

function switchStoreTab(tab) {
  const coinsSection = document.getElementById(
    "storeCoinsSection"
  );
  const starsSection = document.getElementById(
    "storeStarsSection"
  );
  const coinsTab = document.getElementById(
    "storeTabCoins"
  );
  const starsTab = document.getElementById(
    "storeTabStars"
  );

  if (tab === "coins") {
    coinsSection?.classList.remove("hidden");
    starsSection?.classList.add("hidden");
    coinsTab?.classList.add("active");
    starsTab?.classList.remove("active");
  } else {
    coinsSection?.classList.add("hidden");
    starsSection?.classList.remove("hidden");
    starsTab?.classList.add("active");
    coinsTab?.classList.remove("active");
  }
}

async function buyStoreItem(itemId, currency) {
  const uid = ensureNormalizedUserId();
  if (!uid || !db) {
    showToast("Cannot verify your identity");
    return;
  }

  if (currency === "coins") {
    await buyWithCoins(itemId);
  } else if (currency === "stars") {
    await buyWithStars(itemId);
  }
}

async function buyWithCoins(itemId) {
  const uid = ensureNormalizedUserId();
  const item = STORE_ITEMS_COINS.find(
    i => i.id === itemId
  );
  if (!item) return;

  // Check if already owned
  if (ownedItems.has(itemId)) {
    // Item already owned — just activate it
    activateItem(itemId);
    return;
  }

  // Check coins balance
  if (userCoins < item.price) {
    showToast(
      "Not enough coins. Need "
      + item.price + " coins."
    );
    return;
  }

  try {
    // Deduct coins atomically
    const result = await db
      .ref("users/" + uid + "/coins")
      .transaction(current => {
        const c = current || 0;
        if (c < item.price) return undefined;
        return c - item.price;
      });

    if (!result.committed) {
      showToast("Not enough coins.");
      return;
    }

    // Mark item as owned in Firebase
    await db.ref(
      "users/" + uid + "/ownedItems/" + itemId
    ).set(true);

    // Update local state
    ownedItems.add(itemId);
    userCoins = Math.max(0, userCoins - item.price);

    // Activate the item immediately
    activateItem(itemId);

    showToast(item.name + " purchased!");
    renderStore();

  } catch(e) {
    console.error("buyWithCoins:", e);
    showToast("Purchase failed. Try again.");
  }
}

async function buyWithStars(itemId) {
  const uid = ensureNormalizedUserId();
  const item = STORE_ITEMS_STARS.find(
    i => i.id === itemId
  );
  if (!item) return;

  // Check if already owned
  if (ownedItems.has(itemId)) {
    activateItem(itemId);
    return;
  }

  const tgApp = window.Telegram?.WebApp;
  if (!tgApp) {
    showToast("Purchase only available in Telegram");
    return;
  }

  try {
    const headers = { "Content-Type": "application/json" };
    if (tgApp.initData) headers["x-telegram-init-data"] = tgApp.initData;
    // Get invoice from backend
    const response = await fetch(
      BACKEND_URL + "/api/create-invoice",
      {
        method: "POST",
        headers,
        body: JSON.stringify({
          wallpaperId: itemId,
          userId: uid
        })
      }
    );
    const data = await response.json();

    if (!data.invoiceLink) {
      showToast("Failed to create invoice");
      return;
    }

    tgApp.openInvoice(data.invoiceLink, async (status) => {
      if (status === "paid") {
        // The Telegram client callback is not proof of fulfillment. Wait for
        // the signed-payment webhook to persist the entitlement in Firebase.
        const entitlement = uid && db
          ? await db.ref("users/" + uid + "/ownedItems/" + itemId).once("value")
          : null;
        if (entitlement?.val() === true) {
          ownedItems.add(itemId);
          activateItem(itemId);
          showToast(item.name + " unlocked!");
          renderStore();
        } else {
          showToast("Payment received. Your item will appear after verification.");
        }
      } else if (status === "cancelled") {
        showToast("Purchase cancelled");
      } else if (status === "failed") {
        showToast("Payment failed. Try again.");
      }
    });

  } catch(e) {
    console.error("buyWithStars:", e);
    showToast("Error: " + e.message);
  }
}

function activateItem(itemId) {
  const uid = ensureNormalizedUserId();

  if (itemId.startsWith("theme_")) {
    activeTheme = itemId;
    applyTheme(itemId);
    if (uid && db) {
      db.ref("users/" + uid + "/activeTheme")
        .set(itemId).catch(() => {});
    }
  }

  if (itemId.startsWith("border_")) {
    activeBorder = itemId;
    applyBorder(itemId);
    if (uid && db) {
      db.ref("users/" + uid + "/activeBorder")
        .set(itemId).catch(() => {});
    }
  }

  if (itemId === "xp_boost_small") {
    const expiry = Date.now() + 24 * 60 * 60 * 1000;
    if (uid && db) {
      db.ref("users/" + uid + "/xpBoostExpiry")
        .set(expiry).catch(() => {});
    }
    applyXpBoostIndicator(expiry);
  }

  if (itemId === "xp_boost_week") {
    const expiry = Date.now() + 7 * 24 * 60 * 60 * 1000;
    if (uid && db) {
      db.ref("users/" + uid + "/xpBoostExpiry")
        .set(expiry).catch(() => {});
    }
    applyXpBoostIndicator(expiry);
  }

  if (itemId === "badge_champion") {
    if (uid && db) {
      db.ref("users/" + uid + "/badges/champion")
        .set(true).catch(() => {});
    }
    applyChampionBadge();
  }

  if (itemId === "animated_marks") {
    activeAnimatedMarks = true;
    if (uid && db) {
      db.ref("users/" + uid + "/ownedItems/animated_marks")
        .set(true).catch(() => {});
      db.ref("users/" + uid + "/activeAnimatedMarks")
        .set(true).catch(() => {});
    }
    document.body.classList.add("animated-marks");
    renderBoard();
  }
}

function deactivateStoreItem(itemId) {
  deactivateItem(itemId);
  renderStore();
}

function deactivateItem(itemId) {
  const uid = ensureNormalizedUserId();

  if (itemId.startsWith("theme_")) {
    activeTheme = "default";
    applyTheme(activeTheme);
    if (uid && db) {
      db.ref("users/" + uid + "/activeTheme")
        .set("default").catch(() => {});
    }
    return;
  }

  if (itemId.startsWith("border_")) {
    activeBorder = "none";
    applyBorder(activeBorder);
    if (uid && db) {
      db.ref("users/" + uid + "/activeBorder")
        .set("none").catch(() => {});
    }
    return;
  }

  if (itemId === "animated_marks") {
    activeAnimatedMarks = false;
    document.body.classList.remove("animated-marks");
    if (uid && db) {
      db.ref("users/" + uid + "/activeAnimatedMarks")
        .set(false).catch(() => {});
    }
    renderBoard();
  }
}

function applyTheme(themeId) {
  // Remove all theme classes
  document.body.classList.remove(
    "theme-gold", "theme-fire", "theme-ice"
  );

  if (themeId === "theme_gold") {
    document.body.classList.add("theme-gold");
  } else if (themeId === "theme_fire") {
    document.body.classList.add("theme-fire");
  } else if (themeId === "theme_ice") {
    document.body.classList.add("theme-ice");
  }
  // default: no class = original blue/purple colors
}

function applyBorder(borderId) {
  document.body.classList.remove(
    "border-gold", "border-purple"
  );
  if (borderId === "border_gold") {
    document.body.classList.add("border-gold");
  } else if (borderId === "border_purple") {
    document.body.classList.add("border-purple");
  }
}

function applyXpBoostIndicator(expiry) {
  // Show boost active indicator on all XP bar fills
  const xpBars = document.querySelectorAll(".xp-bar-fill");
  xpBars.forEach(xpBar => {
    xpBar.style.background =
      "linear-gradient(90deg, #fbbf24, #f59e0b)";
    xpBar.title = "XP Boost active!";
  });
  // Update boost indicator pill
  const boostEl = document.getElementById("xpBoostIndicator");
  if (boostEl) {
    const remaining = Math.max(0,
      Math.ceil((expiry - Date.now()) / 3600000)
    );
    boostEl.innerText = "⚡ " + remaining + "h boost";
    boostEl.classList.remove("hidden");
    boostEl.style.display = "";
  }
}

function clearXpBoostIndicator() {
  const xpBars = document.querySelectorAll(".xp-bar-fill");
  xpBars.forEach(xpBar => {
    xpBar.style.background = "";
    xpBar.title = "";
  });
  const boostEl = document.getElementById("xpBoostIndicator");
  if (boostEl) {
    boostEl.innerText = "";
    boostEl.classList.add("hidden");
    boostEl.style.display = "";
  }
}

function getActiveXpBoostExpiry() {
  const expiry = currentUser.xpBoostExpiry || 0;
  if (!expiry) return 0;
  if (Date.now() < expiry) return expiry;
  currentUser.xpBoostExpiry = 0;
  clearXpBoostIndicator();
  const uid = ensureNormalizedUserId();
  if (uid && db) {
    db.ref("users/" + uid + "/xpBoostExpiry")
      .set(0).catch(() => {});
  }
  return 0;
}

function applyChampionBadge() {
  const bar = document.getElementById("userInfoBar")
    || document.getElementById("profile-name")?.parentElement;
  if (!bar) return;
  if (bar.querySelector(".champion-badge")) return;
  const badge = document.createElement("span");
  badge.className = "champion-badge";
  badge.innerText = "🏆";
  badge.title = "Champion Badge";
  const profileName = document.getElementById("profile-name");
  if (profileName && profileName.parentElement === bar) {
    profileName.insertAdjacentElement("afterend", badge);
  } else {
    bar.appendChild(badge);
  }
}

/* ===== COIN SYSTEM ===== */
function updateCoinsDisplay() {
  const els = document.querySelectorAll('.coins-display');
  els.forEach(el => {
    el.innerText = userCoins + ' coins';
  });
}

async function awardCoins(uid, amount, reason) {
  if (!db || !uid || amount <= 0) return;
  try {
    await db.ref('users/' + uid + '/coins')
      .transaction(current => {
        return (current || 0) + amount;
      });
    getAnimationSfx().playCoin?.();
    const coinTarget = document.querySelector('.settings-coins-badge, .coins-display, #navStoreBtn');
    if (coinTarget) {
      const rect = coinTarget.getBoundingClientRect();
      getAnimationController()?.animateCoinEarn?.(
        amount,
        rect.left + rect.width / 2,
        rect.top + rect.height / 2
      );
    }
    showToast('+' + amount + ' coins! ' + reason);
  } catch (e) {
    console.error('awardCoins failed:', e);
  }
}

/* ===== COIN WALLPAPER PURCHASE ===== */
async function purchaseWithCoins(wallpaper) {
  const uid = ensureNormalizedUserId();
  if (!uid || !db) return;

  if (userCoins < wallpaper.price) {
    showToast('Not enough coins. Invite friends to earn more!');
    return;
  }

  try {
    const result = await db
      .ref('users/' + uid + '/coins')
      .transaction(current => {
        const c = current || 0;
        if (c < wallpaper.price) {
          return undefined; // returning undefined aborts the transaction without writing
        }
        return c - wallpaper.price;
      });

    if (!result.committed) {
      showToast('Not enough coins.');
      return;
    }

    await handlePurchaseSuccess(wallpaper.id);

  } catch (e) {
    console.error('purchaseWithCoins:', e);
    showToast('Purchase failed. Try again.');
  }
}

/* ===== REFERRAL SYSTEM ===== */
function getReferralLink() {
  const uid = ensureNormalizedUserId();
  if (!uid) return null;
  const bot = (typeof REFERRAL_BOT_USERNAME === 'string' && REFERRAL_BOT_USERNAME) || 'Tictocgame22_bot';
  const app = (typeof TELEGRAM_MINI_APP_NAME === 'string' && TELEGRAM_MINI_APP_NAME) || 'Play';
  return 'https://t.me/' + bot + '/' + app
    + '?startapp=ref_' + uid;
}

function shareReferralLink() {
  const link = getReferralLink();
  if (!link) return;

  const text = 'Play Tic Tac Toe with me! Join and we both get coins!';
  const shareUrl = 'https://t.me/share/url?url='
    + encodeURIComponent(link)
    + '&text=' + encodeURIComponent(text);

  if (window.Telegram?.WebApp?.initData && window.Telegram?.WebApp?.openTelegramLink) {
    window.Telegram.WebApp.openTelegramLink(shareUrl);
  } else {
    navigator.clipboard.writeText(link)
      .then(() => showToast('Referral link copied!'))
      .catch(() => showToast(link));
  }
}

async function handleReferralOnStart() {
  const uid = ensureNormalizedUserId();
  if (!uid || !db) return;

  const startParam = window.Telegram?.WebApp?.initDataUnsafe?.start_param;
  if (!startParam || !startParam.startsWith('ref_')) return;

  const referrerId = startParam.replace('ref_', '');

  // Block self-referral
  if (referrerId === uid) return;

  // Check if this user was already referred
  const userSnap = await db.ref('users/' + uid).once('value');
  const userData = userSnap.val() || {};
  if (userData.referredBy) return;

  // Check referrer exists
  const referrerSnap = await db.ref('users/' + referrerId).once('value');
  if (!referrerSnap.exists()) return;

  // Record referredBy on new user
  await db.ref('users/' + uid + '/referredBy').set(referrerId);

  // Add this user to referrer's referrals list
  await db.ref('users/' + referrerId + '/referrals/' + uid).set(Date.now());

  // Increment referrer's referral count atomically and award tiered coins
  const refCountSnap = await db
    .ref('users/' + referrerId + '/referralCount')
    .transaction(current => (current || 0) + 1);

  const newCount = refCountSnap.snapshot.val() || 1;

  // REFERRAL_COIN_TIERS: index 0 = 1st referral, 1 = 2nd, 2+ = 3rd and beyond
  const coinsToAward = REFERRAL_COIN_TIERS[Math.min(newCount - 1, REFERRAL_COIN_TIERS.length - 1)];

  await awardCoins(referrerId, coinsToAward, 'Friend joined via your link!');
}

/* ===== PAGE UNLOAD CLEANUP ===== */
window.addEventListener('beforeunload', () => {
  // Remove from queue if waiting
  if (inBattleQueue && queueRef) {
    queueRef.remove().catch(() => {});
  }
  // Detach all Firebase listeners
  detachAllListeners();
});

document.addEventListener('visibilitychange', () => {
  if (document.visibilityState === 'hidden') {
    if (inBattleQueue) {
      if (typeof cancelBattleSearch === 'function') {
        cancelBattleSearch();
      } else if (queueRef) {
        queueRef.remove().catch(() => {});
        inBattleQueue = false;
      }
    }
  }
});

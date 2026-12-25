'use strict';

const STORAGE_KEY = 'fitlog14_state_v1';
const SYNC_KEY = 'fitlog14_sync_cfg_v1';
const AI_KEY = 'fitlog14_ai_cfg_v1';
const DEFAULT_GIST_ID = '468e6b7137ebe99186d1cd414b03a25b';
const GIST_FILENAME = 'fitlog-data.json';

const MEAL_LABELS = {
  breakfast: '早餐',
  lunch: '午餐',
  dinner: '晚餐',
  snack: '點心 / 飲品'
};

const SWEAT_LABELS = {
  none: { label: '未運動', kcalPerMin: 0 },
  walk: { label: '散步無汗', kcalPerMin: 3.5 },
  light: { label: '微汗運動', kcalPerMin: 6.0 },
  heavy: { label: '爆汗有氧', kcalPerMin: 9.0 },
  weights: { label: '重訓流汗', kcalPerMin: 7.0 }
};

function getDefaultData() {
  return {
    version: 1,
    updatedAt: '2026-12-21T18:05:00+08:00',
    profile: {
      gender: 'male',
      age: 40,
      heightCm: 170,
      startWeight: 78.9,
      targetWeight: 75.0,
      startDate: '2026-12-20',
      targetDate: '2027-01-03',
      calorieMin: 1250,
      calorieTarget: 1450,
      calorieMax: 1600,
      proteinTarget: 120,
      carbMin: 100,
      carbMax: 150,
      waterTarget: 3000,
      dailyBudget: 300
    },
    presets: [
      { id: 'p_bg_matcha', name: 'BODY GOALS 抹茶高蛋白 (31g)', kcal: 125, protein: 20, carbs: 6, fat: 2, cost: 40, tags: ['protein'] },
      { id: 'p_bg_other', name: 'BODY GOALS 高蛋白粉 (31g)', kcal: 120, protein: 20, carbs: 5, fat: 2, cost: 40, tags: ['protein'] },
      { id: 'p_pea', name: '豌豆蛋白粉 (1匙 約10g)', kcal: 40, protein: 8, carbs: 1, fat: 0.5, cost: 12, tags: ['protein'] },
      { id: 'p_chicken_spicy', name: '美味堂 輕麻辣沙拉雞胸', kcal: 125, protein: 23, carbs: 3, fat: 2, cost: 59, tags: ['protein'] },
      { id: 'p_chicken_std', name: '超商 舒肥雞胸肉', kcal: 130, protein: 24, carbs: 2, fat: 2, cost: 59, tags: ['protein'] },
      { id: 'p_corn', name: '水煮黃玉米 (1根)', kcal: 195, protein: 5, carbs: 38, fat: 2, cost: 30, tags: ['carb', 'fiber'] },
      { id: 'p_sweetpotato', name: '全聯 烤地瓜 (1條約200g)', kcal: 260, protein: 3, carbs: 58, fat: 1, cost: 39, tags: ['carb', 'fiber'] },
      { id: 'p_boiledegg', name: '水煮蛋 (1顆)', kcal: 75, protein: 7, carbs: 0.5, fat: 5, cost: 12, tags: ['protein', 'fat'] },
      { id: 'p_teaegg', name: '超商 茶葉蛋 (1顆)', kcal: 75, protein: 7, carbs: 1, fat: 5, cost: 13, tags: ['protein', 'fat'] },
      { id: 'p_greens', name: '燙青菜 / 無醬生菜沙拉', kcal: 45, protein: 2, carbs: 7, fat: 0.5, cost: 45, tags: ['veg', 'fiber'] },
      { id: 'p_nuts', name: '無調味綜合堅果 (10g)', kcal: 62, protein: 2, carbs: 2, fat: 5.5, cost: 15, tags: ['fat'] },
      { id: 'p_soymilk', name: '無糖豆漿 (400ml)', kcal: 140, protein: 14, carbs: 8, fat: 6, cost: 25, tags: ['protein'] },
      { id: 'p_blacklemon', name: '黑檸檬水 (1500cc)', kcal: 0, protein: 0, carbs: 0, fat: 0, cost: 10, tags: ['hydration'] },
      { id: 'p_americano', name: '無糖美式咖啡 (大杯)', kcal: 15, protein: 0, carbs: 2, fat: 0, cost: 45, tags: ['hydration'] }
    ],
    days: {
      '2026-12-20': {
        date: '2026-12-20',
        weight: 78.9,
        bodyFat: null,
        waterCc: 0,
        bowelCount: 0,
        exercise: { level: 'none', minutes: 0, note: '' },
        meals: [],
        note: '起始體重基準日',
        updatedAt: '2026-12-20T09:00:00+08:00'
      },
      '2026-12-21': {
        date: '2026-12-21',
        weight: null,
        bodyFat: null,
        waterCc: 3000,
        bowelCount: 2,
        exercise: { level: 'none', minutes: 0, note: '' },
        meals: [
          { id: 'm_1221_1', mealType: 'breakfast', time: '07:10', name: 'BODY GOALS 高蛋白粉 (31g)', kcal: 120, protein: 20, carbs: 5, fat: 2, cost: 40, tags: ['protein'] },
          { id: 'm_1221_2', mealType: 'breakfast', time: '07:10', name: '豌豆蛋白粉 (1匙 約10g)', kcal: 40, protein: 8, carbs: 1, fat: 0.5, cost: 12, tags: ['protein'] },
          { id: 'm_1221_3', mealType: 'breakfast', time: '08:30', name: '黑檸檬水 (1500cc)', kcal: 0, protein: 0, carbs: 0, fat: 0, cost: 10, tags: ['hydration'] },
          { id: 'm_1221_4', mealType: 'lunch', time: '11:20', name: 'BODY GOALS 抹茶高蛋白 (31g)', kcal: 125, protein: 20, carbs: 6, fat: 2, cost: 40, tags: ['protein'] },
          { id: 'm_1221_5', mealType: 'lunch', time: '11:35', name: '美味堂 輕麻辣沙拉雞胸', kcal: 125, protein: 23, carbs: 3, fat: 2, cost: 59, tags: ['protein'] },
          { id: 'm_1221_6', mealType: 'lunch', time: '11:35', name: '水煮黃玉米 (1根)', kcal: 195, protein: 5, carbs: 38, fat: 2, cost: 30, tags: ['carb', 'fiber'] },
          { id: 'm_1221_7', mealType: 'dinner', time: '17:10', name: 'BODY GOALS 抹茶高蛋白 (31g)', kcal: 125, protein: 20, carbs: 6, fat: 2, cost: 40, tags: ['protein'] },
          { id: 'm_1221_8', mealType: 'dinner', time: '17:40', name: '全聯 烤地瓜 (1條約200g)', kcal: 260, protein: 3, carbs: 58, fat: 1, cost: 39, tags: ['carb', 'fiber'] },
          { id: 'm_1221_9', mealType: 'dinner', time: '17:40', name: '水煮蛋 (1顆)', kcal: 75, protein: 7, carbs: 0.5, fat: 5, cost: 12, tags: ['protein', 'fat'] }
        ],
        note: '上午喝1500cc黑檸檬水、排便兩次；下午喝1500cc水',
        updatedAt: '2026-12-21T18:05:00+08:00'
      }
    }
  };
}

// ================= Utilities =================
function toLocalDateStr(d = new Date()) {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

function addDaysStr(dateStr, delta) {
  const [y, m, d] = dateStr.split('-').map(Number);
  const dt = new Date(y, m - 1, d + delta);
  return toLocalDateStr(dt);
}

function diffDays(dateA, dateB) {
  const [ya, ma, da] = dateA.split('-').map(Number);
  const [yb, mb, db] = dateB.split('-').map(Number);
  const ta = Date.UTC(ya, ma - 1, da);
  const tb = Date.UTC(yb, mb - 1, db);
  return Math.round((tb - ta) / 86400000);
}

function formatShortDate(dateStr) {
  const [y, m, d] = dateStr.split('-').map(Number);
  const dt = new Date(y, m - 1, d);
  const w = ['日', '一', '二', '三', '四', '五', '六'][dt.getDay()];
  return `${m}/${d} (${w})`;
}

function nowTimeHHMM() {
  const d = new Date();
  return `${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`;
}

function escHtml(s) {
  return String(s || '').replace(/[&<>"']/g, (ch) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]));
}

function showToast(msg) {
  const el = document.getElementById('toast');
  if (!el) return;
  el.textContent = msg;
  el.classList.add('show');
  clearTimeout(showToast._t);
  showToast._t = setTimeout(() => el.classList.remove('show'), 2600);
}

// ================= State & Storage =================
let state = loadLocalState();
let syncCfg = loadSyncCfg();
let aiCfg = loadAiCfg();
let pendingAiPhotoBase64 = '';
let currentDate = toLocalDateStr(new Date());
let activeTab = 'today';
let chartMode = 'split';
let charts = { weight: null, bodyFat: null, calCost: null };
let syncTimer = null;
let isSyncing = false;
let lastAutoSyncMs = 0;
let quickPortionMult = 1;
let quickFilterTag = 'all';
let quickSearchKw = '';
let quickStoreFilter = 'pinned';
let libStoreFilter = 'all';
let libSearchKw = '';
let showEveningWeight = true;
let selectedExLevel = 'light';

const STORE_META = {
  home: { label: '自備', cls: 'home' },
  px: { label: '全聯', cls: 'px' },
  '711': { label: '7-11', cls: 's711' },
  other: { label: '外食', cls: 'other' }
};

function getCuratedStorePresets() {
  return [
    // 🏠 自備 / 沖泡
    { id: 'p_bg_matcha', name: 'BODY GOALS 抹茶高蛋白 (31g)', kcal: 125, protein: 20, carbs: 6, fat: 2, cost: 40, tags: ['protein'], store: 'home', pinned: true },
    { id: 'p_bg_other', name: 'BODY GOALS 高蛋白粉 (31g)', kcal: 120, protein: 20, carbs: 5, fat: 2, cost: 40, tags: ['protein'], store: 'home', pinned: true },
    { id: 'p_pea', name: '豌豆蛋白粉 (1匙 約10g)', kcal: 40, protein: 8, carbs: 1, fat: 0.5, cost: 12, tags: ['protein'], store: 'home', pinned: true },
    { id: 'p_blacklemon', name: '黑檸檬水 (1500cc)', kcal: 0, protein: 0, carbs: 0, fat: 0, cost: 10, tags: ['hydration'], store: 'home', pinned: true },
    { id: 'p_boiledegg', name: '水煮蛋 (1顆)', kcal: 75, protein: 7, carbs: 0.5, fat: 5, cost: 12, tags: ['protein', 'fat'], store: 'home', pinned: true },
    { id: 'p_nuts', name: '無調味綜合堅果 (10g)', kcal: 62, protein: 2, carbs: 2, fat: 5.5, cost: 15, tags: ['fat'], store: 'home', pinned: true },

    // 🛒 全聯 PX Mart
    { id: 'p_chicken_spicy', name: '美味堂 輕麻辣沙拉雞胸', kcal: 125, protein: 23, carbs: 3, fat: 2, cost: 59, tags: ['protein'], store: 'px', pinned: true },
    { id: 'p_px_chicken_lemon', name: '美味堂 青檸紅藜／柚子胡椒沙拉胸', kcal: 115, protein: 22, carbs: 2, fat: 1.5, cost: 59, tags: ['protein'], store: 'px', pinned: false },
    { id: 'p_px_oilchicken', name: '美味堂 產銷履歷油雞胸 (去皮100g)', kcal: 135, protein: 21, carbs: 1, fat: 4.5, cost: 30, tags: ['protein'], store: 'px', pinned: false },
    { id: 'p_px_gizzard', name: '美味堂 滷雞胗 (100g份)', kcal: 100, protein: 20, carbs: 1, fat: 1.5, cost: 55, tags: ['protein'], store: 'px', pinned: false },
    { id: 'p_px_tuna', name: '全聯 水煮鮪魚罐頭 (1罐瀝水)', kcal: 105, protein: 23, carbs: 0, fat: 1, cost: 55, tags: ['protein'], store: 'px', pinned: false },
    { id: 'p_px_tilapia', name: '全聯 鯛魚腹片／鮮魚片 (100g)', kcal: 105, protein: 21, carbs: 0, fat: 2, cost: 55, tags: ['protein'], store: 'px', pinned: false },
    { id: 'p_sweetpotato', name: '全聯 烤地瓜 (1條約200g)', kcal: 260, protein: 3, carbs: 58, fat: 1, cost: 39, tags: ['carb', 'fiber'], store: 'px', pinned: true },
    { id: 'p_corn', name: '水煮黃玉米 (1根)', kcal: 195, protein: 5, carbs: 38, fat: 2, cost: 30, tags: ['carb', 'fiber'], store: 'px', pinned: true },
    { id: 'p_px_oats', name: '全聯 桂格大燕麥片 (乾重40g份)', kcal: 152, protein: 4.8, carbs: 26, fat: 3, cost: 12, tags: ['carb', 'fiber'], store: 'px', pinned: false },
    { id: 'p_px_edamame', name: '全聯 冷凍鹽味毛豆莢 (100g)', kcal: 115, protein: 12, carbs: 9, fat: 4, cost: 35, tags: ['protein', 'veg', 'fiber'], store: 'px', pinned: true },
    { id: 'p_px_broccoli', name: '全聯 冷凍青花菜／花椰菜米 (200g)', kcal: 55, protein: 4, carbs: 10, fat: 0.5, cost: 35, tags: ['veg', 'fiber'], store: 'px', pinned: false },
    { id: 'p_px_okra', name: '全聯 冷凍秋葵 (100g)', kcal: 33, protein: 2, carbs: 7, fat: 0.2, cost: 25, tags: ['veg', 'fiber'], store: 'px', pinned: false },
    { id: 'p_px_kelp', name: '美味堂 涼拌海帶絲 (100g)', kcal: 30, protein: 1.5, carbs: 5, fat: 0.5, cost: 40, tags: ['veg', 'fiber'], store: 'px', pinned: false },
    { id: 'p_px_woodear', name: '美味堂 涼拌黑木耳／雲耳 (100g)', kcal: 35, protein: 1, carbs: 7, fat: 0.5, cost: 42, tags: ['veg', 'fiber'], store: 'px', pinned: false },
    { id: 'p_px_guava', name: '全聯 芭樂 (1顆中型約250g)', kcal: 100, protein: 2, carbs: 24, fat: 0.5, cost: 25, tags: ['fruit', 'veg', 'fiber'], store: 'px', pinned: true },
    { id: 'p_px_kiwi', name: '全聯 奇異果 (1顆)', kcal: 55, protein: 1, carbs: 13, fat: 0.5, cost: 22, tags: ['fruit', 'veg', 'fiber'], store: 'px', pinned: false },
    { id: 'p_px_tomato', name: '全聯 聖女小番茄 (15顆約150g)', kcal: 48, protein: 1.5, carbs: 10, fat: 0.3, cost: 35, tags: ['fruit', 'veg', 'fiber'], store: 'px', pinned: true },
    { id: 'p_px_apple', name: '全聯 富士蘋果 (1顆約180g)', kcal: 95, protein: 0.5, carbs: 25, fat: 0.3, cost: 25, tags: ['fruit', 'fiber'], store: 'px', pinned: false },
    { id: 'p_px_dragonfruit', name: '全聯 火龍果 (半顆約200g・助排便)', kcal: 100, protein: 2, carbs: 23, fat: 0.4, cost: 30, tags: ['fruit', 'fiber'], store: 'px', pinned: false },
    { id: 'p_px_blueberry', name: '全聯 藍莓 (1小盒125g)', kcal: 72, protein: 1, carbs: 18, fat: 0.4, cost: 89, tags: ['fruit', 'fiber'], store: 'px', pinned: false },
    { id: 'p_px_strawberry', name: '全聯 草莓 (10顆約150g)', kcal: 50, protein: 1, carbs: 12, fat: 0.5, cost: 75, tags: ['fruit', 'fiber'], store: 'px', pinned: false },
    { id: 'p_px_orange', name: '全聯 橘子／茂谷柑 (1顆中型)', kcal: 60, protein: 1, carbs: 15, fat: 0.2, cost: 15, tags: ['fruit', 'fiber'], store: 'px', pinned: false },
    { id: 'p_px_jujube', name: '全聯 台灣蜜棗 (2顆約200g)', kcal: 88, protein: 2, carbs: 21, fat: 0.4, cost: 35, tags: ['fruit', 'fiber'], store: 'px', pinned: false },
    { id: 'p_px_waxapple', name: '全聯 蓮霧 (2顆約180g)', kcal: 62, protein: 1, carbs: 15, fat: 0.2, cost: 35, tags: ['fruit', 'fiber'], store: 'px', pinned: false },
    { id: 'p_px_papaya', name: '全聯 木瓜 (1份200g)', kcal: 78, protein: 1, carbs: 19, fat: 0.3, cost: 30, tags: ['fruit', 'fiber'], store: 'px', pinned: false },
    { id: 'p_px_grapefruit', name: '全聯 葡萄柚 (半顆約150g)', kcal: 52, protein: 1, carbs: 13, fat: 0.2, cost: 20, tags: ['fruit', 'fiber'], store: 'px', pinned: false },
    { id: 'p_px_avocado', name: '全聯 酪梨 (1/4顆50g・優質好油)', kcal: 80, protein: 1, carbs: 4, fat: 7.5, cost: 25, tags: ['fruit', 'fat', 'fiber'], store: 'px', pinned: false },
    { id: 'p_px_tofu', name: '全聯 盒裝嫩豆腐 (300g整盒)', kcal: 180, protein: 16, carbs: 6, fat: 9, cost: 20, tags: ['protein', 'fat'], store: 'px', pinned: false },
    { id: 'p_px_eggtofu', name: '全聯 雞蛋豆腐 (半盒150g)', kcal: 125, protein: 10, carbs: 5, fat: 7, cost: 12, tags: ['protein', 'fat'], store: 'px', pinned: false },
    { id: 'p_px_yogurt', name: '質立 無糖希臘式優格 (100g份)', kcal: 85, protein: 6.7, carbs: 5, fat: 4, cost: 18, tags: ['protein'], store: 'px', pinned: false },
    { id: 'p_px_soymilk', name: '全聯 大醇豆／義美無糖豆漿 (400ml)', kcal: 140, protein: 15, carbs: 6, fat: 6, cost: 15, tags: ['protein', 'hydration'], store: 'px', pinned: false },
    { id: 'p_px_blacksoy', name: '全聯 光泉／大醇豆無糖黑豆漿 (400ml)', kcal: 150, protein: 16, carbs: 7, fat: 6, cost: 18, tags: ['protein', 'hydration'], store: 'px', pinned: false },
    { id: 'p_px_salad', name: '全聯 截切生菜沙拉／燙青菜', kcal: 45, protein: 2, carbs: 7, fat: 0.5, cost: 45, tags: ['veg', 'fiber'], store: 'px', pinned: true },

    // 🏪 7-11
    { id: 'p_711_garlicbox', name: '7-11 香蒜烤雞鮮蔬餐盒', kcal: 365, protein: 24, carbs: 42, fat: 10, cost: 99, tags: ['protein', 'carb', 'veg'], store: '711', pinned: true },
    { id: 'p_711_21plusbox', name: '7-11 21Plus 高蛋白烤雞餐盒', kcal: 410, protein: 27, carbs: 46, fat: 11, cost: 99, tags: ['protein', 'carb', 'veg'], store: '711', pinned: false },
    { id: 'p_711_drumstick', name: '7-11 21Plus 香草烤雞腿 (去皮)', kcal: 175, protein: 25, carbs: 3, fat: 7, cost: 65, tags: ['protein'], store: '711', pinned: false },
    { id: 'p_chicken_std', name: '7-11 舒肥雞胸肉 (原味/香草/鹽麴)', kcal: 130, protein: 24, carbs: 2, fat: 2, cost: 59, tags: ['protein'], store: '711', pinned: false },
    { id: 'p_711_chawanmushi', name: '7-11 石安牧場日式茶碗蒸', kcal: 95, protein: 7.5, carbs: 6, fat: 4, cost: 42, tags: ['protein'], store: '711', pinned: false },
    { id: 'p_711_soba', name: '7-11 日式冷蕎麥麵 (醬汁用一半)', kcal: 320, protein: 12, carbs: 62, fat: 2, cost: 59, tags: ['carb'], store: '711', pinned: false },
    { id: 'p_711_yuzusalad', name: '7-11 柚香和風嫩雞沙拉 (醬減半)', kcal: 185, protein: 14, carbs: 16, fat: 6, cost: 75, tags: ['protein', 'veg', 'fiber'], store: '711', pinned: false },
    { id: 'p_711_chickensalad', name: '7-11 鮮蔬烤雞沙拉 (醬減半)', kcal: 205, protein: 16, carbs: 15, fat: 8, cost: 79, tags: ['protein', 'veg', 'fiber'], store: '711', pinned: false },
    { id: 'p_711_salad', name: '7-11 一日野菜沙拉 (和風醬用一半)', kcal: 85, protein: 3.5, carbs: 11, fat: 2.5, cost: 59, tags: ['veg', 'fiber'], store: '711', pinned: true },
    { id: 'p_711_guava', name: '7-11 切盒芭樂 (1盒)', kcal: 70, protein: 1.5, carbs: 17, fat: 0.3, cost: 49, tags: ['fruit', 'veg', 'fiber'], store: '711', pinned: false },
    { id: 'p_711_banana', name: '7-11 單根香蕉 (運動前補碳)', kcal: 105, protein: 1.3, carbs: 27, fat: 0.4, cost: 20, tags: ['fruit', 'carb', 'fiber'], store: '711', pinned: false },
    { id: 'p_711_applebox', name: '7-11 切盒蘋果／綜合水果', kcal: 85, protein: 0.8, carbs: 21, fat: 0.3, cost: 55, tags: ['fruit', 'fiber'], store: '711', pinned: false },
    { id: 'p_711_fibersoy', name: '7-11 統一陽光無糖高纖豆漿 (450ml)', kcal: 160, protein: 15.5, carbs: 12, fat: 6, cost: 30, tags: ['protein', 'fiber', 'hydration'], store: '711', pinned: false },
    { id: 'p_711_prosoy', name: '7-11 高蛋白鮮豆漿 (400ml)', kcal: 185, protein: 22, carbs: 8, fat: 7, cost: 39, tags: ['protein', 'hydration'], store: '711', pinned: false },
    { id: 'p_711_promilk', name: '7-11 義美／光泉高蛋白牛乳 (375ml)', kcal: 195, protein: 20, carbs: 18, fat: 4.5, cost: 45, tags: ['protein', 'hydration'], store: '711', pinned: false },
    { id: 'p_711_yogurtdrink', name: '7-11 無糖優酪乳 (200ml)', kcal: 110, protein: 6.5, carbs: 11, fat: 4, cost: 32, tags: ['protein', 'hydration'], store: '711', pinned: false },
    { id: 'p_711_onigiri', name: '7-11 鮭魚三角御飯糰', kcal: 195, protein: 6.5, carbs: 34, fat: 3.5, cost: 42, tags: ['carb'], store: '711', pinned: false },
    { id: 'p_711_oden', name: '7-11 關東煮蔬菜組 (蘿蔔+娃娃菜+菇)', kcal: 60, protein: 4, carbs: 11, fat: 0.5, cost: 60, tags: ['veg', 'fiber'], store: '711', pinned: false },
    { id: 'p_teaegg', name: '7-11 茶葉蛋 (1顆)', kcal: 75, protein: 7, carbs: 1, fat: 5, cost: 13, tags: ['protein', 'fat'], store: '711', pinned: false },
    { id: 'p_711_2eggs', name: '7-11 海鹽水煮蛋 (2入裝)', kcal: 145, protein: 13, carbs: 1, fat: 10, cost: 35, tags: ['protein', 'fat'], store: '711', pinned: false },
    { id: 'p_711_softegg', name: '7-11 石安牧場溏心蛋 (1顆)', kcal: 72, protein: 6, carbs: 1.5, fat: 4.5, cost: 24, tags: ['protein', 'fat'], store: '711', pinned: false },
    { id: 'p_711_icesp', name: '7-11 冰烤地瓜 (中條)', kcal: 210, protein: 2.5, carbs: 48, fat: 0.5, cost: 35, tags: ['carb', 'fiber'], store: '711', pinned: false },
    { id: 'p_americano', name: '7-11 無糖美式咖啡 (大杯)', kcal: 15, protein: 0, carbs: 2, fat: 0, cost: 45, tags: ['hydration'], store: '711', pinned: true },
    { id: 'p_711_tea', name: '7-11 無糖綠茶／烏龍茶 (600ml)', kcal: 0, protein: 0, carbs: 0, fat: 0, cost: 25, tags: ['hydration'], store: '711', pinned: false },

    // 🥗 外食 / 其他
    { id: 'p_greens', name: '外食 燙青菜 (少油無肉燥)', kcal: 55, protein: 2.5, carbs: 7, fat: 2, cost: 45, tags: ['veg', 'fiber'], store: 'other', pinned: false },
    { id: 'p_out_drumstick', name: '自助餐 滷雞腿 (去皮1支)', kcal: 185, protein: 24, carbs: 2, fat: 9, cost: 65, tags: ['protein'], store: 'other', pinned: false },
    { id: 'p_out_grainrice', name: '自助餐 紫米／五穀飯 (半碗100g)', kcal: 165, protein: 3.5, carbs: 35, fat: 1, cost: 15, tags: ['carb', 'fiber'], store: 'other', pinned: false },
    { id: 'p_soymilk', name: '早餐店 無糖豆漿 (400ml)', kcal: 140, protein: 14, carbs: 8, fat: 6, cost: 25, tags: ['protein', 'hydration'], store: 'other', pinned: false }
  ];
}

function inferStore(preset) {
  if (preset.store && STORE_META[preset.store]) return preset.store;
  const n = preset.name || '';
  if (n.includes('7-11') || n.includes('超商') || n.includes('茶葉蛋') || n.includes('美式')) return '711';
  if (n.includes('全聯') || n.includes('美味堂') || n.includes('玉米') || n.includes('質立') || n.includes('毛豆')) return 'px';
  if (n.includes('BODY GOALS') || n.includes('豌豆') || n.includes('黑檸檬') || n.includes('水煮蛋') || n.includes('堅果')) return 'home';
  return 'other';
}

function ensureStorePresets(st) {
  if (!Array.isArray(st.presets)) st.presets = [];
  const curated = getCuratedStorePresets();
  const curatedById = new Map(curated.map((x) => [x.id, x]));

  // 1. Tag existing presets non-destructively (keeps user custom prices/kcal)
  st.presets.forEach((p) => {
    const ref = curatedById.get(p.id);
    if (!p.store) p.store = ref ? ref.store : inferStore(p);
    if (typeof p.pinned !== 'boolean') p.pinned = ref ? !!ref.pinned : false;
  });

  // 2. Non-destructive incremental seed (v4 = 67 items incl. full low-GI Taiwan fruits)
  if ((st.catalogSeedVersion || 0) < 4) {
    const existingIds = new Set(st.presets.map((p) => p.id));
    const existingNames = new Set(st.presets.map((p) => (p.name || '').trim()));
    // Also back-fill 'fruit' tag onto existing guava/kiwi presets
    st.presets.forEach((p) => {
      if (['p_px_guava', 'p_px_kiwi', 'p_711_guava'].includes(p.id)) {
        if (!Array.isArray(p.tags)) p.tags = [];
        if (!p.tags.includes('fruit')) p.tags.push('fruit');
      }
    });
    for (const item of curated) {
      if (!existingIds.has(item.id) && !existingNames.has(item.name)) {
        st.presets.push({ ...item, tags: [...item.tags] });
      }
    }
    st.catalogSeedVersion = 4;
  }
  return st.presets;
}

function getDefaultCombos() {
  return [
    {
      id: 'c_breakfast_std',
      name: '早餐・高蛋白黑檸檬標配',
      mealType: 'breakfast',
      items: [
        { name: 'BODY GOALS 高蛋白粉 (31g)', kcal: 120, protein: 20, carbs: 5, fat: 2, cost: 40, tags: ['protein'] },
        { name: '豌豆蛋白粉 (1匙 約10g)', kcal: 40, protein: 8, carbs: 1, fat: 0.5, cost: 12, tags: ['protein'] },
        { name: '黑檸檬水 (1500cc)', kcal: 0, protein: 0, carbs: 0, fat: 0, cost: 10, tags: ['hydration'] }
      ]
    },
    {
      id: 'c_lunch_std',
      name: '午餐・抹茶高蛋白＋雞胸玉米',
      mealType: 'lunch',
      items: [
        { name: 'BODY GOALS 抹茶高蛋白 (31g)', kcal: 125, protein: 20, carbs: 6, fat: 2, cost: 40, tags: ['protein'] },
        { name: '美味堂 輕麻辣沙拉雞胸', kcal: 125, protein: 23, carbs: 3, fat: 2, cost: 59, tags: ['protein'] },
        { name: '水煮黃玉米 (1根)', kcal: 195, protein: 5, carbs: 38, fat: 2, cost: 30, tags: ['carb', 'fiber'] }
      ]
    },
    {
      id: 'c_dinner_std',
      name: '晚餐・抹茶高蛋白＋烤地瓜蛋',
      mealType: 'dinner',
      items: [
        { name: 'BODY GOALS 抹茶高蛋白 (31g)', kcal: 125, protein: 20, carbs: 6, fat: 2, cost: 40, tags: ['protein'] },
        { name: '全聯 烤地瓜 (1條約200g)', kcal: 260, protein: 3, carbs: 58, fat: 1, cost: 39, tags: ['carb', 'fiber'] },
        { name: '水煮蛋 (1顆)', kcal: 75, protein: 7, carbs: 0.5, fat: 5, cost: 12, tags: ['protein', 'fat'] }
      ]
    },
    {
      id: 'c_711_box_soy',
      name: '7-11 省時餐・烤雞餐盒＋高纖豆漿',
      mealType: 'lunch',
      items: [
        { name: '7-11 香蒜烤雞鮮蔬餐盒', kcal: 365, protein: 24, carbs: 42, fat: 10, cost: 99, tags: ['protein', 'carb', 'veg'] },
        { name: '7-11 統一陽光無糖高纖豆漿 (450ml)', kcal: 160, protein: 15.5, carbs: 12, fat: 6, cost: 30, tags: ['protein', 'fiber', 'hydration'] }
      ]
    }
  ];
}

function ensureCombos(st) {
  if (!Array.isArray(st.combos) || st.combos.length === 0) {
    st.combos = getDefaultCombos();
  }
  return st.combos;
}

function loadLocalState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed && parsed.profile && parsed.days) {
        ensureCombos(parsed);
        ensureStorePresets(parsed);
        return parsed;
      }
    }
  } catch (e) {}
  const def = getDefaultData();
  ensureCombos(def);
  ensureStorePresets(def);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(def));
  return def;
}

function loadSyncCfg() {
  try {
    const raw = localStorage.getItem(SYNC_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      return {
        gistId: parsed.gistId || DEFAULT_GIST_ID,
        token: parsed.token || '',
        lastSync: parsed.lastSync || ''
      };
    }
  } catch (e) {}
  return { gistId: DEFAULT_GIST_ID, token: '', lastSync: '' };
}

function saveSyncCfg() {
  localStorage.setItem(SYNC_KEY, JSON.stringify(syncCfg));
}

function loadAiCfg() {
  try {
    const raw = localStorage.getItem(AI_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      return {
        apiKey: parsed.apiKey || '',
        model: parsed.model || 'gemini-2.5-flash'
      };
    }
  } catch (e) {}
  return { apiKey: '', model: 'gemini-2.5-flash' };
}

function saveAiCfg() {
  localStorage.setItem(AI_KEY, JSON.stringify(aiCfg));
}

function updateAiUiStatus() {
  const tag = document.getElementById('aiStatusTag');
  const linkBtn = document.getElementById('btnAiGoSettings');
  const hasKey = !!(aiCfg.apiKey && aiCfg.apiKey.trim());
  if (tag) {
    tag.textContent = hasKey ? '已啟用' : '未設定';
    tag.className = hasKey ? 'pill' : 'pill warn';
  }
  if (linkBtn) {
    linkBtn.textContent = hasKey ? '更換金鑰' : '尚未設定金鑰 ➔';
  }
}

function ensureDay(dateStr) {
  if (!state.days[dateStr]) {
    state.days[dateStr] = {
      date: dateStr,
      weight: null,
      bodyFat: null,
      weighIns: [],
      waterCc: 0,
      bowelCount: 0,
      exercise: { level: 'none', minutes: 0, note: '' },
      exercises: [],
      meals: [],
      note: '',
      updatedAt: ''
    };
  }
  const day = state.days[dateStr];
  if (!day.exercise) day.exercise = { level: 'none', minutes: 0, note: '' };
  if (!Array.isArray(day.exercises)) {
    day.exercises = [];
    // Backwards-compatible migration: if old day has single exercise without exercises array
    const oldEx = day.exercise;
    if (oldEx && ((oldEx.level && oldEx.level !== 'none') || (Number(oldEx.minutes) || 0) > 0)) {
      day.exercises.push({
        id: 'ex_legacy_' + dateStr,
        time: '12:00',
        period: 'afternoon',
        level: oldEx.level && oldEx.level !== 'none' ? oldEx.level : 'light',
        minutes: Number(oldEx.minutes) || 0,
        note: (oldEx.note || '').trim()
      });
    }
  }
  if (!Array.isArray(day.meals)) day.meals = [];
  if (!Array.isArray(day.weighIns)) {
    day.weighIns = [];
    // Backwards-compatible migration: if old day has weight/bodyFat without weighIns
    if ((day.weight !== null && day.weight !== '') || (day.bodyFat !== null && day.bodyFat !== '')) {
      day.weighIns.push({
        id: 'w_legacy_' + dateStr,
        time: '08:00',
        period: 'morning',
        weight: day.weight !== null && day.weight !== '' ? Number(day.weight) : null,
        bodyFat: day.bodyFat !== null && day.bodyFat !== '' ? Number(day.bodyFat) : null
      });
    }
  }
  return day;
}

const WEIGH_PERIOD_LABELS = {
  morning: '晨起空腹',
  evening: '晚間睡前',
  other: '其他時段'
};

const EX_PERIOD_LABELS = {
  morning: '上午',
  afternoon: '下午',
  evening: '晚間'
};

const EX_INTENSITY_RANK = {
  none: 0,
  walk: 1,
  light: 2,
  weights: 3,
  heavy: 4
};

function syncDayRepresentativeExercise(day) {
  const list = [...(day.exercises || [])].sort((a, b) => (a.time || '').localeCompare(b.time || ''));
  day.exercises = list;
  if (!list.length) {
    day.exercise = { level: 'none', minutes: 0, note: '' };
    return;
  }
  let topLevel = 'walk';
  let totalMin = 0;
  const notes = [];
  for (const x of list) {
    const lvl = x.level && SWEAT_LABELS[x.level] ? x.level : 'light';
    if ((EX_INTENSITY_RANK[lvl] || 0) >= (EX_INTENSITY_RANK[topLevel] || 0)) topLevel = lvl;
    totalMin += Math.max(0, Number(x.minutes) || 0);
    if ((x.note || '').trim()) notes.push(x.note.trim());
  }
  day.exercise = {
    level: topLevel,
    minutes: totalMin,
    note: notes.join(' / ')
  };
}

function syncDayRepresentativeMetrics(day) {
  const list = [...(day.weighIns || [])].sort((a, b) => (a.time || '').localeCompare(b.time || ''));
  day.weighIns = list;
  const withW = list.filter((x) => x.weight !== null && x.weight !== '' && !isNaN(Number(x.weight)));
  const withBf = list.filter((x) => x.bodyFat !== null && x.bodyFat !== '' && !isNaN(Number(x.bodyFat)));

  // 晨起空腹優先作為當日趨勢代表值，若無晨起紀錄則取最新一筆
  const morningW = withW.find((x) => x.period === 'morning' || (x.time && x.time < '12:00'));
  day.weight = morningW ? Number(morningW.weight) : (withW.length ? Number(withW[withW.length - 1].weight) : null);

  const morningBf = withBf.find((x) => x.period === 'morning' || (x.time && x.time < '12:00'));
  day.bodyFat = morningBf ? Number(morningBf.bodyFat) : (withBf.length ? Number(withBf[withBf.length - 1].bodyFat) : null);
}

function saveState(triggerCloud = true) {
  state.updatedAt = new Date().toISOString();
  if (state.days[currentDate]) {
    state.days[currentDate].updatedAt = state.updatedAt;
  }
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  if (triggerCloud && syncCfg.token && syncCfg.gistId) {
    scheduleCloudPush();
  }
}

// ================= Calculations =================
function calcBmrTdee(weightKg) {
  const p = state.profile;
  const w = weightKg || p.startWeight || 78.9;
  const h = p.heightCm || 170;
  const age = p.age || 40;
  const factor = Number(p.activityFactor) || 1.35;
  const bmr = Math.round(10 * w + 6.25 * h - 5 * age + (p.gender === 'female' ? -161 : 5));
  const tdee = Math.round(bmr * factor);
  return { bmr, tdee };
}

function getLatestWeightInfo() {
  const dates = Object.keys(state.days).sort();
  let latestW = state.profile.startWeight;
  let latestDate = state.profile.startDate;
  let latestBf = null;
  for (const d of dates) {
    const rec = state.days[d];
    if (rec.weight !== null && rec.weight !== '' && !isNaN(Number(rec.weight))) {
      latestW = Number(rec.weight);
      latestDate = d;
    }
    if (rec.bodyFat !== null && rec.bodyFat !== '' && !isNaN(Number(rec.bodyFat))) {
      latestBf = Number(rec.bodyFat);
    }
  }
  return { latestW, latestDate, latestBf };
}

function getIdealWeightForDate(dateStr) {
  const p = state.profile;
  const totalDays = Math.max(1, diffDays(p.startDate, p.targetDate));
  const elapsed = diffDays(p.startDate, dateStr);
  const clamped = Math.max(0, Math.min(totalDays, elapsed));
  return Number((p.startWeight + ((p.targetWeight - p.startWeight) * clamped) / totalDays).toFixed(1));
}

function calcDayTotals(day) {
  let kcal = 0, protein = 0, carbs = 0, fat = 0, cost = 0;
  const tags = new Set();
  for (const m of day.meals || []) {
    kcal += Number(m.kcal) || 0;
    protein += Number(m.protein) || 0;
    carbs += Number(m.carbs) || 0;
    fat += Number(m.fat) || 0;
    cost += Number(m.cost) || 0;
    (m.tags || []).forEach((t) => tags.add(t));
  }
  let exKcal = 0;
  if (Array.isArray(day.exercises) && day.exercises.length > 0) {
    for (const ex of day.exercises) {
      const info = SWEAT_LABELS[ex.level || 'none'] || SWEAT_LABELS.none;
      exKcal += Math.round((Number(ex.minutes) || 0) * info.kcalPerMin);
    }
  } else {
    const exInfo = SWEAT_LABELS[day.exercise?.level || 'none'] || SWEAT_LABELS.none;
    exKcal = Math.round((Number(day.exercise?.minutes) || 0) * exInfo.kcalPerMin);
  }
  return {
    kcal: Math.round(kcal),
    protein: Math.round(protein * 10) / 10,
    carbs: Math.round(carbs * 10) / 10,
    fat: Math.round(fat * 10) / 10,
    cost: Math.round(cost),
    exKcal,
    tags
  };
}

// ================= Render: Today Tab =================
function renderToday() {
  const p = state.profile;
  const day = ensureDay(currentDate);
  const totals = calcDayTotals(day);
  const { latestW } = getLatestWeightInfo();
  const { bmr, tdee } = calcBmrTdee(latestW);

  // Header & Date Bar
  document.getElementById('headerGoalSub').textContent = `${p.startWeight} ➔ ${p.targetWeight} kg｜${p.targetDate.slice(5).replace('-', '/')} 目標`;
  document.getElementById('dateDisplayLabel').textContent = formatShortDate(currentDate);
  document.getElementById('datePickerInput').value = currentDate;

  const daysLeft = diffDays(currentDate, p.targetDate);
  document.getElementById('countdownBadge').textContent = daysLeft > 0 ? `距目標倒數 ${daysLeft} 天` : (daysLeft === 0 ? '今天是目標驗收日！' : `目標期後第 ${Math.abs(daysLeft)} 天`);

  // Hero Card
  document.getElementById('heroTargetW').textContent = p.targetWeight.toFixed(1);
  document.getElementById('heroLatestW').textContent = latestW.toFixed(1);
  const remaining = Math.max(0, latestW - p.targetWeight);
  document.getElementById('heroRemainingChip').textContent = remaining <= 0.05 ? '已達標！' : `距目標 ${remaining.toFixed(1)} kg`;

  const totalLossGoal = Math.max(0.1, p.startWeight - p.targetWeight);
  const achievedLoss = Math.max(0, p.startWeight - latestW);
  const pctGoal = Math.min(100, Math.max(4, Math.round((achievedLoss / totalLossGoal) * 100)));
  document.getElementById('heroProgressFill').style.width = `${pctGoal}%`;

  const bmi = (latestW / Math.pow(p.heightCm / 100, 2)).toFixed(1);
  const idealToday = getIdealWeightForDate(currentDate);
  document.getElementById('heroBmiText').textContent = `BMI ${bmi}｜BMR ${bmr.toLocaleString()}｜TDEE ${tdee.toLocaleString()} kcal`;
  document.getElementById('heroPaceText').textContent = `今日理想配速 ${idealToday.toFixed(1)} kg`;

  // Daily 4 Stamps inside Hero Card
  const stamps = getDayStamps(day);
  document.querySelectorAll('#dailyStampRow .stamp-chip').forEach((el) => {
    el.classList.toggle('done', !!stamps[el.dataset.stamp]);
  });

  // Waist input & delta helper
  const waistInp = document.getElementById('inputWaist');
  if (waistInp && document.activeElement !== waistInp) {
    waistInp.value = day.waistCm !== null && day.waistCm !== undefined && day.waistCm !== '' ? day.waistCm : '';
  }
  const waistHelper = document.getElementById('waistHelperText');
  if (waistHelper) {
    const waistDates = Object.keys(state.days).sort().filter((d) => state.days[d]?.waistCm);
    if (waistDates.length >= 2) {
      const firstW = Number(state.days[waistDates[0]].waistCm);
      const lastW = Number(state.days[waistDates[waistDates.length - 1]].waistCm);
      const dw = lastW - firstW;
      waistHelper.textContent = `最新 ${lastW.toFixed(1)} cm（較首次 ${dw > 0 ? '+' : ''}${dw.toFixed(1)} cm）`;
    } else if (waistDates.length === 1) {
      waistHelper.textContent = `已記錄基準腰圍 ${Number(state.days[waistDates[0]].waistCm).toFixed(1)} cm`;
    } else {
      waistHelper.textContent = '體重卡住時看腰圍最準！';
    }
  }

  // Weight & Body Fat (Timestamped multiple logs per day)
  const tInput = document.getElementById('inputWeighTime');
  const pSelect = document.getElementById('selectWeighPeriod');
  if (tInput && document.activeElement !== tInput && !tInput.value) {
    tInput.value = nowTimeHHMM();
  }
  if (pSelect && document.activeElement !== pSelect && !pSelect.dataset.userPicked) {
    pSelect.value = new Date().getHours() < 12 ? 'morning' : 'evening';
  }

  const deltaPill = document.getElementById('weightDeltaPill');
  const withW = (day.weighIns || []).filter((x) => x.weight !== null && x.weight !== '' && !isNaN(Number(x.weight)));
  if (withW.length >= 2) {
    const diffSwing = Number(withW[withW.length - 1].weight) - Number(withW[0].weight);
    const sign = diffSwing > 0 ? '+' : '';
    deltaPill.textContent = `早晚差 ${sign}${diffSwing.toFixed(1)} kg`;
    deltaPill.className = `pill num ${diffSwing <= 0.5 ? '' : 'warn'}`;
  } else if (day.weight !== null && day.weight !== '') {
    const diffStart = Number(day.weight) - p.startWeight;
    const sign = diffStart > 0 ? '+' : '';
    deltaPill.textContent = `較起始 ${sign}${diffStart.toFixed(1)} kg`;
    deltaPill.className = `pill num ${diffStart <= 0 ? '' : 'warn'}`;
  } else {
    deltaPill.textContent = `起始 ${p.startWeight} kg`;
    deltaPill.className = 'pill num';
  }

  renderWeighIns(day);

  // Nutrition Progress
  document.getElementById('todayCostPill').textContent = `餐費 $${totals.cost}`;
  document.getElementById('lblCalRange').textContent = `${p.calorieMin}-${p.calorieMax}`;
  document.getElementById('valCalories').textContent = `${totals.kcal.toLocaleString()} kcal`;

  const calPct = Math.min(100, Math.round((totals.kcal / p.calorieMax) * 100));
  const barCal = document.getElementById('barCalories');
  barCal.style.width = `${calPct}%`;
  barCal.className = 'bar-fill ' + (totals.kcal > p.calorieMax ? 'danger' : (totals.kcal > 0 && totals.kcal < p.calorieMin ? 'warn' : ''));

  document.getElementById('valProtein').textContent = `${totals.protein} / ${p.proteinTarget} g`;
  const pPct = Math.min(100, Math.round((totals.protein / p.proteinTarget) * 100));
  document.getElementById('barProtein').style.width = `${pPct}%`;

  // Carb Target Range (with +20g exercise bonus on heavy/weights, >=30m sweat, or >=180 kcal exercise)
  const carbMin = Number(p.carbMin) || 100;
  const baseCarbMax = Number(p.carbMax) || 150;
  const exSessionsForCarb = day.exercises || [];
  const hasIntenseEx = exSessionsForCarb.some((x) => x.level === 'heavy' || x.level === 'weights') ||
    day.exercise?.level === 'heavy' || day.exercise?.level === 'weights';
  const totalExMinForCarb = exSessionsForCarb.length
    ? exSessionsForCarb.reduce((s, x) => s + (Number(x.minutes) || 0), 0)
    : (Number(day.exercise?.minutes) || 0);
  const carbExBonus = (hasIntenseEx || (day.exercise?.level === 'light' && totalExMinForCarb >= 30) || totals.exKcal >= 180) ? 20 : 0;
  const effCarbMax = baseCarbMax + carbExBonus;
  const lblCarbRange = document.getElementById('lblCarbRange');
  const lblCarbExTag = document.getElementById('lblCarbExTag');
  const valCarbs = document.getElementById('valCarbs');
  const barCarbs = document.getElementById('barCarbs');
  if (lblCarbRange) lblCarbRange.textContent = `${carbMin}-${effCarbMax}`;
  if (lblCarbExTag) lblCarbExTag.textContent = carbExBonus ? '運動日+20g' : '';
  if (valCarbs) {
    valCarbs.textContent = totals.carbs > effCarbMax
      ? `${totals.carbs} / ${effCarbMax} g (超 +${Math.round(totals.carbs - effCarbMax)}g)`
      : `${totals.carbs} / ${effCarbMax} g`;
  }
  if (barCarbs) {
    const cPct = Math.min(100, Math.round((totals.carbs / Math.max(1, effCarbMax)) * 100));
    barCarbs.style.width = `${cPct}%`;
    let cCls = 'carb';
    if (totals.carbs > effCarbMax + 25) cCls = 'danger';
    else if (totals.carbs > effCarbMax) cCls = 'warn';
    else if (totals.carbs >= carbMin) cCls = '';
    barCarbs.className = 'bar-fill ' + cCls;
  }

  const waterCc = Number(day.waterCc) || 0;
  const wPctRaw = Math.round((waterCc / Math.max(1, p.waterTarget)) * 100);
  document.getElementById('valWater').textContent = waterCc > p.waterTarget
    ? `${waterCc.toLocaleString()} / ${p.waterTarget.toLocaleString()} cc (${wPctRaw}%)`
    : `${waterCc.toLocaleString()} / ${p.waterTarget.toLocaleString()} cc`;
  const wPct = Math.min(100, wPctRaw);
  document.getElementById('barWater').style.width = `${wPct}%`;

  const deficit = Math.max(0, tdee + totals.exKcal - totals.kcal);
  document.getElementById('miniP').textContent = `${totals.protein}g`;
  document.getElementById('miniC').textContent = `${totals.carbs}g`;
  document.getElementById('miniF').textContent = `${totals.fat}g`;
  document.getElementById('miniDeficit').textContent = totals.kcal > 0 ? `-${deficit}` : '--';

  renderQuotaReco(day, totals, effCarbMax);

  // Smart Coach Tips
  const tips = [];
  const isTodayDaytime = currentDate === toLocalDateStr(new Date()) && new Date().getHours() < 19;
  if (totals.kcal > 0 && totals.kcal < p.calorieMin) {
    const gapCal = p.calorieMin - totals.kcal;
    tips.push({
      cls: isTodayDaytime ? 'info' : 'warn',
      text: isTodayDaytime
        ? `目前熱量 ${totals.kcal} kcal，距安全下限 (${p.calorieMin}) 還差 ${gapCal} kcal，後續餐次可補足蛋白、蔬菜與好油。`
        : `今日熱量 ${totals.kcal} kcal 低於安全下限 (${p.calorieMin})，可適量補蔬菜與好油避免代謝下降。`
    });
  } else if (totals.kcal >= p.calorieMin && totals.kcal <= p.calorieMax) {
    tips.push({ cls: 'good', text: `熱量落在黃金減脂區（${p.calorieMin}–${p.calorieMax} kcal），預估今日赤字約 ${deficit} kcal！` });
  } else if (totals.kcal > p.calorieMax) {
    const overKcal = totals.kcal - p.calorieMax;
    const walkMin = Math.max(15, Math.min(90, Math.round(overKcal / 6)));
    tips.push({ cls: 'warn', text: `今日熱量超出 ${overKcal} kcal，建議搭配約 ${walkMin} 分鐘微汗快走平衡。` });
  }

  if (totals.protein >= p.proteinTarget) {
    tips.push({ cls: 'good', text: `蛋白質已達 ${totals.protein}g，保肌力滿分！` });
  } else if (totals.kcal > 0) {
    const remProt = Math.max(1, Math.round(p.proteinTarget - totals.protein));
    let protHint = '';
    if (remProt <= 10) {
      protHint = '約 1 顆水煮蛋／茶葉蛋，或 1 份毛豆即可達標';
    } else if (remProt <= 22) {
      protHint = '約 1 包高蛋白、1 塊雞胸肉，或 1 瓶無糖豆漿＋1 顆蛋';
    } else if (remProt <= 35) {
      protHint = '約 1 塊雞胸肉＋1 顆蛋，或 1 包高蛋白＋1 瓶無糖豆漿';
    } else if (remProt <= 55) {
      protHint = '約 1 塊雞胸肉＋1 包高蛋白（或 1 份烤雞餐盒＋1 包高蛋白）';
    } else if (remProt <= 75) {
      protHint = '約 2 包高蛋白＋1 塊雞胸肉（分午餐與晚餐補齊）';
    } else {
      const servings = Math.ceil(remProt / 22);
      protHint = `約還需 ${servings} 份主蛋白（如高蛋白粉、雞胸肉、烤雞餐盒或豆漿＋水煮蛋分餐補齊）`;
    }
    tips.push({ cls: 'info', text: `蛋白質距目標還差 ${remProt}g（${protHint}）。` });
  }

  if (totals.carbs > effCarbMax) {
    const overC = Math.round(totals.carbs - effCarbMax);
    tips.push({ cls: 'warn', text: `今日碳水 ${totals.carbs}g 超出建議上限 (${effCarbMax}g) ${overC}g，後續餐次建議以純蛋白（雞胸／蛋白粉／蛋）與蔬菜為主，少碰甜食與澱粉。` });
  } else if (totals.carbs >= effCarbMax - 20 && totals.carbs <= effCarbMax) {
    tips.push({ cls: 'info', text: `碳水已達 ${totals.carbs}g（剩餘額度約 ${Math.round(effCarbMax - totals.carbs)}g），接下來搭蔬菜與高蛋白最穩！` });
  } else if (!isTodayDaytime && totals.kcal > 0 && totals.carbs < carbMin) {
    tips.push({ cls: 'info', text: `今日碳水僅 ${totals.carbs}g 偏低（建議 ${carbMin}–${effCarbMax}g），過低碳水易疲倦，明天早午餐可補烤地瓜或玉米。` });
  }

  if (totals.kcal > 0 && !totals.tags.has('veg')) {
    tips.push({ cls: 'warn', text: '今日尚未記錄深色蔬菜，建議午或晚餐補一份燙青菜／生菜沙拉助消化。' });
  }
  if (totals.kcal > 0 && totals.fat < (isTodayDaytime ? 20 : 30)) {
    tips.push({ cls: 'info', text: `今日脂肪僅 ${totals.fat}g 偏低（建議 35–45g），可補充 10g 無調味堅果、酪梨或水煮蛋維持荷爾蒙與排便順暢。` });
  }
  if (day.sleep === '<6h') {
    tips.push({ cls: 'warn', text: '昨晚睡眠不足 6 小時，隔天容易皮質醇升高造成暫時性水腫，體重微幅波動屬正常現象！' });
  }
  if (waterCc >= p.waterTarget) {
    tips.push({ cls: 'good', text: `飲水 ${waterCc.toLocaleString()} cc 達標，有助消除水腫與加速代謝！` });
  }

  document.getElementById('coachTipsList').innerHTML = tips
    .slice(0, 5)
    .map((t) => `<div class="coach-tip ${t.cls}"><span>${escHtml(t.text)}</span></div>`)
    .join('');

  // Sweat Exercise (Timestamped multi-session), Sleep, Note & Bowel
  const exTimeInp = document.getElementById('inputExTime');
  const exPeriodSel = document.getElementById('selectExPeriod');
  if (exTimeInp && document.activeElement !== exTimeInp && !exTimeInp.value) {
    exTimeInp.value = nowTimeHHMM();
  }
  if (exPeriodSel && document.activeElement !== exPeriodSel && !exPeriodSel.dataset.userPicked) {
    const h = new Date().getHours();
    exPeriodSel.value = h < 12 ? 'morning' : (h < 18 ? 'afternoon' : 'evening');
  }
  document.querySelectorAll('#sweatLevelGroup .chip-btn').forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.sweat === selectedExLevel);
  });

  const exList = day.exercises || [];
  const totalExMin = exList.reduce((s, x) => s + (Number(x.minutes) || 0), 0);
  const statusPill = document.getElementById('sweatStatusPill');
  if (exList.length === 0) {
    statusPill.textContent = '未運動';
  } else if (exList.length === 1) {
    const lbl = SWEAT_LABELS[exList[0].level]?.label || '運動';
    statusPill.textContent = `${lbl} ${totalExMin}分${totals.exKcal > 0 ? ` (-${totals.exKcal}k)` : ''}`;
  } else {
    statusPill.textContent = `${exList.length} 次・共 ${totalExMin}分${totals.exKcal > 0 ? ` (-${totals.exKcal}k)` : ''}`;
  }
  renderExercises(day);

  const sleepVal = day.sleep || '';
  document.querySelectorAll('#sleepLevelGroup .chip-btn').forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.sleep === sleepVal);
  });
  const dayNoteInput = document.getElementById('inputDayNote');
  if (dayNoteInput && document.activeElement !== dayNoteInput) {
    dayNoteInput.value = day.note || '';
  }

  document.getElementById('valBowelCount').textContent = `${Number(day.bowelCount) || 0} 次`;

  // Meals List
  renderMealsList(day);
}

function resetExerciseForm() {
  const editEl = document.getElementById('editExerciseId');
  if (editEl) editEl.value = '';
  const minEl = document.getElementById('inputExMin');
  const noteEl = document.getElementById('inputExSessionNote');
  const timeEl = document.getElementById('inputExTime');
  if (minEl) minEl.value = '';
  if (noteEl) noteEl.value = '';
  if (timeEl) timeEl.value = nowTimeHHMM();
  const btnAdd = document.getElementById('btnAddExercise');
  if (btnAdd) btnAdd.textContent = '+ 記錄此次運動';
  const btnCancel = document.getElementById('btnCancelExEdit');
  if (btnCancel) btnCancel.style.display = 'none';
}

function startExerciseEdit(ex) {
  const editEl = document.getElementById('editExerciseId');
  if (editEl) editEl.value = ex.id;
  document.getElementById('inputExTime').value = ex.time || nowTimeHHMM();
  const pSel = document.getElementById('selectExPeriod');
  if (pSel) {
    pSel.value = ex.period || (ex.time && ex.time < '12:00' ? 'morning' : (ex.time && ex.time < '18:00' ? 'afternoon' : 'evening'));
    pSel.dataset.userPicked = '1';
  }
  selectedExLevel = ex.level && SWEAT_LABELS[ex.level] && ex.level !== 'none' ? ex.level : 'light';
  document.querySelectorAll('#sweatLevelGroup .chip-btn').forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.sweat === selectedExLevel);
  });
  document.getElementById('inputExMin').value = ex.minutes || '';
  document.getElementById('inputExSessionNote').value = ex.note || '';
  const btnAdd = document.getElementById('btnAddExercise');
  if (btnAdd) btnAdd.textContent = '儲存此筆修改';
  const btnCancel = document.getElementById('btnCancelExEdit');
  if (btnCancel) btnCancel.style.display = 'inline-flex';
  document.getElementById('inputExMin').focus();
}

function renderExercises(day) {
  const el = document.getElementById('exerciseList');
  if (!el) return;
  const list = day.exercises || [];
  if (!list.length) {
    el.innerHTML = `<div class="helper-text" style="margin-top:8px;">尚無今日運動紀錄（早、中、晚可分次記錄，熱量消耗將自動加總）</div>`;
    return;
  }
  el.innerHTML = list.map((ex) => {
    const pKey = ex.period || (ex.time && ex.time < '12:00' ? 'morning' : (ex.time && ex.time < '18:00' ? 'afternoon' : 'evening'));
    const pLbl = EX_PERIOD_LABELS[pKey] || '其他';
    const pCls = pKey === 'evening' ? 'evening' : (pKey === 'afternoon' ? 'other' : '');
    const info = SWEAT_LABELS[ex.level] || SWEAT_LABELS.light;
    const mins = Number(ex.minutes) || 0;
    const kcal = Math.round(mins * info.kcalPerMin);
    return `
      <div class="weighin-item num">
        <div class="weighin-left" data-edit-ex="${escHtml(ex.id)}" role="button" tabindex="0" aria-label="點擊修改此筆運動">
          <span style="color:var(--primary);font-weight:700;">${escHtml(ex.time || '--:--')}</span>
          <span class="weighin-period ${pCls}">${pLbl}</span>
          <strong>${escHtml(info.label)} ${mins}分</strong>
          ${kcal > 0 ? `<span style="color:var(--water);font-weight:600;">-${kcal}k</span>` : ''}
          ${ex.note ? `<span style="color:var(--text-secondary);font-size:12px;">${escHtml(ex.note)}</span>` : ''}
        </div>
        <button class="del-btn" type="button" data-del-ex="${escHtml(ex.id)}" aria-label="刪除此筆運動">
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"></path></svg>
        </button>
      </div>
    `;
  }).join('');

  el.querySelectorAll('[data-edit-ex]').forEach((row) => {
    row.addEventListener('click', () => {
      const target = (day.exercises || []).find((x) => x.id === row.dataset.editEx);
      if (target) startExerciseEdit(target);
    });
  });

  el.querySelectorAll('[data-del-ex]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = btn.dataset.delEx;
      const d = ensureDay(currentDate);
      d.exercises = (d.exercises || []).filter((x) => x.id !== id);
      if (!Array.isArray(d.deletedIds)) d.deletedIds = [];
      if (!d.deletedIds.includes(id)) d.deletedIds.push(id);
      if (document.getElementById('editExerciseId')?.value === id) resetExerciseForm();
      syncDayRepresentativeExercise(d);
      saveState(true);
      renderToday();
      showToast('已刪除此筆運動紀錄');
    });
  });
}

function getDayStamps(day) {
  if (!day) return { weight: false, protein: false, water: false, cal: false, count: 0 };
  const p = state.profile;
  const t = calcDayTotals(day);
  const hasWeight = (day.weight !== null && day.weight !== '' && !isNaN(Number(day.weight))) || (day.weighIns || []).length > 0;
  const proteinMet = t.protein >= (p.proteinTarget * 0.9);
  const waterMet = (Number(day.waterCc) || 0) >= p.waterTarget;
  const calInZone = t.kcal > 0 && t.kcal >= (p.calorieMin - 150) && t.kcal <= p.calorieMax;
  const count = [hasWeight, proteinMet, waterMet, calInZone].filter(Boolean).length;
  return { weight: hasWeight, protein: proteinMet, water: waterMet, cal: calInZone, count };
}

function renderQuotaReco(day, totals, effCarbMax = 150) {
  const headEl = document.getElementById('quotaHeadText');
  if (!headEl) return;
  const p = state.profile;
  const remCal = p.calorieMax - totals.kcal;
  const remProt = Math.max(0, Math.round(p.proteinTarget - totals.protein));
  const remCarb = Math.round(effCarbMax - totals.carbs);
  const remBudget = p.dailyBudget - totals.cost;

  if (remCal <= 0) {
    headEl.textContent = `🍽️ 今日熱量已達上限（超出 ${Math.abs(remCal)} kcal），建議喝水或散步消化`;
    return;
  }

  const carbQuotaTxt = remCarb >= 0 ? `碳水剩 ${remCarb}g` : `碳水超 +${Math.abs(remCarb)}g`;
  headEl.textContent = `🍽️ 剩餘空間：${remCal} kcal｜蛋白缺 ${remProt}g｜${carbQuotaTxt}｜預算 ${remBudget >= 0 ? '$' + remBudget : '-$' + Math.abs(remBudget)}`;
}

function resetWeighInForm() {
  const editEl = document.getElementById('editWeighInId');
  if (editEl) editEl.value = '';
  document.getElementById('inputWeight').value = '';
  document.getElementById('inputBodyFat').value = '';
  document.getElementById('inputWeighTime').value = nowTimeHHMM();
  const btnAdd = document.getElementById('btnAddWeighIn');
  if (btnAdd) btnAdd.textContent = '+ 記錄此次量測';
  const btnCancel = document.getElementById('btnCancelWeighEdit');
  if (btnCancel) btnCancel.style.display = 'none';
}

function startWeighInEdit(w) {
  const editEl = document.getElementById('editWeighInId');
  if (editEl) editEl.value = w.id;
  document.getElementById('inputWeighTime').value = w.time || nowTimeHHMM();
  const pSel = document.getElementById('selectWeighPeriod');
  if (pSel) {
    pSel.value = w.period || 'morning';
    pSel.dataset.userPicked = '1';
  }
  document.getElementById('inputWeight').value = w.weight !== null && w.weight !== undefined ? w.weight : '';
  document.getElementById('inputBodyFat').value = w.bodyFat !== null && w.bodyFat !== undefined ? w.bodyFat : '';
  const btnAdd = document.getElementById('btnAddWeighIn');
  if (btnAdd) btnAdd.textContent = '💾 儲存修改';
  const btnCancel = document.getElementById('btnCancelWeighEdit');
  if (btnCancel) btnCancel.style.display = 'inline-flex';
  document.getElementById('inputWeight').focus();
  showToast(`正在編輯 ${w.time || ''} 量測紀錄`);
}

function renderWeighIns(day) {
  const el = document.getElementById('weighInList');
  if (!el) return;
  const list = [...(day.weighIns || [])].sort((a, b) => (a.time || '').localeCompare(b.time || ''));
  if (!list.length) {
    el.innerHTML = `<div class="helper-text" style="text-align:center;padding:4px 0;">今日尚未新增量測（建議晨起空腹與晚間各記一次，點擊紀錄即可修改）</div>`;
    return;
  }

  el.innerHTML = list.map((w) => {
    const pCls = w.period === 'evening' ? 'evening' : (w.period === 'other' ? 'other' : '');
    const pLbl = WEIGH_PERIOD_LABELS[w.period] || '量測';
    const wTxt = w.weight !== null && w.weight !== '' ? `<strong>${Number(w.weight).toFixed(1)} kg</strong>` : '-- kg';
    const bfTxt = w.bodyFat !== null && w.bodyFat !== '' ? `體脂 ${Number(w.bodyFat).toFixed(1)}%` : '';
    return `
      <div class="weighin-item num">
        <div class="weighin-left" data-edit-weigh="${escHtml(w.id)}" role="button" tabindex="0" aria-label="點擊修改此筆量測">
          <span style="color:var(--primary);font-weight:700;">${escHtml(w.time || '--:--')}</span>
          <span class="weighin-period ${pCls}">${pLbl}</span>
          <span>${wTxt}</span>
          ${bfTxt ? `<span style="color:var(--indigo);font-weight:600;">${bfTxt}</span>` : ''}
        </div>
        <button class="del-btn" type="button" data-del-weigh="${escHtml(w.id)}" aria-label="刪除此筆量測">
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"></path></svg>
        </button>
      </div>
    `;
  }).join('');

  el.querySelectorAll('[data-edit-weigh]').forEach((row) => {
    row.addEventListener('click', () => {
      const target = (day.weighIns || []).find((x) => x.id === row.dataset.editWeigh);
      if (target) startWeighInEdit(target);
    });
  });

  el.querySelectorAll('[data-del-weigh]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = btn.dataset.delWeigh;
      const d = ensureDay(currentDate);
      d.weighIns = (d.weighIns || []).filter((x) => x.id !== id);
      if (!Array.isArray(d.deletedIds)) d.deletedIds = [];
      if (!d.deletedIds.includes(id)) d.deletedIds.push(id);
      if (document.getElementById('editWeighInId')?.value === id) resetWeighInForm();
      syncDayRepresentativeMetrics(d);
      saveState(true);
      renderToday();
      showToast('已刪除此筆量測紀錄');
    });
  });
}

function renderMealsList(day) {
  const container = document.getElementById('mealsContainer');
  const order = ['breakfast', 'lunch', 'dinner', 'snack'];
  const grouped = { breakfast: [], lunch: [], dinner: [], snack: [] };
  for (const m of day.meals || []) {
    const k = grouped[m.mealType] ? m.mealType : 'snack';
    grouped[k].push(m);
  }

  container.innerHTML = order.map((type) => {
    const items = grouped[type];
    const sumKcal = Math.round(items.reduce((s, x) => s + (Number(x.kcal) || 0), 0));
    const sumCost = Math.round(items.reduce((s, x) => s + (Number(x.cost) || 0), 0));

    const bodyHtml = items.length === 0
      ? `<div class="empty-meal-hint">尚未記錄${MEAL_LABELS[type]}</div>`
      : items.map((m) => `
          <div class="meal-item">
            <div class="meal-item-info" data-edit-meal="${escHtml(m.id)}" role="button" tabindex="0" aria-label="編輯 ${escHtml(m.name)}">
              <div class="meal-item-name">${m.time ? `<span class="num" style="color:var(--primary);margin-right:6px;">${escHtml(m.time)}</span>` : ''}${escHtml(m.name)}</div>
              <div class="meal-item-meta num">${Math.round(m.kcal || 0)} kcal｜蛋白 ${m.protein || 0}g｜碳水 ${m.carbs || 0}g｜脂 ${m.fat || 0}g</div>
            </div>
            <div class="meal-item-right">
              <span class="meal-cost-tag num">$${Math.round(m.cost || 0)}</span>
              <button class="del-btn" type="button" data-del-meal="${escHtml(m.id)}" aria-label="刪除此餐點">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"></path><path d="M10 11v6"></path><path d="M14 11v6"></path></svg>
              </button>
            </div>
          </div>
        `).join('');

    return `
      <div class="meal-group">
        <div class="meal-group-head">
          <span class="meal-group-title">${MEAL_LABELS[type]}</span>
          <div style="display:flex;align-items:center;gap:6px;">
            ${items.length >= 2 ? `<button class="save-combo-btn" type="button" data-save-combo="${type}">+ 存為套餐</button>` : ''}
            <span class="meal-group-sum num">${sumKcal} kcal｜$${sumCost}</span>
          </div>
        </div>
        ${bodyHtml}
      </div>
    `;
  }).join('');

  container.querySelectorAll('[data-save-combo]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const type = btn.dataset.saveCombo;
      const items = grouped[type] || [];
      if (items.length < 2) return;
      const defName = `${MEAL_LABELS[type]}・自訂套餐 (${items.length}項)`;
      const cname = prompt('請幫這組套餐取個名稱：', defName);
      if (!cname || !cname.trim()) return;
      ensureCombos(state).unshift({
        id: 'c_' + Date.now(),
        name: cname.trim(),
        mealType: type,
        items: items.map((m) => ({
          name: m.name, kcal: m.kcal, protein: m.protein, carbs: m.carbs, fat: m.fat, cost: m.cost, tags: [...(m.tags || [])]
        }))
      });
      saveState(true);
      showToast(`已存為常用套餐：${cname.trim()}`);
    });
  });

  container.querySelectorAll('[data-edit-meal]').forEach((el) => {
    el.addEventListener('click', () => openMealModal(el.dataset.editMeal));
  });

  container.querySelectorAll('[data-del-meal]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = btn.dataset.delMeal;
      const d = ensureDay(currentDate);
      d.meals = d.meals.filter((m) => m.id !== id);
      if (!Array.isArray(d.deletedIds)) d.deletedIds = [];
      if (!d.deletedIds.includes(id)) d.deletedIds.push(id);
      saveState(true);
      renderToday();
      showToast('已刪除餐點紀錄');
    });
  });
}

// ================= Render: Trends & Charts =================
function buildDateRange() {
  const p = state.profile;
  const existing = Object.keys(state.days).sort();
  let start = p.startDate;
  let end = p.targetDate;
  if (existing.length) {
    if (existing[0] < start) start = existing[0];
    if (existing[existing.length - 1] > end) end = existing[existing.length - 1];
  }
  const list = [];
  let cur = start;
  let guard = 0;
  while (cur <= end && guard < 90) {
    list.push(cur);
    cur = addDaysStr(cur, 1);
    guard++;
  }
  return list;
}

function renderTrends() {
  const dates = buildDateRange();
  const labels = dates.map((d) => `${Number(d.slice(5, 7))}/${Number(d.slice(8, 10))}`);
  const actualWeights = dates.map((d) => {
    const v = state.days[d]?.weight;
    return v !== null && v !== undefined && v !== '' ? Number(v) : null;
  });
  const eveningWeights = dates.map((d) => {
    const list = state.days[d]?.weighIns || [];
    const ev = list.filter((x) => (x.period === 'evening' || (x.time && x.time >= '12:00')) && x.weight !== null && x.weight !== '' && !isNaN(Number(x.weight)));
    return ev.length ? Number(ev[ev.length - 1].weight) : null;
  });
  const idealWeights = dates.map((d) => getIdealWeightForDate(d));
  // 3-day moving average smooth trend line (ignores null gaps)
  const smoothWeights = dates.map((_, idx) => {
    const win = [];
    for (let j = Math.max(0, idx - 2); j <= idx; j++) {
      if (actualWeights[j] !== null) win.push(actualWeights[j]);
    }
    if (actualWeights[idx] === null || win.length === 0) return null;
    return Number((win.reduce((a, b) => a + b, 0) / win.length).toFixed(2));
  });
  const bodyFats = dates.map((d) => {
    const v = state.days[d]?.bodyFat;
    return v !== null && v !== undefined && v !== '' ? Number(v) : null;
  });

  // Render 14-Day Challenge Wall & Streak
  const gridEl = document.getElementById('challengeGrid');
  const streakEl = document.getElementById('streakPill');
  if (gridEl) {
    const todayIso = toLocalDateStr(new Date());
    const challengeDates = [];
    let cCur = state.profile.startDate;
    for (let i = 0; i < 15 && cCur <= state.profile.targetDate; i++) {
      challengeDates.push(cCur);
      cCur = addDaysStr(cCur, 1);
    }
    let streak = 0;
    const checkList = challengeDates.filter((d) => d <= todayIso).reverse();
    for (const d of checkList) {
      const rec = state.days[d];
      const st = getDayStamps(rec);
      if (st.count >= 2 || (rec && ((rec.meals || []).length > 0 || rec.weight !== null))) {
        streak++;
      } else {
        break;
      }
    }
    if (streakEl) streakEl.textContent = `🔥 連續打卡 ${streak} 天`;

    gridEl.innerHTML = challengeDates.map((d) => {
      const st = getDayStamps(state.days[d]);
      const cls = st.count === 4 ? 'perfect' : (st.count >= 2 ? 'good' : (st.count === 1 ? 'partial' : ''));
      const todayCls = d === todayIso ? ' today-ring' : '';
      return `
        <button class="cal-cell ${cls}${todayCls}" type="button" data-cal-jump="${d}" title="${d}：完成 ${st.count}/4 項">
          <span class="cal-day">${Number(d.slice(5, 7))}/${Number(d.slice(8, 10))}</span>
          <span class="cal-score">${st.count > 0 ? `${st.count}/4` : '·'}</span>
        </button>
      `;
    }).join('');

    gridEl.querySelectorAll('[data-cal-jump]').forEach((btn) => {
      btn.addEventListener('click', () => {
        currentDate = btn.dataset.calJump;
        switchTab('today');
      });
    });
  }

  const { latestW, latestDate, latestBf } = getLatestWeightInfo();
  document.getElementById('latestBfPill').textContent = latestBf !== null ? `最新 ${latestBf.toFixed(1)}%` : '尚無體脂紀錄';
  document.getElementById('bodyFatChartCard').style.display = chartMode === 'dual' ? 'none' : 'block';

  if (typeof Chart !== 'undefined') {
    // 1. Weight (or Dual Axis) Chart
    if (charts.weight) charts.weight.destroy();
    const wDatasets = [
      {
        label: '晨起/代表體重 (kg)',
        data: actualWeights,
        borderColor: '#059669',
        backgroundColor: 'rgba(5, 150, 105, 0.12)',
        borderWidth: 3,
        pointRadius: 5,
        pointBackgroundColor: '#FFFFFF',
        pointBorderColor: '#059669',
        pointBorderWidth: 2.5,
        tension: 0.25,
        spanGaps: true,
        fill: true,
        yAxisID: 'y'
      },
      {
        label: '3日平滑趨勢 (kg)',
        data: smoothWeights,
        borderColor: '#0891B2',
        borderWidth: 2,
        pointRadius: 0,
        tension: 0.35,
        spanGaps: true,
        fill: false,
        yAxisID: 'y'
      },
      {
        label: '理想配速線 (kg)',
        data: idealWeights,
        borderColor: '#94A3B8',
        borderWidth: 2,
        borderDash: [6, 5],
        pointRadius: 0,
        tension: 0,
        fill: false,
        yAxisID: 'y'
      }
    ];

    if (showEveningWeight && eveningWeights.some((v) => v !== null)) {
      wDatasets.splice(1, 0, {
        label: '晚間體重 (kg)',
        data: eveningWeights,
        borderColor: '#D97706',
        backgroundColor: '#FEF3C7',
        borderWidth: 2,
        borderDash: [4, 3],
        pointRadius: 4,
        pointBackgroundColor: '#FFFFFF',
        pointBorderColor: '#D97706',
        pointBorderWidth: 2,
        tension: 0.25,
        spanGaps: true,
        fill: false,
        yAxisID: 'y'
      });
    }

    const wScales = {
      x: { grid: { display: false }, ticks: { color: '#64748B', maxRotation: 0 } },
      y: {
        position: 'left',
        grid: { color: '#E2E8F0' },
        ticks: { color: '#059669', callback: (v) => `${v}kg` },
        suggestedMin: Math.floor(state.profile.targetWeight - 1),
        suggestedMax: Math.ceil(state.profile.startWeight + 1)
      }
    };

    if (chartMode === 'dual') {
      wDatasets.push({
        label: '體脂率 (%)',
        data: bodyFats,
        borderColor: '#4F46E5',
        backgroundColor: 'rgba(79, 70, 229, 0.1)',
        borderWidth: 2.5,
        borderDash: [3, 3],
        pointRadius: 4,
        pointBackgroundColor: '#FFFFFF',
        pointBorderColor: '#4F46E5',
        tension: 0.25,
        spanGaps: true,
        yAxisID: 'y1'
      });
      wScales.y1 = {
        position: 'right',
        grid: { drawOnChartArea: false },
        ticks: { color: '#4F46E5', callback: (v) => `${v}%` }
      };
    }

    charts.weight = new Chart(document.getElementById('weightChart'), {
      type: 'line',
      data: { labels, datasets: wDatasets },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        interaction: { mode: 'index', intersect: false },
        plugins: {
          legend: { position: 'top', labels: { usePointStyle: true, boxWidth: 8, color: '#334155', font: { size: 12, weight: '600' } } }
        },
        scales: wScales
      }
    });

    // 2. Separate Body Fat Chart
    if (chartMode === 'split') {
      if (charts.bodyFat) charts.bodyFat.destroy();
      charts.bodyFat = new Chart(document.getElementById('bodyFatChart'), {
        type: 'line',
        data: {
          labels,
          datasets: [{
            label: '體脂率 (%)',
            data: bodyFats,
            borderColor: '#4F46E5',
            backgroundColor: 'rgba(79, 70, 229, 0.12)',
            borderWidth: 2.8,
            pointRadius: 5,
            pointBackgroundColor: '#FFFFFF',
            pointBorderColor: '#4F46E5',
            pointBorderWidth: 2,
            tension: 0.25,
            spanGaps: true,
            fill: true
          }]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          interaction: { mode: 'index', intersect: false },
          plugins: { legend: { display: false } },
          scales: {
            x: { grid: { display: false }, ticks: { color: '#64748B' } },
            y: { grid: { color: '#E2E8F0' }, ticks: { color: '#4F46E5', callback: (v) => `${v}%` } }
          }
        }
      });
    }

    // 3. Calories & Cost Chart (only logged days)
    const loggedDates = Object.keys(state.days).sort().slice(-14);
    const ccLabels = loggedDates.map((d) => `${Number(d.slice(5, 7))}/${Number(d.slice(8, 10))}`);
    const cals = loggedDates.map((d) => calcDayTotals(state.days[d]).kcal);
    const costs = loggedDates.map((d) => calcDayTotals(state.days[d]).cost);

    if (charts.calCost) charts.calCost.destroy();
    charts.calCost = new Chart(document.getElementById('calCostChart'), {
      type: 'bar',
      data: {
        labels: ccLabels,
        datasets: [
          {
            label: '熱量 (kcal)',
            data: cals,
            backgroundColor: 'rgba(5, 150, 105, 0.72)',
            borderRadius: 6,
            yAxisID: 'y'
          },
          {
            label: '餐費 ($)',
            data: costs,
            type: 'line',
            borderColor: '#D97706',
            backgroundColor: '#D97706',
            borderWidth: 2.5,
            pointRadius: 4,
            tension: 0.2,
            yAxisID: 'y1'
          }
        ]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        interaction: { mode: 'index', intersect: false },
        plugins: {
          legend: { position: 'top', labels: { usePointStyle: true, boxWidth: 8, color: '#334155', font: { size: 12, weight: '600' } } }
        },
        scales: {
          x: { grid: { display: false } },
          y: { position: 'left', grid: { color: '#E2E8F0' }, ticks: { color: '#059669' } },
          y1: { position: 'right', grid: { drawOnChartArea: false }, ticks: { color: '#D97706', callback: (v) => `$${v}` } }
        }
      }
    });
  }

  // History Table + Cumulative Deficit
  const sortedAsc = Object.keys(state.days).sort();
  const weightForDay = {};
  let runningW = state.profile.startWeight;
  for (const d of sortedAsc) {
    const wVal = state.days[d]?.weight;
    if (wVal !== null && wVal !== undefined && wVal !== '' && !isNaN(Number(wVal))) {
      runningW = Number(wVal);
    }
    weightForDay[d] = runningW;
  }

  let totalDeficit = 0;
  let deficitDays = 0;
  const tbody = document.getElementById('historyTableBody');
  const sortedDesc = [...sortedAsc].reverse();
  tbody.innerHTML = sortedDesc.map((d) => {
    const rec = state.days[d];
    const t = calcDayTotals(rec);
    const exList = rec.exercises || [];
    const exMinTot = exList.length ? exList.reduce((s, x) => s + (Number(x.minutes) || 0), 0) : (Number(rec.exercise?.minutes) || 0);
    const exBaseLbl = SWEAT_LABELS[rec.exercise?.level || 'none']?.label || '未運動';
    const exLbl = exList.length >= 2
      ? `${exList.length}次 ${exMinTot}分`
      : (exBaseLbl !== '未運動' && exMinTot > 0 ? `${exBaseLbl} ${exMinTot}分` : exBaseLbl);
    let deficitHtml = '--';
    if (t.kcal > 0) {
      const { tdee } = calcBmrTdee(weightForDay[d]);
      const def = tdee + t.exKcal - t.kcal;
      totalDeficit += def;
      deficitDays++;
      if (def >= 0) {
        deficitHtml = `<span style="color:#059669;font-weight:700;">-${def}</span>`;
      } else {
        deficitHtml = `<span style="color:#DC2626;font-weight:700;">+${Math.abs(def)}</span>`;
      }
    }
    const wLogs = (rec.weighIns || []).filter((x) => x.weight !== null && x.weight !== '' && !isNaN(Number(x.weight)));
    let weightCell = '--';
    if (wLogs.length >= 2) {
      weightCell = `${Number(wLogs[0].weight).toFixed(1)} / ${Number(wLogs[wLogs.length - 1].weight).toFixed(1)}kg`;
    } else if (rec.weight !== null && rec.weight !== '') {
      weightCell = `${Number(rec.weight).toFixed(1)}kg`;
    }
    return `
      <tr data-jump-date="${d}">
        <td><strong>${formatShortDate(d)}</strong></td>
        <td>${weightCell}</td>
        <td>${rec.bodyFat !== null && rec.bodyFat !== '' ? `${Number(rec.bodyFat).toFixed(1)}%` : '--'}</td>
        <td>${rec.waistCm ? `${Number(rec.waistCm).toFixed(1)}cm` : '--'}</td>
        <td>${t.kcal || '--'}</td>
        <td>${deficitHtml}</td>
        <td>${t.protein ? `${t.protein}g` : '--'}</td>
        <td>${rec.waterCc ? `${rec.waterCc}cc` : '--'}</td>
        <td>${rec.bowelCount || 0}次</td>
        <td>${rec.sleep || '--'}</td>
        <td>${exLbl}</td>
        <td style="color:#B45309;font-weight:700;">$${t.cost}</td>
      </tr>
    `;
  }).join('');

  const fatBurnedKg = (Math.max(0, totalDeficit) / 7700).toFixed(2);
  const pillDef = document.getElementById('totalDeficitPill');
  if (pillDef) {
    pillDef.textContent = `累計赤字 ${Math.round(totalDeficit).toLocaleString()} kcal (≈${fatBurnedKg}kg)`;
  }

  // Smart Goal Date Prediction Card
  const predBadge = document.getElementById('predictBadge');
  const predHead = document.getElementById('predictHeadline');
  const predSub = document.getElementById('predictSubtext');
  if (predHead) {
    const p = state.profile;
    const remKg = latestW - p.targetWeight;
    const avgDef = deficitDays > 0 ? Math.round(totalDeficit / deficitDays) : 0;
    const weightEntries = sortedAsc
      .map((d) => ({ d, w: state.days[d]?.weight }))
      .filter((x) => x.w !== null && x.w !== undefined && x.w !== '' && !isNaN(Number(x.w)));

    if (remKg <= 0.05) {
      predBadge.textContent = '已達成目標';
      predHead.textContent = `恭喜達成 ${p.targetWeight.toFixed(1)} kg 目標！`;
      predSub.textContent = `累計赤字 ${Math.round(totalDeficit).toLocaleString()} kcal（日均 ${avgDef} kcal）。`;
    } else {
      // Combine actual weight velocity (if >=2 weight logs across >=2 days) and calorie-deficit burn rate
      let dailyLossRate = 0;
      let basisText = '';
      if (weightEntries.length >= 2) {
        const first = weightEntries[0];
        const last = weightEntries[weightEntries.length - 1];
        const span = Math.max(1, diffDays(first.d, last.d));
        const obsRate = (Number(first.w) - Number(last.w)) / span;
        const defRate = avgDef > 0 ? (avgDef / 7700) : 0;
        dailyLossRate = obsRate > 0 ? (defRate > 0 ? obsRate * 0.65 + defRate * 0.35 : obsRate) : defRate;
        basisText = `實測日均減重 ${obsRate.toFixed(2)} kg｜日均赤字 ${avgDef} kcal`;
      } else if (avgDef > 0) {
        // Pure fat burn rate + typical early-cut water adjustment factor
        dailyLossRate = avgDef / 7700;
        basisText = `依目前日均赤字 ${avgDef} kcal 估算純燃脂速率（每日再輸入體重將自動校準）`;
      }

      if (dailyLossRate > 0.02) {
        const estDays = Math.min(180, Math.ceil(remKg / dailyLossRate));
        const estDate = addDaysStr(toLocalDateStr(new Date()), estDays);
        const diffTarget = diffDays(estDate, p.targetDate);
        predBadge.textContent = diffTarget >= 0 ? `預計提前 ${diffTarget} 天` : `約再需 ${estDays} 天`;
        predHead.textContent = `預計 ${formatShortDate(estDate)} 達成 ${p.targetWeight.toFixed(1)} kg`;
        predSub.textContent = basisText;
      } else {
        predBadge.textContent = '累積數據中';
        predHead.textContent = `距 ${p.targetWeight.toFixed(1)} kg 還差 ${remKg.toFixed(1)} kg`;
        predSub.textContent = '連續記錄 2 天體重與飲食赤字後，將自動推估精準達標日期。';
      }
    }
  }

  // Weekly Comparison Card (Week 1: Day 1-7 vs Week 2: Day 8-15)
  const wcGrid = document.getElementById('weekCompareGrid');
  if (wcGrid) {
    const startD = state.profile.startDate;
    const midD = addDaysStr(startD, 7);
    const summarizePeriod = (title, fromD, toD) => {
      const pDays = sortedAsc.filter((d) => d >= fromD && d < toD);
      const ws = pDays.map((d) => state.days[d]?.weight).filter((v) => v !== null && v !== undefined && v !== '' && !isNaN(Number(v))).map(Number);
      const avgW = ws.length ? `${(ws.reduce((a, b) => a + b, 0) / ws.length).toFixed(1)} kg` : '--';
      let sumDef = 0, defCnt = 0, sumCost = 0, exCnt = 0;
      let latestWaist = null;
      for (const d of pDays) {
        const rec = state.days[d];
        const t = calcDayTotals(rec);
        sumCost += t.cost;
        if (rec.exercise?.level && rec.exercise.level !== 'none') exCnt++;
        if (rec.waistCm) latestWaist = Number(rec.waistCm);
        if (t.kcal > 0) {
          const { tdee } = calcBmrTdee(weightForDay[d]);
          sumDef += (tdee + t.exKcal - t.kcal);
          defCnt++;
        }
      }
      const avgDef = defCnt ? `${Math.round(sumDef / defCnt)} kcal` : '--';
      return `
        <div class="week-col">
          <div class="week-col-title">${title}</div>
          <div class="week-stat-line"><span>平均體重</span><strong>${avgW}</strong></div>
          <div class="week-stat-line"><span>日均赤字</span><strong>${avgDef}</strong></div>
          <div class="week-stat-line"><span>最新腰圍</span><strong>${latestWaist ? `${latestWaist.toFixed(1)} cm` : '--'}</strong></div>
          <div class="week-stat-line"><span>運動天數</span><strong>${exCnt} 天</strong></div>
          <div class="week-stat-line"><span>累計餐費</span><strong>$${Math.round(sumCost)}</strong></div>
        </div>
      `;
    };
    const endExcl = addDaysStr(state.profile.targetDate, 1);
    wcGrid.innerHTML =
      summarizePeriod(`第 1 週 (${startD.slice(5).replace('-', '/')} 起)`, startD, midD) +
      summarizePeriod(`第 2 週 (${midD.slice(5).replace('-', '/')} 起)`, midD, endExcl);
  }

  tbody.querySelectorAll('tr[data-jump-date]').forEach((tr) => {
    tr.addEventListener('click', () => {
      currentDate = tr.dataset.jumpDate;
      switchTab('today');
    });
  });
}

// ================= Render: Library & Cost =================
function renderLibrary() {
  const days = Object.values(state.days);
  let totalCost = 0;
  let costDays = 0;
  const itemSpend = {};

  for (const d of days) {
    const t = calcDayTotals(d);
    if (t.cost > 0) {
      totalCost += t.cost;
      costDays++;
    }
    for (const m of d.meals || []) {
      const k = m.name || '未命名';
      itemSpend[k] = (itemSpend[k] || 0) + (Number(m.cost) || 0);
    }
  }

  document.getElementById('budgetBadge').textContent = `日預算 $${state.profile.dailyBudget}`;
  document.getElementById('statTotalCost').textContent = `$${Math.round(totalCost).toLocaleString()}`;
  document.getElementById('statAvgCost').textContent = `$${costDays ? Math.round(totalCost / costDays) : 0}`;
  document.getElementById('statLoggedDays').textContent = `${costDays} 天`;

  const topItems = Object.entries(itemSpend).sort((a, b) => b[1] - a[1]).slice(0, 5);
  document.getElementById('topCostList').innerHTML = topItems.length
    ? `<div class="field-label" style="margin-bottom:6px;">主要餐費花費排行</div>` +
      topItems.map(([name, val]) => `
        <div style="display:flex;justify-content:space-between;padding:6px 0;border-bottom:1px solid #F1F5F9;font-size:13px;">
          <span>${escHtml(name)}</span>
          <strong class="num" style="color:#B45309;">$${Math.round(val)}</strong>
        </div>
      `).join('')
    : '';

  // Render Saved Combos in Library Tab
  const comboLib = document.getElementById('comboLibraryList');
  if (comboLib) {
    const combos = ensureCombos(state);
    comboLib.innerHTML = combos.map((c) => {
      const sumK = Math.round((c.items || []).reduce((s, x) => s + (Number(x.kcal) || 0), 0));
      const sumP = Math.round((c.items || []).reduce((s, x) => s + (Number(x.protein) || 0), 0));
      const sumC = Math.round((c.items || []).reduce((s, x) => s + (Number(x.cost) || 0), 0));
      return `
        <div class="combo-card">
          <div>
            <div class="preset-name">${escHtml(c.name)}</div>
            <div class="preset-sub num">${(c.items || []).length} 項｜${sumK} kcal｜蛋白 ${sumP}g｜$${sumC}</div>
          </div>
          <button class="del-btn" type="button" data-del-combo="${escHtml(c.id)}" aria-label="刪除此套餐">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"></path></svg>
          </button>
        </div>
      `;
    }).join('');
    comboLib.querySelectorAll('[data-del-combo]').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (!confirm('確定要刪除此常用套餐嗎？')) return;
        state.combos = ensureCombos(state).filter((x) => x.id !== btn.dataset.delCombo);
        saveState(true);
        renderLibrary();
        showToast('已刪除套餐');
      });
    });
  }

  const listEl = document.getElementById('presetLibraryList');
  ensureStorePresets(state);
  const kw = libSearchKw.trim().toLowerCase();
  const filteredLib = state.presets
    .filter((p) => {
      if (kw && !p.name.toLowerCase().includes(kw)) return false;
      if (!kw) {
        if (libStoreFilter === 'pinned' && !p.pinned) return false;
        if (libStoreFilter !== 'all' && libStoreFilter !== 'pinned' && (p.store || 'other') !== libStoreFilter) return false;
      }
      return true;
    })
    .sort((a, b) => Number(!!b.pinned) - Number(!!a.pinned));

  if (!filteredLib.length) {
    listEl.innerHTML = `<div class="helper-text" style="grid-column:1/-1;text-align:center;padding:18px 8px;">此通路分類暫無符合品項。</div>`;
  } else {
    listEl.innerHTML = filteredLib.map((p) => {
      const sm = STORE_META[p.store] || STORE_META.other;
      return `
        <div class="preset-card" role="button" tabindex="0" data-edit-preset="${escHtml(p.id)}">
          <div class="preset-card-top">
            <span class="store-badge ${sm.cls}">${sm.label}</span>
            <button class="star-btn ${p.pinned ? 'pinned' : ''}" type="button" data-pin-preset="${escHtml(p.id)}" aria-label="釘選常用">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="${p.pinned ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="2.2"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon></svg>
            </button>
          </div>
          <div class="preset-name">${escHtml(p.name)}</div>
          <div class="preset-sub num">${p.kcal} kcal｜蛋白 ${p.protein}g</div>
          <div class="preset-price num">$${p.cost}</div>
        </div>
      `;
    }).join('');
  }

  listEl.querySelectorAll('[data-pin-preset]').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const target = state.presets.find((x) => x.id === btn.dataset.pinPreset);
      if (!target) return;
      target.pinned = !target.pinned;
      saveState(true);
      renderLibrary();
      showToast(target.pinned ? `已釘選至常用：${target.name}` : `已取消釘選：${target.name}`);
    });
  });

  listEl.querySelectorAll('[data-edit-preset]').forEach((card) => {
    card.addEventListener('click', () => openPresetModal(card.dataset.editPreset));
  });
}

// ================= Render: Settings =================
function renderSettings() {
  const p = state.profile;
  document.getElementById('inputGistId').value = syncCfg.gistId || DEFAULT_GIST_ID;
  document.getElementById('inputGhToken').value = syncCfg.token || '';
  const gemKeyEl = document.getElementById('inputGeminiKey');
  const gemModEl = document.getElementById('selectGeminiModel');
  if (gemKeyEl) gemKeyEl.value = aiCfg.apiKey || '';
  if (gemModEl) gemModEl.value = aiCfg.model || 'gemini-2.5-flash';
  updateAiUiStatus();

  document.getElementById('profHeight').value = p.heightCm;
  document.getElementById('profAge').value = p.age;
  document.getElementById('profStartW').value = p.startWeight;
  document.getElementById('profTargetW').value = p.targetWeight;
  document.getElementById('profStartDate').value = p.startDate;
  document.getElementById('profTargetDate').value = p.targetDate;
  document.getElementById('profProtein').value = p.proteinTarget;
  document.getElementById('profWater').value = p.waterTarget;
  document.getElementById('profCalMin').value = p.calorieMin;
  const carbMaxEl = document.getElementById('profCarbMax');
  if (carbMaxEl) carbMaxEl.value = p.carbMax || 150;
  document.getElementById('profBudget').value = p.dailyBudget;
  const actSel = document.getElementById('profActivity');
  if (actSel) actSel.value = String(p.activityFactor || 1.35);
  updateSyncUiStatus();
}

// ================= Cloud Sync (GitHub Private Gist) =================
function updateSyncUiStatus(mode = null, customText = null) {
  const pill = document.getElementById('btnSyncPill');
  const pillText = document.getElementById('syncPillText');
  const tag = document.getElementById('syncStatusTag');
  pill.classList.remove('synced', 'syncing', 'error');

  if (mode === 'syncing') {
    pill.classList.add('syncing');
    pillText.textContent = '同步中...';
    if (tag) tag.textContent = '同步中...';
    return;
  }
  if (mode === 'error') {
    pill.classList.add('error');
    pillText.textContent = customText || '同步失敗';
    if (tag) tag.textContent = customText || '同步失敗';
    return;
  }
  if (syncCfg.token && syncCfg.gistId) {
    pill.classList.add('synced');
    const t = syncCfg.lastSync ? `已同步 ${syncCfg.lastSync}` : '雲端已連線';
    pillText.textContent = t;
    if (tag) tag.textContent = t;
  } else {
    pillText.textContent = '設定雲端同步';
    if (tag) tag.textContent = '本機模式（未綁定）';
  }
}

function toEpochMs(isoStr) {
  if (!isoStr) return 0;
  const ms = Date.parse(isoStr);
  return Number.isFinite(ms) ? ms : 0;
}

function isDayEmpty(day) {
  if (!day) return true;
  const hasWeight = day.weight !== null && day.weight !== undefined && day.weight !== '';
  const hasBf = day.bodyFat !== null && day.bodyFat !== undefined && day.bodyFat !== '';
  const hasWaist = day.waistCm !== null && day.waistCm !== undefined && day.waistCm !== '';
  const hasWeighIns = Array.isArray(day.weighIns) && day.weighIns.length > 0;
  const hasMeals = Array.isArray(day.meals) && day.meals.length > 0;
  const hasWater = (Number(day.waterCc) || 0) > 0;
  const hasBowel = (Number(day.bowelCount) || 0) > 0;
  const hasExList = Array.isArray(day.exercises) && day.exercises.length > 0;
  const hasEx = hasExList || (day.exercise && ((day.exercise.level && day.exercise.level !== 'none') || (Number(day.exercise.minutes) || 0) > 0 || !!(day.exercise.note || '').trim()));
  const hasNote = !!(day.note || '').trim();
  const hasSleep = !!day.sleep;
  const hasDeletes = (Array.isArray(day.deletedIds) && day.deletedIds.length > 0) || !!day.waterCleared || !!day.bowelCleared;
  return !(hasWeight || hasBf || hasWaist || hasWeighIns || hasMeals || hasWater || hasBowel || hasEx || hasNote || hasSleep || hasDeletes);
}

function normalizeDayForMerge(day) {
  const copy = JSON.parse(JSON.stringify(day));
  if (!copy.exercise) copy.exercise = { level: 'none', minutes: 0, note: '' };
  if (!Array.isArray(copy.exercises)) {
    copy.exercises = [];
    const oldEx = copy.exercise;
    if (oldEx && ((oldEx.level && oldEx.level !== 'none') || (Number(oldEx.minutes) || 0) > 0)) {
      copy.exercises.push({
        id: 'ex_legacy_' + (copy.date || ''),
        time: '12:00',
        period: 'afternoon',
        level: oldEx.level && oldEx.level !== 'none' ? oldEx.level : 'light',
        minutes: Number(oldEx.minutes) || 0,
        note: (oldEx.note || '').trim()
      });
    }
  }
  if (!Array.isArray(copy.meals)) copy.meals = [];
  if (!Array.isArray(copy.weighIns)) {
    copy.weighIns = [];
    if ((copy.weight !== null && copy.weight !== undefined && copy.weight !== '') ||
        (copy.bodyFat !== null && copy.bodyFat !== undefined && copy.bodyFat !== '')) {
      copy.weighIns.push({
        id: 'w_legacy_' + (copy.date || ''),
        time: '08:00',
        period: 'morning',
        weight: copy.weight !== null && copy.weight !== undefined && copy.weight !== '' ? Number(copy.weight) : null,
        bodyFat: copy.bodyFat !== null && copy.bodyFat !== undefined && copy.bodyFat !== '' ? Number(copy.bodyFat) : null
      });
    }
  }
  return copy;
}

function mergeDayRecords(lDay, rDay) {
  const lEmpty = isDayEmpty(lDay);
  const rEmpty = isDayEmpty(rDay);
  if (lEmpty && !rEmpty) return JSON.parse(JSON.stringify(rDay));
  if (rEmpty && !lEmpty) return JSON.parse(JSON.stringify(lDay));
  if (lEmpty && rEmpty) {
    return toEpochMs(rDay.updatedAt) >= toEpochMs(lDay.updatedAt)
      ? JSON.parse(JSON.stringify(rDay))
      : JSON.parse(JSON.stringify(lDay));
  }

  const lNorm = normalizeDayForMerge(lDay);
  const rNorm = normalizeDayForMerge(rDay);
  const rNewer = toEpochMs(rNorm.updatedAt) >= toEpochMs(lNorm.updatedAt);
  const newer = rNewer ? rNorm : lNorm;
  const older = rNewer ? lNorm : rNorm;

  const deletedSet = new Set([...(lNorm.deletedIds || []), ...(rNorm.deletedIds || [])]);
  const res = JSON.parse(JSON.stringify(newer));

  // Union meals by id (preserve cross-device additions, respect tombstones)
  const mealMap = new Map();
  for (const m of newer.meals) {
    if (m && m.id && !deletedSet.has(m.id)) mealMap.set(m.id, m);
  }
  for (const m of older.meals) {
    if (m && m.id && !deletedSet.has(m.id) && !mealMap.has(m.id)) {
      mealMap.set(m.id, m);
    }
  }
  res.meals = Array.from(mealMap.values());

  // Union weighIns by id (preserve cross-device weigh-ins, respect tombstones)
  const weighMap = new Map();
  for (const w of newer.weighIns) {
    if (w && w.id && !deletedSet.has(w.id)) weighMap.set(w.id, w);
  }
  for (const w of older.weighIns) {
    if (w && w.id && !deletedSet.has(w.id) && !weighMap.has(w.id)) {
      weighMap.set(w.id, w);
    }
  }
  res.weighIns = Array.from(weighMap.values());
  syncDayRepresentativeMetrics(res);

  // Preserve non-zero water / bowel unless explicitly cleared to 0
  if ((Number(res.waterCc) || 0) === 0 && !res.waterCleared && (Number(older.waterCc) || 0) > 0) {
    res.waterCc = older.waterCc;
  }
  if ((Number(res.bowelCount) || 0) === 0 && !res.bowelCleared && (Number(older.bowelCount) || 0) > 0) {
    res.bowelCount = older.bowelCount;
  }

  // Preserve scalar fields set on the other device when blank on the newer side
  if (!res.sleep && older.sleep) res.sleep = older.sleep;
  if ((res.waistCm === null || res.waistCm === undefined || res.waistCm === '') &&
      older.waistCm !== null && older.waistCm !== undefined && older.waistCm !== '') {
    res.waistCm = older.waistCm;
  }
  if (!(res.note || '').trim() && (older.note || '').trim()) {
    res.note = older.note;
  }
  // Union exercises by id (preserve cross-device morning/afternoon sessions, respect tombstones)
  const exMap = new Map();
  for (const ex of (newer.exercises || [])) {
    if (ex && ex.id && !deletedSet.has(ex.id)) exMap.set(ex.id, ex);
  }
  for (const ex of (older.exercises || [])) {
    if (ex && ex.id && !deletedSet.has(ex.id) && !exMap.has(ex.id)) {
      exMap.set(ex.id, ex);
    }
  }
  res.exercises = Array.from(exMap.values());
  syncDayRepresentativeExercise(res);

  if (deletedSet.size > 0) {
    res.deletedIds = Array.from(deletedSet);
  } else {
    delete res.deletedIds;
  }
  res.updatedAt = rNewer ? (rNorm.updatedAt || lNorm.updatedAt || '') : (lNorm.updatedAt || rNorm.updatedAt || '');
  return res;
}

function mergeStates(localSt, remoteSt) {
  if (!remoteSt || !remoteSt.days) return localSt;
  const merged = JSON.parse(JSON.stringify(localSt));

  // Merge profile, presets & combos by newer root epoch timestamp
  const remoteRootMs = toEpochMs(remoteSt.updatedAt);
  const localRootMs = toEpochMs(localSt.updatedAt);
  if (remoteRootMs > localRootMs) {
    if (remoteSt.profile) merged.profile = { ...merged.profile, ...remoteSt.profile };
    if (Array.isArray(remoteSt.presets) && remoteSt.presets.length) merged.presets = remoteSt.presets;
    if (Array.isArray(remoteSt.combos) && remoteSt.combos.length) merged.combos = remoteSt.combos;
  }
  ensureCombos(merged);
  ensureStorePresets(merged);

  // Smart non-destructive per-day merge (empty stubs never overwrite real records)
  merged.days = {};
  const allDates = new Set([...Object.keys(localSt.days || {}), ...Object.keys(remoteSt.days || {})]);
  for (const d of allDates) {
    const lDay = localSt.days?.[d];
    const rDay = remoteSt.days?.[d];
    let resolved = null;
    if (!lDay) {
      resolved = JSON.parse(JSON.stringify(rDay));
    } else if (!rDay) {
      if (isDayEmpty(lDay) && !lDay.updatedAt) continue; // skip untouched local blank stub
      resolved = JSON.parse(JSON.stringify(lDay));
    } else {
      resolved = mergeDayRecords(lDay, rDay);
    }
    if (resolved && !(isDayEmpty(resolved) && !resolved.updatedAt)) {
      merged.days[d] = resolved;
    }
  }
  merged.updatedAt = remoteRootMs >= localRootMs ? (remoteSt.updatedAt || localSt.updatedAt || '') : (localSt.updatedAt || remoteSt.updatedAt || '');
  return merged;
}

async function syncBidirectional(silent = false) {
  if (!syncCfg.token || !syncCfg.gistId) {
    if (!silent) {
      switchTab('settings');
      showToast('請先在「同步設定」貼上 GitHub 金鑰');
    }
    return;
  }
  if (isSyncing) return;
  isSyncing = true;
  lastAutoSyncMs = Date.now();
  updateSyncUiStatus('syncing');

  try {
    const headers = {
      Authorization: `token ${syncCfg.token.trim()}`,
      Accept: 'application/vnd.github+json'
    };

    // 1. Pull remote Gist (cache-busted so mobile browsers never read stale Gist response)
    const getRes = await fetch(`https://api.github.com/gists/${encodeURIComponent(syncCfg.gistId.trim())}?_t=${Date.now()}`, {
      headers,
      cache: 'no-store'
    });
    if (!getRes.ok) throw new Error(`HTTP ${getRes.status}`);
    const gist = await getRes.json();
    const remoteFile = gist.files?.[GIST_FILENAME];
    let remoteData = null;
    if (remoteFile && remoteFile.content) {
      try {
        remoteData = JSON.parse(remoteFile.content);
      } catch (e) {}
    }

    // 2. Smart non-destructive merge
    const merged = mergeStates(state, remoteData);
    state = merged;
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));

    // 3. Only PATCH remote Gist if merged content actually differs from remote
    const nextJson = JSON.stringify(state, null, 2);
    const remoteJson = remoteData ? JSON.stringify(remoteData, null, 2) : '';
    if (nextJson !== remoteJson) {
      state.updatedAt = new Date().toISOString();
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
      const patchRes = await fetch(`https://api.github.com/gists/${encodeURIComponent(syncCfg.gistId.trim())}`, {
        method: 'PATCH',
        headers: { ...headers, 'Content-Type': 'application/json' },
        body: JSON.stringify({
          files: {
            [GIST_FILENAME]: {
              content: JSON.stringify(state, null, 2)
            }
          }
        })
      });
      if (!patchRes.ok) throw new Error(`寫入失敗 HTTP ${patchRes.status}`);
    }

    syncCfg.lastSync = nowTimeHHMM();
    saveSyncCfg();
    updateSyncUiStatus('synced');
    renderActiveTab();
    if (!silent) showToast('雲端雙向同步完成！');
  } catch (err) {
    console.error('Sync error:', err);
    updateSyncUiStatus('error', '同步失敗');
    if (!silent) showToast(`雲端同步失敗：${err.message}`);
  } finally {
    isSyncing = false;
  }
}

async function forcePullFromCloud() {
  if (!syncCfg.token || !syncCfg.gistId) {
    showToast('請先填入 GitHub 同步金鑰');
    return;
  }
  if (isSyncing) return;
  isSyncing = true;
  updateSyncUiStatus('syncing');
  try {
    const getRes = await fetch(`https://api.github.com/gists/${encodeURIComponent(syncCfg.gistId.trim())}?_t=${Date.now()}`, {
      headers: {
        Authorization: `token ${syncCfg.token.trim()}`,
        Accept: 'application/vnd.github+json'
      },
      cache: 'no-store'
    });
    if (!getRes.ok) throw new Error(`HTTP ${getRes.status}`);
    const gist = await getRes.json();
    const remoteFile = gist.files?.[GIST_FILENAME];
    if (!remoteFile || !remoteFile.content) throw new Error('雲端檔案為空');
    const remoteData = JSON.parse(remoteFile.content);
    if (!remoteData || !remoteData.days) throw new Error('雲端資料格式錯誤');

    state = remoteData;
    ensureCombos(state);
    ensureStorePresets(state);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    syncCfg.lastSync = nowTimeHHMM();
    saveSyncCfg();
    updateSyncUiStatus('synced');
    renderActiveTab();
    showToast('已強制從雲端下載最新資料！');
  } catch (err) {
    console.error('Force pull error:', err);
    updateSyncUiStatus('error', '拉取失敗');
    showToast(`強制拉取失敗：${err.message}`);
  } finally {
    isSyncing = false;
  }
}

function scheduleCloudPush() {
  clearTimeout(syncTimer);
  syncTimer = setTimeout(() => syncBidirectional(true), 1600);
}

function checkPairingHash() {
  try {
    const hash = window.location.hash || '';
    if (hash.startsWith('#sync=')) {
      const payload = atob(decodeURIComponent(hash.slice(6)));
      const parts = payload.split('|');
      const gistId = (parts[0] || '').trim();
      const token = (parts[1] || '').trim();
      const gemKey = (parts[2] || '').trim();
      if (gistId && token) {
        syncCfg.gistId = gistId;
        syncCfg.token = token;
        saveSyncCfg();
        if (gemKey) {
          aiCfg.apiKey = gemKey;
          saveAiCfg();
          updateAiUiStatus();
        }
        history.replaceState(null, '', window.location.pathname + window.location.search);
        showToast(gemKey ? '手機配對成功（含 AI 金鑰）！正在自動同步...' : '手機配對成功！正在自動同步雲端資料...');
        setTimeout(() => syncBidirectional(false), 300);
      }
    }
  } catch (e) {}
}

// ================= Gemini AI Nutrition Estimator =================
function compressImageToBase64(file, maxDim = 1024, quality = 0.78) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('讀取照片失敗'));
    reader.onload = () => {
      const img = new Image();
      img.onerror = () => reject(new Error('照片格式無法解析'));
      img.onload = () => {
        let w = img.width;
        let h = img.height;
        if (w > maxDim || h > maxDim) {
          if (w >= h) {
            h = Math.round((h * maxDim) / w);
            w = maxDim;
          } else {
            w = Math.round((w * maxDim) / h);
            h = maxDim;
          }
        }
        const canvas = document.createElement('canvas');
        canvas.width = w;
        canvas.height = h;
        const ctx = canvas.getContext('2d');
        ctx.drawImage(img, 0, 0, w, h);
        const dataUrl = canvas.toDataURL('image/jpeg', quality);
        resolve(dataUrl.split(',')[1] || '');
      };
      img.src = reader.result;
    };
    reader.readAsDataURL(file);
  });
}

function clearAiMealPhoto() {
  pendingAiPhotoBase64 = '';
  const inp = document.getElementById('aiMealPhoto');
  const wrap = document.getElementById('aiPhotoPreviewWrap');
  const img = document.getElementById('aiPhotoPreviewImg');
  if (inp) inp.value = '';
  if (wrap) wrap.style.display = 'none';
  if (img) img.src = '';
}

async function callGeminiNutrition(promptText, imageBase64 = '') {
  const apiKey = (aiCfg.apiKey || '').trim();
  if (!apiKey) throw new Error('尚未設定 Gemini API Key');

  const systemPrompt = [
    '你是台灣專業減脂營養師。請根據使用者的文字描述及/或食物照片（或包裝營養標示照片），估算整份餐點的營養數據。',
    '規則：',
    '1. 若為包裝營養標示照片，請直接精準讀取標示數值（注意每一份量與本包裝含幾份）。',
    '2. 若為家常菜、便當或外食，依台灣食品營養成分資料庫標準做微保守合理估算（含烹調用油）。',
    '3. 僅回傳嚴格 JSON 物件，不要加任何多餘文字，欄位如下：',
    '{"name":"簡短清楚的繁體中文餐點名稱(25字內)","kcal":整數,"protein":數字(可到小數1位),"carbs":數字(可到小數1位),"fat":數字(可到小數1位),"cost":整數(若未提價錢填0),"tags":["protein","veg","fat","carb"中符合的項目],"note":"35字內繁體中文簡短估算依據"}'
  ].join('\n');

  const parts = [{ text: systemPrompt + '\n\n使用者輸入：' + (promptText || '請分析照片中的食物或營養標示') }];
  if (imageBase64) {
    parts.push({ inline_data: { mime_type: 'image/jpeg', data: imageBase64 } });
  }

  const primaryModel = aiCfg.model || 'gemini-2.5-flash';
  const fallbackModels = primaryModel === 'gemini-2.5-flash'
    ? ['gemini-2.5-flash', 'gemini-2.5-flash-lite', 'gemini-2.0-flash']
    : [primaryModel, 'gemini-2.5-flash', 'gemini-2.0-flash'];

  let lastErr = null;
  for (const model of fallbackModels) {
    const url = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent?key=${encodeURIComponent(apiKey)}`;
    const res = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        contents: [{ parts }],
        generationConfig: {
          temperature: 0.2,
          responseMimeType: 'application/json'
        }
      })
    });
    if (!res.ok) {
      let errMsg = `HTTP ${res.status}`;
      try {
        const errJson = await res.json();
        if (errJson?.error?.message) errMsg = errJson.error.message;
      } catch (e) {}
      lastErr = new Error(errMsg);
      if (res.status === 404 || res.status === 429) continue;
      throw lastErr;
    }
    const json = await res.json();
    const rawText = json?.candidates?.[0]?.content?.parts?.[0]?.text || '';
    const cleaned = rawText.replace(/^```json\s*/i, '').replace(/```\s*$/i, '').trim();
    const parsed = JSON.parse(cleaned);
    return {
      name: String(parsed.name || promptText || 'AI 估算餐點').slice(0, 40),
      kcal: Math.max(0, Math.round(Number(parsed.kcal) || 0)),
      protein: Math.max(0, Math.round((Number(parsed.protein) || 0) * 10) / 10),
      carbs: Math.max(0, Math.round((Number(parsed.carbs) || 0) * 10) / 10),
      fat: Math.max(0, Math.round((Number(parsed.fat) || 0) * 10) / 10),
      cost: Math.max(0, Math.round(Number(parsed.cost) || 0)),
      tags: Array.isArray(parsed.tags) ? parsed.tags.filter((t) => ['protein', 'veg', 'fat', 'carb'].includes(t)) : [],
      note: String(parsed.note || '')
    };
  }
  throw lastErr || new Error('AI 估算連線失敗');
}

async function runAiMealEstimate() {
  const apiKey = (aiCfg.apiKey || '').trim();
  if (!apiKey) {
    showToast('請先到「同步與設定」貼上免費的 Gemini API Key');
    closeMealModal();
    switchTab('settings');
    setTimeout(() => document.getElementById('inputGeminiKey')?.focus(), 150);
    return;
  }
  const promptEl = document.getElementById('aiMealPrompt');
  const promptText = (promptEl?.value || '').trim();
  if (!promptText && !pendingAiPhotoBase64) {
    showToast('請輸入吃了什麼，或拍一張食物／營養標示照片');
    promptEl?.focus();
    return;
  }

  const btn = document.getElementById('btnAiEstimate');
  const noteBox = document.getElementById('aiEstimateNote');
  const origText = btn.textContent;
  btn.disabled = true;
  btn.textContent = '🤖 AI 估算中...';
  if (noteBox) {
    noteBox.style.display = 'block';
    noteBox.textContent = '正在分析餐點熱量與三大營養素，請稍候...';
  }

  try {
    const est = await callGeminiNutrition(promptText, pendingAiPhotoBase64);
    document.getElementById('customMealName').value = est.name;
    document.getElementById('customMealKcal').value = est.kcal;
    document.getElementById('customMealP').value = est.protein;
    document.getElementById('customMealC').value = est.carbs;
    document.getElementById('customMealF').value = est.fat;
    if (est.cost > 0) document.getElementById('customMealCost').value = est.cost;

    const tagSet = new Set(est.tags);
    document.querySelectorAll('#customTagGroup .chip-btn').forEach((b) => {
      b.classList.toggle('active', tagSet.has(b.dataset.tag));
    });

    if (noteBox) {
      noteBox.style.display = 'block';
      noteBox.textContent = `🤖 估算完成：${est.note || '已自動填入下方欄位，確認無誤後按「加入今日紀錄」即可！'}`;
    }
    showToast('✨ AI 估算完成！請確認後點「加入今日紀錄」');
  } catch (err) {
    console.error('AI estimate error:', err);
    if (noteBox) {
      noteBox.style.display = 'block';
      noteBox.textContent = `⚠️ 估算失敗：${err.message}`;
    }
    showToast(`AI 估算失敗：${err.message}`);
  } finally {
    btn.disabled = false;
    btn.textContent = origText;
  }
}

// ================= Modals =================
function renderQuickCombos() {
  const wrap = document.getElementById('quickCombosWrap');
  const grid = document.getElementById('quickCombosGrid');
  if (!wrap || !grid) return;
  const combos = ensureCombos(state);
  if (!combos.length) {
    wrap.style.display = 'none';
    return;
  }
  wrap.style.display = 'block';
  grid.innerHTML = combos.map((c) => {
    const sumK = Math.round((c.items || []).reduce((s, x) => s + (Number(x.kcal) || 0), 0));
    const sumP = Math.round((c.items || []).reduce((s, x) => s + (Number(x.protein) || 0), 0));
    const sumC = Math.round((c.items || []).reduce((s, x) => s + (Number(x.cost) || 0), 0));
    return `
      <button class="combo-card" type="button" data-apply-combo="${escHtml(c.id)}">
        <div>
          <div class="preset-name">⚡ ${escHtml(c.name)}</div>
          <div class="preset-sub num">${(c.items || []).length} 項｜${sumK} kcal｜蛋白 ${sumP}g</div>
        </div>
        <span class="preset-price num">$${sumC}</span>
      </button>
    `;
  }).join('');

  grid.querySelectorAll('[data-apply-combo]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const combo = ensureCombos(state).find((x) => x.id === btn.dataset.applyCombo);
      if (!combo) return;
      const day = ensureDay(currentDate);
      const mealType = document.getElementById('mealTypeSelect').value || combo.mealType || 'snack';
      const time = document.getElementById('mealTimeInput').value || nowTimeHHMM();
      let addedWater = 0;
      (combo.items || []).forEach((it, idx) => {
        day.meals.push({
          id: `m_${Date.now()}_${idx}_${Math.random().toString(36).slice(2, 5)}`,
          mealType,
          time,
          name: it.name,
          kcal: Number(it.kcal) || 0,
          protein: Number(it.protein) || 0,
          carbs: Number(it.carbs) || 0,
          fat: Number(it.fat) || 0,
          cost: Number(it.cost) || 0,
          tags: [...(it.tags || [])]
        });
        if (it.name && it.name.includes('1500cc')) {
          addedWater += 1500;
        }
      });
      if (addedWater > 0) {
        day.waterCc = (Number(day.waterCc) || 0) + addedWater;
      }
      saveState(true);
      renderToday();
      closeMealModal();
      showToast(`已一鍵帶入套餐：${combo.name}（${(combo.items || []).length} 項）`);
    });
  });
}

function renderQuickPresetGrid() {
  const grid = document.getElementById('quickPresetGrid');
  if (!grid) return;
  ensureStorePresets(state);
  const kw = quickSearchKw.trim().toLowerCase();
  const filtered = state.presets
    .filter((p) => {
      if (kw) {
        // 搜尋時跨通路搜尋，確保不漏找任何好物
        if (!p.name.toLowerCase().includes(kw)) return false;
      } else {
        if (quickStoreFilter === 'pinned' && !p.pinned) return false;
        if (quickStoreFilter !== 'all' && quickStoreFilter !== 'pinned' && (p.store || 'other') !== quickStoreFilter) return false;
      }
      if (quickFilterTag !== 'all') {
        const tags = p.tags || [];
        if (quickFilterTag === 'veg') {
          if (!tags.includes('veg') && !tags.includes('fiber')) return false;
        } else if (!tags.includes(quickFilterTag)) {
          return false;
        }
      }
      return true;
    })
    .sort((a, b) => Number(!!b.pinned) - Number(!!a.pinned));

  if (!filtered.length) {
    grid.innerHTML = `<div class="helper-text" style="grid-column:1/-1;text-align:center;padding:18px 8px;">此通路／分類下無符合品項，可點「全部」或改用「手動輸入餐點」。</div>`;
    return;
  }

  const mult = quickPortionMult || 1;
  grid.innerHTML = filtered.map((p) => {
    const sKcal = Math.round((Number(p.kcal) || 0) * mult);
    const sProt = Math.round((Number(p.protein) || 0) * mult * 10) / 10;
    const sCost = Math.round((Number(p.cost) || 0) * mult);
    const sm = STORE_META[p.store] || STORE_META.other;
    return `
      <button class="preset-card" type="button" data-quick-id="${escHtml(p.id)}">
        <div class="preset-card-top">
          <span class="store-badge ${sm.cls}">${sm.label}</span>
          ${p.pinned ? '<span style="color:#F59E0B;font-size:12px;">★</span>' : ''}
        </div>
        <div class="preset-name">${escHtml(p.name)}${mult !== 1 ? ` <span style="color:var(--primary);">×${mult}</span>` : ''}</div>
        <div class="preset-sub num">${sKcal} kcal｜蛋白 ${sProt}g</div>
        <div class="preset-price num">$${sCost}</div>
      </button>
    `;
  }).join('');

  grid.querySelectorAll('[data-quick-id]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const preset = state.presets.find((x) => x.id === btn.dataset.quickId);
      if (!preset) return;
      const day = ensureDay(currentDate);
      const mealType = document.getElementById('mealTypeSelect').value;
      const time = document.getElementById('mealTimeInput').value || nowTimeHHMM();
      const mult = quickPortionMult || 1;
      const finalName = mult !== 1 ? `${preset.name} ×${mult}` : preset.name;
      day.meals.push({
        id: 'm_' + Date.now() + '_' + Math.random().toString(36).slice(2, 6),
        mealType,
        time,
        name: finalName,
        kcal: Math.round((Number(preset.kcal) || 0) * mult),
        protein: Math.round((Number(preset.protein) || 0) * mult * 10) / 10,
        carbs: Math.round((Number(preset.carbs) || 0) * mult * 10) / 10,
        fat: Math.round((Number(preset.fat) || 0) * mult * 10) / 10,
        cost: Math.round((Number(preset.cost) || 0) * mult),
        tags: [...(preset.tags || [])]
      });
      if (preset.name.includes('1500cc')) {
        day.waterCc = (Number(day.waterCc) || 0) + Math.round(1500 * mult);
      }
      saveState(true);
      renderToday();
      closeMealModal();
      showToast(`已加入：${finalName}`);
    });
  });
}

function setMealModalTab(mode) {
  document.querySelectorAll('#mealModalTabs button').forEach((b) => {
    b.classList.toggle('active', b.dataset.mode === mode);
  });
  const isQuick = mode === 'quick';
  document.getElementById('mealQuickPane').style.display = isQuick ? 'block' : 'none';
  document.getElementById('mealCustomPane').style.display = isQuick ? 'none' : 'block';
}

function openMealModal(editMealId = null) {
  const modal = document.getElementById('mealModal');
  const day = ensureDay(currentDate);
  const existing = typeof editMealId === 'string' && editMealId ? day.meals.find((m) => m.id === editMealId) : null;

  document.getElementById('editMealId').value = existing ? existing.id : '';
  document.getElementById('mealModalTitle').textContent = existing ? '編輯已記錄餐點' : '新增飲食紀錄';
  document.getElementById('btnSubmitCustomMeal').textContent = existing ? '儲存修改' : '加入今日紀錄';
  document.getElementById('mealModalTabs').style.display = existing ? 'none' : 'inline-flex';

  if (existing) {
    document.getElementById('mealTypeSelect').value = existing.mealType || 'snack';
    document.getElementById('mealTimeInput').value = existing.time || nowTimeHHMM();
    document.getElementById('customMealName').value = existing.name || '';
    document.getElementById('customMealKcal').value = existing.kcal ?? '';
    document.getElementById('customMealCost').value = existing.cost ?? '';
    document.getElementById('customMealP').value = existing.protein ?? '';
    document.getElementById('customMealC').value = existing.carbs ?? '';
    document.getElementById('customMealF').value = existing.fat ?? '';
    const tags = new Set(existing.tags || []);
    document.querySelectorAll('#customTagGroup .chip-btn').forEach((b) => {
      b.classList.toggle('active', tags.has(b.dataset.tag));
    });
    document.getElementById('chkSaveAsPreset').checked = false;
    const aiBox = document.getElementById('aiEstimatorBox');
    if (aiBox) aiBox.style.display = 'none';
    setMealModalTab('custom');
  } else {
    const aiBox = document.getElementById('aiEstimatorBox');
    if (aiBox) aiBox.style.display = 'block';
    const aiPrompt = document.getElementById('aiMealPrompt');
    if (aiPrompt) aiPrompt.value = '';
    const aiNote = document.getElementById('aiEstimateNote');
    if (aiNote) {
      aiNote.style.display = 'none';
      aiNote.textContent = '';
    }
    clearAiMealPhoto();
    updateAiUiStatus();
    const h = new Date().getHours();
    const autoType = h < 10 ? 'breakfast' : (h < 15 ? 'lunch' : (h < 21 ? 'dinner' : 'snack'));
    document.getElementById('mealTypeSelect').value = autoType;
    document.getElementById('mealTimeInput').value = nowTimeHHMM();
    ['customMealName', 'customMealKcal', 'customMealCost', 'customMealP', 'customMealC', 'customMealF'].forEach((id) => {
      document.getElementById(id).value = '';
    });
    document.querySelectorAll('#customTagGroup .chip-btn').forEach((b) => b.classList.remove('active'));
    document.getElementById('chkSaveAsPreset').checked = false;

    quickPortionMult = 1;
    quickFilterTag = 'all';
    quickStoreFilter = 'pinned';
    quickSearchKw = '';
    const searchInp = document.getElementById('quickSearchInput');
    if (searchInp) searchInp.value = '';
    document.querySelectorAll('#portionSwitch button').forEach((b) => b.classList.toggle('active', b.dataset.mult === '1'));
    document.querySelectorAll('#quickStoreTabs .store-tab').forEach((b) => b.classList.toggle('active', b.dataset.store === 'pinned'));
    document.querySelectorAll('#quickFilterPills .chip-btn').forEach((b) => b.classList.toggle('active', b.dataset.filter === 'all'));

    setMealModalTab('quick');
    renderQuickCombos();
    renderQuickPresetGrid();
  }

  modal.classList.add('open');
}

function copyYesterdayMeals() {
  const prevDate = addDaysStr(currentDate, -1);
  const prevDay = state.days[prevDate];
  if (!prevDay || !prevDay.meals || prevDay.meals.length === 0) {
    showToast(`昨日 (${formatShortDate(prevDate)}) 尚未記錄餐點`);
    return;
  }
  const day = ensureDay(currentDate);
  if (day.meals.length > 0) {
    if (!confirm(`今天已有 ${day.meals.length} 筆餐點，確定要再追加昨日的 ${prevDay.meals.length} 筆餐點嗎？`)) return;
  }
  const copied = prevDay.meals.map((m, idx) => ({
    ...m,
    id: `m_${Date.now()}_${idx}_${Math.random().toString(36).slice(2, 5)}`,
    tags: [...(m.tags || [])]
  }));
  day.meals.push(...copied);
  saveState(true);
  renderToday();
  showToast(`已複製昨日 ${copied.length} 筆餐點（可點擊微調）`);
}

function closeMealModal() {
  document.getElementById('mealModal').classList.remove('open');
}

function openPresetModal(presetId = null) {
  const modal = document.getElementById('presetModal');
  const existing = presetId ? state.presets.find((x) => x.id === presetId) : null;
  document.getElementById('presetModalTitle').textContent = existing ? '編輯常用餐點' : '新增常用餐點';
  document.getElementById('editPresetId').value = existing ? existing.id : '';
  document.getElementById('pName').value = existing ? existing.name : '';
  const pStoreEl = document.getElementById('pStore');
  if (pStoreEl) pStoreEl.value = existing ? (existing.store || 'other') : 'px';
  const pPinEl = document.getElementById('pPinned');
  if (pPinEl) pPinEl.checked = existing ? !!existing.pinned : true;
  document.getElementById('pKcal').value = existing ? existing.kcal : '';
  document.getElementById('pCost').value = existing ? existing.cost : '';
  document.getElementById('pP').value = existing ? existing.protein : '';
  document.getElementById('pC').value = existing ? existing.carbs : '';
  document.getElementById('pF').value = existing ? existing.fat : '';
  document.getElementById('btnDeletePreset').style.display = existing ? 'inline-flex' : 'none';

  const tags = new Set(existing?.tags || []);
  document.querySelectorAll('#presetTagGroup .chip-btn').forEach((b) => {
    b.classList.toggle('active', tags.has(b.dataset.tag));
  });
  modal.classList.add('open');
}

function closePresetModal() {
  document.getElementById('presetModal').classList.remove('open');
}

// ================= 14-Day Achievement PNG Card Generator =================
let lastShareCardDataUrl = '';
let lastShareCardBlob = null;

function roundRectPath(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

function generateShareCardCanvas() {
  const W = 1080, H = 1350;
  const canvas = document.createElement('canvas');
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext('2d');
  const p = state.profile;
  const { latestW, latestBf } = getLatestWeightInfo();

  // Compute summary metrics
  const sortedAsc = Object.keys(state.days).sort();
  let runningW = p.startWeight;
  let totalDeficit = 0, totalCost = 0, costDays = 0;
  for (const d of sortedAsc) {
    const rec = state.days[d];
    if (rec.weight !== null && rec.weight !== undefined && rec.weight !== '' && !isNaN(Number(rec.weight))) {
      runningW = Number(rec.weight);
    }
    const t = calcDayTotals(rec);
    if (t.cost > 0) { totalCost += t.cost; costDays++; }
    if (t.kcal > 0) {
      const { tdee } = calcBmrTdee(runningW);
      totalDeficit += (tdee + t.exKcal - t.kcal);
    }
  }
  const fatBurnedKg = (Math.max(0, totalDeficit) / 7700).toFixed(2);
  const deltaW = latestW - p.startWeight;
  const totalGoal = Math.max(0.1, p.startWeight - p.targetWeight);
  const progressPct = Math.min(100, Math.max(5, Math.round((Math.max(0, p.startWeight - latestW) / totalGoal) * 100)));

  // Build challenge days (up to 14/15 days)
  const challengeDates = [];
  let cCur = p.startDate;
  for (let i = 0; i < 15 && cCur <= p.targetDate; i++) {
    challengeDates.push(cCur);
    cCur = addDaysStr(cCur, 1);
  }
  const todayIso = toLocalDateStr(new Date());
  let streak = 0;
  for (const d of challengeDates.filter((x) => x <= todayIso).reverse()) {
    const rec = state.days[d];
    const st = getDayStamps(rec);
    if (st.count >= 2 || (rec && ((rec.meals || []).length > 0 || rec.weight !== null))) streak++;
    else break;
  }

  // 1. Background
  ctx.fillStyle = '#F4FBF8';
  ctx.fillRect(0, 0, W, H);

  // 2. Top Emerald Hero Banner
  const grad = ctx.createLinearGradient(50, 48, W - 50, 390);
  grad.addColorStop(0, '#059669');
  grad.addColorStop(1, '#0D9488');
  roundRectPath(ctx, 50, 48, W - 100, 355, 34);
  ctx.fillStyle = grad;
  ctx.fill();

  ctx.fillStyle = 'rgba(255,255,255,0.88)';
  ctx.font = '700 28px "Noto Sans TC", "Inter", sans-serif';
  ctx.fillText('FitLog 14｜14 天輕盈減脂成果戰報', 94, 114);

  ctx.fillStyle = 'rgba(255,255,255,0.22)';
  roundRectPath(ctx, W - 310, 76, 220, 48, 24);
  ctx.fill();
  ctx.fillStyle = '#FFFFFF';
  ctx.font = '700 24px "Inter", "Noto Sans TC", sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText(`${p.startDate.slice(5).replace('-', '/')} ➔ ${p.targetDate.slice(5).replace('-', '/')}`, W - 200, 108);
  ctx.textAlign = 'left';

  // Hero weight transformation
  ctx.fillStyle = 'rgba(255,255,255,0.85)';
  ctx.font = '600 24px "Noto Sans TC", sans-serif';
  ctx.fillText(`起始 ${p.startWeight.toFixed(1)} kg   ➔   目標 ${p.targetWeight.toFixed(1)} kg`, 94, 178);

  ctx.fillStyle = '#FFFFFF';
  ctx.font = '800 94px "Inter", "Noto Sans TC", sans-serif';
  ctx.fillText(`${latestW.toFixed(1)}`, 94, 286);
  const wNumWidth = ctx.measureText(`${latestW.toFixed(1)}`).width;
  ctx.font = '700 34px "Inter", sans-serif';
  ctx.fillText('kg', 94 + wNumWidth + 12, 282);

  // Delta pill
  const deltaText = deltaW <= -0.05 ? `已減 ${deltaW.toFixed(1)} kg` : `距目標 ${Math.max(0, latestW - p.targetWeight).toFixed(1)} kg`;
  ctx.fillStyle = '#FFFFFF';
  roundRectPath(ctx, W - 330, 212, 240, 62, 31);
  ctx.fill();
  ctx.fillStyle = '#059669';
  ctx.font = '800 28px "Noto Sans TC", "Inter", sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText(deltaText, W - 210, 253);
  ctx.textAlign = 'left';

  // Progress bar
  roundRectPath(ctx, 94, 326, W - 188, 22, 11);
  ctx.fillStyle = 'rgba(255,255,255,0.26)';
  ctx.fill();
  roundRectPath(ctx, 94, 326, Math.max(24, ((W - 188) * progressPct) / 100), 22, 11);
  ctx.fillStyle = '#FFFFFF';
  ctx.fill();

  ctx.fillStyle = 'rgba(255,255,255,0.92)';
  ctx.font = '600 22px "Noto Sans TC", sans-serif';
  ctx.fillText(`目標進度 ${progressPct}%${latestBf !== null ? `  ｜  最新體脂 ${latestBf.toFixed(1)}%` : ''}`, 94, 382);

  // 3. 4 KPI Cards (2x2 Grid)
  const kpis = [
    { label: '累計熱量赤字', val: `${Math.round(totalDeficit).toLocaleString()} kcal`, sub: '每日消耗 − 攝取', color: '#059669' },
    { label: '預估實燒純脂', val: `${fatBurnedKg} kg`, sub: '每 7,700 kcal ≈ 1 kg', color: '#0891B2' },
    { label: '連續打卡天數', val: `${streak} 天`, sub: `已追蹤 ${sortedAsc.length} 天紀錄`, color: '#4F46E5' },
    { label: '減脂期總餐費', val: `$${Math.round(totalCost).toLocaleString()}`, sub: `日均 $${costDays ? Math.round(totalCost / costDays) : 0} 元`, color: '#D97706' }
  ];

  kpis.forEach((k, i) => {
    const col = i % 2;
    const row = Math.floor(i / 2);
    const x = 50 + col * 500;
    const y = 432 + row * 172;
    roundRectPath(ctx, x, y, 480, 152, 24);
    ctx.fillStyle = '#FFFFFF';
    ctx.fill();
    ctx.strokeStyle = '#D6ECE2';
    ctx.lineWidth = 2;
    ctx.stroke();

    ctx.fillStyle = '#64748B';
    ctx.font = '700 24px "Noto Sans TC", sans-serif';
    ctx.fillText(k.label, x + 32, y + 48);

    ctx.fillStyle = k.color;
    ctx.font = '800 44px "Inter", "Noto Sans TC", sans-serif';
    ctx.fillText(k.val, x + 32, y + 104);

    ctx.fillStyle = '#94A3B8';
    ctx.font = '500 20px "Noto Sans TC", sans-serif';
    ctx.fillText(k.sub, x + 32, y + 136);
  });

  // 4. Mini Weight Sparkline Card
  const cx = 50, cy = 796, cw = W - 100, ch = 260;
  roundRectPath(ctx, cx, cy, cw, ch, 26);
  ctx.fillStyle = '#FFFFFF';
  ctx.fill();
  ctx.strokeStyle = '#D6ECE2';
  ctx.lineWidth = 2;
  ctx.stroke();

  ctx.fillStyle = '#0F172A';
  ctx.font = '700 26px "Noto Sans TC", sans-serif';
  ctx.fillText('體重走勢 vs 理想配速線', cx + 32, cy + 48);

  const gx = cx + 48, gy = cy + 74, gw = cw - 96, gh = 140;
  const minW = Math.min(p.targetWeight, latestW) - 0.8;
  const maxW = Math.max(p.startWeight, latestW) + 0.8;
  const mapX = (idx) => gx + (challengeDates.length > 1 ? (idx / (challengeDates.length - 1)) * gw : 0);
  const mapY = (val) => gy + gh - ((val - minW) / Math.max(0.5, maxW - minW)) * gh;

  // Ideal dashed line
  ctx.save();
  ctx.setLineDash([10, 8]);
  ctx.strokeStyle = '#94A3B8';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(mapX(0), mapY(p.startWeight));
  ctx.lineTo(mapX(challengeDates.length - 1), mapY(p.targetWeight));
  ctx.stroke();
  ctx.restore();

  // Actual emerald line
  const pts = [];
  challengeDates.forEach((d, idx) => {
    const wv = state.days[d]?.weight;
    if (wv !== null && wv !== undefined && wv !== '' && !isNaN(Number(wv))) {
      pts.push({ x: mapX(idx), y: mapY(Number(wv)), val: Number(wv) });
    }
  });
  if (pts.length >= 2) {
    ctx.strokeStyle = '#059669';
    ctx.lineWidth = 6;
    ctx.lineJoin = 'round';
    ctx.beginPath();
    pts.forEach((pt, idx) => (idx === 0 ? ctx.moveTo(pt.x, pt.y) : ctx.lineTo(pt.x, pt.y)));
    ctx.stroke();
  }
  pts.forEach((pt) => {
    ctx.beginPath();
    ctx.arc(pt.x, pt.y, 9, 0, Math.PI * 2);
    ctx.fillStyle = '#FFFFFF';
    ctx.fill();
    ctx.lineWidth = 4;
    ctx.strokeStyle = '#059669';
    ctx.stroke();
  });

  ctx.fillStyle = '#64748B';
  ctx.font = '600 20px "Inter", sans-serif';
  ctx.fillText(`${p.startDate.slice(5).replace('-', '/')} (${p.startWeight}kg)`, gx, cy + ch - 18);
  ctx.textAlign = 'right';
  ctx.fillText(`${p.targetDate.slice(5).replace('-', '/')} (${p.targetWeight}kg)`, gx + gw, cy + ch - 18);
  ctx.textAlign = 'left';

  // 5. 14-Day Challenge Wall Card
  const wx = 50, wy = 1076, ww = W - 100, wh = 200;
  roundRectPath(ctx, wx, wy, ww, wh, 26);
  ctx.fillStyle = '#FFFFFF';
  ctx.fill();
  ctx.strokeStyle = '#D6ECE2';
  ctx.lineWidth = 2;
  ctx.stroke();

  ctx.fillStyle = '#0F172A';
  ctx.font = '700 24px "Noto Sans TC", sans-serif';
  ctx.fillText('14 天打卡熱力紀錄', wx + 32, wy + 44);

  const cellW = 114, cellH = 54, gapX = 16, gapY = 14;
  challengeDates.slice(0, 14).forEach((d, idx) => {
    const col = idx % 7;
    const row = Math.floor(idx / 7);
    const bx = wx + 32 + col * (cellW + gapX);
    const by = wy + 64 + row * (cellH + gapY);
    const st = getDayStamps(state.days[d]);
    roundRectPath(ctx, bx, by, cellW, cellH, 12);
    ctx.fillStyle = st.count === 4 ? '#059669' : (st.count >= 2 ? '#A7F3D0' : (st.count === 1 ? '#ECFDF5' : '#F1F5F9'));
    ctx.fill();

    ctx.fillStyle = st.count === 4 ? '#FFFFFF' : '#334155';
    ctx.font = '700 20px "Inter", sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(`${Number(d.slice(5, 7))}/${Number(d.slice(8, 10))}`, bx + cellW / 2, by + 35);
    ctx.textAlign = 'left';
  });

  // Footer
  ctx.fillStyle = '#94A3B8';
  ctx.font = '600 20px "Inter", "Noto Sans TC", sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText(`FitLog 14 • 個人減脂與飲食雲端戰報 • ${toLocalDateStr(new Date())}`, W / 2, H - 28);
  ctx.textAlign = 'left';

  return canvas;
}

function openShareCardModal() {
  try {
    const canvas = generateShareCardCanvas();
    lastShareCardDataUrl = canvas.toDataURL('image/png');
    canvas.toBlob((blob) => { lastShareCardBlob = blob; }, 'image/png');
    document.getElementById('shareCardPreview').src = lastShareCardDataUrl;
    document.getElementById('shareCardModal').classList.add('open');
  } catch (err) {
    showToast(`產生圖卡失敗：${err.message}`);
  }
}

function closeShareCardModal() {
  document.getElementById('shareCardModal').classList.remove('open');
}

// ================= Export & Copy Report =================
function copyTodayReport() {
  const day = ensureDay(currentDate);
  const t = calcDayTotals(day);
  const p = state.profile;
  const exList = day.exercises || [];
  const exSummary = exList.length
    ? exList.map((x) => `${x.time || ''} ${SWEAT_LABELS[x.level]?.label || '運動'}${x.minutes}分${x.note ? `(${x.note})` : ''}`.trim()).join(' / ')
    : (SWEAT_LABELS[day.exercise?.level || 'none']?.label || '未運動');
  const mealLines = (day.meals || []).map((m) => `• [${MEAL_LABELS[m.mealType] || ''} ${m.time || ''}] ${m.name}（${m.kcal} kcal / 蛋白${m.protein}g / $${m.cost}）`).join('\n');

  const report = [
    `【FitLog 14 減脂戰報｜${currentDate}】`,
    `體重：${day.weight ?? '--'} kg（目標 ${p.targetWeight} kg）｜體脂：${day.bodyFat ?? '--'}%`,
    `總熱量：${t.kcal} kcal｜蛋白質：${t.protein}/${p.proteinTarget}g｜碳水：${t.carbs}g｜脂肪：${t.fat}g`,
    `飲水：${day.waterCc || 0}/${p.waterTarget} cc｜排便：${day.bowelCount || 0} 次｜運動：${exSummary}`,
    `今日餐費：NT$ ${t.cost}`,
    '--- 餐點明細 ---',
    mealLines || '（尚未記錄）'
  ].join('\n');

  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(report).then(() => showToast('已複製今日完整戰報！'));
  } else {
    const ta = document.createElement('textarea');
    ta.value = report;
    document.body.appendChild(ta);
    ta.select();
    document.execCommand('copy');
    document.body.removeChild(ta);
    showToast('已複製今日完整戰報！');
  }
}

function exportCsv() {
  const rows = [['日期', '體重(kg)', '體脂(%)', '腰圍(cm)', '熱量(kcal)', '預估赤字(kcal)', '蛋白質(g)', '碳水(g)', '脂肪(g)', '飲水(cc)', '排便(次)', '睡眠', '出汗運動', '運動分鐘', '餐費(元)', '餐點摘要']];
  let runningW = state.profile.startWeight;
  for (const d of Object.keys(state.days).sort()) {
    const rec = state.days[d];
    if (rec.weight !== null && rec.weight !== undefined && rec.weight !== '' && !isNaN(Number(rec.weight))) {
      runningW = Number(rec.weight);
    }
    const t = calcDayTotals(rec);
    const { tdee } = calcBmrTdee(runningW);
    const defVal = t.kcal > 0 ? (tdee + t.exKcal - t.kcal) : '';
    const mealSummary = (rec.meals || []).map((m) => m.name).join(' / ');
    rows.push([
      d,
      rec.weight ?? '',
      rec.bodyFat ?? '',
      rec.waistCm ?? '',
      t.kcal,
      defVal,
      t.protein,
      t.carbs,
      t.fat,
      rec.waterCc || 0,
      rec.bowelCount || 0,
      rec.sleep || '',
      SWEAT_LABELS[rec.exercise?.level || 'none']?.label || '未運動',
      rec.exercise?.minutes || 0,
      t.cost,
      `"${mealSummary.replace(/"/g, '""')}"`
    ]);
  }
  const csv = '\uFEFF' + rows.map((r) => r.join(',')).join('\n');
  downloadBlob(csv, `FitLog14_${toLocalDateStr()}.csv`, 'text/csv;charset=utf-8');
  showToast('已匯出 Excel (CSV) 報表');
}

function downloadBlob(content, filename, mime) {
  const blob = new Blob([content], { type: mime });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = filename;
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 1000);
}

// ================= Navigation & Event Wiring =================
function switchTab(tab) {
  activeTab = tab;
  document.querySelectorAll('.tab-panel').forEach((sec) => {
    sec.classList.toggle('active', sec.id === `tab-${tab}`);
  });
  document.querySelectorAll('.bottom-nav .nav-item').forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.tab === tab);
  });
  document.getElementById('dateBarWrap').style.display = tab === 'today' ? 'flex' : 'none';
  renderActiveTab();
  window.scrollTo({ top: 0, behavior: 'instant' });
}

function renderActiveTab() {
  if (activeTab === 'today') renderToday();
  else if (activeTab === 'trends') renderTrends();
  else if (activeTab === 'library') renderLibrary();
  else if (activeTab === 'settings') renderSettings();
}

function initEvents() {
  // Bottom Nav
  document.querySelectorAll('.bottom-nav .nav-item').forEach((btn) => {
    btn.addEventListener('click', () => switchTab(btn.dataset.tab));
  });

  // Top Sync Pill
  document.getElementById('btnSyncPill').addEventListener('click', () => {
    if (syncCfg.token && syncCfg.gistId) syncBidirectional(false);
    else switchTab('settings');
  });

  // Date Bar
  document.getElementById('btnPrevDay').addEventListener('click', () => {
    currentDate = addDaysStr(currentDate, -1);
    renderToday();
  });
  document.getElementById('btnNextDay').addEventListener('click', () => {
    currentDate = addDaysStr(currentDate, 1);
    renderToday();
  });
  document.getElementById('datePickerInput').addEventListener('change', (e) => {
    if (e.target.value) {
      currentDate = e.target.value;
      renderToday();
    }
  });

  // Weight & Body Fat (Timestamped multiple weigh-ins + inline edit)
  function submitWeighIn() {
    const wRaw = document.getElementById('inputWeight').value.trim();
    const bfRaw = document.getElementById('inputBodyFat').value.trim();
    if (wRaw === '' && bfRaw === '') {
      showToast('請至少輸入體重或體脂率');
      return;
    }
    const day = ensureDay(currentDate);
    const editId = document.getElementById('editWeighInId')?.value || '';
    const timeVal = document.getElementById('inputWeighTime').value || nowTimeHHMM();
    const periodVal = document.getElementById('selectWeighPeriod').value || (timeVal < '12:00' ? 'morning' : 'evening');
    const entry = {
      id: editId || ('w_' + Date.now() + '_' + Math.random().toString(36).slice(2, 5)),
      time: timeVal,
      period: periodVal,
      weight: wRaw === '' ? null : Number(wRaw),
      bodyFat: bfRaw === '' ? null : Number(bfRaw)
    };
    if (editId) {
      const idx = day.weighIns.findIndex((x) => x.id === editId);
      if (idx >= 0) day.weighIns[idx] = entry;
      else day.weighIns.push(entry);
    } else {
      day.weighIns.push(entry);
    }
    syncDayRepresentativeMetrics(day);
    resetWeighInForm();
    saveState(true);
    renderToday();
    showToast(editId ? `已更新 ${timeVal} 量測數據` : `已記錄 ${timeVal} 量測數據`);
  }

  document.getElementById('btnAddWeighIn').addEventListener('click', submitWeighIn);
  const btnCancelWeigh = document.getElementById('btnCancelWeighEdit');
  if (btnCancelWeigh) btnCancelWeigh.addEventListener('click', resetWeighInForm);

  // 14-Day Share Card PNG Modal
  const btnGenShare = document.getElementById('btnGenShareCard');
  if (btnGenShare) btnGenShare.addEventListener('click', openShareCardModal);
  const btnCloseShare = document.getElementById('btnCloseShareModal');
  if (btnCloseShare) btnCloseShare.addEventListener('click', closeShareCardModal);
  const shareModal = document.getElementById('shareCardModal');
  if (shareModal) {
    shareModal.addEventListener('click', (e) => {
      if (e.target.id === 'shareCardModal') closeShareCardModal();
    });
  }
  const btnDlShare = document.getElementById('btnDownloadShareCard');
  if (btnDlShare) {
    btnDlShare.addEventListener('click', () => {
      if (!lastShareCardDataUrl) return;
      const a = document.createElement('a');
      a.href = lastShareCardDataUrl;
      a.download = `FitLog14_成果戰報_${toLocalDateStr(new Date())}.png`;
      a.click();
      showToast('已下載成果圖卡至相簿／下載資料夾！');
    });
  }
  const btnNativeShare = document.getElementById('btnNativeShareCard');
  if (btnNativeShare) {
    btnNativeShare.addEventListener('click', async () => {
      try {
        if (lastShareCardBlob && navigator.canShare) {
          const file = new File([lastShareCardBlob], `FitLog14_${toLocalDateStr(new Date())}.png`, { type: 'image/png' });
          if (navigator.canShare({ files: [file] })) {
            await navigator.share({
              title: 'FitLog 14 減脂成果戰報',
              text: '我的 14 天減脂進度戰報！',
              files: [file]
            });
            return;
          }
        }
        // Fallback: download PNG
        const a = document.createElement('a');
        a.href = lastShareCardDataUrl;
        a.download = `FitLog14_成果戰報_${toLocalDateStr(new Date())}.png`;
        a.click();
        showToast('此瀏覽器不支援直接分享圖片，已自動改為下載 PNG！');
      } catch (e) {}
    });
  }
  const waistInp = document.getElementById('inputWaist');
  if (waistInp) {
    waistInp.addEventListener('change', (e) => {
      const day = ensureDay(currentDate);
      day.waistCm = e.target.value === '' ? null : Number(e.target.value);
      saveState(true);
      renderToday();
      showToast('腰圍已記錄');
    });
  }
  const chkEv = document.getElementById('chkShowEveningWeight');
  if (chkEv) {
    chkEv.addEventListener('change', (e) => {
      showEveningWeight = !!e.target.checked;
      renderTrends();
    });
  }
  document.getElementById('selectWeighPeriod').addEventListener('change', (e) => {
    e.target.dataset.userPicked = '1';
  });
  ['inputWeight', 'inputBodyFat'].forEach((id) => {
    document.getElementById(id).addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        e.preventDefault();
        submitWeighIn();
      }
    });
  });

  // Water quick buttons & direct custom cc input
  document.querySelectorAll('[data-water]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const delta = Number(btn.dataset.water);
      const day = ensureDay(currentDate);
      day.waterCc = Math.max(0, (Number(day.waterCc) || 0) + delta);
      day.waterCleared = day.waterCc === 0 && delta < 0;
      saveState(true);
      renderToday();
      showToast(`飲水 ${delta > 0 ? '+' : ''}${delta} cc（今日 ${day.waterCc} cc）`);
    });
  });

  document.getElementById('btnEditWater').addEventListener('click', () => {
    const day = ensureDay(currentDate);
    const val = prompt('請輸入今日總飲水量 (cc)，例如 3500：', String(day.waterCc || 0));
    if (val === null) return;
    const num = Number(val.trim());
    if (!Number.isFinite(num) || num < 0) {
      showToast('請輸入有效的數字');
      return;
    }
    day.waterCc = Math.round(num);
    day.waterCleared = day.waterCc === 0;
    saveState(true);
    renderToday();
    showToast(`已更新今日飲水為 ${day.waterCc} cc`);
  });

  // Sleep chips
  document.querySelectorAll('#sleepLevelGroup .chip-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const day = ensureDay(currentDate);
      day.sleep = day.sleep === btn.dataset.sleep ? '' : btn.dataset.sleep;
      saveState(true);
      renderToday();
    });
  });

  // Sweat Exercise (Timestamped multi-session + inline edit)
  document.querySelectorAll('#sweatLevelGroup .chip-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      selectedExLevel = btn.dataset.sweat || 'light';
      document.querySelectorAll('#sweatLevelGroup .chip-btn').forEach((b) => {
        b.classList.toggle('active', b.dataset.sweat === selectedExLevel);
      });
    });
  });

  const exPeriodSel = document.getElementById('selectExPeriod');
  if (exPeriodSel) {
    exPeriodSel.addEventListener('change', (e) => {
      e.target.dataset.userPicked = '1';
    });
  }

  function submitExercise() {
    const mins = Number(document.getElementById('inputExMin').value);
    if (!Number.isFinite(mins) || mins <= 0) {
      showToast('請輸入運動分鐘數（至少 1 分鐘）');
      document.getElementById('inputExMin').focus();
      return;
    }
    const day = ensureDay(currentDate);
    const editId = document.getElementById('editExerciseId')?.value || '';
    const timeVal = document.getElementById('inputExTime').value || nowTimeHHMM();
    const periodVal = document.getElementById('selectExPeriod')?.value || (timeVal < '12:00' ? 'morning' : (timeVal < '18:00' ? 'afternoon' : 'evening'));
    const noteVal = (document.getElementById('inputExSessionNote')?.value || '').trim();
    const entry = {
      id: editId || ('ex_' + Date.now() + '_' + Math.random().toString(36).slice(2, 5)),
      time: timeVal,
      period: periodVal,
      level: selectedExLevel || 'light',
      minutes: Math.round(mins),
      note: noteVal
    };
    if (editId) {
      const idx = day.exercises.findIndex((x) => x.id === editId);
      if (idx >= 0) day.exercises[idx] = entry;
      else day.exercises.push(entry);
    } else {
      day.exercises.push(entry);
    }
    syncDayRepresentativeExercise(day);
    resetExerciseForm();
    saveState(true);
    renderToday();
    showToast(editId ? `已更新 ${timeVal} 運動紀錄` : `已記錄 ${timeVal} 運動 ${entry.minutes} 分鐘`);
  }

  const btnAddEx = document.getElementById('btnAddExercise');
  if (btnAddEx) btnAddEx.addEventListener('click', submitExercise);
  const btnCancelEx = document.getElementById('btnCancelExEdit');
  if (btnCancelEx) btnCancelEx.addEventListener('click', resetExerciseForm);
  ['inputExMin', 'inputExSessionNote'].forEach((id) => {
    const el = document.getElementById(id);
    if (el) {
      el.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
          e.preventDefault();
          submitExercise();
        }
      });
    }
  });

  const dayNoteInp = document.getElementById('inputDayNote');
  if (dayNoteInp) {
    dayNoteInp.addEventListener('change', (e) => {
      const day = ensureDay(currentDate);
      day.note = e.target.value.trim();
      saveState(true);
    });
  }

  // Bowel counter
  document.getElementById('btnBowelInc').addEventListener('click', () => {
    const day = ensureDay(currentDate);
    day.bowelCount = (Number(day.bowelCount) || 0) + 1;
    day.bowelCleared = false;
    saveState(true);
    renderToday();
  });
  document.getElementById('btnBowelDec').addEventListener('click', () => {
    const day = ensureDay(currentDate);
    day.bowelCount = Math.max(0, (Number(day.bowelCount) || 0) - 1);
    day.bowelCleared = day.bowelCount === 0;
    saveState(true);
    renderToday();
  });

  // Copy Report & Copy Yesterday
  document.getElementById('btnCopyReport').addEventListener('click', copyTodayReport);
  document.getElementById('btnCopyYesterday').addEventListener('click', copyYesterdayMeals);

  // Meal Modal
  document.getElementById('btnOpenAddMeal').addEventListener('click', () => openMealModal(null));
  document.getElementById('btnCloseMealModal').addEventListener('click', closeMealModal);
  document.getElementById('mealModal').addEventListener('click', (e) => {
    if (e.target.id === 'mealModal') closeMealModal();
  });

  document.querySelectorAll('#mealModalTabs button').forEach((btn) => {
    btn.addEventListener('click', () => setMealModalTab(btn.dataset.mode));
  });

  // AI Nutrition Estimator events inside Meal Modal
  const btnJumpAi = document.getElementById('btnJumpAiEstimate');
  if (btnJumpAi) {
    btnJumpAi.addEventListener('click', () => {
      setMealModalTab('custom');
      setTimeout(() => document.getElementById('aiMealPrompt')?.focus(), 80);
    });
  }
  const btnAiGoSettings = document.getElementById('btnAiGoSettings');
  if (btnAiGoSettings) {
    btnAiGoSettings.addEventListener('click', () => {
      closeMealModal();
      switchTab('settings');
      setTimeout(() => document.getElementById('inputGeminiKey')?.focus(), 120);
    });
  }
  const aiPhotoInput = document.getElementById('aiMealPhoto');
  if (aiPhotoInput) {
    aiPhotoInput.addEventListener('change', async (e) => {
      const file = e.target.files?.[0];
      if (!file) return;
      try {
        showToast('正在壓縮照片...');
        const b64 = await compressImageToBase64(file, 1024, 0.78);
        pendingAiPhotoBase64 = b64;
        const img = document.getElementById('aiPhotoPreviewImg');
        const wrap = document.getElementById('aiPhotoPreviewWrap');
        if (img) img.src = `data:image/jpeg;base64,${b64}`;
        if (wrap) wrap.style.display = 'inline-block';
        showToast('照片已就緒！點「AI 自動估算」即可分析');
      } catch (err) {
        showToast(`照片載入失敗：${err.message}`);
      }
    });
  }
  const btnClearPhoto = document.getElementById('btnClearAiPhoto');
  if (btnClearPhoto) btnClearPhoto.addEventListener('click', clearAiMealPhoto);
  const btnAiEstimate = document.getElementById('btnAiEstimate');
  if (btnAiEstimate) btnAiEstimate.addEventListener('click', runAiMealEstimate);

  // Portion multiplier, search & tag filter inside Quick Add
  document.querySelectorAll('#portionSwitch button').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('#portionSwitch button').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      quickPortionMult = Number(btn.dataset.mult) || 1;
      renderQuickPresetGrid();
    });
  });

  // Store tabs in Quick Add & Library
  document.querySelectorAll('#quickStoreTabs .store-tab').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('#quickStoreTabs .store-tab').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      quickStoreFilter = btn.dataset.store || 'pinned';
      renderQuickPresetGrid();
    });
  });

  document.querySelectorAll('#libStoreTabs .store-tab').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('#libStoreTabs .store-tab').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      libStoreFilter = btn.dataset.store || 'all';
      renderLibrary();
    });
  });

  const libSearch = document.getElementById('libSearchInput');
  if (libSearch) {
    libSearch.addEventListener('input', (e) => {
      libSearchKw = e.target.value || '';
      renderLibrary();
    });
  }

  document.getElementById('quickSearchInput').addEventListener('input', (e) => {
    quickSearchKw = e.target.value || '';
    renderQuickPresetGrid();
  });

  document.querySelectorAll('#quickFilterPills .chip-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('#quickFilterPills .chip-btn').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      quickFilterTag = btn.dataset.filter || 'all';
      renderQuickPresetGrid();
    });
  });

  document.querySelectorAll('#customTagGroup .chip-btn, #presetTagGroup .chip-btn').forEach((btn) => {
    btn.addEventListener('click', () => btn.classList.toggle('active'));
  });

  document.getElementById('btnSubmitCustomMeal').addEventListener('click', () => {
    const name = document.getElementById('customMealName').value.trim();
    if (!name) {
      showToast('請輸入餐點名稱');
      return;
    }
    const editId = document.getElementById('editMealId').value;
    const meal = {
      id: editId || ('m_' + Date.now()),
      mealType: document.getElementById('mealTypeSelect').value,
      time: document.getElementById('mealTimeInput').value || nowTimeHHMM(),
      name,
      kcal: Number(document.getElementById('customMealKcal').value) || 0,
      protein: Number(document.getElementById('customMealP').value) || 0,
      carbs: Number(document.getElementById('customMealC').value) || 0,
      fat: Number(document.getElementById('customMealF').value) || 0,
      cost: Number(document.getElementById('customMealCost').value) || 0,
      tags: Array.from(document.querySelectorAll('#customTagGroup .chip-btn.active')).map((b) => b.dataset.tag)
    };
    const day = ensureDay(currentDate);
    if (editId) {
      const idx = day.meals.findIndex((m) => m.id === editId);
      if (idx >= 0) day.meals[idx] = meal;
      else day.meals.push(meal);
    } else {
      day.meals.push(meal);
    }

    if (document.getElementById('chkSaveAsPreset').checked) {
      state.presets.unshift({
        id: 'p_' + Date.now(),
        name: meal.name,
        kcal: meal.kcal,
        protein: meal.protein,
        carbs: meal.carbs,
        fat: meal.fat,
        cost: meal.cost,
        tags: [...meal.tags],
        store: inferStore({ name: meal.name }),
        pinned: true
      });
    }

    document.getElementById('editMealId').value = '';
    ['customMealName', 'customMealKcal', 'customMealCost', 'customMealP', 'customMealC', 'customMealF'].forEach((id) => {
      document.getElementById(id).value = '';
    });
    document.getElementById('chkSaveAsPreset').checked = false;
    document.querySelectorAll('#customTagGroup .chip-btn').forEach((b) => b.classList.remove('active'));

    saveState(true);
    renderToday();
    closeMealModal();
    showToast(editId ? `已更新：${meal.name}` : `已加入：${meal.name}`);
  });

  // Chart Mode Switch
  document.querySelectorAll('#chartModeSwitch button').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('#chartModeSwitch button').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      chartMode = btn.dataset.mode;
      renderTrends();
    });
  });

  // Preset Modal
  document.getElementById('btnAddPreset').addEventListener('click', () => openPresetModal(null));
  document.getElementById('btnClosePresetModal').addEventListener('click', closePresetModal);
  document.getElementById('presetModal').addEventListener('click', (e) => {
    if (e.target.id === 'presetModal') closePresetModal();
  });

  document.getElementById('btnSavePreset').addEventListener('click', () => {
    const name = document.getElementById('pName').value.trim();
    if (!name) {
      showToast('請輸入品項名稱');
      return;
    }
    const id = document.getElementById('editPresetId').value;
    const obj = {
      id: id || 'p_' + Date.now(),
      name,
      kcal: Number(document.getElementById('pKcal').value) || 0,
      protein: Number(document.getElementById('pP').value) || 0,
      carbs: Number(document.getElementById('pC').value) || 0,
      fat: Number(document.getElementById('pF').value) || 0,
      cost: Number(document.getElementById('pCost').value) || 0,
      tags: Array.from(document.querySelectorAll('#presetTagGroup .chip-btn.active')).map((b) => b.dataset.tag),
      store: document.getElementById('pStore')?.value || 'other',
      pinned: !!document.getElementById('pPinned')?.checked
    };
    if (id) {
      const idx = state.presets.findIndex((x) => x.id === id);
      if (idx >= 0) state.presets[idx] = obj;
    } else {
      state.presets.unshift(obj);
    }
    saveState(true);
    renderLibrary();
    closePresetModal();
    showToast('已更新常用餐點選單');
  });

  document.getElementById('btnDeletePreset').addEventListener('click', () => {
    const id = document.getElementById('editPresetId').value;
    if (!id || !confirm('確定要刪除此常用餐點嗎？')) return;
    state.presets = state.presets.filter((x) => x.id !== id);
    saveState(true);
    renderLibrary();
    closePresetModal();
    showToast('已刪除常用餐點');
  });

  // Cloud Sync Settings
  document.getElementById('btnToggleTokenVis').addEventListener('click', () => {
    const inp = document.getElementById('inputGhToken');
    const isPw = inp.type === 'password';
    inp.type = isPw ? 'text' : 'password';
    document.getElementById('btnToggleTokenVis').textContent = isPw ? '隱藏' : '顯示';
  });

  document.getElementById('btnSaveSync').addEventListener('click', () => {
    syncCfg.gistId = document.getElementById('inputGistId').value.trim() || DEFAULT_GIST_ID;
    syncCfg.token = document.getElementById('inputGhToken').value.trim();
    saveSyncCfg();
    if (syncCfg.token) {
      syncBidirectional(false);
    } else {
      updateSyncUiStatus();
      showToast('已切換回本機模式');
    }
  });

  const btnForcePull = document.getElementById('btnForcePull');
  if (btnForcePull) {
    btnForcePull.addEventListener('click', () => forcePullFromCloud());
  }

  document.getElementById('btnShowQr').addEventListener('click', () => {
    const gistId = document.getElementById('inputGistId').value.trim() || DEFAULT_GIST_ID;
    const token = document.getElementById('inputGhToken').value.trim();
    if (!token) {
      showToast('請先填入 GitHub 同步金鑰再產生配對 QR Code');
      return;
    }
    const baseUrl = window.location.origin + window.location.pathname;
    const gemKey = (aiCfg.apiKey || '').trim();
    const rawPair = gemKey ? `${gistId}|${token}|${gemKey}` : `${gistId}|${token}`;
    const encoded = encodeURIComponent(btoa(rawPair));
    const pairUrl = `${baseUrl}#sync=${encoded}`;

    const qrBox = document.getElementById('qrBox');
    const qrCanvas = document.getElementById('qrCanvas');
    qrCanvas.innerHTML = '';
    qrBox.style.display = 'flex';
    if (typeof QRCode !== 'undefined') {
      new QRCode(qrCanvas, {
        text: pairUrl,
        width: 200,
        height: 200,
        colorDark: '#0F172A',
        colorLight: '#FFFFFF',
        correctLevel: QRCode.CorrectLevel.M
      });
    } else {
      qrCanvas.textContent = pairUrl;
    }
  });

  // Gemini AI Settings
  const btnToggleGem = document.getElementById('btnToggleGeminiVis');
  if (btnToggleGem) {
    btnToggleGem.addEventListener('click', () => {
      const inp = document.getElementById('inputGeminiKey');
      const isPw = inp.type === 'password';
      inp.type = isPw ? 'text' : 'password';
      btnToggleGem.textContent = isPw ? '隱藏' : '顯示';
    });
  }
  const btnSaveAi = document.getElementById('btnSaveAiCfg');
  if (btnSaveAi) {
    btnSaveAi.addEventListener('click', () => {
      aiCfg.apiKey = (document.getElementById('inputGeminiKey')?.value || '').trim();
      aiCfg.model = document.getElementById('selectGeminiModel')?.value || 'gemini-2.5-flash';
      saveAiCfg();
      updateAiUiStatus();
      showToast(aiCfg.apiKey ? 'AI 營養估算金鑰已儲存！' : '已清除 AI 金鑰');
    });
  }
  const btnTestAi = document.getElementById('btnTestAiCfg');
  if (btnTestAi) {
    btnTestAi.addEventListener('click', async () => {
      aiCfg.apiKey = (document.getElementById('inputGeminiKey')?.value || '').trim();
      aiCfg.model = document.getElementById('selectGeminiModel')?.value || 'gemini-2.5-flash';
      saveAiCfg();
      updateAiUiStatus();
      if (!aiCfg.apiKey) {
        showToast('請先貼上 Gemini API Key');
        return;
      }
      const orig = btnTestAi.textContent;
      btnTestAi.disabled = true;
      btnTestAi.textContent = '測試中...';
      try {
        const res = await callGeminiNutrition('一顆水煮蛋');
        showToast(`連線成功！測試估算：${res.name} ${res.kcal} kcal / 蛋白 ${res.protein}g`);
      } catch (err) {
        showToast(`連線失敗：${err.message}`);
      } finally {
        btnTestAi.disabled = false;
        btnTestAi.textContent = orig;
      }
    });
  }

  // Profile Save
  document.getElementById('btnSaveProfile').addEventListener('click', () => {
    const p = state.profile;
    p.heightCm = Number(document.getElementById('profHeight').value) || 170;
    p.age = Number(document.getElementById('profAge').value) || 40;
    p.startWeight = Number(document.getElementById('profStartW').value) || 78.9;
    p.targetWeight = Number(document.getElementById('profTargetW').value) || 75.0;
    p.startDate = document.getElementById('profStartDate').value || '2026-12-20';
    p.targetDate = document.getElementById('profTargetDate').value || '2027-01-03';
    p.proteinTarget = Number(document.getElementById('profProtein').value) || 120;
    p.waterTarget = Number(document.getElementById('profWater').value) || 3000;
    p.calorieMin = Number(document.getElementById('profCalMin').value) || 1250;
    const carbMaxInp = document.getElementById('profCarbMax');
    if (carbMaxInp) p.carbMax = Number(carbMaxInp.value) || 150;
    p.dailyBudget = Number(document.getElementById('profBudget').value) || 300;
    const actSel = document.getElementById('profActivity');
    if (actSel) p.activityFactor = Number(actSel.value) || 1.35;
    saveState(true);
    renderToday();
    showToast('個人檔案與減脂目標已儲存');
  });

  // Export / Import
  document.getElementById('btnExportCsv').addEventListener('click', exportCsv);
  document.getElementById('btnExportJson').addEventListener('click', () => {
    downloadBlob(JSON.stringify(state, null, 2), `FitLog14_Backup_${toLocalDateStr()}.json`, 'application/json');
    showToast('已下載 JSON 備份檔');
  });
  document.getElementById('inputImportJson').addEventListener('change', (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const imported = JSON.parse(reader.result);
        if (!imported.days || !imported.profile) throw new Error('格式不符');
        state = imported;
        saveState(true);
        renderActiveTab();
        showToast('備份還原成功！');
      } catch (err) {
        showToast('匯入失敗：檔案格式錯誤');
      }
    };
    reader.readAsText(file);
    e.target.value = '';
  });

  // Auto pull when switching back to app or focusing desktop browser window
  function triggerAutoPullIfDue() {
    if (syncCfg.token && syncCfg.gistId && (Date.now() - lastAutoSyncMs > 12000)) {
      syncBidirectional(true);
    }
  }
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'visible') triggerAutoPullIfDue();
  });
  window.addEventListener('focus', triggerAutoPullIfDue);
}

function handleUrlShortcuts() {
  try {
    const params = new URLSearchParams(window.location.search);
    const action = params.get('action');
    if (!action) return;
    history.replaceState(null, '', window.location.pathname);
    currentDate = toLocalDateStr(new Date());
    if (action === 'water500') {
      const day = ensureDay(currentDate);
      day.waterCc = (Number(day.waterCc) || 0) + 500;
      saveState(true);
      renderToday();
      showToast(`快捷飲水 +500 cc（今日 ${day.waterCc} cc）`);
    } else if (action === 'addmeal') {
      switchTab('today');
      setTimeout(() => openMealModal(null), 120);
    } else if (action === 'trends') {
      switchTab('trends');
    }
  } catch (e) {}
}

// ================= Boot =================
window.addEventListener('DOMContentLoaded', () => {
  checkPairingHash();
  initEvents();
  updateSyncUiStatus();
  updateAiUiStatus();
  renderToday();
  handleUrlShortcuts();

  if (syncCfg.token && syncCfg.gistId) {
    syncBidirectional(true);
  }

  if ('serviceWorker' in navigator) {
    let swReloaded = false;
    navigator.serviceWorker.addEventListener('controllerchange', () => {
      if (swReloaded) return;
      swReloaded = true;
      window.location.reload();
    });
    navigator.serviceWorker.register('./sw.js').then((reg) => {
      reg.update().catch(() => {});
    }).catch(() => {});
  }
});

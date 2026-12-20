/* =====================================================================
   data.js - sample data and storage keys for Talash
   There is no backend. Everything is kept in the browser (localStorage).
   The first time a page opens, the sample data below is saved.
   ===================================================================== */

var STORAGE = {
  items: 'talash_items',
  claims: 'talash_claims',
  users: 'talash_users',
  session: 'talash_session'
};

var CATEGORIES = ['Phones', 'Wallets & Cards', 'Keys', 'Bags', 'Electronics', 'Books & Stationery', 'Clothing', 'Other'];
var PLACES = ['Library', 'Cafeteria', 'CS Block', 'Main Gate', 'Sports Ground', 'Auditorium', 'Bus Stop'];
var PICKUP_POINTS = ['With me (I will bring it to the Security Office)', 'Security Office, Main Block', 'Library help desk', 'Cafeteria counter'];

/* A picture placeholder (emoji) for each category */
var CATEGORY_EMOJI = {
  'Phones': '📱', 'Wallets & Cards': '👛', 'Keys': '🔑', 'Bags': '🎒',
  'Electronics': '🎧', 'Books & Stationery': '📚', 'Clothing': '🧥', 'Other': '📦'
};

/* Date helpers: dates are saved as text like 2026-12-19 */
function localISO(d) {
  return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
}
function isoDaysAgo(n) {
  var d = new Date();
  d.setDate(d.getDate() - n);
  return localISO(d);
}

/* Build the sample data (found items, two demo accounts, two sample claims) */
function buildSeed() {
  var pickup = 'Security Office, Main Block, Room 12 (9 am to 4 pm)';
  var items = [
    { id: 'f1', kind: 'found', name: 'Black leather wallet', category: 'Wallets & Cards', place: 'Library', date: isoDaysAgo(1), emoji: '👛',
      description: 'Plain black wallet found on a reading table on the second floor.',
      question: 'What colour is the bank card in the front pocket?', answer: 'blue',
      privateNote: 'Inside: one student ID card, one blue bank card and some cash.', pickup: pickup, owner: 'admin@uni.edu.pk', status: 'Available' },
    { id: 'f2', kind: 'found', name: 'Silver house keys', category: 'Keys', place: 'Cafeteria', date: isoDaysAgo(2), emoji: '🔑',
      description: 'Bunch of three keys on a ring with a small red tag.',
      question: 'What is written on the red tag?', answer: 'locker 14',
      privateNote: 'The red tag says "Locker 14".', pickup: pickup, owner: 'admin@uni.edu.pk', status: 'Available' },
    { id: 'f3', kind: 'found', name: 'Blue water bottle', category: 'Other', place: 'Sports Ground', date: isoDaysAgo(3), emoji: '🥤',
      description: 'Steel bottle left near the cricket nets.',
      question: 'What sticker is on the bottle?', answer: 'football',
      privateNote: 'A small football sticker is on the side.', pickup: pickup, owner: 'admin@uni.edu.pk', status: 'Available' },
    { id: 'f4', kind: 'found', name: 'Wireless earbuds case', category: 'Electronics', place: 'CS Block', date: isoDaysAgo(3), emoji: '🎧',
      description: 'Small black charging case, found in Lab 3.',
      question: 'Which brand name is printed on the case?', answer: 'soundcore',
      privateNote: 'The brand is printed in white on the lid.', pickup: pickup, owner: 'admin@uni.edu.pk', status: 'Available' },
    { id: 'f5', kind: 'found', name: 'Grey backpack', category: 'Bags', place: 'Auditorium', date: isoDaysAgo(4), emoji: '🎒',
      description: 'Medium grey backpack left on the last row after the seminar.',
      question: 'What colour is the laptop sleeve inside?', answer: 'green',
      privateNote: 'Inside: a green laptop sleeve and two notebooks.', pickup: pickup, owner: 'admin@uni.edu.pk', status: 'Available' },
    { id: 'f6', kind: 'found', name: 'Scientific calculator', category: 'Books & Stationery', place: 'CS Block', date: isoDaysAgo(5), emoji: '🧮',
      description: 'Black scientific calculator with a hard cover.',
      question: 'What name is written inside the cover?', answer: 'ayesha',
      privateNote: 'The name "Ayesha" is written inside the cover.', pickup: pickup, owner: 'admin@uni.edu.pk', status: 'Available' },
    { id: 'f7', kind: 'found', name: 'Student ID card', category: 'Wallets & Cards', place: 'Main Gate', date: isoDaysAgo(6), emoji: '🪪',
      description: 'University ID card picked up near the gate scanner.',
      question: 'Which department is printed on the card?', answer: 'business',
      privateNote: 'Department: Business Administration.', pickup: pickup, owner: 'admin@uni.edu.pk', status: 'Available' },
    { id: 'f8', kind: 'found', name: 'White phone with cracked screen', category: 'Phones', place: 'Cafeteria', date: isoDaysAgo(0), emoji: '📱',
      description: 'White phone, the screen has a crack in one corner.',
      question: 'What is on the lock screen wallpaper?', answer: 'mountain',
      privateNote: 'The lock screen shows a snowy mountain.', pickup: pickup, owner: 'admin@uni.edu.pk', status: 'Available' },
    { id: 'f9', kind: 'found', name: 'Navy blue hoodie', category: 'Clothing', place: 'Bus Stop', date: isoDaysAgo(8), emoji: '🧥',
      description: 'Navy hoodie, size medium, left on the bench.',
      question: 'What logo is on the left sleeve?', answer: 'nike',
      privateNote: 'A small white logo is on the left sleeve.', pickup: pickup, owner: 'admin@uni.edu.pk', status: 'Available' }
  ];
  var users = [
    { name: 'Ayesha Khan', email: 'student@uni.edu.pk', password: 'talash123', role: 'student' },
    { name: 'Campus Security', email: 'admin@uni.edu.pk', password: 'admin123', role: 'admin' }
  ];
  var claims = [
    { id: 'c1', itemId: 'f2', name: 'Hira Malik', email: 'hira@uni.edu.pk', answer: 'Locker 14', status: 'Pending', date: isoDaysAgo(1), note: '' },
    { id: 'c2', itemId: 'f5', name: 'Bilal Ahmed', email: 'bilal@uni.edu.pk', answer: 'Yellow', status: 'Pending', date: isoDaysAgo(0), note: '' }
  ];
  return { items: items, users: users, claims: claims };
}

/* Save the sample data the first time the website is opened */
function ensureSeed() {
  try {
    if (!localStorage.getItem(STORAGE.items)) {
      var seed = buildSeed();
      localStorage.setItem(STORAGE.items, JSON.stringify(seed.items));
      localStorage.setItem(STORAGE.users, JSON.stringify(seed.users));
      localStorage.setItem(STORAGE.claims, JSON.stringify(seed.claims));
    }
  } catch (e) { /* storage blocked: the pages will show empty lists */ }
}

/* Used by the "Reset demo data" button on the dashboard */
function resetDemoData() {
  var seed = buildSeed();
  localStorage.setItem(STORAGE.items, JSON.stringify(seed.items));
  localStorage.setItem(STORAGE.users, JSON.stringify(seed.users));
  localStorage.setItem(STORAGE.claims, JSON.stringify(seed.claims));
}

ensureSeed();

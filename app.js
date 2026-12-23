<meta name='viewport' content='width=device-width, initial-scale=1'/><script>/* ============================================================
   BIBLE NOTES AND DEVOTION - app.js PART 1
   ============================================================ */

// ---------- 1. STATE - Remembers Everything ----------
let state = {
  currentPage: 'home',
  currentVerse: 'John 1:1',
  currentVersion: 'NIV', // System Bible
  theme: localStorage.getItem('bnd_theme') || 'classy',
  downloaded: JSON.parse(localStorage.getItem('bnd_down') || '[]'),
  notes: JSON.parse(localStorage.getItem('bnd_notes') || '[]'),
  booksCache: JSON.parse(localStorage.getItem('booksCache') || '[]')
};

// ---------- 2. BOOK DATA ----------
let storeBooks = [
  { title: "KJV Bible", type: "Bible", lang: "English", status: "public" },
  { title: "Ang Biblia 1905", type: "Bible", lang: "Tagalog", status: "public" },
  { title: "WEB Bible", type: "Bible", lang: "English", status: "public" },
  { title: "Strong's Lexicon", type: "Lexicon", lang: "Greek/Hebrew", status: "public" },
  { title: "Easton's Dictionary", type: "Dictionary", lang: "English", status: "public" },
  { title: "Codex Sinaiticus", type: "Manuscript", lang: "Greek", status: "public" },
  { title: "NIV Bible", type: "Bible", lang: "English", status: "copyrighted", email: "permissions@zondervan.com", buy: "https://www.biblica.com/bible/niv" },
  { title: "ESV Study Bible", type: "Bible", lang: "English", status: "copyrighted", email: "permissions@crossway.org", buy: "https://www.crossway.org/" },
  { title: "N.T. Wright - Paul Research", type: "Research", lang: "English", status: "copyrighted", email: "permissions@fortresspress.com", buy: "https://www.augsburgfortress.org/" }
];

// ---------- 3. ROUTER - Switch Pages ----------
function showPage(page) {
  const pages = ['home', 'bookstore', 'notebook', 'reader', 'scholar'];
  pages.forEach(p => {
    const el = document.getElementById('page-' + p);
    if (el) el.style.display = p === page ? 'block' : 'none';
  });
  document.querySelectorAll('.tab').forEach(el => el.classList.remove('active'));
  const tab = document.getElementById('t-' + page);
  if (tab) tab.classList.add('active');
  state.currentPage = page;
  window.scrollTo(0, 0);
}

// ---------- 4. SEARCH - Filter Library on Home ----------
function filterLibrary() {
  const input = document.getElementById('searchLibrary');
  if (!input) return;
  const q = input.value.toLowerCase();
  document.querySelectorAll('.book').forEach(book =>
  // ---------- 5. READER - Open Book / Verse ----------
function openReader(title) {
  state.currentVerse = title;
  const titleEl = document.getElementById('readerTitle');
  if (titleEl) titleEl.innerText = '📖 Reader - ' + title;
  showPage('reader');
}

function openLexicon(strongs, word) {
  alert('Lexicon: ' + (word || '') + ' ' + strongs + '\nMeaning: Word, Reason, Speech');
  showPage('scholar');
}

function openCommentary(author, ref) {
  alert(author + ' - ' + ref + '\nChrist is the eternal Word...');
  showPage('reader');
}

// ---------- 6. BOOKSTORE ----------
function renderStore() {
  const listEl = document.getElementById('storeList');
  if (!listEl) return;
  const searchEl = document.getElementById('searchStore');
  const q = (searchEl ? searchEl.value : '').toLowerCase();

  listEl.innerHTML = storeBooks
    .filter(b => (b.title + b.type + b.lang).toLowerCase().includes(q))
    .map(b => {
      if (b.status === 'public') {
        const isDown = state.downloaded.includes(b.title);
        return `<div class="card">
          <b>${b.title} ✅ Free</b><br><small>${b.type} • ${b.lang} • Public Domain</small>
          <button class="btn" onclick="toggleDown('${b.title}')">${isDown ? '✓ Downloaded - On Your Shelf' : '⬇ Download Free & Use Offline'}</button>
        </div>`;
      } else {
        const subject = encodeURIComponent('Permission Request for ' + b.title + ' in Bible Notes and Devotion');
        const body = encodeURIComponent('Hello,\n\nI would like permission to read ' + b.title + ' for personal study in Bible Notes and Devotion. I will not share or redistribute it.\n\nThank you!');
        return `<div class="card" style="border:2px solid #ffcc00">
          <b>${b.title} 🔒 Copyrighted</b><br><small>${b.type} • ${b.lang} • Preview Only</small>
          <p style="font-size:12px">To read full text, ask author for permission.</p>
          <a href="mailto:${b.email}?subject=${subject}&body=${body}" style="display:block;text-align:center;background:#333;color:white;padding:10px;border-radius:10px;text-decoration:none;margin-top:8px">✉️ Ask Author for Permission</a>
          <a href="${b.buy}" target="_blank" style="display:block;text-align:center;padding:8px;border:1px solid #ccc;border-radius:10px;text-decoration:none;color:#333;margin-top:6px">Buy Official Copy</a>
        </div>`;
      }
    }).join('');
}

function toggleDown(title) {
  if (state.downloaded.includes(title)) {
    state.downloaded = state.downloaded.filter(x => x !== title);
  } else {
    state.downloaded.push(title);
  }
  localStorage.setItem('bnd_down', JSON.stringify(state.downloaded));
  renderStore();
}

// ---------- 7. NOTEBOOK - Save + Link + Render ----------
function saveNote() {
  const textEl = document.getElementById('noteText');
  const linkEl = document.getElementById('linkBook');
  const text = textEl ? textEl.value.trim() : '';
  const link = linkEl ? linkEl.value : state.currentVerse;
  if (!text) return alert('Write a note first');

  const note = {
    id: Date.now(),
    text: text,
    book: link,
    date: new Date().toLocaleString(),
    links: [
      { type: 'bible', ref: link, version: state.currentVersion },
      { type: 'lexicon', word: 'Logos', strongs: 'G3056' },
      { type: 'commentary', author: 'Matthew Henry', ref: link }
    ]
  };

  state.notes.push(note);
  localStorage.setItem('bnd_notes', JSON.stringify(state.notes));
  if (textEl) textEl.value = '';
  renderNotes();
}

function renderNotes() {
  const listEl = document.getElementById('notesList');
  const countEl = document.getElementById('noteCount');
  const linkEl = document.getElementById('linkBook');

  if (countEl) countEl.innerText = state.notes.length + ' notes linked';

  if (linkEl) {
    linkEl.innerHTML = [
      'KJV - John 1:1',
      'NIV System - John 1:1',
      'Strong Lexicon G3056',
      'Matthew Henry - John 1:1',
      'Codex Sinaiticus - John 1:1'
    ].map(x => `<option>${x}</option>`).join('');
  }

  if (listEl) {
    listEl.innerHTML = state.notes.map(n => `
      <div class="card">
        <b>Linked to: ${n.book}</b>
        <p>${n.text}</p>
        <small>${n.date}</small><br>
        <span class="tag" onclick="openReader('${n.book}')">📖 Open Linked Verse</span>
        <span class="tag tag-pink" onclick="deleteNote(${n.id})">🗑 Delete</span>
      </div>
    `).join('');
  }
}

function deleteNote(id) {
  state.notes = state.notes.filter(n => n.id !== id);
  localStorage.setItem('bnd_notes', JSON.stringify(state.notes));
  renderNotes();
}

function openNote(id) {
  const note = state.notes.find(n => n.id === id);
  if (!note) return;
  openReader(note.links[0].ref);
}</script>
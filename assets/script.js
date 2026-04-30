/* ============================================================
   মাদ্রাসা সাইট — Blogger থেকে dynamic data
   ============================================================
   👇 এখানে আপনার Blogger blog-এর URL বসান (শেষে / ছাড়া)
   ============================================================ */
const BLOG_URL = "https://madrasahtheme.blogspot.com";

// Blogger feed labels (আপনার blog-এ এই label-গুলো ব্যবহার করতে হবে)
const LABEL_NOTICE  = "notice";
const LABEL_GALLERY = "gallery";

// শিক্ষকদের page URL (Blogger-এ /p/teacher.html বানিয়ে সেখানে নিচের ফরম্যাটে শিক্ষক যোগ করবেন)
// ফরম্যাট: প্রতিটি teacher একটি <div class="teacher"> এর ভেতরে
//   <img src="..."> <h3>নাম</h3> <p>পদবী</p>
// অথবা সহজ option: page-এর body পুরোটা embed হিসেবে দেখানো।
const TEACHER_PAGE_PATH = "/p/teacher.html";

/* ============================================================
   ১. বছর footer-এ সেট করা
   ============================================================ */
document.getElementById('year').textContent = new Date().getFullYear();

/* ============================================================
   ২. মোবাইল মেনু টগল
   ============================================================ */
/* ============================================================
   ২. সাইড ড্রয়ার মেনু (অ্যাপের মতো)
   ============================================================ */
const drawer = document.getElementById('drawer');
const drawerBackdrop = document.getElementById('drawerBackdrop');
const navToggle = document.getElementById('navToggle');

function openDrawer() {
  drawer.classList.add('open');
  drawer.setAttribute('aria-hidden', 'false');
  drawerBackdrop.hidden = false;
  requestAnimationFrame(() => drawerBackdrop.classList.add('show'));
  navToggle.setAttribute('aria-expanded', 'true');
  document.body.style.overflow = 'hidden';
}
function closeDrawer() {
  drawer.classList.remove('open');
  drawer.setAttribute('aria-hidden', 'true');
  drawerBackdrop.classList.remove('show');
  setTimeout(() => { drawerBackdrop.hidden = true; }, 300);
  navToggle.setAttribute('aria-expanded', 'false');
  document.body.style.overflow = '';
}
navToggle.addEventListener('click', () => {
  drawer.classList.contains('open') ? closeDrawer() : openDrawer();
});
document.getElementById('drawerClose').addEventListener('click', closeDrawer);
drawerBackdrop.addEventListener('click', closeDrawer);
// drawer-এর যেকোনো লিংকে ক্লিক করলে drawer বন্ধ হবে
drawer.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', () => closeDrawer());
});
// ESC key দিয়ে বন্ধ
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    closeDrawer();
    closeLightbox();
  }
});

/* ============================================================
   ২.১ থিম টগল (ডার্ক / লাইট) — localStorage-এ সংরক্ষিত
   ============================================================ */
function applyTheme(t) {
  document.documentElement.setAttribute('data-theme', t);
  localStorage.setItem('theme', t);
  const btn = document.getElementById('themeToggle');
  if (btn) btn.textContent = t === 'dark' ? '☀️' : '🌙';
}
applyTheme(localStorage.getItem('theme') || 'light');
document.getElementById('themeToggle').addEventListener('click', () => {
  applyTheme(document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark');
});
document.getElementById('drawerThemeBtn').addEventListener('click', (e) => {
  e.preventDefault();
  applyTheme(document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark');
});

/* ============================================================
   ২.২ প্রিন্ট + শেয়ার বাটন
   ============================================================ */
document.getElementById('drawerPrintBtn').addEventListener('click', (e) => {
  e.preventDefault(); closeDrawer(); setTimeout(() => window.print(), 300);
});
document.getElementById('drawerShareBtn').addEventListener('click', async (e) => {
  e.preventDefault();
  const shareData = { title: document.title, url: location.href };
  try {
    if (navigator.share) await navigator.share(shareData);
    else { await navigator.clipboard.writeText(location.href); alert('লিংক কপি হয়েছে!'); }
  } catch {}
});

/* ============================================================
   ২.৩ ব্যাক-টু-টপ বাটন
   ============================================================ */
const backBtn = document.getElementById('backToTop');
window.addEventListener('scroll', () => {
  if (window.scrollY > 400) { backBtn.hidden = false; backBtn.classList.add('show'); }
  else { backBtn.classList.remove('show'); }
});
backBtn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

/* ============================================================
   ২.৪ লাইটবক্স — গ্যালারির ছবিতে ক্লিক করলে বড় করে দেখায়
   ============================================================ */
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightboxImg');
const lightboxCaption = document.getElementById('lightboxCaption');
function openLightbox(src, caption) {
  lightboxImg.src = src;
  lightboxCaption.textContent = caption || '';
  lightbox.hidden = false;
  document.body.style.overflow = 'hidden';
}
function closeLightbox() {
  lightbox.hidden = true;
  document.body.style.overflow = '';
}
lightbox.querySelector('.lightbox-close').addEventListener('click', closeLightbox);
lightbox.addEventListener('click', (e) => { if (e.target === lightbox) closeLightbox(); });

/* ============================================================
   ২.৫ Active নেভ লিংক স্ক্রল-অনুযায়ী হাইলাইট
   ============================================================ */
const sectionIds = ['home','history','teachers','notice','blog','gallery'];
window.addEventListener('scroll', () => {
  let cur = 'home';
  for (const id of sectionIds) {
    const el = document.getElementById(id);
    if (el && el.getBoundingClientRect().top < 120) cur = id;
  }
  document.querySelectorAll('.drawer-nav a, .nav-list a').forEach(a => {
    a.classList.toggle('active', a.getAttribute('href') === '#' + cur);
  });
});

/* ============================================================
   ৩. হিরো ক্যারোসেল
   ============================================================ */
let slideIdx = 0;
const slides = document.querySelectorAll('.slide');
function showSlide(i) {
  slides.forEach((s, idx) => s.classList.toggle('active', idx === i));
}
function changeSlide(dir) {
  slideIdx = (slideIdx + dir + slides.length) % slides.length;
  showSlide(slideIdx);
}
setInterval(() => changeSlide(1), 5000);

/* ============================================================
   ৪. JSONP helper — Blogger feed-এর জন্য
   (CORS ছাড়াই blogspot থেকে data আনতে কাজ করে)
   ============================================================ */
function jsonp(url, callbackName) {
  return new Promise((resolve, reject) => {
    const cb = callbackName + '_' + Date.now();
    window[cb] = (data) => { resolve(data); delete window[cb]; s.remove(); };
    const s = document.createElement('script');
    s.src = url + (url.includes('?') ? '&' : '?') + 'alt=json-in-script&callback=' + cb;
    s.onerror = () => { reject(new Error('Feed load failed')); s.remove(); };
    document.body.appendChild(s);
  });
}

/* ============================================================
   ৫. নোটিশ লোড (Blogger label: notice)
   ============================================================ */
async function loadNotices() {
  const list = document.getElementById('noticeList');
  const marquee = document.getElementById('marqueeTrack');
  try {
    const data = await jsonp(`${BLOG_URL}/feeds/posts/default/-/${LABEL_NOTICE}?max-results=8`, 'noticeCb');
    const entries = data.feed.entry || [];
    if (!entries.length) throw new Error('empty');
    list.innerHTML = '';
    marquee.innerHTML = '';
    entries.forEach(e => {
      const title = e.title.$t;
      const link = (e.link.find(l => l.rel === 'alternate') || {}).href || '#';
      const d = new Date(e.published.$t);
      const day = d.getDate();
      const mon = d.toLocaleString('bn-BD', { month: 'short' });
      list.insertAdjacentHTML('beforeend', `
        <li>
          <div class="notice-date"><strong>${day}</strong>${mon}</div>
          <a href="${link}" class="notice-title" target="_blank" rel="noopener">${title}</a>
        </li>`);
      marquee.insertAdjacentHTML('beforeend', `<span><a href="${link}" target="_blank" rel="noopener" style="color:inherit;">${title}</a></span>`);
    });
  } catch (err) {
    list.innerHTML = `<li class="loading">এখনো কোনো নোটিশ নেই। (Blogger-এ "${LABEL_NOTICE}" label দিয়ে post করুন)</li>`;
    marquee.innerHTML = `<span>নতুন ক্লাস রুটিন : জুন ২০২৩ তারিখ থেকে কার্যকর</span><span>ভর্তি চলছে — বিস্তারিত অফিসে যোগাযোগ করুন</span>`;
  }
}

/* ============================================================
   ৬. ব্লগ পোস্ট লোড — সার্চ + পেজিং সহ
   ============================================================ */
const BLOG_PAGE_SIZE = 6;
const blogState = {
  allPosts: [],          // সব load-করা posts
  filtered: [],          // current search-এ যা match করে
  visibleCount: 0,       // এখন কয়টা দেখাচ্ছি
  startIndex: 1,         // Blogger feed-এর next start-index
  hasMore: true,         // server-এ আরও আছে কিনা
  loading: false,
  query: '',
  usingDemo: false,
};

async function fetchBlogBatch(startIndex) {
  const url = `${BLOG_URL}/feeds/posts/default?max-results=${BLOG_PAGE_SIZE}&start-index=${startIndex}`;
  const data = await jsonp(url, 'blogCb');
  const entries = (data.feed.entry || []).map(e => ({
    title: e.title.$t,
    link: (e.link.find(l => l.rel === 'alternate') || {}).href || '#',
    thumb: ((e.media$thumbnail && e.media$thumbnail.url) || extractFirstImage(e.content && e.content.$t) || 'https://via.placeholder.com/400x250/0d5c2e/ffffff?text=News').replace('/s72-c/', '/s400/'),
    date: new Date(e.published.$t).toLocaleDateString('bn-BD'),
  }));
  return entries;
}

function renderBlog() {
  const grid = document.getElementById('blogGrid');
  const status = document.getElementById('blogStatus');
  const moreBtn = document.getElementById('blogLoadMore');
  const list = blogState.filtered.slice(0, blogState.visibleCount);

  if (!list.length) {
    grid.innerHTML = `<div class="loading">${blogState.query ? 'কোনো পোস্ট পাওয়া যায়নি।' : 'পোস্ট নেই।'}</div>`;
  } else {
    grid.innerHTML = list.map(p => `
      <a href="${p.link}" target="_blank" rel="noopener" class="blog-card">
        <img src="${p.thumb}" class="blog-thumb" alt="${p.title}" loading="lazy" />
        <div class="blog-info">
          <div class="blog-title">${p.title}</div>
          <div class="blog-meta">📅 ${p.date}</div>
        </div>
      </a>`).join('');
  }

  status.textContent = `${list.length} টি দেখানো হচ্ছে${blogState.query ? ` (${blogState.filtered.length} টি ম্যাচ)` : ''}`;

  // আরও দেখুন button: filtered list-এ আরও আছে অথবা server-এ আরও fetch করা যায়
  const canShowMoreLocal = blogState.visibleCount < blogState.filtered.length;
  const canFetchMore = !blogState.query && blogState.hasMore && !blogState.usingDemo;
  moreBtn.hidden = !(canShowMoreLocal || canFetchMore);
  moreBtn.disabled = blogState.loading;
  moreBtn.textContent = blogState.loading ? 'লোড হচ্ছে...' : 'আরও দেখুন';
}

function applySearch() {
  const q = blogState.query.trim().toLowerCase();
  blogState.filtered = q
    ? blogState.allPosts.filter(p => p.title.toLowerCase().includes(q))
    : blogState.allPosts.slice();
  blogState.visibleCount = Math.min(BLOG_PAGE_SIZE, blogState.filtered.length);
  renderBlog();
}

async function loadMoreBlog() {
  // আগে local-এ আরও থাকলে শুধু visibleCount বাড়াও
  if (blogState.visibleCount < blogState.filtered.length) {
    blogState.visibleCount = Math.min(blogState.visibleCount + BLOG_PAGE_SIZE, blogState.filtered.length);
    renderBlog();
    return;
  }
  // না থাকলে server থেকে আরেকটা batch আনো
  if (!blogState.hasMore || blogState.loading || blogState.usingDemo) return;
  blogState.loading = true; renderBlog();
  try {
    const batch = await fetchBlogBatch(blogState.startIndex);
    if (!batch.length) { blogState.hasMore = false; }
    else {
      blogState.allPosts.push(...batch);
      blogState.startIndex += batch.length;
      if (batch.length < BLOG_PAGE_SIZE) blogState.hasMore = false;
    }
    applySearch();
    blogState.visibleCount = Math.min(blogState.visibleCount + BLOG_PAGE_SIZE, blogState.filtered.length);
  } catch (err) { blogState.hasMore = false; }
  finally { blogState.loading = false; renderBlog(); }
}

async function loadBlog() {
  try {
    const batch = await fetchBlogBatch(1);
    if (!batch.length) throw new Error('empty');
    blogState.allPosts = batch;
    blogState.startIndex = 1 + batch.length;
    if (batch.length < BLOG_PAGE_SIZE) blogState.hasMore = false;
  } catch (err) {
    // Demo fallback
    blogState.usingDemo = true;
    blogState.hasMore = false;
    blogState.allPosts = Array.from({ length: 14 }, (_, i) => ({
      title: `নমুনা সংবাদ #${i + 1} — মাদ্রাসার গুরুত্বপূর্ণ ঘোষণা`,
      link: '#',
      thumb: `https://picsum.photos/seed/news${i}/400/250`,
      date: new Date(Date.now() - i * 86400000).toLocaleDateString('bn-BD'),
    }));
  }
  applySearch();

  // Event handlers
  const searchInput = document.getElementById('blogSearch');
  const clearBtn = document.getElementById('blogSearchClear');
  let debounce;
  searchInput.addEventListener('input', (e) => {
    clearTimeout(debounce);
    debounce = setTimeout(() => {
      blogState.query = e.target.value;
      clearBtn.hidden = !blogState.query;
      applySearch();
    }, 200);
  });
  clearBtn.addEventListener('click', () => {
    searchInput.value = '';
    blogState.query = '';
    clearBtn.hidden = true;
    applySearch();
  });
  document.getElementById('blogLoadMore').addEventListener('click', loadMoreBlog);
}

/* ============================================================
   ৭. গ্যালারি লোড (Blogger label: gallery)
   ============================================================ */
async function loadGallery() {
  const grid = document.getElementById('galleryGrid');
  const items = [];
  try {
    const data = await jsonp(`${BLOG_URL}/feeds/posts/default/-/${LABEL_GALLERY}?max-results=12`, 'galCb');
    const entries = data.feed.entry || [];
    if (!entries.length) throw new Error('empty');
    entries.forEach(e => {
      const title = e.title.$t;
      const imgs = extractAllImages(e.content && e.content.$t);
      const full = imgs[0] || (e.media$thumbnail && e.media$thumbnail.url.replace('/s72-c/', '/s1600/'));
      const thumb = (e.media$thumbnail && e.media$thumbnail.url.replace('/s72-c/', '/s400/')) || full;
      if (thumb) items.push({ thumb, full: full || thumb, title });
    });
  } catch (err) {
    // ডেমো ছবি (Blogger সংযোগ না থাকলে)
    for (let i = 1; i <= 8; i++) {
      items.push({
        thumb: `https://picsum.photos/seed/madrasa${i}/400/400`,
        full: `https://picsum.photos/seed/madrasa${i}/1200/800`,
        title: `গ্যালারি ছবি ${i}`,
      });
    }
  }
  grid.innerHTML = items.map((it, i) => `
    <button type="button" class="gallery-item" data-full="${it.full}" data-caption="${it.title}" data-idx="${i}" aria-label="${it.title}" style="border:0;cursor:pointer;padding:0;">
      <img src="${it.thumb}" alt="${it.title}" loading="lazy" />
    </button>`).join('');
  // Lightbox delegation
  grid.querySelectorAll('.gallery-item').forEach(btn => {
    btn.addEventListener('click', () => openLightbox(btn.dataset.full, btn.dataset.caption));
  });
}

/* ============================================================
   ৮. শিক্ষকদের তালিকা লোড (Blogger /p/teacher.html থেকে)
   page-এর HTML fetch করে .teacher class-এর element parse করে।
   ============================================================
   Blogger /p/teacher.html-এ এই HTML বসাবেন:
     <div class="teacher">
       <img src="শিক্ষকের-ছবি.jpg" />
       <h3>নাম</h3>
       <p>পদবী</p>
     </div>
   ============================================================ */
async function loadTeachers() {
  const grid = document.getElementById('teacherGrid');
  try {
    // Blogger page direct fetch (same-origin হলে কাজ করবে; cross-origin হলে CORS proxy লাগবে)
    const res = await fetch(BLOG_URL + TEACHER_PAGE_PATH, { mode: 'cors' });
    if (!res.ok) throw new Error('page not found');
    const html = await res.text();
    const doc = new DOMParser().parseFromString(html, 'text/html');
    // Blogger post-body ভেতরে content থাকে; .teacher খুঁজে নাও
    const teachers = doc.querySelectorAll('.teacher');
    if (!teachers.length) throw new Error('no teachers found');
    grid.innerHTML = '';
    teachers.forEach(t => {
      const img = t.querySelector('img')?.src || 'https://via.placeholder.com/120/0d5c2e/ffffff?text=👤';
      const name = t.querySelector('h3, h4, .name')?.textContent.trim() || 'নাম পাওয়া যায়নি';
      const role = t.querySelector('p, .role')?.textContent.trim() || '';
      grid.insertAdjacentHTML('beforeend', `
        <div class="teacher-card">
          <img src="${img}" class="teacher-img" alt="${name}" loading="lazy" />
          <div class="teacher-name">${name}</div>
          <div class="teacher-role">${role}</div>
        </div>`);
    });
  } catch (err) {
    // Fallback: demo teachers
    const demo = [
      { name: 'মাওলানা আব্দুর রহমান', role: 'অধ্যক্ষ' },
      { name: 'মুফতি কামাল হোসেন', role: 'উপাধ্যক্ষ' },
      { name: 'হাফেজ আবুল কালাম', role: 'সিনিয়র শিক্ষক' },
      { name: 'মাওলানা ইউসুফ আলী', role: 'আরবি শিক্ষক' },
      { name: 'মো. রফিকুল ইসলাম', role: 'গণিত শিক্ষক' },
      { name: 'মো. সাইফুল ইসলাম', role: 'ইংরেজি শিক্ষক' },
    ];
    grid.innerHTML = '';
    demo.forEach(t => {
      grid.insertAdjacentHTML('beforeend', `
        <div class="teacher-card">
          <img src="https://api.dicebear.com/7.x/initials/svg?seed=${encodeURIComponent(t.name)}&backgroundColor=0d5c2e" class="teacher-img" alt="${t.name}" />
          <div class="teacher-name">${t.name}</div>
          <div class="teacher-role">${t.role}</div>
        </div>`);
    });
  }
}

/* ============================================================
   Helpers
   ============================================================ */
function extractFirstImage(html) {
  if (!html) return null;
  const m = html.match(/<img[^>]+src=["']([^"']+)["']/i);
  return m ? m[1] : null;
}
function extractAllImages(html) {
  if (!html) return [];
  return Array.from(html.matchAll(/<img[^>]+src=["']([^"']+)["']/gi)).map(m => m[1]);
}

/* ============================================================
   সব dynamic content লোড করো
   ============================================================ */
loadNotices();
loadBlog();
loadGallery();
loadTeachers();

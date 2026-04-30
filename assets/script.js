/* ============================================================
   মাদ্রাসা সাইট — Blogger থেকে dynamic data
   ============================================================
   👇 এখানে আপনার Blogger blog-এর URL বসান (শেষে / ছাড়া)
   ============================================================ */
const BLOG_URL = "https://madrasahtheme.blogspot.com";

// Blogger feed labels
const LABEL_NOTICE  = "notice";
const LABEL_GALLERY = "gallery";
const LABEL_TEACHER = "teacher"; 
const LABEL_NEWS    = "news"; // সাম্প্রতিক সংবাদের জন্য news লেবেল

/* ============================================================
   ১. বছর footer-এ সেট করা
   ============================================================ */
const yearEl = document.getElementById('year');
if(yearEl) yearEl.textContent = new Date().getFullYear();

/* ============================================================
   ২. সাইড ড্রয়ার মেনু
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

if(navToggle) {
    navToggle.addEventListener('click', () => {
      drawer.classList.contains('open') ? closeDrawer() : openDrawer();
    });
}

document.getElementById('drawerClose')?.addEventListener('click', closeDrawer);
drawerBackdrop?.addEventListener('click', closeDrawer);

/* ============================================================
   ৩. থিম টগল
   ============================================================ */
function applyTheme(t) {
  document.documentElement.setAttribute('data-theme', t);
  localStorage.setItem('theme', t);
  const btn = document.getElementById('themeToggle');
  if (btn) btn.textContent = t === 'dark' ? '☀️' : '🌙';
}
applyTheme(localStorage.getItem('theme') || 'light');

document.getElementById('themeToggle')?.addEventListener('click', () => {
  applyTheme(document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark');
});

/* ============================================================
   ৪. JSONP Helper (Blogger Data Fetcher)
   ============================================================ */
function jsonp(url, callbackName) {
  return new Promise((resolve, reject) => {
    const cb = callbackName + '_' + Math.floor(Math.random() * 1000000);
    window[cb] = (data) => { resolve(data); delete window[cb]; s.remove(); };
    const s = document.createElement('script');
    s.src = url + (url.includes('?') ? '&' : '?') + 'alt=json-in-script&callback=' + cb;
    s.onerror = () => { reject(new Error('Feed load failed')); s.remove(); };
    document.body.appendChild(s);
  });
}

/* ============================================================
   ৫. নোটিশ লোড (Label: notice)
   ============================================================ */
async function loadNotices() {
  const list = document.getElementById('noticeList');
  const marquee = document.getElementById('marqueeTrack');
  if(!list) return;
  try {
    const data = await jsonp(`${BLOG_URL}/feeds/posts/default/-/${LABEL_NOTICE}?max-results=8`, 'noticeCb');
    const entries = data.feed.entry || [];
    list.innerHTML = '';
    marquee.innerHTML = '';
    entries.forEach(e => {
      const title = e.title.$t;
      const link = (e.link.find(l => l.rel === 'alternate') || {}).href || '#';
      const d = new Date(e.published.$t);
      const day = d.getDate();
      const mon = d.toLocaleString('bn-BD', { month: 'short' });
      list.insertAdjacentHTML('beforeend', `<li><div class="notice-date"><strong>${day}</strong>${mon}</div><a href="${link}" class="notice-title" target="_blank">${title}</a></li>`);
      marquee.insertAdjacentHTML('beforeend', `<span><a href="${link}" target="_blank" style="color:inherit;">${title}</a></span>`);
    });
  } catch (err) {
    list.innerHTML = `<li>কোনো নোটিশ পাওয়া যায়নি।</li>`;
  }
}

/* ============================================================
   ৬. শিক্ষকদের তালিকা লোড (Label: teacher) - Clickable Version
   ============================================================ */
async function loadTeachers() {
  const grid = document.getElementById('teacherGrid');
  if(!grid) return;
  try {
    const data = await jsonp(`${BLOG_URL}/feeds/posts/default/-/${LABEL_TEACHER}?max-results=50`, 'teacherCb');
    const entries = data.feed.entry || [];
    
    if (!entries.length) throw new Error('empty');
    grid.innerHTML = '';
    entries.forEach(e => {
      const name = e.title.$t;
      const link = (e.link.find(l => l.rel === 'alternate') || {}).href || '#';
      const img = ((e.media$thumbnail && e.media$thumbnail.url) || extractFirstImage(e.content && e.content.$t) || 'https://via.placeholder.com/120/0d5c2e/ffffff?text=👤').replace('/s72-c/', '/s400/');
      const role = e.summary ? e.summary.$t.substring(0, 50) : (e.content ? e.content.$t.replace(/<[^>]*>?/gm, '').substring(0, 50) : '');

      // এখানে কার্ডটিকে <a> ট্যাগে মুড়িয়ে ক্লিকএবল করা হয়েছে
      grid.insertAdjacentHTML('beforeend', `
        <a href="${link}" target="_blank" class="teacher-card" style="text-decoration:none; color:inherit; display:block;">
          <img src="${img}" class="teacher-img" alt="${name}" loading="lazy" />
          <div class="teacher-name">${name}</div>
          <div class="teacher-role">${role}</div>
        </a>`);
    });
  } catch (err) {
    grid.innerHTML = '<p>শিক্ষক তালিকা লোড করা সম্ভব হয়নি।</p>';
  }
}

/* ============================================================
   ৭. সাম্প্রতিক সংবাদ লোড (Label: news)
   ============================================================ */
async function loadBlog() {
  const grid = document.getElementById('blogGrid');
  if(!grid) return;
  try {
    // শুধুমাত্র news ক্যাটাগরির পোস্টগুলো ফিল্টার করা হচ্ছে
    const data = await jsonp(`${BLOG_URL}/feeds/posts/default/-/${LABEL_NEWS}?max-results=6`, 'blogCb');
    const entries = data.feed.entry || [];
    
    if (!entries.length) {
        grid.innerHTML = '<p>news ক্যাটাগরিতে কোনো পোস্ট পাওয়া যায়নি।</p>';
        return;
    }

    grid.innerHTML = entries.map(e => {
      const title = e.title.$t;
      const link = (e.link.find(l => l.rel === 'alternate') || {}).href || '#';
      const thumb = ((e.media$thumbnail && e.media$thumbnail.url) || extractFirstImage(e.content?.$t) || 'https://via.placeholder.com/400x250/0d5c2e/ffffff?text=News').replace('/s72-c/', '/s400/');
      const date = new Date(e.published.$t).toLocaleDateString('bn-BD');
      
      return `
        <a href="${link}" target="_blank" class="blog-card">
          <img src="${thumb}" class="blog-thumb" alt="${title}" loading="lazy" />
          <div class="blog-info">
            <div class="blog-title">${title}</div>
            <div class="blog-meta">📅 ${date}</div>
          </div>
        </a>`;
    }).join('');
  } catch (err) { 
    grid.innerHTML = '<p>সংবাদ লোড করতে সমস্যা হয়েছে।</p>'; 
  }
}

/* ============================================================
   ৮. গ্যালারি ও লাইটবক্স
   ============================================================ */
async function loadGallery() {
  const grid = document.getElementById('galleryGrid');
  if(!grid) return;
  try {
    const data = await jsonp(`${BLOG_URL}/feeds/posts/default/-/${LABEL_GALLERY}?max-results=12`, 'galCb');
    const entries = data.feed.entry || [];
    grid.innerHTML = entries.map(e => {
      const title = e.title.$t;
      const full = (e.media$thumbnail?.url || extractFirstImage(e.content?.$t) || '').replace('/s72-c/', '/s1600/');
      return `<div class="gallery-item" onclick="openLightbox('${full}', '${title}')" style="cursor:pointer;"><img src="${full.replace('/s1600/', '/s400/')}" alt="${title}" /></div>`;
    }).join('');
  } catch (err) { }
}

const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightboxImg');
const lightboxCaption = document.getElementById('lightboxCaption');

function openLightbox(src, caption) {
  if(!lightboxImg) return;
  lightboxImg.src = src;
  lightboxCaption.textContent = caption || '';
  lightbox.hidden = false;
  document.body.style.overflow = 'hidden';
}

function closeLightbox() {
  if(lightbox) lightbox.hidden = true;
  document.body.style.overflow = '';
}

lightbox?.querySelector('.lightbox-close')?.addEventListener('click', closeLightbox);

/* ============================================================
   Helpers
   ============================================================ */
function extractFirstImage(html) {
  if (!html) return null;
  const m = html.match(/<img[^>]+src=["']([^"']+)["']/i);
  return m ? m[1] : null;
}

// Initialization
loadNotices();
loadTeachers();
loadBlog();
loadGallery();

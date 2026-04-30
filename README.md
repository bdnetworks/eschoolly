# মাদ্রাসা / স্কুল ওয়েবসাইট (Pure HTML + Blogger Backend)

Static HTML/CSS/JS site, Blogger-কে backend হিসেবে ব্যবহার করে। ডাটাবেজ লাগবে না।

## 📁 ফাইল
- `index.html` — মূল পেজ
- `assets/style.css` — সব styling
- `assets/script.js` — Blogger থেকে data load

## ⚙️ সেটআপ (৩ ধাপ)

### ধাপ ১: Blogger URL বসান
`assets/script.js` ফাইলের উপরের দিকে:
```js
const BLOG_URL = "https://yourblog.blogspot.com"; // আপনার blog URL
```

### ধাপ ২: Blogger-এ content যোগ করুন

**নোটিশ:** নতুন post লিখে `notice` label দিন।
**গ্যালারি:** ছবিসহ post লিখে `gallery` label দিন।
**ব্লগ/সংবাদ:** যেকোনো post — সব দেখাবে।

**শিক্ষক তালিকা:** Blogger-এ `Pages → New page` → URL হবে `/p/teacher.html`। ভেতরে HTML mode-এ এই ফরম্যাটে শিক্ষক যোগ করুন:
```html
<div class="teacher">
  <img src="https://example.com/teacher1.jpg" />
  <h3>মাওলানা আব্দুর রহমান</h3>
  <p>অধ্যক্ষ</p>
</div>
<div class="teacher">
  <img src="https://example.com/teacher2.jpg" />
  <h3>মুফতি কামাল হোসেন</h3>
  <p>উপাধ্যক্ষ</p>
</div>
```

### ধাপ ৩: Host করুন
- **GitHub Pages / Netlify / Vercel-এ:** ৩টা ফাইল upload করলেই হবে।
- **Blogger template হিসেবে:** Theme → Edit HTML → `index.html`-এর কোড paste করুন (CSS/JS inline করতে হবে অথবা external host থেকে link)।

## 🎨 কাস্টমাইজেশন
- রং: `style.css` উপরে `:root` ভেরিয়েবল বদলান (`--primary` ইত্যাদি)।
- লোগো / নাম: `index.html`-এ header section
- যোগাযোগ তথ্য: footer ও sidebar

## ⚠️ CORS নোট
শিক্ষক page (`/p/teacher.html`) fetch করতে browser CORS-এ আটকাতে পারে যদি site Blogger-এ host না হয়। সমাধান:
1. সাইটটাকে Blogger template হিসেবে চালান (same-origin), অথবা
2. শিক্ষকদেরও label দিয়ে post হিসেবে যোগ করুন এবং `loadTeachers()`-কে JSONP feed-এ convert করুন।

CORS সমস্যা না থাকলে demo শিক্ষকদের তথ্য fallback হিসেবে দেখাবে।

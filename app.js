/* ============================================================
   1. النصوص والترجمات
   استخدم هذا القسم لإضافة أو تغيير نصوص العربية والإنجليزية.
   ============================================================ */
const translations = {
  ar: {
    brand: "دراستي",
    welcomeTag: "تعلم بخطوة أوضح",
    welcomeTitleA: "تعلم الآن،",
    welcomeTitleB: "وتطور كل يوم",
    welcomeText: "كل دروسك في مكان واحد، تقدر تشوف الدروس وتتعلم بسهولة وبطريقة منظمة.",
    start: "ابدأ التعلم",
    continue: "متابعة التعلم",
    greeting: "مرحباً بك",
    dashboardTitle: "ماذا تريد أن تتعلم؟",
    dashboardText: "اختر المادة واستكمل رحلتك التعليمية.",
    search: "ابحث عن كورس...",
    lessons: "فيديو",
    openCourse: "فتح المراجعة",
    coursePlaylist: "قائمة الدروس",
    lesson: "الدرس",
    placeholderTitle: "الفيديو جاهز للإضافة",
    placeholderText: "استبدل رابط الفيديو بهذا الدرس من ملف app.js.",
    course: "كورس",
    nameTitle: "تعرف علينا",
    nameText: "اكتب اسمك عشان نجهز لك الواجهة.",
    namePlaceholder: "اسمك",
    nameSubmit: "متابعة",
    nameRequired: "اكتب اسمك أولاً",
    changeName: "تغيير الاسم",
    logout: "تسجيل الخروج"
  },
  en: {
    brand: "Darsti",
    welcomeTag: "Learn with clarity",
    welcomeTitleA: "Learn now,",
    welcomeTitleB: "grow every day",
    welcomeText: "All your lessons in one place, making it easy to watch and learn in an organized way.",
    start: "Start learning",
    continue: "Continue learning",
    greeting: "Welcome back",
    dashboardTitle: "What do you want to learn?",
    dashboardText: "Choose a subject and continue your learning journey.",
    search: "Search courses...",
    lessons: "videos",
    openCourse: "Open review",
    coursePlaylist: "Course playlist",
    lesson: "Lesson",
    placeholderTitle: "Ready for your video",
    placeholderText: "Replace this lesson's video URL in app.js.",
    course: "course",
    nameTitle: "Tell us your name",
    nameText: "Enter your name to personalize the platform.",
    namePlaceholder: "Your name",
    nameSubmit: "Continue",
    nameRequired: "Enter your name first",
    changeName: "Change name",
    logout: "Log out"
  }
};

/* ============================================================
   2. بيانات المواد
   أضف مادة جديدة هنا عبر id واسم عربي واسم إنجليزي ولون الكارت.
   ============================================================ */
const courses = [
  { id: "math", icon: "π", ar: "الرياضيات", en: "Mathematics", color: "linear-gradient(135deg,#7457ff,#9b83ff)" },
  { id: "science", icon: "⚗", ar: "العلوم", en: "Science", color: "linear-gradient(135deg,#20b9a5,#71d5bd)" },
  { id: "english", icon: "Aa", ar: "اللغة الإنجليزية", en: "English", color: "linear-gradient(135deg,#f6a24a,#ffc879)" },
  { id: "arabic", icon: "أ", ar: "اللغة العربية", en: "Arabic", color: "linear-gradient(135deg,#ed6975,#ff9a9f)" },
  { id: "history", icon: "⌛", ar: "التاريخ", en: "History", color: "linear-gradient(135deg,#9b63d7,#c89bf1)" }
];

/* ============================================================
   3. روابط الفيديو - المكان الأساسي للإضافة
   ضع الرابط داخل علامة "" أمام كل درس:
   - ملف MP4 محلي: "videos/math/01.mp4"
   - YouTube: "https://youtu.be/VIDEO_ID"
   - منصة أخرى: رابط Embed الكامل

   كل مادة فيها درس واحد فقط حاليًا.
   ضع رابط الفيديو مكان "" للمادة المطلوبة.
   ============================================================ */
const courseVideos = {
  math: ["https://www.youtube.com/embed/oOGOwnWqmRk?si=wQq3bM14WIjaoGrW"],
  science: ["https://www.youtube.com/embed/Z1A_6H7r7F0?si=ESCP9tsct7z1Yy_D"],
  english: ["https://www.youtube.com/embed/l_WdAMEjWPw?si=aWbUHgV-RYtH6uS9"],
  arabic: ["https://www.youtube.com/embed/oB91irMvp5c?si=FeT-FDVqzbj8oUR3"],
  history: ["https://www.youtube.com/embed/In0zCOrlDfw?si=cPedfiudzVP1E5Rb"]
};

/* ============================================================
   4. أسماء الدروس
   كل مادة تعرض درس مراجعة واحدًا. عدّل الاسم هنا إذا احتجت.
   ============================================================ */
const lessonNames = {
  ar: ["مراجعة الترم الأول — أولى ثانوي"],
  en: ["First-term review — Grade 10"]
};

/* ============================================================
   5. حالة الموقع والوظائف العامة
   تحفظ اللغة والثيم والاسم تلقائيًا في Local Storage.
   ============================================================ */
const state = {
  lang: localStorage.getItem("study-lang") || "en",
  theme: localStorage.getItem("study-theme") || "light",
  search: "",
  userName: localStorage.getItem("study-user-name") || ""
};

document.documentElement.dataset.theme = state.theme;
document.documentElement.lang = state.lang;
document.documentElement.dir = state.lang === "ar" ? "rtl" : "ltr";

function t(key) {
  return translations[state.lang][key];
}

/* ============================================================
   6. تعريفات الأيقونات
   SVG صغير مضمّن داخل الكود بدون مكتبات خارجية.
   ============================================================ */
function icon(name) {
  const icons = {
    moon: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg>',
    sun: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.42 1.42M17.65 17.65l1.42 1.42M2 12h2M20 12h2M4.93 19.07l1.42-1.42M17.65 6.35l1.42-1.42"/></svg>',
    globe: '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a15 15 0 0 1 0 18M12 3a15 15 0 0 0 0 18"/></svg>',
    search: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/></svg>',
    play: '<svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>',
    book: '<svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20V4H6.5A2.5 2.5 0 0 0 4 6.5z"/><path d="M4 6.5v13A2.5 2.5 0 0 0 6.5 22H20v-5"/></svg>',
    arrow: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 12h14M13 6l6 6-6 6"/></svg>'
  };
  return icons[name] || "";
}

function getUserInitial() {
  const name = state.userName.trim();
  if (!name) return state.lang === "ar" ? "م" : "U";
  const initial = Array.from(name)[0];
  return state.lang === "en" ? initial.toUpperCase() : initial;
}

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

/* ============================================================
   7. إعدادات اللغة والثيم والحساب
   ============================================================ */
function setLanguage(lang) {
  state.lang = lang;
  localStorage.setItem("study-lang", lang);
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
  render();
}

function toggleTheme() {
  state.theme = state.theme === "light" ? "dark" : "light";
  localStorage.setItem("study-theme", state.theme);
  document.documentElement.dataset.theme = state.theme;
  render();
}

function openNameModal() {
  if (document.getElementById("nameModalBackdrop")) return;

  document.body.insertAdjacentHTML("beforeend", `
    <div class="name-modal-backdrop" id="nameModalBackdrop">
      <form class="name-modal" id="nameForm">
        <span class="eyebrow">${t("nameTitle")}</span>
        <h2>${t("nameText")}</h2>
        <input id="userNameInput" type="text" maxlength="40" autocomplete="name" placeholder="${t("namePlaceholder")}" value="${escapeHtml(state.userName)}" required>
        <p class="name-error" id="nameError" role="alert"></p>
        <button class="primary-button" type="submit">${t("nameSubmit")}</button>
      </form>
    </div>`);

  const input = document.getElementById("userNameInput");
  input.focus();
  input.select();

  document.getElementById("nameForm").addEventListener("submit", event => {
    event.preventDefault();
    const name = input.value.trim();
    if (!name) {
      document.getElementById("nameError").textContent = t("nameRequired");
      input.focus();
      return;
    }
    state.userName = name;
    localStorage.setItem("study-user-name", name);
    document.getElementById("nameModalBackdrop")?.remove();
    render();
  });
}

/* ============================================================
   8. هيكل الصفحات والأحداث المشتركة
   ============================================================ */
function shell(content) {
  return `
    <div class="app-shell">
      <header class="topbar">
        <a class="brand" href="#/" aria-label="${t("brand")}">
          <span class="brand-mark">${icon("book")}</span>
          <span>${t("brand")}</span>
        </a>
        <div class="top-actions">
          <button class="language-button" id="languageToggle" title="Change language">${icon("globe")}<bdi>${state.lang === "ar" ? "English" : "العربية"}</bdi></button>
          <button class="icon-button" id="themeToggle" title="Toggle theme">${icon(state.theme === "light" ? "moon" : "sun")}</button>
          <div class="account-menu">
            <button class="avatar" id="accountButton" type="button" aria-haspopup="menu" aria-expanded="false" aria-label="Account">${getUserInitial()}</button>
            <div class="account-dropdown" id="accountDropdown" role="menu">
              <div class="account-name">${escapeHtml(state.userName || getUserInitial())}</div>
              <button type="button" id="changeNameButton" role="menuitem">${t("changeName")}</button>
              <button type="button" id="logoutButton" role="menuitem">${t("logout")}</button>
            </div>
          </div>
        </div>
      </header>
      ${content}
    </div>`;
}

function bindCommonActions() {
  document.getElementById("languageToggle")?.addEventListener("click", () => setLanguage(state.lang === "ar" ? "en" : "ar"));
  document.getElementById("themeToggle")?.addEventListener("click", toggleTheme);

  const accountButton = document.getElementById("accountButton");
  const accountDropdown = document.getElementById("accountDropdown");
  accountButton?.addEventListener("click", event => {
    event.stopPropagation();
    const isOpen = accountDropdown.classList.toggle("open");
    accountButton.setAttribute("aria-expanded", String(isOpen));
  });

  document.getElementById("changeNameButton")?.addEventListener("click", () => {
    accountDropdown.classList.remove("open");
    accountButton.setAttribute("aria-expanded", "false");
    openNameModal();
  });

  document.getElementById("logoutButton")?.addEventListener("click", () => {
    state.userName = "";
    localStorage.removeItem("study-user-name");
    const shouldRenderNow = !location.hash || location.hash === "#/";
    location.hash = "#/";
    if (shouldRenderNow) render();
  });

  document.addEventListener("click", () => {
    accountDropdown?.classList.remove("open");
    accountButton?.setAttribute("aria-expanded", "false");
  });

  document.addEventListener("keydown", event => {
    if (event.key === "Escape") {
      accountDropdown?.classList.remove("open");
      accountButton?.setAttribute("aria-expanded", "false");
    }
  });
}

/* ============================================================
   9. صفحة الترحيب
   ============================================================ */
function renderWelcome() {
  document.getElementById("app").innerHTML = `
    <main class="welcome-page">
      <button class="language-button welcome-language" id="languageToggle" dir="${state.lang === "ar" ? "ltr" : "rtl"}">${icon("globe")}<bdi>${state.lang === "ar" ? "English" : "العربية"}</bdi></button>
      <section class="welcome-copy">
        <span class="eyebrow">${t("welcomeTag")}</span>
        <h1>${t("welcomeTitleA")}<br><span>${t("welcomeTitleB")}</span></h1>
        <p>${t("welcomeText")}</p>
        <div class="welcome-actions">
          <button class="primary-button" id="startLearning">${t("start")}</button>
        </div>
      </section>
      <section class="welcome-art" aria-hidden="true">
      </section>
      ${state.userName ? "" : `
        <div class="name-modal-backdrop" id="nameModalBackdrop">
          <form class="name-modal" id="nameForm">
            <span class="eyebrow">${t("nameTitle")}</span>
            <h2>${t("nameText")}</h2>
            <input id="userNameInput" type="text" maxlength="40" autocomplete="name" placeholder="${t("namePlaceholder")}" required>
            <p class="name-error" id="nameError" role="alert"></p>
            <button class="primary-button" type="submit">${t("nameSubmit")}</button>
          </form>
        </div>`}
    </main>`;
  document.getElementById("languageToggle").addEventListener("click", () => setLanguage(state.lang === "ar" ? "en" : "ar"));
  document.getElementById("startLearning").addEventListener("click", () => location.hash = "#/courses");

  document.getElementById("nameForm")?.addEventListener("submit", event => {
    event.preventDefault();
    const input = document.getElementById("userNameInput");
    const name = input.value.trim();
    if (!name) {
      document.getElementById("nameError").textContent = t("nameRequired");
      input.focus();
      return;
    }
    state.userName = name;
    localStorage.setItem("study-user-name", name);
    document.getElementById("nameModalBackdrop")?.remove();
    render();
  });
}

/* ============================================================
   10. صفحة الكورسات وبطاقاتها والسيرش
   ============================================================ */
function getCourseCards() {
  return courses.filter(course => {
    const name = state.lang === "ar" ? course.ar : course.en;
    return name.toLowerCase().includes(state.search.toLowerCase());
  }).map(course => {
    const name = state.lang === "ar" ? course.ar : course.en;
    const videoCount = courseVideos[course.id].filter(Boolean).length;
    const courseStats = videoCount > 0
      ? `<div class="course-meta"><span>${videoCount} ${t("lessons")}</span></div>`
      : "";
    return `
      <article class="course-card">
        <div class="course-cover" style="background:${course.color}">
          <h3>${name}</h3>
        </div>
        <div class="course-body">
          ${courseStats}
          <button class="course-button" data-course="${course.id}">${t("openCourse")} ${icon("arrow")}</button>
        </div>
      </article>`;
  }).join("");
}

function bindCourseButtons() {
  document.querySelectorAll("[data-course]").forEach(button => {
    button.addEventListener("click", () => location.hash = `#/course/${button.dataset.course}`);
  });
}

function renderDashboard() {
  const cards = getCourseCards();

  document.getElementById("app").innerHTML = shell(`
    <main class="container main-content">
      <div class="hero-row">
        <div>
          <p class="eyebrow">${t("greeting")} 👋</p>
          <h1>${t("dashboardTitle")}</h1>
          <p>${t("dashboardText")}</p>
        </div>
        <label class="search-box">${icon("search")}<input id="courseSearch" type="search" dir="auto" placeholder="${t("search")}" value="${state.search}" aria-label="${t("search")}"></label>
      </div>
      <section class="course-grid">${cards}</section>
    </main>`);

  bindCommonActions();
  document.getElementById("courseSearch").addEventListener("input", event => {
    state.search = event.target.value;
    document.querySelector(".course-grid").innerHTML = getCourseCards();
    bindCourseButtons();
  });
  bindCourseButtons();
}

/* ============================================================
   11. صفحة الكورس ومشغل الفيديو وقائمة الدروس
   ============================================================ */
function renderCourse(courseId) {
  const course = courses.find(item => item.id === courseId) || courses[0];
  const courseName = state.lang === "ar" ? course.ar : course.en;
  const activeLesson = 0;
  const videoSource = courseVideos[course.id]?.[activeLesson] || "";
  const videoCount = courseVideos[course.id].filter(Boolean).length;

  function renderVideo(source) {
    /* إذا كان الرابط فارغًا، سيظهر مكان مؤقت للفيديو.
       إذا كان MP4/WEBM/OGG سيشغل بالعنصر video.
       إذا كان YouTube أو Embed فسيشغل داخل iframe. */
    if (!source) {
      return `
        <div class="video-placeholder">
          <div class="video-placeholder-inner">
            <div class="play-button">${icon("play")}</div>
            <h2>${t("placeholderTitle")}</h2>
            <p>${t("placeholderText")}</p>
          </div>
        </div>`;
    }

    if (/\.(mp4|webm|ogg)(\?.*)?$/i.test(source)) {
      return `<video src="${source}" controls playsinline preload="metadata" aria-label="${lessonNames[state.lang][activeLesson]}"></video>`;
    }

    let embedSource = source;
    const youtubeMatch = source.match(/(?:youtube\.com\/(?:watch\?v=|embed\/)|youtu\.be\/)([\w-]+)/);
    if (youtubeMatch) embedSource = `https://www.youtube.com/embed/${youtubeMatch[1]}`;

    return `<iframe src="${embedSource}" title="${lessonNames[state.lang][activeLesson]}" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>`;
  }

  const lessons = lessonNames[state.lang].map((name, index) => `
    <button class="lesson-item ${index === activeLesson ? "active" : ""}" data-lesson="${index}">
      <span class="lesson-number">${String(index + 1).padStart(2, "0")}</span>
      <span class="lesson-name"><strong>${name}</strong><small>${t("lesson")} ${index + 1}</small></span>
    </button>`).join("");

  document.getElementById("app").innerHTML = shell(`
    <main class="container main-content">
      <div class="hero-row">
        <div>
          <p class="eyebrow">${courseName}</p>
          <h1>${lessonNames[state.lang][activeLesson]}</h1>
        </div>
      </div>
      <section class="course-layout">
        <div>
          <div class="video-panel">
            ${renderVideo(videoSource)}
          </div>
          <article class="lesson-details">
            <h2>${t("lesson")} ${activeLesson + 1}: ${lessonNames[state.lang][activeLesson]}</h2>
            ${videoCount > 0 ? `<p>${courseName}</p>` : ""}
          </article>
        </div>
        <aside class="playlist">
          <div class="playlist-header"><h3>${t("coursePlaylist")}</h3></div>
          ${lessons}
        </aside>
      </section>
    </main>`);

  bindCommonActions();
}

/* ============================================================
   12. موجه الصفحات
   يعرض الصفحة المناسبة وفق عنوان Hash في المتصفح.
   ============================================================ */
function render() {
  const hash = location.hash || "#/";
  if (hash === "#/" || hash === "") renderWelcome();
  else if (hash === "#/courses") renderDashboard();
  else if (hash.startsWith("#/course/")) renderCourse(hash.split("/")[2]);
  else location.hash = "#/";
}

window.addEventListener("hashchange", render);
render();

/* ==========================================================================
   HERMENEUTICA — Cookbook Workbench Controller (assets/js/handbook.js)
   - Light / Dark Theme Switch (hermeneutica_theme)
   - Instant Bilingual Engine (EN ⇄ 繁體中文, hermeneutica_lang)
   - 35-Chapter Reading Progress Tracker (hermeneutica_completed_v1)
   - Global ⌘K / "/" Search Dialog (Chapters + Bilingual Glossary)
   - Mobile Drawer (<1280px) & Sidebar Scroll Persistence
   - SBL Footnote Popovers, Footnote Filter & Inline Glossary Popovers
   - On-This-Page Scroll-Spy & Searchable Dictionary Controller
   ========================================================================== */

(function () {
  'use strict';

  const LANG_KEY = 'hermeneutica_lang';
  const THEME_KEY = 'hermeneutica_theme';
  const DONE_KEY = 'hermeneutica_completed_v1';
  const SCROLL_KEY = 'hermeneutica_sidebar_scroll';
  let lastClickedPill = null;

  /* ------------------------------------------------------------------------
     Canonical 35-Chapter Curriculum Registry (mirrors Cookbook curriculum)
     ------------------------------------------------------------------------ */
  const CURRICULUM = [
    {
      groupEn: 'Overview', groupZh: '總論',
      items: [
        { id: 'page_01', num: '01', href: 'index.html', en: 'Foundations of Biblical Hermeneutics', zh: '聖經詮釋學導論與總體架構', sumEn: 'Epistemology, speech-act meaning, and five-part architecture', sumZh: '認識論、言語行動意義論與五部全典架構' }
      ]
    },
    {
      groupEn: 'Part I · History', groupZh: '第一部 · 詮釋史學',
      items: [
        { id: 'page_02', num: '02', href: 'part1/index.html', en: 'Part I Intro: Historiography', zh: '第一部導論：詮釋史學總覽', sumEn: 'Seven epochs of biblical interpretation across two millennia', sumZh: '跨越兩千年的聖經詮釋七大歷史時期總覽' },
        { id: 'page_03', num: '03', href: 'part1/epoch-1-inner-biblical-second-temple.html', en: 'Epoch 1 · Second Temple & LXX/Targum', zh: '時期一 · 聖經內部與第二聖殿釋經', sumEn: 'Inner-biblical exegesis, Septuagint, Qumran Pesher, and Targumim', sumZh: '聖經內部釋經、七十士譯本、昆蘭佩謝爾與亞蘭文他爾根' },
        { id: 'page_04', num: '04', href: 'part1/epoch-2-patristic-alexandria-antioch.html', en: 'Epoch 2 · Patristic: Alexandria & Antioch', zh: '時期二 · 教父時期：亞歷山大與安提阿', sumEn: 'Philonic-Origenic allegory vs. Antiochene historical theōria', sumZh: '亞歷山大寓意解經與安提阿歷史預表理論解經之張力' },
        { id: 'page_05', num: '05', href: 'part1/epoch-3-medieval-quadriga-rabbinic.html', en: 'Epoch 3 · Medieval Quadriga & Rabbinics', zh: '時期三 · 中世紀四重解經與拉比傳統', sumEn: 'Fourfold Quadriga, Victorine literalism, and Rabbinic PaRDeS', sumZh: '四重解經、聖維克多字面轉向與拉比 PaRDeS 詮釋傳統' },
        { id: 'page_06', num: '06', href: 'part1/epoch-4-reformation-grammatico-historical.html', en: 'Epoch 4 · Reformation & Confessional Era', zh: '時期四 · 宗教改革與文法歷史解經', sumEn: 'Sola Scriptura, sensus literalis, and humanist ad fontes philology', sumZh: '唯獨聖經、字面本意與人文主義回歸原典語文學' },
        { id: 'page_07', num: '07', href: 'part1/epoch-5-enlightenment-philosophical.html', en: 'Epoch 5 · Enlightenment & Philosophical', zh: '時期五 · 歷史批判與哲學詮釋學', sumEn: 'Historical criticism, Schleiermacher, Gadamer, and Ricoeur', sumZh: '歷史批判學派、施萊馬赫、高達美與呂格爾哲學詮釋學' },
        { id: 'page_08', num: '08', href: 'part1/epoch-6-linguistic-discourse-canonical.html', en: 'Epoch 6 · Linguistic, Discourse & Canonical', zh: '時期六 · 現代語言、語篇與正典轉向', sumEn: 'James Barr, SFL discourse linguistics, verbal aspect, and Childs', sumZh: '巴爾語義學革命、語篇分析、動詞體貌與正典進路' },
        { id: 'page_09', num: '09', href: 'part1/epoch-7-contemporary-integrated-exegesis.html', en: 'Epoch 7 · Contemporary Integrated Exegesis', zh: '時期七 · 當代整合神學釋經', sumEn: 'Theological interpretation of Scripture and epistemic control', sumZh: '聖經神學詮釋運動與當代跨學科認識論控管' }
      ]
    },
    {
      groupEn: 'Part II · Six Pillars', groupZh: '第二部 · 六大支柱',
      items: [
        { id: 'page_10', num: '10', href: 'part2/index.html', en: 'Part II Intro: Hierarchy of Evidence', zh: '第二部導論：證據階層與方法總綱', sumEn: 'Weighing lexical, syntactic, textual, and historical evidence', sumZh: '詞彙、句法、文本與歷史證據之優先次序與方法總綱' },
        { id: 'page_11', num: '11', href: 'part2/pillar-1-macro-literary-discourse.html', en: 'Pillar 1 · Macro-Literary Architecture', zh: '支柱一 · 書卷宏觀文學結構與語篇', sumEn: 'Pericope delimitation, inclusio, chiasm, and discourse flow', sumZh: '段落界定、首尾呼應、交錯結構與宏觀語篇脈絡' },
        { id: 'page_12', num: '12', href: 'part2/pillar-2-syntax-verbal-aspect.html', en: 'Pillar 2 · Original-Language Syntax & Aspect', zh: '支柱二 · 原文句法與動詞體貌', sumEn: 'Greek and Hebrew verbal aspect, prominence, and clause syntax', sumZh: '希臘文與希伯來文動詞體貌、語篇凸顯與子句句法' },
        { id: 'page_13', num: '13', href: 'part2/pillar-3-intertextuality-vorlage.html', en: 'Pillar 3 · Textual Criticism & Intertextuality', zh: '支柱三 · 文本批判、底本與經文互涉', sumEn: 'MT/LXX Vorlage alignment and Hays/Beale echo criteria', sumZh: 'MT 與 LXX 底本對勘及海斯／畢爾正典互涉準則' },
        { id: 'page_14', num: '14', href: 'part2/pillar-4-historical-comparative-horizons.html', en: 'Pillar 4 · ANE, Second Temple & Greco-Roman', zh: '支柱四 · 古近東、第二聖殿與希羅處境', sumEn: 'Comparative ancient Near Eastern, Jewish, and Roman civic worlds', sumZh: '古代近東、第二聖殿猶太與希羅城邦處境比較視域' },
        { id: 'page_15', num: '15', href: 'part2/pillar-5-exegetical-fallacies-verification.html', en: 'Pillar 5 · Carson Fallacies & Epistemic Audit', zh: '支柱五 · 釋經謬誤診斷與證據檢證', sumEn: 'Root fallacy, illegitimate totality transfer, and parallelomania', sumZh: '詞根謬誤、非法全體轉移、平行狂熱與證據審核' },
        { id: 'page_16', num: '16', href: 'part2/pillar-6-pericopal-theology-synthesis.html', en: 'Pillar 6 · Pericopal Theology & Big Idea', zh: '支柱六 · 段落神學與統一神學命題', sumEn: 'Synthesizing exegetical findings into canonical theology', sumZh: '從釋經證據匯聚為段落神學與統一講道命題' }
      ]
    },
    {
      groupEn: 'Part III · Genres', groupZh: '第三部 · 正典文體',
      items: [
        { id: 'page_17', num: '17', href: 'part3/index.html', en: 'Part III Intro: Genre Competence', zh: '第三部導論：正典文體詮釋總覽', sumEn: 'Genre as communicative contract across the biblical canon', sumZh: '作為溝通契約的正典文體意識與詮釋準則總覽' },
        { id: 'page_18', num: '18', href: 'part3/torah-law-and-narrative.html', en: 'Genre 1 · Torah Law & Biblical Narrative', zh: '文體一 · 聖約律法與聖經敘事學', sumEn: 'Covenantal apodictic/casuistic law and Hebrew narrative poetics', sumZh: '聖約絕對／案例律法與希伯來敘事詩學分析' },
        { id: 'page_19', num: '19', href: 'part3/poetry-wisdom-and-prophecy.html', en: 'Genre 2 · Poetry, Wisdom & Prophecy', zh: '文體二 · 詩歌、智慧文學與先知神諭', sumEn: 'Parallelism, proverbial probability, and covenant lawsuit oracles', sumZh: '平行體詩學、箴言蓋然性與先知聖約訴訟神諭' },
        { id: 'page_20', num: '20', href: 'part3/epistles-rhetoric-and-apocalyptic.html', en: 'Genre 3 · Epistles, Rhetoric & Apocalyptic', zh: '文體三 · 新約書信修辭與啟示文學', sumEn: 'Occasional letters, Greco-Roman rhetoric, and symbolic apocalypse', sumZh: '處境性書信、希羅修辭結構與象徵性啟示文學' }
      ]
    },
    {
      groupEn: 'Part IV · Digital Humanities', groupZh: '第四部 · 數位人文導論',
      items: [
        { id: 'page_21', num: '21', href: 'part4/index.html', en: 'Part IV Intro: Digital Humanities', zh: '第四部導論：數位人文導論總覽', sumEn: 'Bridging classical philology with AI and computational methods', sumZh: '連結古典語文學與 AI 及計算人文方法的完整路徑' },
        { id: 'page_22', num: '22', href: 'part4/ch1-ai-foundations-vectors.html', en: 'IV.1 · AI Foundations, LLMs & Vectors', zh: 'IV.1 · AI 基礎、大型語言模型與向量空間', sumEn: 'Token prediction, context windows, and semantic vector geometry', sumZh: '詞元預測、上下文視窗衰減與高維語義向量檢索' },
        { id: 'page_23', num: '23', href: 'part4/ch2-agents-tools-react.html', en: 'IV.2 · Agents, Tools & the ReAct Loop', zh: 'IV.2 · AI 代理、工具呼叫與 ReAct 循環', sumEn: 'Tool-grounded reasoning loops replacing unverified chat output', sumZh: '以工具呼叫與 ReAct 循環取代未經核實的純對話輸出' },
        { id: 'page_24', num: '24', href: 'part4/ch3-agent-skills-methodology.html', en: 'IV.3 · Encoding Method as Agent Skills', zh: 'IV.3 · 將釋經方法論編碼為代理技能', sumEn: 'Composable SKILL.md playbooks for repeatable exegetical rigor', sumZh: '將六大支柱與文體規範封裝為可重用的代理技能模組' },
        { id: 'page_25', num: '25', href: 'part4/ch4-digital-corpora-knowledge-graphs.html', en: 'IV.4 · Digital Corpora & Knowledge Graphs', zh: 'IV.4 · 數位原典標註與知識圖譜建構', sumEn: 'OpenGNT, Sefaria, ETCBC morphology, and scholarly graph links', sumZh: 'OpenGNT、Sefaria 原典標註與跨文本知識圖譜' },
        { id: 'page_26', num: '26', href: 'part4/ch5-computational-text-analysis.html', en: 'IV.5 · Computational Text Analysis', zh: 'IV.5 · 計算文本分析（KWIC/搭配/對勘）', sumEn: 'KWIC concordances, collocation statistics, and synoptic alignment', sumZh: 'KWIC 語境索引、詞彙搭配統計與平行經文對勘' },
        { id: 'page_27', num: '27', href: 'part4/ch6-multi-agent-peer-review.html', en: 'IV.6 · Multi-Agent Research & Peer Review', zh: 'IV.6 · 多代理協作研究與自動同儕審查', sumEn: 'Specialist role separation and adversarial verification loops', sumZh: '專家角色分工與對抗式自動同儕審查機制' }
      ]
    },
    {
      groupEn: 'Part V · Digital Hermeneutics', groupZh: '第五部 · 數位詮釋學',
      items: [
        { id: 'page_28', num: '28', href: 'part5/index.html', en: 'Part V Intro: Digital Hermeneutics', zh: '第五部導論：數位詮釋學總覽', sumEn: 'The Digital Hermeneutics Framework (DHF) pilot architecture', sumZh: '數位詮釋學框架（DHF）系統架構與試點全景' },
        { id: 'page_29', num: '29', href: 'part5/ch1-epistemic-crisis-adoption.html', en: 'V.1 · Epistemic Crisis & 5 Adoption Stages', zh: 'V.1 · 認識論危機與 AI 採用五階演進', sumEn: 'Diagnosing AI hallucination and progressing from chat to swarms', sumZh: '診斷 AI 幻覺危機並梳理從對話到自主蜂群的五階演進' },
        { id: 'page_30', num: '30', href: 'part5/ch2-two-hands-llm-wiki.html', en: 'V.2 · Two Hands & 6-Tier LLM Wiki (L0–L5)', zh: 'V.2 · 雙手一心與六層複利 LLM 維基', sumEn: 'Compounding exegetical memory from L0 raw traces to L5 gaps', sumZh: '從 L0 原始紀錄到 L5 研究缺口的六層複利知識庫' },
        { id: 'page_31', num: '31', href: 'part5/ch3-disciplinary-council-carson-gate.html', en: 'V.3 · 12+1 Council & Carson Integrity Gate', zh: 'V.3 · 12+1 學科議會與卡森誠信閘門', sumEn: 'Multi-specialist exegetical council with deterministic fallacy gate', sumZh: '十二學科專家議會與確定性卡森釋經謬誤閘門' },
        { id: 'page_32', num: '32', href: 'part5/ch4-evidentiary-engine-swarm.html', en: 'V.4 · Evidentiary Engine & 10-Role Swarm', zh: 'V.4 · 原典證據引擎與十角自主蜂群', sumEn: 'Zero-ghost provenance pipelines and modular 20k-char orchestration', sumZh: '零幽靈頁碼原典證據引擎與十角蜂群模組化編排' },
        { id: 'page_33', num: '33', href: 'part5/ch5-floor-scoring-downstream-scaling.html', en: 'V.5 · Floor Scoring, Downstream & Scaling', zh: 'V.5 · 硬底線評分、下游應用與全正典擴展', sumEn: 'Non-compensatory floor scoring and sermon/study downstream apps', sumZh: '不可補償硬底線評分、講道查經應用與全正典擴展' },
        { id: 'page_34', num: '34', href: 'part5/ch6-magnifica-humanitas-reflection.html', en: 'V.6 · Magnifica Humanitas Reflection', zh: 'V.6 · 《宏偉人性》神學與倫理反思', sumEn: 'Theological and ethical reflection on human agency in the AI era', sumZh: 'AI 時代人類主體性、靈性辨識與《宏偉人性》神學反思' }
      ]
    },
    {
      groupEn: 'Reference', groupZh: '工具書',
      items: [
        { id: 'page_35', num: '35', href: 'dictionary.html', en: 'Dictionary of Biblical & Digital Hermeneutics', zh: '聖經與數位詮釋學雙語詞典', sumEn: 'Searchable bilingual lexicon across classical and digital terms', sumZh: '可檢索之古典釋經學與數位詮釋學雙語專業詞典' }
      ]
    }
  ];

  const ALL_PAGES = CURRICULUM.reduce(function (acc, g) {
    return acc.concat(g.items.map(function (it) {
      return Object.assign({}, it, { groupEn: g.groupEn, groupZh: g.groupZh });
    }));
  }, []);

  function getBasePrefix() {
    const p = window.location.pathname || '';
    return /\/part[1-5]\//.test(p) ? '../' : '';
  }

  function getCurrentPageId() {
    return document.body.getAttribute('data-page-id') || 'page_01';
  }

  function getActiveLang() {
    const saved = localStorage.getItem(LANG_KEY);
    return (saved === 'zh' || saved === 'en') ? saved : 'en';
  }

  function getCompletedSet() {
    try {
      const raw = JSON.parse(localStorage.getItem(DONE_KEY) || '[]');
      return new Set(Array.isArray(raw) ? raw : []);
    } catch (e) {
      return new Set();
    }
  }

  function saveCompletedSet(set) {
    try {
      localStorage.setItem(DONE_KEY, JSON.stringify(Array.from(set)));
    } catch (e) {}
  }

  /* ------------------------------------------------------------------------
     1. Theme Engine (Light / Dark, synced with Cookbook tokens.css)
     ------------------------------------------------------------------------ */
  function getActiveTheme() {
    return document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light';
  }

  function applyTheme(theme) {
    if (theme === 'dark') {
      document.documentElement.dataset.theme = 'dark';
    } else {
      delete document.documentElement.dataset.theme;
    }
    try { localStorage.setItem(THEME_KEY, JSON.stringify(theme)); } catch (e) {}
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', theme === 'dark' ? '#101419' : '#ffffff');
    const btn = document.getElementById('theme-toggle-btn');
    if (btn) {
      const isDark = theme === 'dark';
      btn.setAttribute('aria-label', isDark ? 'Switch to light theme' : 'Switch to dark theme');
      btn.setAttribute('title', isDark ? 'Switch to light theme' : 'Switch to dark theme');
      btn.innerHTML = isDark
        ? '<svg class="icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/></svg>'
        : '<svg class="icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/></svg>';
    }
  }

  function initThemeToggle() {
    applyTheme(getActiveTheme());
    const btn = document.getElementById('theme-toggle-btn');
    if (btn) {
      btn.addEventListener('click', function () {
        applyTheme(getActiveTheme() === 'dark' ? 'light' : 'dark');
      });
    }
  }

  /* ------------------------------------------------------------------------
     2. Bilingual Engine (EN ⇄ zh-TW)
     ------------------------------------------------------------------------ */
  function applyLanguage(lang) {
    document.body.setAttribute('data-active-lang', lang);
    document.documentElement.setAttribute('lang', lang === 'zh' ? 'zh-Hant' : 'en');
    try { localStorage.setItem(LANG_KEY, lang); } catch (e) {}
    document.dispatchEvent(new CustomEvent('hermeneutica:langchange', { detail: { lang: lang } }));

    const toggleLabel = document.getElementById('lang-toggle-label');
    if (toggleLabel) {
      toggleLabel.textContent = lang === 'en' ? '繁中' : 'EN';
    }

    const searchInput = document.getElementById('fn-search-input');
    if (searchInput) {
      searchInput.placeholder = lang === 'en'
        ? 'Filter SBL footnotes by scholar, work, or topic...'
        : '搜尋本章學術腳註（學者、書名或關鍵字）...';
    }

    const dictInput = document.getElementById('dict-search-input');
    if (dictInput) {
      dictInput.placeholder = lang === 'en'
        ? 'Search glossary terms (EN / 繁體中文 / Greek / Hebrew)...'
        : '搜尋詞典條目（中文、英文、希臘文或希伯來文）...';
    }
  }

  function initLanguageToggle() {
    applyLanguage(getActiveLang());
    const btn = document.getElementById('lang-toggle-btn');
    if (btn) {
      btn.addEventListener('click', function () {
        applyLanguage(getActiveLang() === 'en' ? 'zh' : 'en');
      });
    }
  }

  /* ------------------------------------------------------------------------
     3. Reading Progress & Completion Engine (Sidebar + Path + Footer)
     ------------------------------------------------------------------------ */
  const CHECK_SVG = '<svg class="icon" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg>';

  function syncProgressUI() {
    const done = getCompletedSet();
    const total = ALL_PAGES.length;
    const count = done.size;
    const pct = Math.round((count / total) * 100);
    const currentId = getCurrentPageId();

    const fill = document.getElementById('sidebar-progress-fill');
    if (fill) fill.style.width = pct + '%';

    const countEl = document.getElementById('sidebar-progress-count');
    if (countEl) countEl.innerHTML = count + ' <span>/ ' + total + '</span>';

    document.querySelectorAll('.lesson-link[data-page-target]').forEach(function (link) {
      const id = link.getAttribute('data-page-target');
      const isDone = done.has(id);
      link.classList.toggle('completed', isDone);
      const numEl = link.querySelector('.lesson-number');
      if (numEl) {
        numEl.innerHTML = isDone ? CHECK_SVG : (link.getAttribute('data-page-num') || '');
      }
    });

    document.querySelectorAll('.path-row[data-page-target]').forEach(function (row) {
      const id = row.getAttribute('data-page-target');
      const isDone = done.has(id);
      row.classList.toggle('is-complete', isDone);
      const pill = row.querySelector('.path-state');
      if (pill) {
        pill.innerHTML = isDone ? CHECK_SVG : (row.getAttribute('data-page-num') || '');
      }
    });

    const completeBtn = document.getElementById('mark-complete-btn');
    const nextLink = document.getElementById('lesson-next-link');
    if (completeBtn) {
      const isCurDone = done.has(currentId);
      completeBtn.classList.toggle('is-done', isCurDone);
      completeBtn.setAttribute('aria-pressed', isCurDone ? 'true' : 'false');
      completeBtn.innerHTML = isCurDone
        ? CHECK_SVG + ' <span data-lang="en">Completed</span><span data-lang="zh">已完成閱讀</span>'
        : '<span data-lang="en">Mark as completed</span><span data-lang="zh">標記為已讀完</span>';
      if (nextLink) {
        nextLink.classList.toggle('is-recommended', isCurDone);
      }
    }

    const headerStatus = document.getElementById('topbar-done-badge');
    if (headerStatus) {
      headerStatus.classList.toggle('is-visible', done.has(currentId));
    }
  }

  function initProgressTracking() {
    syncProgressUI();

    const completeBtn = document.getElementById('mark-complete-btn');
    if (completeBtn) {
      completeBtn.addEventListener('click', function () {
        const done = getCompletedSet();
        const cur = getCurrentPageId();
        if (done.has(cur)) done.delete(cur);
        else done.add(cur);
        saveCompletedSet(done);
        syncProgressUI();
      });
    }

    const resetBtn = document.getElementById('reset-progress-btn');
    const resetDialog = document.getElementById('reset-dialog');
    if (resetBtn && resetDialog) {
      resetBtn.addEventListener('click', function () {
        if (typeof resetDialog.showModal === 'function') resetDialog.showModal();
        else {
          saveCompletedSet(new Set());
          syncProgressUI();
        }
      });
      const confirmBtn = document.getElementById('reset-confirm-btn');
      const cancelBtn = document.getElementById('reset-cancel-btn');
      if (confirmBtn) {
        confirmBtn.addEventListener('click', function () {
          saveCompletedSet(new Set());
          syncProgressUI();
          resetDialog.close();
        });
      }
      if (cancelBtn) {
        cancelBtn.addEventListener('click', function () { resetDialog.close(); });
      }
      resetDialog.addEventListener('click', function (e) {
        if (e.target === resetDialog) resetDialog.close();
      });
    }
  }

  /* ------------------------------------------------------------------------
     4. Mobile Sidebar Drawer & Scroll Persistence
     ------------------------------------------------------------------------ */
  function initSidebarShell() {
    const sidebar = document.getElementById('cookbook-sidebar');
    const nav = sidebar ? sidebar.querySelector('.lesson-nav') : null;
    const menuBtn = document.getElementById('mobile-menu-btn');
    const backdrop = document.getElementById('sidebar-backdrop');

    if (nav) {
      try {
        const saved = sessionStorage.getItem(SCROLL_KEY);
        if (saved !== null) nav.scrollTop = parseInt(saved, 10) || 0;
        else {
          const cur = nav.querySelector('.lesson-link.current');
          if (cur) cur.scrollIntoView({ block: 'center' });
        }
      } catch (e) {}

      nav.addEventListener('scroll', function () {
        try { sessionStorage.setItem(SCROLL_KEY, String(nav.scrollTop)); } catch (e) {}
      }, { passive: true });
    }

    if (!sidebar || !menuBtn) return;

    function openDrawer() {
      sidebar.classList.add('is-open');
      if (backdrop) backdrop.classList.add('is-open');
      menuBtn.setAttribute('aria-expanded', 'true');
      const cur = sidebar.querySelector('.lesson-link.current') || sidebar.querySelector('a');
      if (cur) cur.focus();
    }

    function closeDrawer() {
      sidebar.classList.remove('is-open');
      if (backdrop) backdrop.classList.remove('is-open');
      menuBtn.setAttribute('aria-expanded', 'false');
    }

    menuBtn.addEventListener('click', function () {
      if (sidebar.classList.contains('is-open')) closeDrawer();
      else openDrawer();
    });
    if (backdrop) backdrop.addEventListener('click', closeDrawer);
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && sidebar.classList.contains('is-open')) {
        closeDrawer();
        menuBtn.focus();
      }
    });
  }

  /* ------------------------------------------------------------------------
     5. Global Search Dialog (⌘K / "/") — Chapters + Glossary Terms
     ------------------------------------------------------------------------ */
  function initGlobalSearch() {
    const dialog = document.getElementById('search-dialog');
    const openBtn = document.getElementById('global-search-btn');
    if (!dialog) return;

    const prefix = getBasePrefix();
    let activeIdx = 0;
    let currentHits = [];

    dialog.innerHTML =
      '<div class="search-modal-head">' +
        '<svg class="icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>' +
        '<input type="search" id="global-search-input" class="search-modal-input" autocomplete="off" spellcheck="false" placeholder="Search 35 chapters and glossary terms..." aria-label="Search chapters and glossary">' +
        '<button type="button" class="search-modal-close" id="global-search-close" aria-label="Close"><kbd>Esc</kbd></button>' +
      '</div>' +
      '<div class="search-modal-results" id="global-search-results" role="listbox"></div>';

    const input = document.getElementById('global-search-input');
    const resultsEl = document.getElementById('global-search-results');
    const closeBtn = document.getElementById('global-search-close');

    function renderResults() {
      const q = (input.value || '').trim().toLowerCase();
      const isZh = getActiveLang() === 'zh';
      const hits = [];

      ALL_PAGES.forEach(function (p) {
        const hay = (p.num + ' ' + p.en + ' ' + p.zh + ' ' + p.sumEn + ' ' + p.sumZh + ' ' + p.groupEn + ' ' + p.groupZh).toLowerCase();
        if (!q || hay.indexOf(q) !== -1) {
          hits.push({
            kind: 'chapter',
            badge: p.num,
            title: isZh ? p.zh : p.en,
            sub: isZh ? p.sumZh : p.sumEn,
            meta: isZh ? p.groupZh : p.groupEn,
            href: prefix + p.href
          });
        }
      });

      if (q && window.HERMENEUTICA_GLOSSARY) {
        window.HERMENEUTICA_GLOSSARY.forEach(function (g) {
          const hay = (g.enTitle + ' ' + g.zhTitle + ' ' + g.enShort + ' ' + g.zhShort).toLowerCase();
          if (hay.indexOf(q) !== -1) {
            hits.push({
              kind: 'glossary',
              badge: isZh ? '詞條' : 'TERM',
              title: isZh ? g.zhTitle + ' · ' + g.enTitle : g.enTitle,
              sub: isZh ? g.zhShort : g.enShort,
              meta: g.category.replace('_', ' '),
              href: prefix + 'dictionary.html#term-' + g.id
            });
          }
        });
      }

      currentHits = hits.slice(0, 18);
      activeIdx = 0;

      if (!currentHits.length) {
        resultsEl.innerHTML = '<div class="search-empty">' +
          (isZh ? '找不到相符的章節或詞條。' : 'No matching chapters or glossary entries.') +
          '</div>';
        return;
      }

      resultsEl.innerHTML = currentHits.map(function (h, i) {
        return '<a class="search-hit' + (i === 0 ? ' is-active' : '') + '" href="' + h.href + '" data-hit-idx="' + i + '" role="option">' +
          '<span class="search-hit-badge' + (h.kind === 'glossary' ? ' is-term' : '') + '">' + h.badge + '</span>' +
          '<span class="search-hit-copy">' +
            '<span class="search-hit-title">' + h.title + '</span>' +
            '<span class="search-hit-sub">' + h.sub + '</span>' +
          '</span>' +
          '<span class="search-hit-meta">' + h.meta + '</span>' +
        '</a>';
      }).join('');
    }

    function updateActiveHighlight() {
      resultsEl.querySelectorAll('.search-hit').forEach(function (el, i) {
        el.classList.toggle('is-active', i === activeIdx);
        if (i === activeIdx) el.scrollIntoView({ block: 'nearest' });
      });
    }

    function openSearch() {
      const isZh = getActiveLang() === 'zh';
      input.placeholder = isZh ? '搜尋 35 章與雙語專業詞典...' : 'Search 35 chapters and glossary terms...';
      input.value = '';
      renderResults();
      if (typeof dialog.showModal === 'function') dialog.showModal();
      else dialog.setAttribute('open', '');
      input.focus();
    }

    if (openBtn) openBtn.addEventListener('click', openSearch);
    if (closeBtn) closeBtn.addEventListener('click', function () { dialog.close(); });
    dialog.addEventListener('click', function (e) {
      if (e.target === dialog) dialog.close();
    });

    input.addEventListener('input', renderResults);
    input.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowDown') {
        e.preventDefault();
        if (currentHits.length) {
          activeIdx = (activeIdx + 1) % currentHits.length;
          updateActiveHighlight();
        }
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        if (currentHits.length) {
          activeIdx = (activeIdx - 1 + currentHits.length) % currentHits.length;
          updateActiveHighlight();
        }
      } else if (e.key === 'Enter') {
        if (currentHits[activeIdx]) {
          e.preventDefault();
          window.location.href = currentHits[activeIdx].href;
        }
      }
    });

    document.addEventListener('keydown', function (e) {
      const tag = (e.target && e.target.tagName) ? e.target.tagName.toLowerCase() : '';
      const inField = tag === 'input' || tag === 'textarea' || tag === 'select';
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        if (dialog.open) dialog.close();
        else openSearch();
      } else if (e.key === '/' && !inField && !dialog.open) {
        e.preventDefault();
        openSearch();
      }
    });
  }

  /* ------------------------------------------------------------------------
     6. SBL Footnote Popovers & Filter
     ------------------------------------------------------------------------ */
  function initFootnotePopovers() {
    let popover = document.getElementById('fn-glass-popover');
    if (!popover) {
      popover = document.createElement('div');
      popover.id = 'fn-glass-popover';
      popover.innerHTML =
        '<div class="popover-header"><span id="popover-fn-num">NOTE</span><span>SBL / TURABIAN</span></div>' +
        '<div id="popover-fn-body"></div>';
      document.body.appendChild(popover);
    }

    const numEl = document.getElementById('popover-fn-num');
    const bodyEl = document.getElementById('popover-fn-body');
    let hideTimeout = null;

    function showPopoverForPill(pill) {
      clearTimeout(hideTimeout);
      const fnNum = pill.getAttribute('data-fn');
      if (!fnNum) return;
      const fnItem = document.getElementById('fn-' + fnNum);
      if (!fnItem) return;

      const lang = getActiveLang();
      const langSpan = fnItem.querySelector('[data-lang="' + lang + '"]') || fnItem.querySelector('.fn-text');
      if (!langSpan) return;

      const padded = String(fnNum).padStart(2, '0');
      numEl.textContent = (lang === 'en' ? 'Note ' : '學術腳註 ') + padded;
      bodyEl.innerHTML = langSpan.innerHTML;
      popover.classList.add('visible');

      const rect = pill.getBoundingClientRect();
      const popWidth = Math.min(410, window.innerWidth - 24);
      let left = rect.left + (rect.width / 2) - (popWidth / 2);
      left = Math.max(12, Math.min(left, window.innerWidth - popWidth - 12));

      let top = rect.bottom + 10;
      if (top + 165 > window.innerHeight) {
        top = Math.max(12, rect.top - 155);
      }

      popover.style.left = left + 'px';
      popover.style.top = top + 'px';
    }

    function scheduleHide() {
      hideTimeout = setTimeout(function () {
        popover.classList.remove('visible');
      }, 180);
    }

    document.querySelectorAll('.fn-pill').forEach(function (pill) {
      pill.addEventListener('mouseenter', function () { showPopoverForPill(pill); });
      pill.addEventListener('mouseleave', scheduleHide);
      pill.addEventListener('focus', function () { showPopoverForPill(pill); });
      pill.addEventListener('blur', scheduleHide);
      pill.addEventListener('click', function () { lastClickedPill = pill; });
    });

    popover.addEventListener('mouseenter', function () { clearTimeout(hideTimeout); });
    popover.addEventListener('mouseleave', scheduleHide);

    document.querySelectorAll('.fn-back-link').forEach(function (backLink) {
      backLink.addEventListener('click', function (e) {
        const fnNum = backLink.getAttribute('data-fn-back');
        if (lastClickedPill && lastClickedPill.getAttribute('data-fn') === fnNum) {
          e.preventDefault();
          lastClickedPill.scrollIntoView({ behavior: 'smooth', block: 'center' });
          lastClickedPill.focus();
          return;
        }
        const activeContainer = document.querySelector('[data-lang="' + getActiveLang() + '"] .fn-pill[data-fn="' + fnNum + '"]')
          || document.querySelector('.fn-pill[data-fn="' + fnNum + '"]');
        if (activeContainer) {
          e.preventDefault();
          activeContainer.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
      });
    });
  }

  function initFootnoteSearch() {
    const input = document.getElementById('fn-search-input');
    const countBadge = document.getElementById('fn-visible-count');
    if (!input) return;

    const items = Array.from(document.querySelectorAll('.footnote-card-item'));
    const total = items.length;

    input.addEventListener('input', function () {
      const q = input.value.trim().toLowerCase();
      let shown = 0;
      items.forEach(function (li) {
        const match = !q || li.textContent.toLowerCase().indexOf(q) !== -1;
        li.style.display = match ? '' : 'none';
        if (match) shown++;
      });
      if (countBadge) countBadge.textContent = shown + ' / ' + total;
    });
  }

  /* ------------------------------------------------------------------------
     7. Inline Glossary Popovers
     ------------------------------------------------------------------------ */
  function initGlossaryPopovers() {
    const terms = document.querySelectorAll('.gloss-term[data-term]');
    if (!terms.length || !window.HERMENEUTICA_GLOSSARY) return;

    const map = {};
    window.HERMENEUTICA_GLOSSARY.forEach(function (g) { map[g.id] = g; });

    let pop = document.getElementById('gloss-glass-popover');
    if (!pop) {
      pop = document.createElement('div');
      pop.id = 'gloss-glass-popover';
      pop.innerHTML =
        '<div class="gloss-pop-head"><span id="gp-cat">Glossary</span><span>Hermeneutica</span></div>' +
        '<div class="gloss-pop-title" id="gp-title"></div>' +
        '<div class="gloss-pop-body" id="gp-body"></div>' +
        '<a class="gloss-pop-link" id="gp-link" href="#">Open in Dictionary →</a>';
      document.body.appendChild(pop);
    }

    let hideTimer = null;

    function show(el) {
      clearTimeout(hideTimer);
      const id = el.getAttribute('data-term');
      const entry = map[id];
      if (!entry) return;
      const isZh = getActiveLang() === 'zh';
      document.getElementById('gp-cat').textContent = entry.category.replace('_', ' ');
      document.getElementById('gp-title').textContent = isZh ? entry.zhTitle : entry.enTitle;
      document.getElementById('gp-body').textContent = isZh ? entry.zhShort : entry.enShort;
      const link = document.getElementById('gp-link');
      link.href = getBasePrefix() + 'dictionary.html#term-' + entry.id;
      link.textContent = isZh ? '在詞典中閱讀完整條目 →' : 'Read full entry in Dictionary →';

      const rect = el.getBoundingClientRect();
      const popW = Math.min(360, window.innerWidth * 0.9);
      let left = rect.left + (rect.width / 2) - (popW / 2);
      left = Math.max(12, Math.min(left, window.innerWidth - popW - 12));
      let top = rect.bottom + 10;
      if (top + 190 > window.innerHeight) {
        top = Math.max(12, rect.top - 185);
      }
      pop.style.left = left + 'px';
      pop.style.top = top + 'px';
      pop.classList.add('visible');
    }

    function scheduleHide() {
      hideTimer = setTimeout(function () { pop.classList.remove('visible'); }, 220);
    }

    pop.addEventListener('mouseenter', function () { clearTimeout(hideTimer); });
    pop.addEventListener('mouseleave', scheduleHide);

    terms.forEach(function (el) {
      el.setAttribute('tabindex', '0');
      el.addEventListener('mouseenter', function () { show(el); });
      el.addEventListener('mouseleave', scheduleHide);
      el.addEventListener('click', function (e) { e.preventDefault(); show(el); });
    });
  }

  /* ------------------------------------------------------------------------
     8. On-This-Page Scroll-Spy
     ------------------------------------------------------------------------ */
  function initScrollSpy() {
    const sections = Array.from(document.querySelectorAll('.bento-section-card[id], #footnotes-apparatus'));
    const navLinks = Array.from(document.querySelectorAll('.toc-strip-link[data-sec-target]'));
    if (!sections.length || !navLinks.length || !('IntersectionObserver' in window)) return;

    const observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          const id = entry.target.id;
          navLinks.forEach(function (link) {
            link.classList.toggle('active', link.getAttribute('data-sec-target') === id);
          });
        }
      });
    }, { rootMargin: '-14% 0px -70% 0px', threshold: 0 });

    sections.forEach(function (sec) { observer.observe(sec); });
  }

  /* ------------------------------------------------------------------------
     9. Searchable Dictionary Page Controller
     ------------------------------------------------------------------------ */
  function initDictionaryPage() {
    const grid = document.getElementById('dict-grid-root');
    if (!grid || !window.HERMENEUTICA_GLOSSARY) return;

    const searchEl = document.getElementById('dict-search-input');
    const countEl = document.getElementById('dict-count-badge');
    const catBtns = document.querySelectorAll('[data-dict-cat]');
    let activeCat = 'all';

    function render() {
      const q = (searchEl ? searchEl.value : '').trim().toLowerCase();
      const isZh = getActiveLang() === 'zh';
      const filtered = window.HERMENEUTICA_GLOSSARY.filter(function (g) {
        const catOk = activeCat === 'all' || g.category === activeCat;
        const text = (g.enTitle + ' ' + g.zhTitle + ' ' + g.enShort + ' ' + g.zhShort + ' ' + g.enFull + ' ' + g.zhFull).toLowerCase();
        return catOk && (!q || text.indexOf(q) !== -1);
      });

      if (countEl) {
        countEl.textContent = filtered.length + ' / ' + window.HERMENEUTICA_GLOSSARY.length;
      }

      grid.innerHTML = filtered.map(function (g) {
        return '<article class="dict-card" id="term-' + g.id + '">' +
          '<div class="dict-card-top"><span class="lab-pill-badge badge-emerald">' + g.category.replace('_', ' ') + '</span><span class="lab-pill-badge">' + g.exampleRef + '</span></div>' +
          '<h3 class="dict-card-title">' + (isZh ? g.zhTitle + ' · ' + g.enTitle : g.enTitle + ' · ' + g.zhTitle) + '</h3>' +
          '<p class="dict-card-short">' + (isZh ? g.zhShort : g.enShort) + '</p>' +
          '<p class="dict-card-full">' + (isZh ? g.zhFull : g.enFull) + '</p>' +
          '<div class="dict-card-foot"><code>' + g.id + '</code><a href="' + g.relatedHref + '">' + (isZh ? '前往相關專章 →' : 'Read chapter →') + '</a></div>' +
          '</article>';
      }).join('');
    }

    if (searchEl) searchEl.addEventListener('input', render);
    catBtns.forEach(function (b) {
      b.addEventListener('click', function () {
        activeCat = b.getAttribute('data-dict-cat');
        catBtns.forEach(function (x) { x.classList.toggle('active', x === b); });
        render();
      });
    });

    render();
    document.addEventListener('hermeneutica:langchange', render);
  }

  /* ------------------------------------------------------------------------
     Boot
     ------------------------------------------------------------------------ */
  document.addEventListener('DOMContentLoaded', function () {
    initThemeToggle();
    initLanguageToggle();
    initSidebarShell();
    initProgressTracking();
    initGlobalSearch();
    initFootnotePopovers();
    initFootnoteSearch();
    initGlossaryPopovers();
    initScrollSpy();
    initDictionaryPage();
  });
})();

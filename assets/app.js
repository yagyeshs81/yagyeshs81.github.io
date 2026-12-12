(() => {
  'use strict';

  const STORAGE_LANG_KEY = 'mt_site_lang';
  const CACHE_PREFIX = 'mt_gh_rel_v5_';
  const REPOS_CACHE_KEY = 'mt_gh_repos_v3';
  const CACHE_TTL_MS = 15 * 60 * 1000;

  const REPOS = {
    advanced: {
      owner: 'Furkan00487',
      repo: 'modern-termux-advanced',
      fallbackTag: 'v0.130.7',
      fallbackUrl: 'https://github.com/Furkan00487/modern-termux-advanced/releases/tag/v0.130.7',
      fallbackAssets: {
        arm64Url: 'https://github.com/Furkan00487/modern-termux-advanced/releases/download/v0.130.7/termux-app-advanced_v0.130.7-apt-android-7-github-release_arm64-v8a.apk',
        arm64Sha: '5a04cb43e360b4db8484128c7f15b02c7b5ac16e47b3f169f189353eeb74dde0',
        arm64Size: 37473316,
        shaUrl: 'https://github.com/Furkan00487/modern-termux-advanced/releases/download/v0.130.7/termux-app-advanced_v0.130.7-apt-android-7-github-release_sha256sums.txt'
      }
    },
    tv: {
      owner: 'Furkan00487',
      repo: 'modern-termux-tv',
      fallbackTag: 'v0.130.7',
      fallbackUrl: 'https://github.com/Furkan00487/modern-termux-tv/releases/tag/v0.130.7',
      fallbackAssets: {
        armv7Url: 'https://github.com/Furkan00487/modern-termux-tv/releases/download/v0.130.7/termux-app-tv_v0.130.7-apt-android-7-github-release_armeabi-v7a.apk',
        armv7Sha: '57c95a0fc3d4c9e82f3cdf013449c12eb0096dd5bd31ddc078ffb6afeebc5607',
        arm64Url: 'https://github.com/Furkan00487/modern-termux-tv/releases/download/v0.130.7/termux-app-tv_v0.130.7-apt-android-7-github-release_arm64-v8a.apk',
        arm64Sha: '3c6b03d8f4384593c2260df0294b0dd39355695f83dc8f5c14354041bf4862ba',
        shaUrl: 'https://github.com/Furkan00487/modern-termux-tv/releases/download/v0.130.7/termux-app-tv_v0.130.7-apt-android-7-github-release_sha256sums.txt'
      }
    }
  };

  const I18N = {
    tr: {
      metaTitle: 'Modern Termux — Android AMOLED & X11 Terminali',
      skipLink: 'İçeriğe atla',
      navMainAria: 'Ana gezinme',
      navMobileAria: 'Mobil gezinme',
      langBtnAria: 'Dil seçimi',
      langListAria: 'Dil seçenekleri',
      menuToggleAria: 'Menüyü aç veya kapat',
      issueModalCloseAria: 'Pencereyi kapat',
      navEditions: 'Sürümler',
      navVerify: 'Doğrulama',
      navProjects: 'Depolar',
      heroHtml: 'Android için <span class="mt-cyan-underline">AMOLED ve X11</span> terminali.',
      heroDesc: 'Modern Termux Advanced ve Modern Termux TV için saf siyah Material 3 arayüzü, Mali GPU hızlandırmalı X11 ve düşük RAM korumaları.',
      ctaAdvTop: 'Telefon & Tablet · arm64-v8a',
      ctaAdvMain: 'Modern Termux Advanced',
      ctaTvTop: 'Android TV • armeabi-v7a / arm64-v8a',
      ctaTvMain: 'Modern Termux TV',
      heroLicenseText: 'GPL v3 only olarak yayımlanmaktadır.',
      heroLicenseLink: 'GPLv3 Lisans Metni ↗',
      editionsTitle: 'Aktif Sürümler ve İndirme',
      editionsSub: 'Sürüm etiketi, APK bağlantıları ve SHA-256 özetleri GitHub Releases API üzerinden canlı çekilir.',
      liveSyncStatic: 'GitHub Releases · Canlı Senkron',
      liveSyncDone: 'GitHub API · Güncel',
      advBadge: 'Telefon & Tablet · arm64-v8a',
      advBtnMain: 'arm64-v8a APK İndir',
      advBtnNotes: 'Sürüm Notları',
      tvBadge: 'Android TV • armeabi-v7a / arm64-v8a',
      tvBtnArmv7: 'armeabi-v7a APK İndir',
      tvBtnArm64: 'arm64-v8a APK İndir',
      tvBtnNotes: 'Sürüm Notları',
      verifyTitle: 'Doğrulama & App Links',
      verifySub: 'Tüm release APK dosyaları GitHub Actions üzerinde v2, v3 ve v3.2 PQC hibrit şemalarıyla imzalanır.',
      verifyCmdLabel: 'Yerel SHA-256 ve İmza Kontrolü',
      appLinksTitle: 'Android App Links (assetlinks.json)',
      appLinksDesc: '.nojekyll üzerinden /.well-known/assetlinks.json sunar ve hem V3.0 klasik hem Android 17 V3.2 imza özetlerini yayınlar.',
      appLinksBtn: 'assetlinks.json Aç',
      copyBtn: 'Kopyala',
      copiedBtn: 'Kopyalandı',
      copiedToast: 'Panoya kopyalandı',
      projectsTitle: 'Geliştirici & Modern Termux Depoları',
      projectsSub: 'Furkan00487 tarafından geliştirilen ve sürdürülen dört temel Modern Termux deposu.',
      devRole: 'Android & Sistem Geliştiricisi',
      devBio: 'Modern Termux dağıtımları, düşük bellekli Android TV uyarlamaları ve X11/Compose entegrasyonları geliştiriyor.',
      devBtn: 'GitHub Profili',
      projAdvDesc: 'Modern Termux Advanced — GPU donanım hızlandırma (Vulkan/Zink) ve gelişmiş X11 masaüstü entegrasyonlu Android terminal ortamı.',
      projTvDesc: 'Modern Termux TV sürümü - Android TV için hafif Termux (arm64-v8a ve armv8l/armeabi-v7a, varsayılan mksh, dahili X11 hariç, düşük RAM koruması).',
      projMotdDesc: 'Modern Termux:MOTD - Gelişmiş Dinamik MOTD Tasarımcısı ve Yardımcı Uygulama.',
      projLegacyDesc: 'Dahili X11 grafik arayüzü desteği, optimize edilmiş yaşam döngüsü ve yüksek enerji verimliliği sunan gelişmiş Android terminal ve Linux ortamı.',
      badgeActive: 'Aktif',
      badgeArchived: 'Arşivlendi',
      announceFallback: 'Modern Termux Advanced v0.130.7 — TIFF Görüntü Çözme Desteği',
      announcePrefix: 'Yeni sürüm',
      footerText: 'GPLv3 Lisansı · termux/termux-app upstream tabanlıdır.',
      footerRepo: 'Site Kaynak Kodu',
      footerIssues: 'Sorun Bildir',
      issueModalTitle: 'Hangi depo için sorun bildireceksin?',
      issueModalSub: 'İlgili deponun GitHub Issues sayfasına yönlendirileceksin.'
    },
    en: {
      metaTitle: 'Modern Termux — Android AMOLED & X11 Terminal',
      skipLink: 'Skip to content',
      navMainAria: 'Main navigation',
      navMobileAria: 'Mobile navigation',
      langBtnAria: 'Language selection',
      langListAria: 'Language options',
      menuToggleAria: 'Toggle navigation menu',
      issueModalCloseAria: 'Close dialog',
      navEditions: 'Editions',
      navVerify: 'Verification',
      navProjects: 'Repositories',
      heroHtml: 'Android terminal with <span class="mt-cyan-underline">AMOLED &amp; X11</span>.',
      heroDesc: 'Pure black Material 3 UI, built-in X11 with Mali GPU acceleration, and low-RAM safeguards for Modern Termux Advanced and TV.',
      ctaAdvTop: 'Phone & Tablet · arm64-v8a',
      ctaAdvMain: 'Modern Termux Advanced',
      ctaTvTop: 'Android TV • armeabi-v7a / arm64-v8a',
      ctaTvMain: 'Modern Termux TV',
      heroLicenseText: 'Published under GPLv3 only.',
      heroLicenseLink: 'GPLv3 License Text ↗',
      editionsTitle: 'Active Editions & Downloads',
      editionsSub: 'Release tags, APK links, and SHA-256 checksums are fetched live from the GitHub Releases API.',
      liveSyncStatic: 'GitHub Releases · Live Sync',
      liveSyncDone: 'GitHub API · Synced',
      advBadge: 'Phone & Tablet · arm64-v8a',
      advBtnMain: 'Download arm64-v8a APK',
      advBtnNotes: 'Release Notes',
      tvBadge: 'Android TV • armeabi-v7a / arm64-v8a',
      tvBtnArmv7: 'Download armeabi-v7a APK',
      tvBtnArm64: 'Download arm64-v8a APK',
      tvBtnNotes: 'Release Notes',
      verifyTitle: 'Verification & App Links',
      verifySub: 'All release APKs are built and signed on GitHub Actions using v2, v3, and v3.2 PQC hybrid schemes.',
      verifyCmdLabel: 'Local SHA-256 & Signature Check',
      appLinksTitle: 'Android App Links (assetlinks.json)',
      appLinksDesc: 'Served via .nojekyll at /.well-known/assetlinks.json with both V3.0 classical and Android 17 V3.2 certificate digests.',
      appLinksBtn: 'Open assetlinks.json',
      copyBtn: 'Copy',
      copiedBtn: 'Copied',
      copiedToast: 'Copied to clipboard',
      projectsTitle: 'Developer & Modern Termux Repositories',
      projectsSub: 'The four core Modern Termux repositories built and maintained by Furkan00487.',
      devRole: 'Android & Systems Developer',
      devBio: 'Building Modern Termux distributions, low-RAM Android TV adaptations, and X11/Compose tooling.',
      devBtn: 'GitHub Profile',
      projAdvDesc: 'Modern Termux Advanced — Android terminal environment with Vulkan/Zink GPU hardware acceleration and integrated X11 desktop support.',
      projTvDesc: 'Modern Termux TV edition - Lightweight Termux for Android TV (arm64-v8a & armv8l/armeabi-v7a, mksh default, no built-in X11, low-RAM safety)',
      projMotdDesc: 'Modern Termux:MOTD - Advanced Dynamic MOTD Designer & Companion App',
      projLegacyDesc: 'Archived original Modern Termux terminal and Linux environment with built-in X11 support, lifecycle optimizations, and high power efficiency.',
      badgeActive: 'Active',
      badgeArchived: 'Archived',
      announceFallback: 'Modern Termux Advanced v0.130.7 — TIFF Image Decoding Support',
      announcePrefix: 'Latest release',
      footerText: 'GPLv3 License · Based on upstream termux/termux-app.',
      footerRepo: 'Site Source Code',
      footerIssues: 'Report Issue',
      issueModalTitle: 'Which repository is the issue for?',
      issueModalSub: 'You will be redirected to that repository’s GitHub Issues page.'
    }
  };

  let currentLang = 'tr';
  let syncedCount = 0;
  let latestAdvRelease = null;

  function updateAnnouncementBanner() {
    const tagEl = document.getElementById('announcement-tag');
    const textEl = document.getElementById('announcement-text');
    if (!tagEl || !textEl) return;

    if (!latestAdvRelease) {
      textEl.textContent = I18N[currentLang].announceFallback;
      return;
    }

    tagEl.textContent = latestAdvRelease.tag;
    const dateLabel = latestAdvRelease.publishedAt
      ? new Intl.DateTimeFormat(currentLang === 'tr' ? 'tr-TR' : 'en-US', { dateStyle: 'medium' }).format(new Date(latestAdvRelease.publishedAt))
      : '';

    const highlight = currentLang === 'tr'
      ? (latestAdvRelease.highlightTr || latestAdvRelease.releaseName)
      : (latestAdvRelease.highlightEn || latestAdvRelease.releaseName);

    const headline = highlight || `Modern Termux Advanced ${latestAdvRelease.tag}`;
    textEl.textContent = dateLabel ? `${headline} · ${dateLabel}` : headline;
  }

  function detectInitialLang() {
    const saved = localStorage.getItem(STORAGE_LANG_KEY);
    if (saved === 'tr' || saved === 'en') return saved;
    const navLang = (navigator.language || 'en').toLowerCase();
    return navLang.startsWith('tr') ? 'tr' : 'en';
  }

  function formatMiddleHash(hex) {
    if (!hex || hex.length < 18) return hex || '';
    return `${hex.slice(0, 8)}...${hex.slice(-8)}`;
  }

  function formatMegabytes(bytes) {
    if (!bytes || typeof bytes !== 'number') return '';
    return `· ${(bytes / (1024 * 1024)).toFixed(1)} MB`;
  }

  function applyLanguage(lang) {
    currentLang = lang === 'tr' ? 'tr' : 'en';
    const dict = I18N[currentLang];
    localStorage.setItem(STORAGE_LANG_KEY, currentLang);
    document.documentElement.lang = currentLang;
    document.title = dict.metaTitle;

    const headlineEl = document.getElementById('hero-headline');
    if (headlineEl && dict.heroHtml) headlineEl.innerHTML = dict.heroHtml;

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (dict[key]) el.textContent = dict[key];
    });

    document.querySelectorAll('[data-i18n-aria]').forEach((el) => {
      const key = el.getAttribute('data-i18n-aria');
      if (dict[key]) el.setAttribute('aria-label', dict[key]);
    });

    const syncEl = document.getElementById('live-sync-badge');
    if (syncEl && syncedCount > 0) {
      syncEl.textContent = dict.liveSyncDone;
    }

    const codeEl = document.getElementById('lang-current-code');
    if (codeEl) codeEl.textContent = currentLang.toUpperCase();

    document.querySelectorAll('[data-lang-option]').forEach((opt) => {
      const isSelected = opt.getAttribute('data-lang-option') === currentLang;
      opt.setAttribute('aria-selected', String(isSelected));
      opt.className = isSelected
        ? 'w-full flex items-center justify-between px-3 py-2 rounded-[12px] text-xs font-medium bg-primary-container text-on-primary-container cursor-pointer mt-0.5 first:mt-0'
        : 'w-full flex items-center justify-between px-3 py-2 rounded-[12px] text-xs font-medium text-text-secondary hover:bg-surface-highest hover:text-text-primary cursor-pointer mt-0.5 first:mt-0';
    });

    updateAnnouncementBanner();
  }

  function setShaDisplay(shortId, copyBtnId, fullHash) {
    if (!fullHash) return;
    const shortEl = document.getElementById(shortId);
    const btnEl = document.getElementById(copyBtnId);
    if (shortEl) {
      shortEl.textContent = formatMiddleHash(fullHash);
      shortEl.setAttribute('title', fullHash);
    }
    if (btnEl) {
      btnEl.setAttribute('data-copy-raw', fullHash);
    }
  }

  function updateReleaseUi(key, release) {
    const tagEl = document.getElementById(`${key}-tag`);
    if (tagEl && release.tag) tagEl.textContent = release.tag;

    const notesEl = document.getElementById(`${key}-notes-link`);
    if (notesEl && release.htmlUrl) notesEl.href = release.htmlUrl;

    const shaEl = document.getElementById(`${key}-sha-link`);
    if (shaEl && release.shaUrl) shaEl.href = release.shaUrl;

    const arm64El = document.getElementById(`${key}-arm64-link`);
    if (arm64El && release.arm64Url) arm64El.href = release.arm64Url;

    if (key === 'advanced') {
      latestAdvRelease = release;
      updateAnnouncementBanner();
      const heroAdv = document.getElementById('hero-adv-link');
      if (heroAdv && release.arm64Url) heroAdv.href = release.arm64Url;
      const sizeEl = document.getElementById('adv-size-label');
      if (sizeEl && release.arm64Size) sizeEl.textContent = formatMegabytes(release.arm64Size);
      setShaDisplay('adv-sha-short', 'adv-sha-copy', release.arm64Sha);
    }

    if (key === 'tv') {
      const heroTv = document.getElementById('hero-tv-link');
      if (heroTv && release.armv7Url) heroTv.href = release.armv7Url;
      const armv7El = document.getElementById('tv-armv7-link');
      if (armv7El && release.armv7Url) armv7El.href = release.armv7Url;
      setShaDisplay('tv-armv7-sha-short', 'tv-armv7-sha-copy', release.armv7Sha);
      setShaDisplay('tv-arm64-sha-short', 'tv-arm64-sha-copy', release.arm64Sha);
    }
  }

  function extractDigestHex(asset) {
    if (!asset || typeof asset.digest !== 'string') return null;
    return asset.digest.startsWith('sha256:') ? asset.digest.slice(7) : asset.digest;
  }

  function extractHighlights(body) {
    const result = { tr: null, en: null };
    if (typeof body !== 'string' || !body.trim()) return result;

    const lines = body.split(/\r?\n/);
    const clean = (s) => s.replace(/\s*\([^)]*\)\s*:?\s*$/, '').replace(/:$/, '').trim();

    let inEnSection = false;
    let firstTopTr = null;

    for (const line of lines) {
      if (/^\s*(?:\*|#+)\s+\*?\*?Highlights\s*\(EN\)/i.test(line)) {
        inEnSection = true;
        continue;
      }

      if (inEnSection) {
        if (/^\s*\*\s+\*\*[^*]+\*\*/.test(line) && !/^\s{2,}/.test(line)) {
          inEnSection = false;
        } else {
          const enMatch = line.match(/^\s{2,}\*\s+\*\*([^*]+?)\*\*/);
          if (!result.en && enMatch && enMatch[1]) {
            result.en = clean(enMatch[1]);
          }
          continue;
        }
      }

      const trSub = line.match(/^\s{2,}\*\s+\*\*([^*]+?)\*\*/);
      if (!result.tr && trSub && trSub[1]) {
        result.tr = clean(trSub[1]);
      }

      if (!firstTopTr) {
        const trTop = line.match(/^\*\s+\*\*([^*]+?)\*\*/);
        if (trTop && trTop[1] && !/Highlights\s*\(EN\)|Doğrulama/i.test(trTop[1])) {
          firstTopTr = clean(trTop[1]);
        }
      }
    }

    if (!result.tr) result.tr = firstTopTr;
    return result;
  }

  function mapReleasePayload(key, data) {
    const cfg = REPOS[key];
    const fb = cfg.fallbackAssets;
    const assets = Array.isArray(data.assets) ? data.assets : [];
    const findAsset = (suffix) => assets.find((a) => typeof a.name === 'string' && a.name.endsWith(suffix)) || null;

    const arm64Asset = findAsset('_arm64-v8a.apk');
    const armv7Asset = findAsset('_armeabi-v7a.apk');
    const shaAsset = findAsset('_sha256sums.txt');
    const highlights = extractHighlights(data.body);

    return {
      tag: data.tag_name || cfg.fallbackTag,
      releaseName: data.name || '',
      publishedAt: data.published_at || '',
      highlightTr: highlights.tr,
      highlightEn: highlights.en,
      htmlUrl: data.html_url || cfg.fallbackUrl,
      arm64Url: arm64Asset ? arm64Asset.browser_download_url : fb.arm64Url,
      arm64Sha: extractDigestHex(arm64Asset) || fb.arm64Sha,
      arm64Size: arm64Asset ? arm64Asset.size : fb.arm64Size,
      armv7Url: armv7Asset ? armv7Asset.browser_download_url : (fb.armv7Url || null),
      armv7Sha: extractDigestHex(armv7Asset) || fb.armv7Sha || null,
      shaUrl: shaAsset ? shaAsset.browser_download_url : fb.shaUrl
    };
  }

  const REPO_I18N_KEYS = {
    'modern-termux-advanced': 'projAdvDesc',
    'modern-termux-tv': 'projTvDesc',
    'modern-termux-motd': 'projMotdDesc',
    'modern-termux': 'projLegacyDesc'
  };

  function applyRepoDescriptions(repoMap) {
    if (!repoMap || typeof repoMap !== 'object') return;
    Object.entries(REPO_I18N_KEYS).forEach(([repoName, i18nKey]) => {
      const desc = repoMap[repoName];
      if (!desc) return;
      const isTurkish = /[çğıöşüÇĞİÖŞÜ]/.test(desc);
      I18N[isTurkish ? 'tr' : 'en'][i18nKey] = desc;
    });
    document.querySelectorAll('[data-repo-desc]').forEach((el) => {
      const i18nKey = el.getAttribute('data-i18n');
      if (i18nKey && I18N[currentLang][i18nKey]) {
        el.textContent = I18N[currentLang][i18nKey];
      }
    });
  }

  async function fetchRepoDescriptions() {
    try {
      const cachedRaw = sessionStorage.getItem(REPOS_CACHE_KEY);
      if (cachedRaw) {
        const cached = JSON.parse(cachedRaw);
        if (cached && Date.now() - cached.ts < CACHE_TTL_MS && cached.payload) {
          applyRepoDescriptions(cached.payload);
          return;
        }
      }
    } catch (_) {
      // Ignore storage errors.
    }

    try {
      const res = await fetch('https://api.github.com/users/Furkan00487/repos?per_page=30', {
        headers: { Accept: 'application/vnd.github+json' }
      });
      if (!res.ok) return;
      const list = await res.json();
      if (!Array.isArray(list)) return;
      const repoMap = {};
      list.forEach((r) => {
        if (r && r.name && r.description) repoMap[r.name] = r.description;
      });
      applyRepoDescriptions(repoMap);
      try {
        sessionStorage.setItem(REPOS_CACHE_KEY, JSON.stringify({ ts: Date.now(), payload: repoMap }));
      } catch (_) {
        // Ignore quota errors.
      }
    } catch (_) {
      // Keep static GitHub descriptions on network error.
    }
  }

  function markSynced() {
    syncedCount += 1;
    const syncEl = document.getElementById('live-sync-badge');
    if (syncEl) syncEl.textContent = I18N[currentLang].liveSyncDone;
  }

  async function fetchLatestRelease(key) {
    const cfg = REPOS[key];
    const cacheKey = `${CACHE_PREFIX}${cfg.repo}`;

    try {
      const cachedRaw = sessionStorage.getItem(cacheKey);
      if (cachedRaw) {
        const cached = JSON.parse(cachedRaw);
        if (cached && Date.now() - cached.ts < CACHE_TTL_MS && cached.payload && (key !== 'advanced' || cached.payload.highlightEn)) {
          updateReleaseUi(key, cached.payload);
          markSynced();
          return;
        }
      }
    } catch (_) {
      // Ignore storage errors.
    }

    try {
      const res = await fetch(`https://api.github.com/repos/${cfg.owner}/${cfg.repo}/releases/latest`, {
        headers: { Accept: 'application/vnd.github+json' }
      });
      if (!res.ok) return;
      const data = await res.json();
      const payload = mapReleasePayload(key, data);
      updateReleaseUi(key, payload);
      markSynced();
      try {
        sessionStorage.setItem(cacheKey, JSON.stringify({ ts: Date.now(), payload }));
      } catch (_) {
        // Ignore quota errors.
      }
    } catch (_) {
      // Keep static v0.130.7 fallback values on offline/rate-limit.
    }
  }

  function setupLanguageDropdown() {
    const btn = document.getElementById('lang-menu-btn');
    const menu = document.getElementById('lang-dropdown');
    if (!btn || !menu) return;

    const setOpen = (open) => {
      btn.setAttribute('aria-expanded', String(open));
      menu.classList.toggle('hidden', !open);
    };

    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      setOpen(btn.getAttribute('aria-expanded') !== 'true');
    });

    menu.querySelectorAll('[data-lang-option]').forEach((opt) => {
      opt.addEventListener('click', () => {
        applyLanguage(opt.getAttribute('data-lang-option'));
        setOpen(false);
        btn.focus();
      });
    });

    document.addEventListener('click', (e) => {
      if (!menu.contains(e.target) && !btn.contains(e.target)) setOpen(false);
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && btn.getAttribute('aria-expanded') === 'true') {
        setOpen(false);
        btn.focus();
      }
    });
  }

  function setupCopyButtons() {
    const announcer = document.getElementById('copy-announcer');

    const handleCopy = async (btn, text) => {
      if (!text) return;
      try {
        await navigator.clipboard.writeText(text);
        const labelEl = btn.querySelector('[data-copy-label]');
        if (labelEl) {
          labelEl.textContent = I18N[currentLang].copiedBtn;
          setTimeout(() => {
            labelEl.textContent = I18N[currentLang].copyBtn;
          }, 1800);
        }
        if (announcer) announcer.textContent = I18N[currentLang].copiedToast;
      } catch (_) {
        // Clipboard permission may be restricted.
      }
    };

    document.querySelectorAll('[data-copy-target]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const target = document.getElementById(btn.getAttribute('data-copy-target'));
        if (target) handleCopy(btn, target.textContent.trim());
      });
    });

    document.querySelectorAll('[data-copy-raw]').forEach((btn) => {
      btn.addEventListener('click', () => {
        handleCopy(btn, btn.getAttribute('data-copy-raw'));
      });
    });
  }

  function setupMobileMenu() {
    const toggle = document.getElementById('mobile-menu-toggle');
    const drawer = document.getElementById('mobile-menu-drawer');
    if (!toggle || !drawer) return;

    const setOpen = (open) => {
      toggle.setAttribute('aria-expanded', String(open));
      drawer.classList.toggle('hidden', !open);
    };

    toggle.addEventListener('click', () => {
      setOpen(toggle.getAttribute('aria-expanded') !== 'true');
    });

    drawer.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => setOpen(false));
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') {
        setOpen(false);
        toggle.focus();
      }
    });
  }

  function setupIssueModal() {
    const openBtn = document.getElementById('open-issue-modal');
    const closeBtn = document.getElementById('close-issue-modal');
    const dialog = document.getElementById('issue-modal');
    if (!openBtn || !closeBtn || !dialog) return;

    openBtn.addEventListener('click', () => {
      if (typeof dialog.showModal === 'function') {
        dialog.showModal();
      } else {
        dialog.setAttribute('open', '');
      }
    });

    closeBtn.addEventListener('click', () => dialog.close());

    dialog.addEventListener('click', (e) => {
      if (e.target === dialog) dialog.close();
    });
  }

  document.addEventListener('DOMContentLoaded', () => {
    setupLanguageDropdown();
    setupCopyButtons();
    setupMobileMenu();
    setupIssueModal();

    applyLanguage(detectInitialLang());
    fetchLatestRelease('advanced');
    fetchLatestRelease('tv');
    fetchRepoDescriptions();
  });
})();

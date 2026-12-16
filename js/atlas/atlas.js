import { QUESTIONS } from "../assessment/questions.js";
import { CATEGORY_ORDER } from "../assessment/copy.js";

(() => {
  "use strict";

  const COPY = {
    en: {
      assessmentNav: "Assessment", atlasNav: "Character Atlas",
      atlasEyebrow: "THE SIM-30 CHARACTER INDEX", atlasTitle: "Character Atlas",
      atlasSubtitle: "Browse complete 30-score profiles for every character across the Social, Internal, and Mind dimensions.",
      characters: "Characters", curatedEntries: "Complete profiles", coveredLevels: "Complete profiles",
      of150: "With all 30 scores", overallCoverage: "Profile completeness",
      coverageNote: "Every character has one score for each of the 30 dimensions.", directoryEyebrow: "THE DATABASE",
      directoryTitle: "Find a character", searchLabel: "Search characters",
      searchPlaceholder: "Search a character, work, or trait…", mediumLabel: "Medium",
      spectrumLabel: "Spectrum", levelLabel: "Level", signatureLabel: "SIM Signature", allSignatures: "All signatures", allMedia: "All media",
      allSpectrums: "All spectrums", allLevels: "All levels", levelOption: "Level {level}",
      loading: "Loading the character database…", loadingProgress: "Loaded {loaded} of {total} characters…", noCharacters: "No characters match these filters.",
      exploreEyebrow: "EXPLORE THE FRAMEWORK", exploreTitle: "Browse the spectrums",
      social: "Social", internal: "Internal", mind: "Mind",
      coverageCount: "{count} characters", levelCovered: "Characters at this score",
      levelOpen: "No characters at this score", mediumTelevision: "Television", mediumFilm: "Film",
      mediumBook: "Books", mediumComics: "Comics", mediumAnime: "Anime / manga",
      mediumGame: "Video games", mediumTheatre: "Theatre", mediumOther: "Other",
      work: "Source material", medium: "Medium", representedLevels: "Full SIM-30 profile", chartLabel: "SIM-30 chart", profileBarsLabel: "Profile bars",
      viewEvidence: "View character details", closeDetails: "Close details",
      confidenceHigh: "High confidence", confidenceMedium: "Medium confidence",
      confidenceLow: "Low confidence", whySelected: "Why this character?",
      supportingEvidence: "Supporting evidence", source: "Source", mean: "Mean",
      respondents: "Respondents", rank: "Rank", sample: "n = {count}",
      notOfficial: "Crowd-sourced descriptive rating · not a SIM-30 score",
      notAssessed: "No representative has been selected for this level yet.",
      sourceCharacter: "Character ratings ↗", openSource: "Dataset & methodology ↗", noEvidence: "No quantitative evidence recorded.",
      disclaimer: "SIM-30 character profiles are curated interpretations of established portrayals, not official or clinical personality assessments.",
      characterCount: "{count} characters", spectrumCount: "{count} spectrums",
      assignment: "Level {level} · {label}", profileFor: "Character profile",
      error: "The character database could not be loaded. Please reload the page.",
      resultCount: "{count} results", browseLevel: "Explore level",
      mediumLabelShort: "Medium", coverageLabel: "Coverage",
      sourceMaterials: "Source materials", appearances: "Adaptations and appearances",
      creator: "Creator", year: "Year", origin: "Original source", adaptation: "Adaptation",
      typeTelevisionSeries: "Television series", typeNovel: "Novel", typeFilm: "Film", typeFilmTrilogy: "Film trilogy"
    },
    fa: {
      assessmentNav: "ارزیابی", atlasNav: "اطلس شخصیت‌ها",
      atlasEyebrow: "نمایهٔ شخصیت‌های SIM-30", atlasTitle: "اطلس شخصیت‌ها",
      atlasSubtitle: "پروفایل کامل ۳۰ امتیازی شخصیت‌ها را در سه بُعد اجتماعی، درونی و ذهنی مرور کنید.",
      characters: "شخصیت‌ها", curatedEntries: "پروفایل‌های کامل", coveredLevels: "پروفایل‌های کامل",
      of150: "با هر ۳۰ امتیاز", overallCoverage: "کامل بودن پروفایل‌ها",
      coverageNote: "هر شخصیت برای هر ۳۰ بُعد یک امتیاز دارد.", directoryEyebrow: "پایگاه داده",
      directoryTitle: "یافتن شخصیت", searchLabel: "جست‌وجوی شخصیت‌ها",
      searchPlaceholder: "نام شخصیت، اثر یا ویژگی را جست‌وجو کنید…", mediumLabel: "رسانه",
      spectrumLabel: "طیف", levelLabel: "سطح", signatureLabel: "امضای SIM", allSignatures: "همهٔ امضاها", allMedia: "همهٔ رسانه‌ها",
      allSpectrums: "همهٔ طیف‌ها", allLevels: "همهٔ سطوح", levelOption: "سطح {level}",
      loading: "در حال بارگذاری پایگاه شخصیت‌ها…", loadingProgress: "بارگذاری {loaded} از {total} شخصیت…", noCharacters: "شخصیتی با این فیلترها پیدا نشد.",
      exploreEyebrow: "کاوش در چارچوب", exploreTitle: "مرور طیف‌ها",
      social: "اجتماعی", internal: "درونی", mind: "ذهن",
      coverageCount: "{count} شخصیت", levelCovered: "شخصیت‌ها در این امتیاز",
      levelOpen: "شخصیتی با این امتیاز نیست", mediumTelevision: "تلویزیون", mediumFilm: "سینما",
      mediumBook: "کتاب", mediumComics: "کمیک", mediumAnime: "انیمه / مانگا",
      mediumGame: "بازی ویدئویی", mediumTheatre: "تئاتر", mediumOther: "سایر",
      work: "اثر", medium: "رسانه", representedLevels: "پروفایل کامل SIM-30", chartLabel: "نمودار SIM-30", profileBarsLabel: "میله‌های پروفایل",
      viewEvidence: "مشاهدهٔ جزئیات شخصیت", closeDetails: "بستن جزئیات",
      confidenceHigh: "اطمینان بالا", confidenceMedium: "اطمینان متوسط",
      confidenceLow: "اطمینان پایین", whySelected: "دلیل انتخاب شخصیت",
      supportingEvidence: "شواهد پشتیبان", source: "منبع", mean: "میانگین",
      respondents: "پاسخ‌دهندگان", rank: "رتبه", sample: "تعداد نمونه: {count}",
      notOfficial: "امتیاز توصیفی جمع‌سپاری‌شده · نه امتیاز SIM-30",
      notAssessed: "هنوز شخصیتی برای این سطح انتخاب نشده است.",
      sourceCharacter: "امتیازهای شخصیت ↗", openSource: "مجموعه‌داده و روش‌شناسی ↗", noEvidence: "شواهد کمّی ثبت نشده است.",
      disclaimer: "پروفایل‌های SIM-30 تفسیرهای گزینش‌شده از شخصیت‌پردازی داستانی هستند، نه ارزیابی رسمی یا بالینی شخصیت.",
      characterCount: "{count} شخصیت", spectrumCount: "{count} طیف",
      assignment: "سطح {level} · {label}", profileFor: "پروفایل شخصیت",
      error: "بارگذاری پایگاه شخصیت‌ها ناموفق بود. لطفاً صفحه را دوباره بارگذاری کنید.",
      resultCount: "{count} نتیجه", browseLevel: "مشاهدهٔ سطح",
      mediumLabelShort: "رسانه", coverageLabel: "پوشش",
      sourceMaterials: "آثار و منابع", appearances: "اقتباس‌ها و حضورها",
      creator: "آفریننده", year: "سال", origin: "منبع اصلی", adaptation: "اقتباس",
      typeTelevisionSeries: "مجموعهٔ تلویزیونی", typeNovel: "رمان", typeFilm: "فیلم", typeFilmTrilogy: "سه‌گانهٔ سینمایی"
    }
  };

  const MEDIA = [
    ["television", "mediumTelevision"],
    ["film", "mediumFilm"],
    ["book", "mediumBook"],
    ["comics", "mediumComics"],
    ["anime", "mediumAnime"],
    ["game", "mediumGame"],
    ["theatre", "mediumTheatre"],
    ["other", "mediumOther"]
  ];

  const readProfileBarsPreference = () => {
    try {
      return localStorage.getItem("sim30-atlas-profile-bars") === "true";
    } catch {
      return false;
    }
  };

  const state = {
    language: document.documentElement.lang === "fa" ? "fa" : "en",
    showProfileBars: readProfileBarsPreference(),
    characters: [],
    profileModel: null,
    characterTotal: 0,
    databaseLoading: false,
    selectedCategory: "Social",
    selectedSpectrum: "Extraversion",
    selectedCharacter: null,
    filters: { query: "", medium: "all", spectrum: "all", level: "all", signature: "all" }
  };

  const $ = (id) => document.getElementById(id);
  const t = (key, values = {}) => {
    let value = COPY[state.language][key] || COPY.en[key] || key;
    for (const [name, replacement] of Object.entries(values)) {
      value = value.replaceAll(`{${name}}`, String(replacement));
    }
    return value;
  };
  const characterName = (character) => state.language === "fa" && character.name_fa ? character.name_fa : character.name;
  const sourceTypeLabel = (type) => {
    const keys = { television_series: "typeTelevisionSeries", novel: "typeNovel", film: "typeFilm", film_trilogy: "typeFilmTrilogy" };
    const key = keys[type];
    return key ? t(key) : String(type || "").replaceAll("_", " ");
  };
  const escapeHtml = (value) => String(value ?? "").replace(/[&<>"']/g, (character) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  })[character]);
  const allQuestions = () => QUESTIONS;
  const questionFor = (id) => allQuestions().find((question) => question.id === id);
  const categoryName = (category) => t(category.toLowerCase());
  const levelLabel = (question, level) => state.language === "fa"
    ? question.fa.options[String(level)]
    : question.en.options[String(level)];
  const spectrumName = (question) => state.language === "fa" ? question.fa.id : question.id;
  const profileScore = (character, dimensionId) => character.sim30_profile?.scores?.[dimensionId]?.value;

  function createAvatarBars(scores) {
    const center = 50;
    const innerRadius = 38.5;
    const maxHeight = 10;
    const gap = 1.8;
    const totalSlots = QUESTIONS.length + CATEGORY_ORDER.length * gap;
    const step = (Math.PI * 2) / totalSlots;
    const startAngle = 210 * Math.PI / 180;
    const lines = [];
    let position = 0;

    for (const category of CATEGORY_ORDER) {
      for (const question of QUESTIONS.filter((item) => item.category === category)) {
        const angle = startAngle + position * step;
        const height = (6 - scores[question.id]?.value) * (maxHeight / 5);
        const x1 = center + innerRadius * Math.cos(angle);
        const y1 = center + innerRadius * Math.sin(angle);
        const x2 = center + (innerRadius + height) * Math.cos(angle);
        const y2 = center + (innerRadius + height) * Math.sin(angle);
        lines.push(`<line x1="${x1.toFixed(2)}" y1="${y1.toFixed(2)}" x2="${x2.toFixed(2)}" y2="${y2.toFixed(2)}" stroke="var(--level-${scores[question.id]?.value})" stroke-width="2.5" stroke-linecap="round"/>`);
        position += 1;
      }
      position += gap;
    }

    return `<svg class="atlas-avatar-bars" viewBox="0 0 100 100" aria-hidden="true" focusable="false">${lines.join("")}</svg>`;
  }
  const profileComplete = (character) => allQuestions().length === 30 &&
    allQuestions().every((question) => Number.isInteger(profileScore(character, question.id)) &&
      profileScore(character, question.id) >= 1 && profileScore(character, question.id) <= 5);
  const formatMedia = (character) => {
    const format = String(character.format || "").toLowerCase();
    const media = [];
    if (/television|tv|sitcom|drama series/.test(format)) media.push("television");
    if (/film|movie/.test(format)) media.push("film");
    if (/novel|book|short stor|literary/.test(format)) media.push("book");
    if (/comic|graphic novel/.test(format)) media.push("comics");
    if (/anime|manga/.test(format)) media.push("anime");
    if (/video game|videogame|game/.test(format)) media.push("game");
    if (/theatre|theater|stage|play/.test(format)) media.push("theatre");
    return media.length ? media : ["other"];
  };
  const mediaLabel = (media) => t((MEDIA.find(([key]) => key === media) || ["other", "mediumOther"])[1]);

  function applyCopy() {
    document.querySelectorAll("[data-atlas-copy]").forEach((node) => {
      const key = node.dataset.atlasCopy;
      node.textContent = t(key);
    });
    document.querySelectorAll("[data-atlas-placeholder]").forEach((node) => {
      node.placeholder = t(node.dataset.atlasPlaceholder);
    });
    const searchLabel = $("atlasSearch");
    if (searchLabel) searchLabel.setAttribute("aria-label", t("searchLabel"));
  }

  function renderOverview() {
    for (const category of ["Social", "Internal", "Mind"]) {
      const count = allQuestions().filter((question) => question.category === category).length;
      const target = category.toLowerCase() + "SpectrumCount";
      $(target).textContent = String(count);
    }
    $("atlasSpectrumCount").textContent = t("spectrumCount", { count: allQuestions().length });
  }

  function characterSignature(character) {
    const scores = character.sim30_profile?.scores;
    if (!scores) return null;
    return CATEGORY_ORDER.map((category) => {
      const traits = QUESTIONS.filter((question) => question.category === category);
      const values = traits.map((trait) => scores[trait.id]?.value);
      if (values.some((score) => !Number.isFinite(score))) return null;
      const average = values.reduce((sum, score) => sum + score, 0) / values.length;
      return average < 3 ? "A" : average > 3 ? "R" : "B";
    }).join("");
  }

  function fillFilters() {
    const mediumSelect = $("atlasMediumFilter");
    const spectrumSelect = $("atlasSpectrumFilter");
    const levelSelect = $("atlasLevelFilter");
    const signatureSelect = $("atlasSignatureFilter");
    const currentMedium = state.filters.medium;
    const currentSpectrum = state.filters.spectrum;
    const currentLevel = state.filters.level;
    const currentSignature = state.filters.signature;

    mediumSelect.innerHTML = `<option value="all">${escapeHtml(t("allMedia"))}</option>`;
    const availableMedia = new Set(state.characters.flatMap(formatMedia));
    for (const [key] of MEDIA) {
      if (!availableMedia.has(key)) continue;
      const option = document.createElement("option");
      option.value = key;
      option.textContent = mediaLabel(key);
      mediumSelect.append(option);
    }

    spectrumSelect.innerHTML = `<option value="all">${escapeHtml(t("allSpectrums"))}</option>`;
    for (const question of allQuestions()) {
      const option = document.createElement("option");
      option.value = question.id;
      option.textContent = spectrumName(question);
      spectrumSelect.append(option);
    }

    const signatureCounts = new Map();
    for (const character of state.characters) {
      const signature = characterSignature(character);
      if (signature) signatureCounts.set(signature, (signatureCounts.get(signature) || 0) + 1);
    }
    signatureSelect.innerHTML = `<option value="all">${escapeHtml(t("allSignatures"))}</option>`;
    for (const signature of [...signatureCounts.keys()].sort()) {
      const option = document.createElement("option");
      option.value = signature;
      option.textContent = `${signature} · ${signatureCounts.get(signature)}`;
      signatureSelect.append(option);
    }

    levelSelect.innerHTML = `<option value="all">${escapeHtml(t("allLevels"))}</option>`;
    for (let level = 1; level <= 5; level += 1) {
      const option = document.createElement("option");
      option.value = String(level);
      option.textContent = t("levelOption", { level });
      levelSelect.append(option);
    }

    mediumSelect.value = currentMedium;
    spectrumSelect.value = currentSpectrum;
    levelSelect.value = currentLevel;
    signatureSelect.value = currentSignature;
  }

  function matchesFilters(character) {
    const searchText = [
      character.name,
      character.name_fa,
      character.work,
      character.format,
      character.portrayed_by,
      ...(character.source_materials || []).map((item) => item.title),
      ...allQuestions().flatMap((question) => [
        question.id,
        spectrumName(question),
        levelLabel(question, profileScore(character, question.id))
      ])
    ].join(" ").toLocaleLowerCase();

    if (state.filters.query && !searchText.includes(state.filters.query.toLocaleLowerCase())) return false;
    if (state.filters.signature !== "all" && characterSignature(character) !== state.filters.signature) return false;
    if (state.filters.medium !== "all" && !formatMedia(character).includes(state.filters.medium)) return false;
    if (state.filters.spectrum !== "all" &&
        profileScore(character, state.filters.spectrum) !== Number(state.filters.level)) {
      if (state.filters.level !== "all") return false;
    }
    if (state.filters.spectrum !== "all" && state.filters.level === "all" &&
        !Number.isInteger(profileScore(character, state.filters.spectrum))) return false;
    if (state.filters.spectrum === "all" && state.filters.level !== "all" &&
        !allQuestions().some((question) => profileScore(character, question.id) === Number(state.filters.level))) return false;
    return true;
  }

  function renderCharacterGrid() {
    const grid = $("atlasCharacterGrid");
    grid.classList.toggle("has-profile-bars", state.showProfileBars);
    const matches = state.characters.filter(matchesFilters);
    $("atlasResultCount").textContent = t("resultCount", { count: matches.length });
    if (!matches.length && !state.databaseLoading) {
      $("atlasCharacterGrid").innerHTML = `<p class="atlas-empty-state">${escapeHtml(t("noCharacters"))}</p>`;
      return;
    }

    grid.innerHTML = matches.map((character) => {
      const displayName = characterName(character);
      const initials = String(displayName || "?").split(/\s+/).slice(0, 2).map((part) => part[0] || "").join("").toUpperCase();
      const active = state.selectedCharacter === character.id;
      return `
        <button class="atlas-character-card${active ? " is-selected" : ""}${state.showProfileBars ? " has-profile-bars" : ""}" type="button" data-character-id="${escapeHtml(character.id)}" aria-pressed="${active}">
          <span class="atlas-character-avatar-wrap">
            ${state.showProfileBars ? createAvatarBars(character.sim30_profile.scores) : ""}
            <span class="atlas-character-avatar${state.showProfileBars ? " is-circular" : ""}" aria-hidden="true">${character.image ? `<img class="atlas-character-image" src="${escapeHtml(character.image)}" alt="" loading="lazy"><span class="atlas-character-initials" hidden>${escapeHtml(initials)}</span>` : escapeHtml(initials)}</span>
          </span>
          <span class="atlas-character-content">
            <strong${state.language === "fa" ? ' lang="fa" dir="rtl"' : ""}>${escapeHtml(displayName)}</strong>
          </span>
        </button>`;
    }).join("");
    if (state.databaseLoading) {
      const progress = document.createElement("p");
      progress.className = "atlas-loading";
      progress.textContent = t("loadingProgress", { loaded: state.characters.length, total: state.characterTotal });
      progress.setAttribute("role", "status");
      grid.append(progress);
    }
    bindImageFallbacks(grid);
  }

  function bindImageFallbacks(container) {
    container.querySelectorAll(".atlas-character-image, .atlas-detail-image").forEach((image) => {
      image.addEventListener("error", () => {
        image.hidden = true;
        const fallback = image.nextElementSibling;
        if (fallback) fallback.hidden = false;
      }, { once: true });
    });
  }

  function renderCharacterDetail() {
    const target = $("atlasCharacterDetail");
    const character = state.characters.find((item) => item.id === state.selectedCharacter);
    if (!character) {
      target.hidden = true;
      target.innerHTML = "";
      return;
    }

    const media = formatMedia(character).map(mediaLabel).join(" · ");
    const scores = character.sim30_profile.scores;
    const signature = CATEGORY_ORDER.map((category) => {
      const traits = QUESTIONS.filter((question) => question.category === category);
      const average = traits.reduce((sum, trait) => sum + scores[trait.id].value, 0) / traits.length;
      return average < 3 ? "A" : average > 3 ? "R" : "B";
    }).join("");
    const profileChartMarkup = allQuestions().map((question) => {
      const score = profileScore(character, question.id);
      const rationale = character.sim30_profile?.scores?.[question.id]?.rationale || "No rationale recorded.";
      const accessibleDescription = spectrumName(question) + ": " + score + " out of 5. " + rationale;
      return `
        <button class="atlas-profile-bar-item" type="button"
          data-rationale="${escapeHtml(rationale)}"
          aria-label="${escapeHtml(accessibleDescription)}">
          <span class="atlas-profile-bar-score l${score}">${score}</span>
          <span class="atlas-profile-bar-track" aria-hidden="true">
            <span class="atlas-profile-bar-fill l${score}" style="height: ${score * 20}%"></span>
          </span>
          <span class="atlas-profile-bar-label${state.language === "fa" ? " is-persian" : ""}">${escapeHtml(spectrumName(question))}</span>
        </button>`;
    }).join("");
    const profileMarkup = ["Social", "Internal", "Mind"].map((category) => {
      const rows = allQuestions()
        .filter((question) => question.category === category)
        .map((question) => {
          const score = profileScore(character, question.id);
          const label = levelLabel(question, score);
          return `
            <div class="atlas-profile-score">
              <strong class="atlas-profile-dimension${state.language === "fa" ? " is-persian" : ""}">${escapeHtml(spectrumName(question))}</strong>
              <span class="atlas-profile-score-mark l${score}">${score}</span>
              <span class="atlas-profile-score-label${state.language === "fa" ? " is-persian" : ""}">${escapeHtml(label)}</span>
            </div>`;
        }).join("");
      return `
        <section class="atlas-profile-category">
          <h4>${escapeHtml(categoryName(category))}</h4>
          <div class="atlas-profile-grid">${rows}</div>
        </section>`;
    }).join("");

    const sourceLinks = [
      ...(character.source_page ? [{ url: character.source_page, label: t("sourceCharacter") }] : []),
      ...(state.profileModel?.source_context?.dataset_url ? [{ url: state.profileModel.source_context.dataset_url, label: t("openSource") }] : []),
      ...(state.profileModel?.source_context?.methodology_url ? [{ url: state.profileModel.source_context.methodology_url, label: t("openSource") }] : [])
    ];

    target.hidden = false;
    const sourceMaterials = Array.isArray(character.source_materials) ? character.source_materials : [];
    const sourceMaterialsMarkup = sourceMaterials.map((item) => `
      <li><strong>${escapeHtml(item.title || "")}</strong>
        <span>${escapeHtml(sourceTypeLabel(item.type))}</span>
        ${item.role ? `<span>${escapeHtml(t(item.role))}</span>` : ""}
        ${item.creator ? `<span>${escapeHtml(t("creator"))}: ${escapeHtml(item.creator)}</span>` : ""}
        ${item.year ? `<span>${escapeHtml(t("year"))}: ${escapeHtml(item.year)}</span>` : ""}
        ${item.url ? `<a href="${escapeHtml(item.url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(t("openSource"))}</a>` : ""}
      </li>`).join("");
    const appearances = Array.isArray(character.appearances) ? character.appearances : [];
    target.innerHTML = `
      <div class="atlas-detail-topline">
        <div class="atlas-detail-identity">
          <span class="atlas-detail-avatar">${character.image ? `<img class="atlas-detail-image" src="${escapeHtml(character.image)}" alt="${escapeHtml(characterName(character))}" loading="lazy">` : ""}<span class="atlas-detail-initials" ${character.image ? "hidden" : ""} aria-hidden="true">${escapeHtml(String(characterName(character) || "?").split(/\s+/).slice(0, 2).map((part) => part[0] || "").join("").toUpperCase())}</span></span>
          <div><p class="eyebrow">${escapeHtml(t("profileFor"))}</p><h3${state.language === "fa" ? ' lang="fa" dir="rtl"' : ""}>${escapeHtml(characterName(character))}</h3></div>
        </div>
        <button class="atlas-close-button" type="button" id="atlasCloseCharacter">${escapeHtml(t("closeDetails"))} ×</button>
      </div>
      <div class="atlas-character-meta"><span>${escapeHtml(t("work"))}: ${escapeHtml(character.work)}</span><span>${escapeHtml(t("medium"))}: ${escapeHtml(media)}</span>${character.portrayed_by ? `<span>Portrayed by: ${escapeHtml(character.portrayed_by)}</span>` : ""}</div>
      <section class="atlas-character-chart atlas-character-chart-flat" aria-label="${escapeHtml(t("chartLabel"))}">
        <div class="atlas-character-chart-heading"><h4>${escapeHtml(t("chartLabel"))}</h4><span>${escapeHtml(signature.split("").join("—"))}</span></div>
        <div class="atlas-profile-chart"><div class="atlas-profile-chart-grid">${profileChartMarkup}</div></div>
      </section>
      ${sourceMaterialsMarkup ? `<section class="atlas-source-materials"><h4>${escapeHtml(t("sourceMaterials"))}</h4><ul>${sourceMaterialsMarkup}</ul></section>` : ""}
      ${appearances.length ? `<section class="atlas-source-materials"><h4>${escapeHtml(t("appearances"))}</h4><ul>${appearances.map((item) => `<li><strong>${escapeHtml(item.title || "")}</strong><span>${escapeHtml(item.type || "")}</span>${item.year ? `<span>${escapeHtml(t("year"))}: ${escapeHtml(item.year)}</span>` : ""}</li>`).join("")}</ul></section>` : ""}
      <div class="atlas-detail-subheading atlas-profile-heading"><h4>${escapeHtml(t("representedLevels"))}</h4><span>30 / 30</span></div>
      <div class="atlas-profile-categories">${profileMarkup}</div>
      ${sourceLinks.length ? `<div class="atlas-source-links">${sourceLinks.map((source) => `<a href="${escapeHtml(source.url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(source.label)}</a>`).join("")}</div>` : ""}
    `;
    bindImageFallbacks(target);
    $("atlasCloseCharacter").addEventListener("click", () => {
      state.selectedCharacter = null;
      renderCharacterGrid();
      renderCharacterDetail();
    });
  }

  function renderSpectrumGrid() {
    const questions = allQuestions().filter((question) => question.category === state.selectedCategory);
    const grid = $("atlasSpectrumGrid");
    grid.innerHTML = questions.map((question) => {
      const counts = [1, 2, 3, 4, 5].map((level) =>
        state.characters.filter((character) => profileScore(character, question.id) === level).length
      );
      const selected = question.id === state.selectedSpectrum;
      const labels = counts.map((count, index) => {
        const level = index + 1;
        return `<span class="atlas-mini-level l${level}" title="${escapeHtml(levelLabel(question, level))}: ${count}">${count}</span>`;
      }).join("");
      return `
        <button class="atlas-spectrum-card${selected ? " is-selected" : ""}" type="button" data-spectrum-id="${escapeHtml(question.id)}" aria-pressed="${selected}">
          <span class="atlas-spectrum-card-top"><strong>${escapeHtml(spectrumName(question))}</strong><small>${escapeHtml(t("characterCount", { count: state.characters.length }))}</small></span>
          <span class="atlas-mini-levels">${labels}</span>
        </button>`;
    }).join("");
  }

  function renderSpectrumDetail() {
    const question = questionFor(state.selectedSpectrum) || allQuestions()[0];
    if (!question) return;
    state.selectedSpectrum = question.id;

    const levels = [1, 2, 3, 4, 5].map((level) => {
      const members = state.characters
        .filter((character) => profileScore(character, question.id) === level)
        .sort((a, b) => characterName(a).localeCompare(characterName(b)));
      const memberMarkup = members.map((character) => `
        <button class="atlas-level-character" type="button" data-character-id="${escapeHtml(character.id)}">
          <strong${state.language === "fa" ? ' lang="fa" dir="rtl"' : ""}>${escapeHtml(characterName(character))}</strong>
          <span>${escapeHtml(character.work)}</span>
        </button>`).join("");
      return `
        <article class="atlas-level-card atlas-score-level${members.length ? "" : " is-uncovered"}">
          <span class="atlas-level-mark l${level}">${level}</span>
          <div class="atlas-level-name">
            <strong>${escapeHtml(levelLabel(question, level))}</strong>
            <span>${escapeHtml(t("characterCount", { count: members.length }))}</span>
          </div>
          <div class="atlas-spectrum-members">${memberMarkup || '<span class="atlas-uncovered-mark">—</span>'}</div>
        </article>`;
    }).join("");

    $("atlasSpectrumDetail").innerHTML = `
      <div class="atlas-spectrum-detail-heading">
        <div><p class="eyebrow">${escapeHtml(categoryName(question.category))}</p><h3>${escapeHtml(spectrumName(question))}</h3></div>
        <span class="atlas-spectrum-coverage">${escapeHtml(t("characterCount", { count: state.characters.length }))}</span>
      </div>
      <div class="atlas-level-list">${levels}</div>
    `;
  }

  function renderCategoryTabs() {
    document.querySelectorAll(".atlas-category-tab").forEach((button) => {
      const selected = button.dataset.category === state.selectedCategory;
      button.classList.toggle("is-active", selected);
      button.setAttribute("aria-selected", String(selected));
    });
  }

  function render() {
    applyCopy();
    renderOverview();
    fillFilters();
    renderCharacterGrid();
    renderCharacterDetail();
    renderCategoryTabs();
    renderSpectrumGrid();
    renderSpectrumDetail();
  }

  async function loadDatabase() {
    state.databaseLoading = true;
    $("atlasError").hidden = true;
    try {
      const indexResponse = await fetch(new URL("data/characters/index.json", document.baseURI), { cache: "no-cache" });
      if (!indexResponse.ok) throw new Error("Character index request failed: " + indexResponse.status);
      const characterIndex = await indexResponse.json();
      if (!Array.isArray(characterIndex?.characters) || typeof characterIndex.profile_model_file !== "string") {
        throw new Error("Character index does not define the character records and profile model.");
      }
      const modelResponse = await fetch(new URL(characterIndex.profile_model_file, document.baseURI), { cache: "no-cache" });
      if (!modelResponse.ok) throw new Error("Profile model request failed: " + modelResponse.status);
      const profileModel = await modelResponse.json();
      const modelDimensions = profileModel?.dimensions?.map((dimension) => dimension.id) || [];
      const questionDimensions = allQuestions().map((question) => question.id);
      if (profileModel?.version !== 2) throw new Error("Unsupported profile model version: " + (profileModel?.version ?? "missing") + ".");
      if (modelDimensions.length !== 30 || modelDimensions.join("|") !== questionDimensions.join("|")) {
        throw new Error("Profile model dimensions and SIM-30 question catalogue do not match.");
      }
      const entries = characterIndex.characters;
      const seenIds = new Set();
      for (const entry of entries) {
        if (!entry?.id || typeof entry.path !== "string" || seenIds.has(entry.id)) {
          throw new Error("Character index contains duplicate, mismatched, or invalid records.");
        }
        seenIds.add(entry.id);
      }
      state.profileModel = profileModel;
      state.characters = [];
      state.characterTotal = entries.length;
      render();
      const batchSize = 8;
      for (let offset = 0; offset < entries.length; offset += batchSize) {
        const batch = entries.slice(offset, offset + batchSize);
        const records = await Promise.all(batch.map(async (entry) => {
          const response = await fetch(new URL(entry.path, document.baseURI), { cache: "no-cache" });
          if (!response.ok) throw new Error("Character record request failed: " + response.status + " (" + response.url + ")");
          return response.json();
        }));
        for (let index = 0; index < batch.length; index += 1) {
          const entry = batch[index];
          const character = records[index]?.character;
          if (!character || character.id !== entry.id) throw new Error("Character record does not match its index entry: " + entry.id);
          const profile = character.sim30_profile;
          const scores = profile?.scores;
          if (profile?.model_version !== profileModel.version || !scores || Object.keys(scores).length !== 30 ||
              questionDimensions.some((dimension) => !Number.isInteger(scores[dimension]?.value) ||
                scores[dimension].value < 1 || scores[dimension].value > 5 ||
                (scores[dimension].rationale !== undefined &&
                  (typeof scores[dimension].rationale !== "string" || !scores[dimension].rationale.trim())))) {
            throw new Error("Invalid or incomplete 30-score profile: " + entry.id);
          }
          state.characters.push(character);
        }
        render();
      }
    } catch (error) {
      console.error("SIM-30 Character Atlas:", error);
      $("atlasError").hidden = false;
      $("atlasError").textContent = t("error");
      if (!state.characters.length) $("atlasCharacterGrid").innerHTML = "";
    } finally {
      state.databaseLoading = false;
      render();
    }
  }

  function setView(view) {
    const atlasActive = view === "atlas";
    $("assessmentIntro").hidden = atlasActive;
    $("assessmentView").hidden = atlasActive;
    const atlasIntro = $("atlasIntro");
    if (atlasIntro) atlasIntro.hidden = !atlasActive;
    $("atlasView").hidden = !atlasActive;
    $("assessmentTab").classList.toggle("is-active", !atlasActive);
    $("atlasTab").classList.toggle("is-active", atlasActive);
    $("assessmentTab").setAttribute("aria-pressed", String(!atlasActive));
    $("atlasTab").setAttribute("aria-pressed", String(atlasActive));
    if (atlasActive && !state.characters.length) loadDatabase();
    window.history.replaceState(null, "", atlasActive ? "#character-atlas" : "#assessment");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function bindEvents() {
    $("assessmentTab").addEventListener("click", () => setView("assessment"));
    $("atlasTab").addEventListener("click", () => setView("atlas"));
    const profileBarsToggle = $("atlasProfileBarsToggle");
    if (profileBarsToggle) {
      profileBarsToggle.addEventListener("click", () => {
        state.showProfileBars = !state.showProfileBars;
        try {
          localStorage.setItem("sim30-atlas-profile-bars", String(state.showProfileBars));
        } catch {
          // Keep the preference active for this page session.
        }
        profileBarsToggle.setAttribute("aria-pressed", String(state.showProfileBars));
        renderCharacterGrid();
      });
      profileBarsToggle.setAttribute("aria-pressed", String(state.showProfileBars));
    }
    $("atlasSearch").addEventListener("input", (event) => {
      state.filters.query = event.target.value.trim();
      renderCharacterGrid();
    });
    $("atlasMediumFilter").addEventListener("change", (event) => {
      state.filters.medium = event.target.value;
      renderCharacterGrid();
    });
    $("atlasSpectrumFilter").addEventListener("change", (event) => {
      state.filters.spectrum = event.target.value;
      renderCharacterGrid();
    });
    $("atlasLevelFilter").addEventListener("change", (event) => {
      state.filters.level = event.target.value;
      renderCharacterGrid();
    });
    $("atlasSignatureFilter").addEventListener("change", (event) => {
      state.filters.signature = event.target.value;
      renderCharacterGrid();
    });
    $("atlasCharacterGrid").addEventListener("click", (event) => {
      const button = event.target.closest("[data-character-id]");
      if (!button) return;
      state.selectedCharacter = button.dataset.characterId;
      renderCharacterGrid();
      renderCharacterDetail();
      $("atlasCharacterDetail").scrollIntoView({ behavior: "smooth", block: "nearest" });
    });
    $("atlasSpectrumGrid").addEventListener("click", (event) => {
      const button = event.target.closest("[data-spectrum-id]");
      if (!button) return;
      state.selectedSpectrum = button.dataset.spectrumId;
      renderSpectrumGrid();
      renderSpectrumDetail();
    });
    $("atlasSpectrumDetail").addEventListener("click", (event) => {
      const button = event.target.closest("[data-character-id]");
      if (!button) return;
      state.selectedCharacter = button.dataset.characterId;
      renderCharacterGrid();
      renderCharacterDetail();
      $("atlasCharacterDetail").scrollIntoView({ behavior: "smooth", block: "nearest" });
    });
    document.querySelectorAll(".atlas-category-tab").forEach((button) => {
      button.addEventListener("click", () => {
        state.selectedCategory = button.dataset.category;
        const firstQuestion = allQuestions().find((question) => question.category === state.selectedCategory);
        if (firstQuestion) state.selectedSpectrum = firstQuestion.id;
        renderCategoryTabs();
        renderSpectrumGrid();
        renderSpectrumDetail();
      });
    });
    document.addEventListener("sim30:languagechange", (event) => {
      state.language = event.detail?.language === "fa" ? "fa" : "en";
      if (state.characters.length) render();
      else applyCopy();
    });
    document.addEventListener("sim30:themechange", () => {
      if (state.selectedCharacter) renderCharacterDetail();
    });
  }

  function initialize() {
    bindEvents();
    applyCopy();
    if (window.location.hash === "#character-atlas") setView("atlas");
  }

  initialize();
})();

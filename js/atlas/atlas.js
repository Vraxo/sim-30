(() => {
  "use strict";

  const COPY = {
    en: {
      assessmentNav: "Assessment", atlasNav: "Character Atlas",
      atlasEyebrow: "THE SIM-30 CHARACTER INDEX", atlasTitle: "Character Atlas",
      atlasSubtitle: "Explore the fictional characters who best embody each level of the 30 SIM-30 spectrums.",
      characters: "Characters", curatedEntries: "Curated entries", coveredLevels: "Covered levels",
      of150: "Out of 150 level cells", overallCoverage: "Overall coverage",
      coverageNote: "Only evidence-backed levels count.", directoryEyebrow: "THE DATABASE",
      directoryTitle: "Find a character", searchLabel: "Search characters",
      searchPlaceholder: "Search a character, work, or trait…", mediumLabel: "Medium",
      spectrumLabel: "Spectrum", levelLabel: "Level", allMedia: "All media",
      allSpectrums: "All spectrums", allLevels: "All levels", levelOption: "Level {level}",
      loading: "Loading the character database…", noCharacters: "No characters match these filters.",
      exploreEyebrow: "EXPLORE THE FRAMEWORK", exploreTitle: "Browse the spectrums",
      social: "Social", internal: "Internal", mind: "Mind",
      coverageCount: "{count} / 5 levels", levelCovered: "Representative selected",
      levelOpen: "Not covered yet", mediumTelevision: "Television", mediumFilm: "Film",
      mediumBook: "Books", mediumComics: "Comics", mediumAnime: "Anime / manga",
      mediumGame: "Video games", mediumTheatre: "Theatre", mediumOther: "Other",
      work: "Source material", medium: "Medium", representedLevels: "Represented levels",
      viewEvidence: "View character details", closeDetails: "Close details",
      confidenceHigh: "High confidence", confidenceMedium: "Medium confidence",
      confidenceLow: "Low confidence", whySelected: "Why this character?",
      supportingEvidence: "Supporting evidence", source: "Source", mean: "Mean",
      respondents: "Respondents", rank: "Rank", sample: "n = {count}",
      notOfficial: "Crowd-sourced descriptive rating · not a SIM-30 score",
      notAssessed: "No representative has been selected for this level yet.",
      sourceCharacter: "Character ratings ↗", openSource: "Dataset & methodology ↗", noEvidence: "No quantitative evidence recorded.",
      disclaimer: "Character placements are curated interpretations supported by cited evidence, not official or clinical personality assessments. Unfilled levels remain unassessed.",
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
      atlasSubtitle: "شخصیت‌های داستانی را که هر یک از سطوح ۳۰ طیف SIM-30 را به بهترین شکل نشان می‌دهند کشف کنید.",
      characters: "شخصیت‌ها", curatedEntries: "مدخل‌های گزینش‌شده", coveredLevels: "سطوح پوشش‌داده‌شده",
      of150: "از ۱۵۰ سطح", overallCoverage: "پوشش کلی",
      coverageNote: "فقط سطوح دارای شواهد محاسبه می‌شوند.", directoryEyebrow: "پایگاه داده",
      directoryTitle: "یافتن شخصیت", searchLabel: "جست‌وجوی شخصیت‌ها",
      searchPlaceholder: "نام شخصیت، اثر یا ویژگی را جست‌وجو کنید…", mediumLabel: "رسانه",
      spectrumLabel: "طیف", levelLabel: "سطح", allMedia: "همهٔ رسانه‌ها",
      allSpectrums: "همهٔ طیف‌ها", allLevels: "همهٔ سطوح", levelOption: "سطح {level}",
      loading: "در حال بارگذاری پایگاه شخصیت‌ها…", noCharacters: "شخصیتی با این فیلترها پیدا نشد.",
      exploreEyebrow: "کاوش در چارچوب", exploreTitle: "مرور طیف‌ها",
      social: "اجتماعی", internal: "درونی", mind: "ذهن",
      coverageCount: "{count} / ۵ سطح", levelCovered: "شخصیت نماینده انتخاب شده",
      levelOpen: "هنوز پوشش داده نشده", mediumTelevision: "تلویزیون", mediumFilm: "سینما",
      mediumBook: "کتاب", mediumComics: "کمیک", mediumAnime: "انیمه / مانگا",
      mediumGame: "بازی ویدئویی", mediumTheatre: "تئاتر", mediumOther: "سایر",
      work: "اثر", medium: "رسانه", representedLevels: "سطوح نمایندگی‌شده",
      viewEvidence: "مشاهدهٔ جزئیات شخصیت", closeDetails: "بستن جزئیات",
      confidenceHigh: "اطمینان بالا", confidenceMedium: "اطمینان متوسط",
      confidenceLow: "اطمینان پایین", whySelected: "دلیل انتخاب شخصیت",
      supportingEvidence: "شواهد پشتیبان", source: "منبع", mean: "میانگین",
      respondents: "پاسخ‌دهندگان", rank: "رتبه", sample: "تعداد نمونه: {count}",
      notOfficial: "امتیاز توصیفی جمع‌سپاری‌شده · نه امتیاز SIM-30",
      notAssessed: "هنوز شخصیتی برای این سطح انتخاب نشده است.",
      sourceCharacter: "امتیازهای شخصیت ↗", openSource: "مجموعه‌داده و روش‌شناسی ↗", noEvidence: "شواهد کمّی ثبت نشده است.",
      disclaimer: "جایگاه شخصیت‌ها تفسیرهای گزینش‌شده بر پایهٔ شواهد ارجاع‌شده هستند، نه ارزیابی رسمی یا بالینی شخصیت. سطوح خالی همچنان ارزیابی‌نشده‌اند.",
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

  const state = {
    language: document.documentElement.lang === "fa" ? "fa" : "en",
    characters: [],
    sources: {},
    selectedCategory: "Social",
    selectedSpectrum: "Extraversion",
    selectedCharacter: null,
    filters: { query: "", medium: "all", spectrum: "all", level: "all" }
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
  const validAssignments = (character) => (character.assignments || []).filter((assignment) =>
    Number.isInteger(assignment.level) && assignment.level >= 1 && assignment.level <= 5 &&
    assignment.confidence !== "low"
  );
  const allQuestions = () => typeof QUESTIONS !== "undefined" ? QUESTIONS : [];
  const questionFor = (id) => allQuestions().find((question) => question.id === id);
  const categoryName = (category) => t(category.toLowerCase());
  const levelLabel = (question, level) => state.language === "fa"
    ? question.fa.options[String(level)]
    : question.en.options[String(level)];
  const spectrumName = (question) => state.language === "fa" ? question.fa.id : question.id;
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
  const confidenceLabel = (confidence) => t(`confidence${confidence.charAt(0).toUpperCase()}${confidence.slice(1)}`);
  const evidenceBackedCells = () => {
    const cells = new Set();
    for (const character of state.characters) {
      for (const assignment of validAssignments(character)) {
        cells.add(`${assignment.spectrum}:${assignment.level}`);
      }
    }
    return cells;
  };
  const getAssignments = () => state.characters.flatMap((character) =>
    validAssignments(character).map((assignment) => ({ character, assignment }))
  );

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
    const covered = evidenceBackedCells().size;
    $("atlasCharacterCount").textContent = String(state.characters.length);
    $("atlasCoveredCount").textContent = `${covered} / 150`;
    $("atlasProgressLabel").textContent = `${(covered / 150 * 100).toFixed(1)}%`;
    $("atlasProgressFill").style.width = `${covered / 150 * 100}%`;
    $("atlasProgressTrack").setAttribute("aria-valuenow", String(covered));
    $("atlasProgressTrack").setAttribute("aria-valuetext", `${covered} of 150 levels`);
    for (const category of ["Social", "Internal", "Mind"]) {
      const count = allQuestions().filter((question) => question.category === category).length;
      const target = category.toLowerCase() + "SpectrumCount";
      $(target).textContent = String(count);
    }
    $("atlasSpectrumCount").textContent = t("spectrumCount", { count: allQuestions().length });
  }

  function fillFilters() {
    const mediumSelect = $("atlasMediumFilter");
    const spectrumSelect = $("atlasSpectrumFilter");
    const levelSelect = $("atlasLevelFilter");
    const currentMedium = state.filters.medium;
    const currentSpectrum = state.filters.spectrum;
    const currentLevel = state.filters.level;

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
  }

  function matchesFilters(character) {
    const assignments = validAssignments(character);
    const searchText = [
      character.name, character.name_fa, character.work, character.format, character.portrayed_by, ...(character.source_materials || []).map((item) => item.title),
      ...assignments.flatMap(({ spectrum, label, rationale }) => [spectrum, label, rationale])
    ].join(" ").toLocaleLowerCase();
    if (state.filters.query && !searchText.includes(state.filters.query.toLocaleLowerCase())) return false;
    if (state.filters.medium !== "all" && !formatMedia(character).includes(state.filters.medium)) return false;
    if (state.filters.spectrum !== "all" && !assignments.some((item) => item.spectrum === state.filters.spectrum)) return false;
    if (state.filters.level !== "all" && !assignments.some((item) => item.level === Number(state.filters.level))) return false;
    return true;
  }

  function renderCharacterGrid() {
    const matches = state.characters.filter(matchesFilters);
    $("atlasResultCount").textContent = t("resultCount", { count: matches.length });
    if (!matches.length) {
      $("atlasCharacterGrid").innerHTML = `<p class="atlas-empty-state">${escapeHtml(t("noCharacters"))}</p>`;
      return;
    }

    $("atlasCharacterGrid").innerHTML = matches.map((character) => {
      const assignments = validAssignments(character);
      const displayName = characterName(character);
      const initials = String(displayName || "?").split(/\s+/).slice(0, 2).map((part) => part[0] || "").join("").toUpperCase();
      const active = state.selectedCharacter === character.id;
      const tags = assignments.map((assignment) => {
        const question = questionFor(assignment.spectrum);
        return `<span class="atlas-trait-tag"><b>${assignment.level}</b> ${escapeHtml(question ? levelLabel(question, assignment.level) : assignment.label)}</span>`;
      }).join("");
      return `
        <button class="atlas-character-card${active ? " is-selected" : ""}" type="button" data-character-id="${escapeHtml(character.id)}" aria-pressed="${active}">
          <span class="atlas-character-avatar" aria-hidden="true">${character.image ? `<img class="atlas-character-image" src="${escapeHtml(character.image)}" alt="" loading="lazy"><span class="atlas-character-initials" hidden>${escapeHtml(initials)}</span>` : escapeHtml(initials)}</span>
          <span class="atlas-character-content">
            <strong${state.language === "fa" ? ' lang="fa" dir="rtl"' : ""}>${escapeHtml(displayName)}</strong>
            <span class="atlas-character-work">${escapeHtml(character.work)}</span>
            <span class="atlas-character-tags">${tags}</span>
          </span>
          <span class="atlas-card-arrow" aria-hidden="true">↗</span>
        </button>`;
    }).join("");
    bindImageFallbacks($("atlasCharacterGrid"));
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

    const assignments = validAssignments(character);
    const media = formatMedia(character).map(mediaLabel).join(" · ");
    const assignmentMarkup = assignments.length ? assignments.map((assignment) => {
      const question = questionFor(assignment.spectrum);
      const label = question ? levelLabel(question, assignment.level) : assignment.label;
      const evidence = assignment.evidence || [];
      return `
        <article class="atlas-assignment">
          <div class="atlas-assignment-heading">
            <span class="atlas-level-mark l${assignment.level}">${assignment.level}</span>
            <div><strong>${escapeHtml(question ? spectrumName(question) : assignment.spectrum)}</strong><span>${escapeHtml(label)}</span></div>
            <span class="atlas-confidence confidence-${escapeHtml(assignment.confidence)}">${escapeHtml(confidenceLabel(assignment.confidence))}</span>
          </div>
          <p class="atlas-rationale">${escapeHtml(assignment.rationale || "")}</p>
          ${evidence.length ? `
            <div class="atlas-evidence-list">
              ${evidence.map((item) => `
                <div class="atlas-evidence-item">
                  <strong>${escapeHtml(item.descriptor)}</strong>
                  <span>${escapeHtml(t("mean"))}: ${Number(item.mean).toFixed(1)} / 100</span>
                  <span>${escapeHtml(t("respondents"))}: ${Number(item.respondents).toLocaleString()}</span>
                  ${Number.isInteger(item.rank) ? `<span>${escapeHtml(t("rank"))}: #${item.rank} / ${Number(item.ranked_characters || 0).toLocaleString()}</span>` : ""}
                </div>`).join("")}
            </div>` : `<p class="atlas-muted-note">${escapeHtml(t("noEvidence"))}</p>`}
          <p class="atlas-evidence-note">${escapeHtml(t("notOfficial"))}</p>
        </article>`;
    }).join("") : `<p class="atlas-empty-state">${escapeHtml(t("notAssessed"))}</p>`;

    const sourceLinks = [
      ...(character.source_page ? [{ url: character.source_page, label: t("sourceCharacter") }] : []),
      ...[...new Set(assignments.map((assignment) => {
        const source = state.sources[assignment.evidence?.[0]?.source_id];
        return source?.methodology_url || source?.dataset_url || source?.url || "";
      }).filter(Boolean))].map((url) => ({ url, label: t("openSource") }))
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
      ${sourceMaterialsMarkup ? `<section class="atlas-source-materials"><h4>${escapeHtml(t("sourceMaterials"))}</h4><ul>${sourceMaterialsMarkup}</ul></section>` : ""}
      ${appearances.length ? `<section class="atlas-source-materials"><h4>${escapeHtml(t("appearances"))}</h4><ul>${appearances.map((item) => `<li><strong>${escapeHtml(item.title || "")}</strong><span>${escapeHtml(item.type || "")}</span>${item.year ? `<span>${escapeHtml(t("year"))}: ${escapeHtml(item.year)}</span>` : ""}</li>`).join("")}</ul></section>` : ""}
      <div class="atlas-detail-subheading"><h4>${escapeHtml(t("representedLevels"))}</h4></div>
      <div class="atlas-assignment-list">${assignmentMarkup}</div>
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
      const assignments = getAssignments().filter((item) => item.assignment.spectrum === question.id);
      const covered = new Set(assignments.map((item) => item.assignment.level)).size;
      const selected = question.id === state.selectedSpectrum;
      const labels = [1, 2, 3, 4, 5].map((level) =>
        `<span class="atlas-mini-level l${level}" title="${escapeHtml(levelLabel(question, level))}">${level}</span>`
      ).join("");
      return `
        <button class="atlas-spectrum-card${selected ? " is-selected" : ""}" type="button" data-spectrum-id="${escapeHtml(question.id)}" aria-pressed="${selected}">
          <span class="atlas-spectrum-card-top"><strong>${escapeHtml(spectrumName(question))}</strong><small>${escapeHtml(t("coverageCount", { count: covered }))}</small></span>
          <span class="atlas-mini-levels">${labels}</span>
        </button>`;
    }).join("");
  }

  function renderSpectrumDetail() {
    const question = questionFor(state.selectedSpectrum) || allQuestions()[0];
    if (!question) return;
    state.selectedSpectrum = question.id;
    const allAssignments = getAssignments();
    const assignedLevels = new Map();
    for (const item of allAssignments) {
      if (item.assignment.spectrum === question.id && !assignedLevels.has(item.assignment.level)) {
        assignedLevels.set(item.assignment.level, item);
      }
    }

    const levels = [1, 2, 3, 4, 5].map((level) => {
      const item = assignedLevels.get(level);
      const label = levelLabel(question, level);
      if (!item) {
        return `
          <article class="atlas-level-card is-uncovered">
            <span class="atlas-level-mark l${level}">${level}</span>
            <div class="atlas-level-name"><strong>${escapeHtml(label)}</strong><span>${escapeHtml(t("levelOpen"))}</span></div>
            <span class="atlas-uncovered-mark" aria-hidden="true">—</span>
          </article>`;
      }
      const character = item.character;
      const assignment = item.assignment;
      const bestEvidence = assignment.evidence?.[0];
      return `
        <article class="atlas-level-card">
          <span class="atlas-level-mark l${level}">${level}</span>
          <div class="atlas-level-name"><strong>${escapeHtml(label)}</strong><span>${escapeHtml(t("levelCovered"))}</span></div>
          <button class="atlas-level-character" type="button" data-character-id="${escapeHtml(character.id)}"><strong${state.language === "fa" ? ' lang="fa" dir="rtl"' : ""}>${escapeHtml(characterName(character))}</strong><span>${escapeHtml(character.work)}</span></button>
          <span class="atlas-confidence confidence-${escapeHtml(assignment.confidence)}">${escapeHtml(confidenceLabel(assignment.confidence))}</span>
          ${bestEvidence ? `<small class="atlas-level-evidence">${escapeHtml(bestEvidence.descriptor)} · ${Number(bestEvidence.mean).toFixed(1)} / 100 · ${escapeHtml(t("sample", { count: Number(bestEvidence.respondents).toLocaleString() }))}</small>` : ""}
        </article>`;
    }).join("");

    const covered = assignedLevels.size;
    $("atlasSpectrumDetail").innerHTML = `
      <div class="atlas-spectrum-detail-heading">
        <div><p class="eyebrow">${escapeHtml(categoryName(question.category))}</p><h3>${escapeHtml(spectrumName(question))}</h3></div>
        <span class="atlas-spectrum-coverage">${escapeHtml(t("coverageCount", { count: covered }))}</span>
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
    try {
      const paths = [
        "data/characters/index.json",
        "data/characters/sources.json",
        "data/characters/assignments/social.json",
        "data/characters/assignments/internal.json",
        "data/characters/assignments/mind.json"
      ];
      const responses = await Promise.all(paths.map((path) =>
        fetch(new URL(path, document.baseURI), { cache: "no-cache" })
      ));
      const failedResponse = responses.find((response) => !response.ok);
      if (failedResponse) throw new Error(`Character database request failed: ${failedResponse.status} (${failedResponse.url})`);
      const [characterIndex, sourceDatabase, ...assignmentDatabases] = await Promise.all(
        responses.map((response) => response.json())
      );
      if (!Array.isArray(characterIndex?.characters) ||
          !Array.isArray(sourceDatabase?.sources) ||
          assignmentDatabases.length !== 3 ||
          assignmentDatabases.some((database) => !Array.isArray(database?.assignments))) {
        throw new Error("Character database has an unexpected structure.");
      }
      const characterResponses = await Promise.all(characterIndex.characters.map((entry) =>
        fetch(new URL(entry.path, document.baseURI), { cache: "no-cache" })
      ));
      const failedCharacter = characterResponses.find((response) => !response.ok);
      if (failedCharacter) throw new Error(`Character record request failed: ${failedCharacter.status} (${failedCharacter.url})`);
      const characterRecords = await Promise.all(characterResponses.map((response) => response.json()));
      const charactersById = new Map();
      for (let index = 0; index < characterIndex.characters.length; index += 1) {
        const entry = characterIndex.characters[index];
        const character = characterRecords[index]?.character;
        if (!entry?.id || typeof entry.path !== "string" || !character || character.id !== entry.id ||
            charactersById.has(entry.id)) {
          throw new Error("Character index contains duplicate, mismatched, or invalid records.");
        }
        charactersById.set(entry.id, character);
      }
      for (const database of assignmentDatabases) {
        for (const entry of database.assignments) {
          const character = charactersById.get(entry.character_id);
          if (!character) throw new Error(`Assignment references unknown character: ${entry.character_id}`);
          if (!entry.assignment || typeof entry.assignment.spectrum !== "string") {
            throw new Error(`Invalid assignment for character: ${entry.character_id}`);
          }
          character.assignments ||= [];
          character.assignments.push(entry.assignment);
        }
      }

      state.characters = [...charactersById.values()];
      state.sources = Object.fromEntries(sourceDatabase.sources.map((source) => [source.id, source]));
      render();
    } catch (error) {
      console.error("SIM-30 Character Atlas:", error);
      $("atlasError").hidden = false;
      $("atlasError").textContent = t("error");
      $("atlasCharacterGrid").innerHTML = "";
    }
  }

  function setView(view) {
    const atlasActive = view === "atlas";
    $("assessmentIntro").hidden = atlasActive;
    $("assessmentView").hidden = atlasActive;
    $("atlasIntro").hidden = !atlasActive;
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
  }

  function initialize() {
    bindEvents();
    applyCopy();
    if (window.location.hash === "#character-atlas") setView("atlas");
  }

  initialize();
})();

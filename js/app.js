const COPY = {
  en: {
    eyebrow: 'SOCIAL · INTERNAL · MIND',
    title: 'A personality, in more than one dimension.',
    subtitle: 'Map a character across 30 spectrums. Choose the traits that fit best, then explore the shape of their profile.',
    startEyebrow: 'START WITH A NAME', welcome: 'Who are we profiling?', nameLabel: 'Character or profile name',
    namePlaceholder: 'For example, Batman', timeHint: '30 quick prompts · about 3 minutes', start: 'Begin assessment',
    chooseHint: 'Choose the description that feels closest.', back: 'Back', resultEyebrow: 'PROFILE COMPLETE',
    profileFor: 'Profile for', activeLegend: 'Active / expressive', balancedLegend: 'Balanced', restrainedLegend: 'Restrained / grounded',
    downloadPng: 'Download PNG', downloadSvg: 'Download SVG', downloadTxt: 'Download data', retake: 'Start over',
    footer: 'A reflective tool, not a clinical assessment.', progress: '{current} / {total}', category: '{category} · {current} / {total}',
    summary: '{name}’s signature is {signature}: {social} socially, {internal} internally, and {mind} in their thinking.',
    poles: { A: 'active', B: 'balanced', R: 'restrained' }, categories: { Social: 'Social', Internal: 'Internal', Mind: 'Mind' },
    alertPng: 'Could not create a PNG in this browser. Please download the SVG instead.', txtTitle: '# SIM-30 Profile Export', txtGenerated: '# Generated in your browser', name: 'Name',
    code: 'Signature', scores: 'Scores'
  },
  fa: {
    eyebrow: 'اجتماعی · درونی · ذهنی',
    title: 'شخصیت را از بیش از یک بُعد بشناسید.',
    subtitle: 'یک شخصیت را در ۳۰ طیف بررسی کنید. ویژگی‌های مناسب را انتخاب کنید و در پایان نمای کلی پروفایل او را ببینید.',
    startEyebrow: 'با یک نام شروع کنید', welcome: 'پروفایل چه کسی را می‌سازیم؟', nameLabel: 'نام شخصیت یا پروفایل',
    namePlaceholder: 'برای نمونه، بتمن', timeHint: '۳۰ پرسش کوتاه · حدود ۳ دقیقه', start: 'شروع ارزیابی',
    chooseHint: 'نزدیک‌ترین توصیف را انتخاب کنید.', back: 'بازگشت', resultEyebrow: 'پروفایل آماده است',
    profileFor: 'پروفایل', activeLegend: 'فعال / برون‌گرا', balancedLegend: 'متعادل', restrainedLegend: 'مهار‌شده / باثبات',
    downloadPng: 'دریافت PNG', downloadSvg: 'دریافت SVG', downloadTxt: 'دریافت داده‌ها', retake: 'شروع دوباره',
    footer: 'ابزاری برای تأمل، نه ارزیابی بالینی.', progress: '{current} / {total}', category: '{category} · {current} / {total}',
    summary: 'امضای شخصیتی {name} برابر {signature} است: از نظر اجتماعی {social}، درونی {internal} و در شیوهٔ تفکر {mind}.',
    poles: { A: 'فعال', B: 'متعادل', R: 'مهار‌شده' }, categories: { Social: 'اجتماعی', Internal: 'درونی', Mind: 'ذهنی' },
    alertPng: 'ساخت PNG در این مرورگر ممکن نشد. لطفاً فایل SVG را دریافت کنید.', txtTitle: '# خروجی پروفایل SIM-30', txtGenerated: '# ساخته‌شده در مرورگر', name: 'نام',
    code: 'امضای شخصیتی', scores: 'امتیازها'
  }
};

const CATEGORY_ORDER = ['Social', 'Internal', 'Mind'];
const SCORE_COLORS = { 1: '#ff6688', 2: '#f99a6a', 3: '#f5d66e', 4: '#a8d886', 5: '#72d2df' };
let language = localStorage.getItem('sim30-language') === 'fa' ? 'fa' : 'en';
let currentIndex = 0;
let profileName = 'Batman';
const scores = {};

const $ = (id) => document.getElementById(id);
const ui = (key) => COPY[language][key];

function applyLanguage(nextLanguage) {
  language = nextLanguage;
  localStorage.setItem('sim30-language', language);
  document.documentElement.lang = language;
  document.documentElement.dir = language === 'fa' ? 'rtl' : 'ltr';
  document.dispatchEvent(new CustomEvent('sim30:languagechange', { detail: { language } }));
  document.querySelectorAll('[data-i18n]').forEach((node) => {
    const value = COPY[language][node.dataset.i18n];
    if (value) node.textContent = value;
  });
  document.querySelectorAll('[data-i18n-placeholder]').forEach((node) => {
    node.placeholder = COPY[language][node.dataset.i18nPlaceholder];
  });
  document.querySelectorAll('[data-language]').forEach((button) => {
    const selected = button.dataset.language === language;
    button.classList.toggle('is-selected', selected);
    button.setAttribute('aria-pressed', String(selected));
  });
  if (!$('quizScreen').hidden) renderQuestion();
  if (!$('resultScreen').hidden) renderResult();
}

function showScreen(id) {
  for (const screenId of ['setupScreen', 'quizScreen', 'resultScreen']) {
    const active = screenId === id;
    $(screenId).hidden = !active;
    $(screenId).classList.toggle('active', active);
  }
}

function startQuiz() {
  const enteredName = $('profileName').value.trim();
  profileName = enteredName || (language === 'fa' ? 'بدون نام' : 'Untitled');
  $('profileName').value = profileName;
  currentIndex = 0;
  for (const key of Object.keys(scores)) delete scores[key];
  showScreen('quizScreen');
  renderQuestion();
}

function renderQuestion() {
  const question = QUESTIONS[currentIndex];
  const text = question[language];
  const current = String(currentIndex + 1).padStart(2, '0');
  const total = String(QUESTIONS.length).padStart(2, '0');
  $('qMeta').textContent = COPY[language].category.replace('{category}', COPY[language].categories[question.category]).replace('{current}', current).replace('{total}', total);
  $('progressCopy').textContent = COPY[language].progress.replace('{current}', current).replace('{total}', total);
  const percent = (currentIndex / QUESTIONS.length) * 100;
  $('progressBar').style.width = `${percent}%`;
  document.querySelector('.progress-track').setAttribute('aria-valuenow', String(currentIndex));
  $('qTitle').textContent = text.title;
  const options = $('optionList');
  options.replaceChildren();
  for (let score = 1; score <= 5; score += 1) {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'option-btn';
    button.innerHTML = `<span class="option-label"></span><span class="level-badge l${score}"></span>`;
    button.querySelector('.option-label').textContent = text.options[score];
    button.querySelector('.level-badge').textContent = language === 'fa' ? `سطح ${score}` : `LEVEL ${score}`;
    button.addEventListener('click', () => selectOption(question.id, score));
    options.append(button);
  }
  const back = $('backButton');
  back.disabled = currentIndex === 0;
  back.style.visibility = currentIndex === 0 ? 'hidden' : 'visible';
  back.querySelector('span').textContent = ui('back');
  back.firstChild.textContent = language === 'fa' ? '→ ' : '← ';
}

function selectOption(id, score) {
  scores[id] = score;
  if (currentIndex < QUESTIONS.length - 1) {
    currentIndex += 1;
    renderQuestion();
  } else {
    showScreen('resultScreen');
    renderResult();
  }
}

function goBack() {
  if (currentIndex > 0) {
    currentIndex -= 1;
    renderQuestion();
  } else {
    showScreen('setupScreen');
  }
}

function getSignature() {
  return CATEGORY_ORDER.map((category) => {
    const traits = QUESTIONS.filter((question) => question.category === category);
    const average = traits.reduce((sum, trait) => sum + scores[trait.id], 0) / traits.length;
    return average < 3 ? 'A' : average > 3 ? 'R' : 'B';
  }).join('');
}

function renderResult() {
  const signature = getSignature();
  const words = signature.split('').map((letter) => COPY[language].poles[letter]);
  $('resultName').textContent = profileName;
  $('signatureChip').textContent = signature.split('').join('—');
  $('resultSummary').textContent = COPY[language].summary
    .replace('{name}', profileName).replace('{signature}', signature.split('').join('—'))
    .replace('{social}', words[0]).replace('{internal}', words[1]).replace('{mind}', words[2]);
  $('chartContainer').innerHTML = createChart(signature);
}

function escapeXml(value) {
  return String(value).replace(/[<>&"']/g, (char) => ({ '<': '&lt;', '>': '&gt;', '&': '&amp;', '"': '&quot;', "'": '&apos;' })[char]);
}

function createChart(signature) {
  const size = 760;
  const center = size / 2;
  const innerRadius = 133;
  const maxHeight = 148;
  const gap = 2;
  const totalSlots = QUESTIONS.length + CATEGORY_ORDER.length * gap;
  const step = (Math.PI * 2) / totalSlots;
  const startAngle = 210 * Math.PI / 180;
  const coordinates = (radius, angle) => [center + radius * Math.cos(angle), center + radius * Math.sin(angle)];
  const parts = [`<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 ${size} ${size}" role="img" aria-label="${escapeXml(profileName)} SIM-30 profile">`];
  parts.push('<rect width="100%" height="100%" fill="#111216"/>');
  for (let ring = 1; ring <= 5; ring += 1) {
    parts.push(`<circle cx="${center}" cy="${center}" r="${innerRadius + ring * (maxHeight / 5)}" fill="none" stroke="#858793" stroke-dasharray="3 5" stroke-width="1" opacity=".24"/>`);
  }
  let position = 0;
  const limits = {};
  const gapAngles = [];
  const labelFont = language === 'fa' ? 'Tahoma, Arial, sans-serif' : 'DM Sans, Arial, sans-serif';
  for (const category of CATEGORY_ORDER) {
    const traits = QUESTIONS.filter((question) => question.category === category);
    const first = position;
    for (const trait of traits) {
      const angle = startAngle + position * step;
      const height = (6 - scores[trait.id]) * (maxHeight / 5);
      const [x1, y1] = coordinates(innerRadius, angle);
      const [x2, y2] = coordinates(innerRadius + height, angle);
      parts.push(`<line x1="${x1.toFixed(2)}" y1="${y1.toFixed(2)}" x2="${x2.toFixed(2)}" y2="${y2.toFixed(2)}" stroke="${SCORE_COLORS[scores[trait.id]]}" stroke-width="7" opacity=".96"/>`);
      const label = trait[language].id || trait.id;
      let rotation = ((angle * 180 / Math.PI) % 360 + 360) % 360;
      let anchor = 'start';
      if (rotation > 90 && rotation < 270) { rotation += 180; anchor = 'end'; }
      const [lx, ly] = coordinates(innerRadius + height + 12, angle);
      parts.push(`<text x="${lx.toFixed(2)}" y="${ly.toFixed(2)}" fill="#efedf2" font-family="${labelFont}" font-size="10.5" font-weight="600" text-anchor="${anchor}" dominant-baseline="middle" transform="rotate(${rotation.toFixed(2)} ${lx.toFixed(2)} ${ly.toFixed(2)})">${escapeXml(label)}</text>`);
      position += 1;
    }
    limits[category] = [first, position - 1];
    const dividerAngle = startAngle + (position + gap / 2) * step;
    const [dx1, dy1] = coordinates(innerRadius, dividerAngle);
    const [dx2, dy2] = coordinates(innerRadius + maxHeight, dividerAngle);
    parts.push(`<line x1="${dx1.toFixed(2)}" y1="${dy1.toFixed(2)}" x2="${dx2.toFixed(2)}" y2="${dy2.toFixed(2)}" stroke="#393b43" stroke-dasharray="3 4" stroke-width="1.5"/>`);
    position += gap;
  }
  for (const category of CATEGORY_ORDER) {
    const [first, last] = limits[category];
    const mid = startAngle + ((first + last) / 2) * step;
    const arcRadius = innerRadius - 12;
    const [x1, y1] = coordinates(arcRadius, startAngle + first * step);
    const [x2, y2] = coordinates(arcRadius, startAngle + last * step);
    parts.push(`<path d="M ${x1.toFixed(2)} ${y1.toFixed(2)} A ${arcRadius} ${arcRadius} 0 0 1 ${x2.toFixed(2)} ${y2.toFixed(2)}" fill="none" stroke="#777582" stroke-width="1.5" opacity=".6"/>`);
    let rotation = ((mid * 180 / Math.PI + 90 + 180) % 360) - 180;
    if (rotation > 90) rotation -= 180;
    else if (rotation < -90) rotation += 180;
    const [tx, ty] = coordinates(innerRadius - 40, mid);
    const categoryLabel = COPY[language].categories[category].toUpperCase();
    parts.push(`<text x="${tx.toFixed(2)}" y="${ty.toFixed(2)}" fill="#b9a5ff" font-family="${labelFont}" font-size="11" font-weight="700" text-anchor="middle" dominant-baseline="middle" transform="rotate(${rotation.toFixed(2)} ${tx.toFixed(2)} ${ty.toFixed(2)})">${escapeXml(categoryLabel)}</text>`);
  }
  for (let tick = 1; tick <= 5; tick += 1) {
    const scaleAngle = startAngle + (QUESTIONS.length + (CATEGORY_ORDER.length - 0.5) * gap) * step;
    const [tx, ty] = coordinates(innerRadius + tick * (maxHeight / 5), scaleAngle);
    parts.push(`<text x="${tx.toFixed(2)}" y="${ty.toFixed(2)}" fill="#858793" font-family="${labelFont}" font-size="9" font-weight="700" text-anchor="middle" dominant-baseline="middle">${6 - tick}</text>`);
  }
  parts.push(`<circle cx="${center}" cy="${center}" r="58" fill="#1a1b20" stroke="#3b3d46" stroke-width="1.5"/>`);
  const safeName = escapeXml(profileName.toLocaleUpperCase(language));
  parts.push(`<text x="${center}" y="${center - 9}" fill="#f3f1ec" font-family="${labelFont}" font-size="12" font-weight="700" text-anchor="middle" dominant-baseline="middle" textLength="${Math.min(84, Math.max(28, profileName.length * 7))}" lengthAdjust="spacingAndGlyphs">${safeName}</text>`);
  parts.push(`<text x="${center}" y="${center + 16}" fill="#b9a5ff" font-family="${labelFont}" font-size="12" font-weight="800" text-anchor="middle" dominant-baseline="middle" letter-spacing="2">${signature.split('').join(' · ')}</text>`);
  parts.push('</svg>');
  return parts.join('');
}

function getFilename(extension) {
  const safeName = profileName.normalize('NFKD').trim().replace(/\s+/g, '_').replace(/[^\p{L}\p{N}_-]/gu, '').slice(0, 48) || 'sim30-profile';
  return `sim30_${safeName}.${extension}`;
}
function downloadBlob(blob, filename) {
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.append(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
function downloadSVG() {
  const svg = $('chartContainer').querySelector('svg').cloneNode(true);
  svg.setAttribute('width', '760');
  svg.setAttribute('height', '760');
  downloadBlob(new Blob([new XMLSerializer().serializeToString(svg)], { type: 'image/svg+xml;charset=utf-8' }), getFilename('svg'));
}
function downloadPNG() {
  const svg = $('chartContainer').querySelector('svg').cloneNode(true);
  svg.setAttribute('width', '3000');
  svg.setAttribute('height', '3000');
  const source = new XMLSerializer().serializeToString(svg);
  const url = URL.createObjectURL(new Blob([source], { type: 'image/svg+xml;charset=utf-8' }));
  const image = new Image();
  image.onload = () => {
    const canvas = document.createElement('canvas');
    canvas.width = 3000;
    canvas.height = 3000;
    const context = canvas.getContext('2d');
    context.drawImage(image, 0, 0, canvas.width, canvas.height);
    URL.revokeObjectURL(url);
    canvas.toBlob((blob) => blob ? downloadBlob(blob, getFilename('png')) : window.alert(ui('alertPng')), 'image/png');
  };
  image.onerror = () => { URL.revokeObjectURL(url); window.alert(ui('alertPng')); };
  image.src = url;
}
function downloadTXT() {
  const lines = [COPY[language].txtTitle, COPY[language].txtGenerated, '', `${COPY[language].name}: ${profileName}`, `${COPY[language].code}: ${getSignature().split('').join('-')}`, ''];
  for (const category of CATEGORY_ORDER) {
    const traits = QUESTIONS.filter((question) => question.category === category);
    lines.push(`# ${COPY[language].categories[category]} (${traits.length})`);
    for (const trait of traits) lines.push(`${trait[language].id || trait.id}: ${scores[trait.id]}`);
    lines.push('');
  }
  downloadBlob(new Blob([`\uFEFF${lines.join('\n')}`], { type: 'text/plain;charset=utf-8' }), getFilename('txt'));
}
function restartQuiz() {
  currentIndex = 0;
  for (const key of Object.keys(scores)) delete scores[key];
  showScreen('setupScreen');
  $('profileName').focus();
}

document.querySelectorAll('[data-language]').forEach((button) => button.addEventListener('click', () => applyLanguage(button.dataset.language)));
$('startButton').addEventListener('click', startQuiz);
$('profileName').addEventListener('keydown', (event) => { if (event.key === 'Enter') startQuiz(); });
$('backButton').addEventListener('click', goBack);
$('pngButton').addEventListener('click', downloadPNG);
$('svgButton').addEventListener('click', downloadSVG);
$('txtButton').addEventListener('click', downloadTXT);
$('restartButton').addEventListener('click', restartQuiz);
applyLanguage(language);

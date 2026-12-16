import { COPY, CATEGORY_ORDER, SCORE_COLORS } from "./copy.js";
import { QUESTIONS } from "./questions.js";
import { createChart } from "./chart.js";
import { createDownloadHandlers } from "./exports.js";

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
  $('chartContainer').innerHTML = createChart(signature, { language, profileName, scores, QUESTIONS, CATEGORY_ORDER, SCORE_COLORS, COPY });
}

function getFilename(extension) {
  const safeName = profileName.normalize('NFKD').trim().replace(/\s+/g, '_').replace(/[^\p{L}\p{N}_-]/gu, '').slice(0, 48) || 'sim30-profile';
  return `sim30_${safeName}.${extension}`;
}
function restartQuiz() {
  currentIndex = 0;
  for (const key of Object.keys(scores)) delete scores[key];
  showScreen('setupScreen');
  $('profileName').focus();
}

const { downloadPNG, downloadSVG, downloadTXT } = createDownloadHandlers({ $, getSignature, getFilename, ui, COPY, CATEGORY_ORDER, QUESTIONS, scores, getLanguage: () => language, getProfileName: () => profileName });

document.querySelectorAll('[data-language]').forEach((button) => button.addEventListener('click', () => applyLanguage(button.dataset.language)));
$('startButton').addEventListener('click', startQuiz);
$('profileName').addEventListener('keydown', (event) => { if (event.key === 'Enter') startQuiz(); });
$('backButton').addEventListener('click', goBack);
$('pngButton').addEventListener('click', downloadPNG);
$('svgButton').addEventListener('click', downloadSVG);
$('txtButton').addEventListener('click', downloadTXT);
$('restartButton').addEventListener('click', restartQuiz);
document.addEventListener("sim30:themechange", () => {
  if (!$("resultScreen").hidden) renderResult();
});

applyLanguage(language);

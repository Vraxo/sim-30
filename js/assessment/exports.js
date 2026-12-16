export function createDownloadHandlers(context) {
  const { $, getSignature, getFilename, ui, COPY, CATEGORY_ORDER, QUESTIONS, scores } = context;
  let language = context.getLanguage();
  let profileName = context.getProfileName();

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

  return {
    downloadPNG: () => { language = context.getLanguage(); profileName = context.getProfileName(); downloadPNG(); },
    downloadSVG: () => { language = context.getLanguage(); profileName = context.getProfileName(); downloadSVG(); },
    downloadTXT: () => { language = context.getLanguage(); profileName = context.getProfileName(); downloadTXT(); }
  };
}

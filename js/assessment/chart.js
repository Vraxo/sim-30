function escapeXml(value) {
  return String(value).replace(/[<>&"']/g, (char) => ({ '<': '&lt;', '>': '&gt;', '&': '&amp;', '"': '&quot;', "'": '&apos;' })[char]);
}

export function createChart(signature, context) {
  const { language, profileName, scores, QUESTIONS, CATEGORY_ORDER, SCORE_COLORS, COPY } = context;
  const size = 760;
  const center = size / 2;
  const innerRadius = 133;
  const maxHeight = 148;
  const gap = 2;
  const totalSlots = QUESTIONS.length + CATEGORY_ORDER.length * gap;
  const step = (Math.PI * 2) / totalSlots;
  const startAngle = 210 * Math.PI / 180;
  const coordinates = (radius, angle) => [center + radius * Math.cos(angle), center + radius * Math.sin(angle)];
  const theme = getComputedStyle(document.documentElement);
  const themeColor = (name, fallback) => theme.getPropertyValue(name).trim() || fallback;
  const chartColors = {
    background: themeColor("--chart-bg", "#111216"),
    grid: themeColor("--chart-grid", "#858793"),
    label: themeColor("--chart-label", "#efedf2"),
    category: themeColor("--chart-category", "#b9a5ff"),
    center: themeColor("--chart-center", "#1a1b20"),
    centerBorder: themeColor("--chart-center-border", "#3b3d46"),
    signature: themeColor("--chart-signature", "#b9a5ff"),
    levels: [1, 2, 3, 4, 5].map((level) => themeColor(`--level-${level}`, SCORE_COLORS[level]))
  };
  const parts = [`<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 ${size} ${size}" role="img" aria-label="${escapeXml(profileName)} SIM-30 profile">`];
  parts.push(`<rect width="100%" height="100%" fill="${chartColors.background}"/>`);
  for (let ring = 1; ring <= 5; ring += 1) {
    parts.push(`<circle cx="${center}" cy="${center}" r="${innerRadius + ring * (maxHeight / 5)}" fill="none" stroke="${chartColors.grid}" stroke-dasharray="3 5" stroke-width="1" opacity=".24"/>`);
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
      parts.push(`<line x1="${x1.toFixed(2)}" y1="${y1.toFixed(2)}" x2="${x2.toFixed(2)}" y2="${y2.toFixed(2)}" stroke="${chartColors.levels[scores[trait.id] - 1]}" stroke-width="7" opacity=".96"/>`);
      const label = trait[language].id || trait.id;
      let rotation = ((angle * 180 / Math.PI) % 360 + 360) % 360;
      let anchor = 'start';
      if (rotation > 90 && rotation < 270) { rotation += 180; anchor = 'end'; }
      const [lx, ly] = coordinates(innerRadius + height + 12, angle);
      parts.push(`<text x="${lx.toFixed(2)}" y="${ly.toFixed(2)}" fill="${chartColors.label}" font-family="${labelFont}" font-size="10.5" font-weight="600" text-anchor="${anchor}" dominant-baseline="middle" transform="rotate(${rotation.toFixed(2)} ${lx.toFixed(2)} ${ly.toFixed(2)})">${escapeXml(label)}</text>`);
      position += 1;
    }
    limits[category] = [first, position - 1];
    const dividerAngle = startAngle + (position + gap / 2) * step;
    const [dx1, dy1] = coordinates(innerRadius, dividerAngle);
    const [dx2, dy2] = coordinates(innerRadius + maxHeight, dividerAngle);
    parts.push(`<line x1="${dx1.toFixed(2)}" y1="${dy1.toFixed(2)}" x2="${dx2.toFixed(2)}" y2="${dy2.toFixed(2)}" stroke="${chartColors.grid}" stroke-dasharray="3 4" stroke-width="1.5"/>`);
    position += gap;
  }
  for (const category of CATEGORY_ORDER) {
    const [first, last] = limits[category];
    const mid = startAngle + ((first + last) / 2) * step;
    const arcRadius = innerRadius - 12;
    const [x1, y1] = coordinates(arcRadius, startAngle + first * step);
    const [x2, y2] = coordinates(arcRadius, startAngle + last * step);
    parts.push(`<path d="M ${x1.toFixed(2)} ${y1.toFixed(2)} A ${arcRadius} ${arcRadius} 0 0 1 ${x2.toFixed(2)} ${y2.toFixed(2)}" fill="none" stroke="${chartColors.grid}" stroke-width="1.5" opacity=".6"/>`);
    let rotation = ((mid * 180 / Math.PI + 90 + 180) % 360) - 180;
    if (rotation > 90) rotation -= 180;
    else if (rotation < -90) rotation += 180;
    const [tx, ty] = coordinates(innerRadius - 40, mid);
    const categoryLabel = COPY[language].categories[category].toUpperCase();
    parts.push(`<text x="${tx.toFixed(2)}" y="${ty.toFixed(2)}" fill="${chartColors.category}" font-family="${labelFont}" font-size="11" font-weight="700" text-anchor="middle" dominant-baseline="middle" transform="rotate(${rotation.toFixed(2)} ${tx.toFixed(2)} ${ty.toFixed(2)})">${escapeXml(categoryLabel)}</text>`);
  }
  for (let tick = 1; tick <= 5; tick += 1) {
    const scaleAngle = startAngle + (QUESTIONS.length + (CATEGORY_ORDER.length - 0.5) * gap) * step;
    const [tx, ty] = coordinates(innerRadius + tick * (maxHeight / 5), scaleAngle);
    parts.push(`<text x="${tx.toFixed(2)}" y="${ty.toFixed(2)}" fill="${chartColors.grid}" font-family="${labelFont}" font-size="9" font-weight="700" text-anchor="middle" dominant-baseline="middle">${6 - tick}</text>`);
  }
  parts.push(`<circle cx="${center}" cy="${center}" r="58" fill="${chartColors.center}" stroke="${chartColors.centerBorder}" stroke-width="1.5"/>`);
  const safeName = escapeXml(profileName.toLocaleUpperCase(language));
  parts.push(`<text x="${center}" y="${center - 9}" fill="${chartColors.label}" font-family="${labelFont}" font-size="12" font-weight="700" text-anchor="middle" dominant-baseline="middle" textLength="${Math.min(84, Math.max(28, profileName.length * 7))}" lengthAdjust="spacingAndGlyphs">${safeName}</text>`);
  parts.push(`<text x="${center}" y="${center + 16}" fill="${chartColors.signature}" font-family="${labelFont}" font-size="12" font-weight="800" text-anchor="middle" dominant-baseline="middle" letter-spacing="2">${signature.split('').join(' · ')}</text>`);
  parts.push('</svg>');
  return parts.join('');
}

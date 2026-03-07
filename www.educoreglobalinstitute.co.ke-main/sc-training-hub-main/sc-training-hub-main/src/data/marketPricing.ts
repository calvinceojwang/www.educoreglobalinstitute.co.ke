interface PriceBand {
  min: number;
  max: number;
}

const DEFAULT_BAND: PriceBand = { min: 28000, max: 68000 };

const CATEGORY_PRICE_BANDS: Record<string, PriceBand> = {
  "Quality Assurance": { min: 35000, max: 85000 },
  "Governance and Ethics": { min: 42000, max: 98000 },
  "Strategic Planning": { min: 45000, max: 110000 },
  "Data Science": { min: 40000, max: 98000 },
  "M&E": { min: 35000, max: 85000 },
  "Water and Sanitation": { min: 32000, max: 78000 },
  "Project Management": { min: 42000, max: 120000 },
  Agribusiness: { min: 30000, max: 72000 },
  Agriculture: { min: 28000, max: 68000 },
  "Soft Skills": { min: 18000, max: 45000 },
  "Human Resource": { min: 32000, max: 78000 },
  Healthcare: { min: 42000, max: 96000 },
  "Health and Health Systems": { min: 42000, max: 96000 },
  "Information Technology": { min: 35000, max: 98000 },
  "Real Estate": { min: 38000, max: 98000 },
  "Data Analytics": { min: 32000, max: 85000 },
  "Business Intelligence": { min: 32000, max: 88000 },
  "Supply Chain": { min: 32000, max: 82000 },
  Databases: { min: 32000, max: 85000 },
  Humanitarian: { min: 30000, max: 76000 },
  "Business Management": { min: 35000, max: 90000 },
  Leadership: { min: 42000, max: 120000 },
  "Cyber Security": { min: 42000, max: 120000 },
  Marketing: { min: 25000, max: 70000 },
  Finance: { min: 38000, max: 105000 },
  Auditing: { min: 38000, max: 98000 },
  "PECB Certification": { min: 105000, max: 260000 },
  "Cisco Certification": { min: 40000, max: 180000 },
  "Forex Trading": { min: 25000, max: 90000 },
  "Access Control": { min: 30000, max: 85000 },
  "Fibre Optic": { min: 30000, max: 85000 },
  "Advanced Telecommunication": { min: 35000, max: 98000 },
};

const KEYWORD_BANDS: Array<{ keyword: string; band: PriceBand }> = [
  { keyword: "iso", band: { min: 95000, max: 260000 } },
  { keyword: "pecb", band: { min: 95000, max: 260000 } },
  { keyword: "cisco", band: { min: 40000, max: 180000 } },
  { keyword: "ccna", band: { min: 35000, max: 95000 } },
  { keyword: "ccnp", band: { min: 90000, max: 180000 } },
  { keyword: "pmp", band: { min: 42000, max: 120000 } },
  { keyword: "prince2", band: { min: 50000, max: 130000 } },
  { keyword: "agile", band: { min: 38000, max: 98000 } },
  { keyword: "scrum", band: { min: 38000, max: 98000 } },
];

function hashText(input: string): number {
  let hash = 0;
  for (let i = 0; i < input.length; i += 1) {
    hash = (hash * 31 + input.charCodeAt(i)) >>> 0;
  }
  return hash;
}

function clamp(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value));
}

export function resolveMarketPriceBand(category: string, title = ""): PriceBand {
  const normalizedCategory = category.trim();
  if (CATEGORY_PRICE_BANDS[normalizedCategory]) {
    return CATEGORY_PRICE_BANDS[normalizedCategory];
  }

  const key = `${normalizedCategory} ${title}`.toLowerCase();
  const keywordBand = KEYWORD_BANDS.find((entry) => key.includes(entry.keyword));
  return keywordBand?.band || DEFAULT_BAND;
}

export function competitivePriceFromSeed(seed: string, category: string, title = ""): number {
  const band = resolveMarketPriceBand(category, title);
  const spread = band.max - band.min;
  const weighted = band.min + Math.floor((hashText(seed) % (spread + 1)));
  const rounded = Math.round(weighted / 500) * 500;
  return clamp(rounded, band.min, band.max);
}

export function adjustTowardBand(price: number, category: string, title = "", seed = ""): number {
  const band = resolveMarketPriceBand(category, title);
  const bounded = clamp(price, band.min, band.max);
  const anchor = competitivePriceFromSeed(`${seed}-${title}-${category}`, category, title);
  return Math.round(((bounded * 0.35 + anchor * 0.65) / 500)) * 500;
}

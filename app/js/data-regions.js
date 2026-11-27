/* Provincial figures. GDP: 2024 preliminary provincial accounts, billion yuan
   (provincial statistics bureaus, January–February 2025). Population: seventh
   national population census, 1 November 2020, million people. National GDP
   2024: 134,908 billion yuan (NBS) — provincial accounts are compiled
   separately and their shares are indicative. */

export const NATIONAL_GDP_BN = 134908;

export const PROVINCES = [
  { name: "Guangdong", gdp: 14163, pop: 126.01 },
  { name: "Jiangsu", gdp: 13701, pop: 84.75 },
  { name: "Shandong", gdp: 9857, pop: 101.53 },
  { name: "Zhejiang", gdp: 9013, pop: 64.57 },
  { name: "Sichuan", gdp: 6470, pop: 83.67 },
  { name: "Henan", gdp: 6359, pop: 99.37 },
  { name: "Hubei", gdp: 6001, pop: 57.75 },
  { name: "Fujian", gdp: 5776, pop: 41.54 },
  { name: "Shanghai", gdp: 5393, pop: 24.87 },
  { name: "Hunan", gdp: 5323, pop: 66.44 },
  { name: "Anhui", gdp: 5063, pop: 61.03 },
  { name: "Beijing", gdp: 4984, pop: 21.89 },
  { name: "Hebei", gdp: 4753, pop: 74.61 },
  { name: "Jiangxi", gdp: 3425, pop: 45.19 },
  { name: "Shaanxi", gdp: 3554, pop: 39.53 },
  { name: "Liaoning", gdp: 3261, pop: 42.59 },
  { name: "Chongqing", gdp: 3219, pop: 32.05 },
  { name: "Yunnan", gdp: 3153, pop: 47.21 },
  { name: "Guangxi", gdp: 2865, pop: 50.13 },
  { name: "Inner Mongolia", gdp: 2631, pop: 24.05 },
  { name: "Shanxi", gdp: 2550, pop: 34.92 },
  { name: "Guizhou", gdp: 2267, pop: 38.56 },
  { name: "Xinjiang", gdp: 2050, pop: 25.85 },
  { name: "Tianjin", gdp: 1802, pop: 13.87 },
  { name: "Heilongjiang", gdp: 1648, pop: 31.85 },
  { name: "Jilin", gdp: 1436, pop: 24.07 },
  { name: "Gansu", gdp: 1300, pop: 25.02 },
  { name: "Hainan", gdp: 794, pop: 10.08 },
  { name: "Ningxia", gdp: 550, pop: 7.20 },
  { name: "Qinghai", gdp: 395, pop: 5.92 },
  { name: "Tibet", gdp: 277, pop: 3.65 },
];

export function shareOfNational(province) {
  return (province.gdp / NATIONAL_GDP_BN) * 100;
}

export function gdpPerHead(province) {
  /* Indicative only: 2024 GDP over the 2020 census population, yuan. */
  return Math.round((province.gdp * 1e9) / (province.pop * 1e6));
}

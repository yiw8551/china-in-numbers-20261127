/* Core national series: headline indicators, GDP, population, urbanisation, ageing.
   Figures: National Bureau of Statistics of China (NBS), Statistical Communiqué on the
   2024 National Economic and Social Development (Feb 2025) and earlier communiqués;
   population censuses of 2000, 2010 and 2020; General Administration of Customs. */

export const HEADLINE = [
  { id: "gdp", label: "Gross domestic product", value: "134.91", unit: "trillion yuan", year: 2024,
    change: "+5.0% in real terms on 2023", source: "NBS, Statistical Communiqué 2024" },
  { id: "population", label: "Total population, year-end", value: "1,408.28", unit: "million people", year: 2024,
    change: "−1.39 million on 2023 — third annual fall", source: "NBS, Statistical Communiqué 2024" },
  { id: "gdp-per-capita", label: "GDP per capita", value: "95,749", unit: "yuan", year: 2024,
    change: "≈ US$13,400 at the 2024 average exchange rate", source: "NBS, Statistical Communiqué 2024" },
  { id: "income", label: "Disposable income per capita", value: "41,314", unit: "yuan", year: 2024,
    change: "+5.3% nominal, +5.1% real", source: "NBS, household survey 2024" },
  { id: "urbanisation", label: "Urbanisation rate", value: "67.00", unit: "% of population", year: 2024,
    change: "943.5 million people live in towns and cities", source: "NBS, Statistical Communiqué 2024" },
  { id: "retail", label: "Retail sales of consumer goods", value: "48.79", unit: "trillion yuan", year: 2024,
    change: "+3.5% on 2023; online sales 26.5% of the total", source: "NBS, Statistical Communiqué 2024" },
  { id: "trade", label: "Total trade in goods", value: "43.85", unit: "trillion yuan", year: 2024,
    change: "Exports 25.45 tn (+7.1%), imports 18.39 tn (+2.3%)", source: "General Administration of Customs, 2024" },
  { id: "grain", label: "Grain output", value: "706.5", unit: "million tonnes", year: 2024,
    change: "First year above 700 million tonnes", source: "NBS, Statistical Communiqué 2024" },
];

export const YEARS_2015_2024 = [2015, 2016, 2017, 2018, 2019, 2020, 2021, 2022, 2023, 2024];

/* GDP at current prices, trillion yuan. */
export const GDP_LEVEL = [68.92, 74.64, 83.20, 91.93, 98.65, 101.36, 114.92, 120.47, 126.06, 134.91];

/* Real GDP growth, % year on year. */
export const GDP_GROWTH = [7.0, 6.8, 6.9, 6.7, 6.0, 2.2, 8.4, 3.0, 5.2, 5.0];

/* Value added by sector, 2024, trillion yuan and share of GDP. */
export const GDP_SECTORS = [
  { label: "Services (tertiary)", value: 76.56, share: 56.7, color: "#1e6f6a" },
  { label: "Industry & construction (secondary)", value: 49.21, share: 36.5, color: "#b3371f" },
  { label: "Agriculture (primary)", value: 9.14, share: 6.8, color: "#b98a1d" },
];

/* Year-end total population, million. */
export const POPULATION = [1374.6, 1382.7, 1390.1, 1395.4, 1400.1, 1411.8, 1412.4, 1411.8, 1409.7, 1408.3];

/* Births and deaths, million, 2016–2024. */
export const VITAL_YEARS = [2016, 2017, 2018, 2019, 2020, 2021, 2022, 2023, 2024];
export const BIRTHS = [17.86, 17.23, 15.23, 14.65, 12.00, 10.62, 9.56, 9.02, 9.54];
export const DEATHS = [9.77, 9.86, 9.93, 9.98, 9.97, 10.14, 10.41, 11.10, 10.93];

/* Share of population living in urban areas, %, year-end. */
export const URBANISATION = [56.10, 57.35, 58.52, 59.58, 60.60, 63.89, 64.72, 65.22, 66.16, 67.00];

/* Ageing: shares of the population aged 60+ and 65+, census years and 2024. */
export const AGEING_YEARS = [2000, 2010, 2020, 2024];
export const AGE_60_PLUS = [10.2, 13.3, 18.7, 22.0];
export const AGE_65_PLUS = [7.0, 8.9, 13.5, 15.6];

/* Age structure in 2024, NBS year-end estimates (65+ is a subset of 60+). */
export const AGE_STRUCTURE_2024 = [
  { band: "Ages 0–15", share: 17.1, people: "239.9 million" },
  { band: "Ages 16–59", share: 60.9, people: "858.0 million" },
  { band: "Ages 60 and over", share: 22.0, people: "310.3 million" },
  { band: "of which 65 and over", share: 15.6, people: "220.2 million" },
];

export const ECONOMY_FACTS = [
  { big: "51.44 trillion yuan", what: "Fixed-asset investment in 2024, up 3.2% — infrastructure rose 4.4% and manufacturing 9.2%", src: "NBS, Statistical Communiqué 2024" },
  { big: "25.45 trillion yuan", what: "Goods exported in 2024, up 7.1%; China remains the world's largest goods exporter", src: "General Administration of Customs, 2024" },
  { big: "15.52 trillion yuan", what: "Online retail sales in 2024 — 26.5% of all retail sales now happen online", src: "NBS, Statistical Communiqué 2024" },
  { big: "+5.8%", what: "Growth of industrial value added in 2024; high-tech manufacturing grew 8.9%", src: "NBS, Statistical Communiqué 2024" },
  { big: "12.89 million", what: "New-energy vehicles built in 2024; NEVs took 40.9% of new car sales", src: "China Association of Automobile Manufacturers, 2024" },
  { big: "10.03 trillion yuan", what: "Real-estate development investment in 2024, down 10.6% as the property correction continued", src: "NBS, Statistical Communiqué 2024" },
];

export const POPULATION_FACTS = [
  { big: "9.54 million", what: "Babies born in 2024 — the first rise in births since 2016, helped by the dragon year", src: "NBS, Statistical Communiqué 2024" },
  { big: "78.6 years", what: "Life expectancy at birth, 2023 — up from 76.3 in 2015", src: "National Health Commission, 2024" },
  { big: "310 million", what: "People aged 60 or over at the end of 2024 — 22.0% of the population", src: "NBS, Statistical Communiqué 2024" },
  { big: "943.5 million", what: "Urban residents at the end of 2024, against 464.8 million rural residents", src: "NBS, Statistical Communiqué 2024" },
];

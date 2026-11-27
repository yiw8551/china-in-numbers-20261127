/* Society series: household income, prices, jobs, and the infrastructure of
   daily life. Sources: NBS household survey and Statistical Communiqués;
   CNNIC internet reports; Ministry of Transport; Civil Aviation
   Administration of China; National Health Commission. */

export const INCOME_YEARS = [2015, 2016, 2017, 2018, 2019, 2020, 2021, 2022, 2023, 2024];

/* Disposable income per capita, yuan a year. */
export const INCOME_ALL = [21966, 23821, 25974, 28228, 30733, 32189, 35128, 36883, 39218, 41314];
export const INCOME_URBAN = [31195, 33616, 36396, 39251, 42359, 43834, 47412, 49283, 51821, 54188];
export const INCOME_RURAL = [11422, 12363, 13432, 14617, 16021, 17131, 18931, 20133, 21691, 23119];

/* Consumer price inflation, % year on year. */
export const CPI_YEARS = [2015, 2016, 2017, 2018, 2019, 2020, 2021, 2022, 2023, 2024];
export const CPI = [1.4, 2.0, 1.6, 2.1, 2.9, 2.5, 0.9, 2.0, 0.2, 0.2];

/* Surveyed urban unemployment, annual average, % (published from 2018). */
export const JOBS_YEARS = [2018, 2019, 2020, 2021, 2022, 2023, 2024];
export const UNEMPLOYMENT = [4.9, 5.2, 5.6, 5.1, 5.6, 5.2, 5.1];

export const SOCIETY_FACTS = [
  { big: "12.56 million", what: "New urban jobs created in 2024, above the year's 12 million target", src: "NBS, Statistical Communiqué 2024" },
  { big: "5.1%", what: "Average surveyed urban unemployment rate in 2024", src: "NBS, Statistical Communiqué 2024" },
  { big: "2.34", what: "Ratio of urban to rural disposable income in 2024 — down from 2.73 in 2015", src: "NBS, household survey" },
  { big: "1.108 billion", what: "Internet users at December 2024 — 78.6% of the population is online", src: "CNNIC, 55th Statistical Report" },
  { big: "48,000 km", what: "High-speed railway in operation at the end of 2024, the world's largest network", src: "China State Railway Group, 2024" },
  { big: "162,000 km", what: "Total railway operating mileage at the end of 2024", src: "National Railway Administration, 2024" },
  { big: "730 million", what: "Air passenger journeys in 2024, a record year for civil aviation", src: "Civil Aviation Administration of China, 2024" },
  { big: "3.61 trillion yuan", what: "Research & development spending in 2024 — 2.68% of GDP", src: "NBS, Statistical Communiqué 2024" },
  { big: "48.46 million", what: "Students enrolled in higher education in 2024, the largest system in the world", src: "Ministry of Education, 2024" },
  { big: "10,087 TWh", what: "Electricity generated in 2024, up 6.7% on the year", src: "NBS / National Energy Administration, 2024" },
];

export const SOURCES = [
  { name: "National Bureau of Statistics — Statistical Communiqué 2024",
    what: "The annual official summary of the economy and society: GDP, population, incomes, prices, trade in services, investment and output. Published 28 February 2025; 2024 figures are preliminary." },
  { name: "National Bureau of Statistics — earlier communiqués, 2015–2023",
    what: "The same annual publication for each earlier year; time series here are chained from each year's communiqué as published." },
  { name: "Seventh National Population Census (2020)",
    what: "The full count of the population on 1 November 2020 — the source of the provincial populations and the 2020 age structure used in this atlas. Earlier censuses: 2000 and 2010." },
  { name: "General Administration of Customs",
    what: "Merchandise trade totals for 2024: exports 25.45 trillion yuan, imports 18.39 trillion yuan." },
  { name: "CNNIC — 55th Statistical Report on Internet Development",
    what: "Internet users and penetration at December 2024: 1.108 billion users, 78.6% of the population." },
  { name: "National Health Commission",
    what: "Life expectancy at birth: 78.6 years in 2023." },
  { name: "Provincial statistics bureaus",
    what: "Provincial GDP for 2024, published January–February 2025. Provincial accounts are compiled separately from the national accounts, so provincial GDP does not sum exactly to national GDP." },
];

// Statistics for the fictional Republic of Nusantara, published by its
// invented National Statistics Office, Statistika Nusantara. Every figure
// below is invented for this demonstration site; no figure is copied from
// any real statistics office. All money is in Nusantara dollars (NSD).

export const META = {
  country: "Republic of Nusantara",
  office: "Statistika Nusantara",
  capital: "Kotabaru",
  currency: "Nusantara dollar (NSD)",
  lastUpdated: "26 November 2026",
  sourceNote: "Statistika Nusantara, National Accounts 2025, Population Census 2025, Labour Force Survey 2025, Consumer Price Survey 2025.",
};

export const YEARS = [2015, 2016, 2017, 2018, 2019, 2020, 2021, 2022, 2023, 2024, 2025];

// Annual national series. Population in millions; GDP in billion NSD;
// CPI indexed to 2020 = 100; the rest in percent unless noted.
export const ANNUAL = [
  { year: 2015, population: 42.1, gdp: 312, cpi: 88.4, inflation: 2.9, unemployment: 6.8, lifeExpectancy: 71.2, primaryEnrolment: 98.1, secondaryEnrolment: 84.3, literacy: 96.4 },
  { year: 2016, population: 42.8, gdp: 328, cpi: 91.0, inflation: 2.9, unemployment: 6.5, lifeExpectancy: 71.6, primaryEnrolment: 98.3, secondaryEnrolment: 85.1, literacy: 96.7 },
  { year: 2017, population: 43.5, gdp: 349, cpi: 93.8, inflation: 3.1, unemployment: 6.2, lifeExpectancy: 72.0, primaryEnrolment: 98.4, secondaryEnrolment: 86.0, literacy: 96.9 },
  { year: 2018, population: 44.2, gdp: 371, cpi: 96.9, inflation: 3.3, unemployment: 5.9, lifeExpectancy: 72.4, primaryEnrolment: 98.6, secondaryEnrolment: 86.9, literacy: 97.1 },
  { year: 2019, population: 44.9, gdp: 392, cpi: 99.6, inflation: 2.8, unemployment: 5.6, lifeExpectancy: 72.8, primaryEnrolment: 98.8, secondaryEnrolment: 87.8, literacy: 97.3 },
  { year: 2020, population: 45.4, gdp: 378, cpi: 100.0, inflation: 0.4, unemployment: 7.1, lifeExpectancy: 72.9, primaryEnrolment: 98.9, secondaryEnrolment: 88.4, literacy: 97.4 },
  { year: 2021, population: 46.0, gdp: 405, cpi: 102.7, inflation: 2.7, unemployment: 6.4, lifeExpectancy: 73.3, primaryEnrolment: 99.0, secondaryEnrolment: 89.2, literacy: 97.5 },
  { year: 2022, population: 46.7, gdp: 438, cpi: 108.9, inflation: 6.0, unemployment: 5.8, lifeExpectancy: 73.7, primaryEnrolment: 99.1, secondaryEnrolment: 90.1, literacy: 97.6 },
  { year: 2023, population: 47.4, gdp: 467, cpi: 113.4, inflation: 4.1, unemployment: 5.4, lifeExpectancy: 74.1, primaryEnrolment: 99.1, secondaryEnrolment: 90.8, literacy: 97.7 },
  { year: 2024, population: 48.0, gdp: 496, cpi: 117.2, inflation: 3.4, unemployment: 5.1, lifeExpectancy: 74.4, primaryEnrolment: 99.2, secondaryEnrolment: 91.2, literacy: 97.8 },
  { year: 2025, population: 48.6, gdp: 528, cpi: 121.6, inflation: 3.8, unemployment: 4.9, lifeExpectancy: 74.6, primaryEnrolment: 99.2, secondaryEnrolment: 91.7, literacy: 97.8 },
];

export function yearRow(year) {
  return ANNUAL.find((row) => row.year === year) ?? ANNUAL[ANNUAL.length - 1];
}

export function gdpGrowth(year) {
  const i = ANNUAL.findIndex((row) => row.year === year);
  if (i <= 0) return null;
  return ((ANNUAL[i].gdp - ANNUAL[i - 1].gdp) / ANNUAL[i - 1].gdp) * 100;
}

// The eight regions of Nusantara, 2025. Populations sum to 48.6 million.
export const REGIONS = [
  { name: "Arunika", population: 9.8, gdpPerCapita: 14200, unemployment: 4.1, lifeExpectancy: 76.1, urban: 82 },
  { name: "Bantala", population: 7.4, gdpPerCapita: 11800, unemployment: 5.2, lifeExpectancy: 74.8, urban: 71 },
  { name: "Cendana", population: 6.9, gdpPerCapita: 9600, unemployment: 5.8, lifeExpectancy: 73.9, urban: 64 },
  { name: "Daruna", population: 5.6, gdpPerCapita: 8700, unemployment: 6.1, lifeExpectancy: 73.2, urban: 58 },
  { name: "Elangsa", population: 5.2, gdpPerCapita: 10400, unemployment: 4.7, lifeExpectancy: 75.0, urban: 68 },
  { name: "Farendra", population: 4.8, gdpPerCapita: 7900, unemployment: 6.8, lifeExpectancy: 72.4, urban: 51 },
  { name: "Gandara", population: 4.6, gdpPerCapita: 9100, unemployment: 5.5, lifeExpectancy: 73.6, urban: 60 },
  { name: "Halimun", population: 4.3, gdpPerCapita: 6800, unemployment: 7.4, lifeExpectancy: 71.8, urban: 44 },
];

// Age structure of the population, Census 2025, in percent.
export const AGE_GROUPS = [
  { group: "0–14 years", share: 24.6 },
  { group: "15–24 years", share: 17.3 },
  { group: "25–44 years", share: 29.8 },
  { group: "45–64 years", share: 19.4 },
  { group: "65+ years", share: 8.9 },
];

// Employment by sector, Labour Force Survey 2025, in percent of workers.
export const SECTORS = [
  { sector: "Services", share: 54.2 },
  { sector: "Industry", share: 27.8 },
  { sector: "Agriculture", share: 18.0 },
];

// Consumer prices: the twelve CPI groups, index 2020 = 100, October 2025,
// with the year-on-year change for each group.
export const CPI_GROUPS = [
  { group: "Food and non-alcoholic drinks", index: 126.8, change: 4.6 },
  { group: "Housing, water and energy", index: 118.3, change: 3.1 },
  { group: "Transport", index: 129.4, change: 5.2 },
  { group: "Health", index: 117.9, change: 2.8 },
  { group: "Education", index: 112.5, change: 2.1 },
  { group: "Clothing and footwear", index: 109.7, change: 1.9 },
  { group: "Communication", index: 98.6, change: -1.2 },
  { group: "Recreation and culture", index: 114.2, change: 2.6 },
  { group: "Restaurants and hotels", index: 123.1, change: 4.0 },
  { group: "Alcohol and tobacco", index: 141.7, change: 6.8 },
  { group: "Furnishings and household", index: 111.8, change: 2.4 },
  { group: "Other goods and services", index: 116.4, change: 3.0 },
];

// Health indicators, 2025.
export const HEALTH = {
  hospitalBedsPer10k: 28.4,
  doctorsPer10k: 21.7,
  nursesPer10k: 46.3,
  infantMortalityPer1000: 9.8,
  underFiveMortalityPer1000: 12.4,
  healthSpendingShareOfGdp: 4.6,
};

// Education indicators, 2025.
export const EDUCATION = {
  literacy: 97.8,
  primaryEnrolment: 99.2,
  secondaryEnrolment: 91.7,
  tertiaryEnrolment: 41.3,
  meanYearsSchooling: 9.8,
  pupilTeacherPrimary: 18.4,
  schools: 42180,
};

// Key indicators shown on the dashboard, each with its latest value,
// the year it refers to and a short plain-language note.
export function keyIndicators(year) {
  const row = yearRow(year);
  const growth = gdpGrowth(year);
  return [
    { label: "Population", value: row.population.toFixed(1) + " million", note: "Census 2025, mid-year estimate", page: "population" },
    { label: "GDP", value: "NSD " + row.gdp + " billion", note: growth === null ? "National Accounts" : "Grew " + growth.toFixed(1) + "% on the year before", page: "economy" },
    { label: "Unemployment", value: row.unemployment.toFixed(1) + "%", note: "Labour Force Survey, ages 15+", page: "employment" },
    { label: "Inflation (CPI)", value: row.inflation.toFixed(1) + "%", note: "Consumer prices, year on year", page: "prices" },
    { label: "Life expectancy", value: row.lifeExpectancy.toFixed(1) + " years", note: "At birth, both sexes", page: "health" },
    { label: "Secondary enrolment", value: row.secondaryEnrolment.toFixed(1) + "%", note: "Net enrolment, ages 13–18", page: "education" },
  ];
}

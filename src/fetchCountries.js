const COUNTRIES_DATASET_URL =
  'https://cdn.jsdelivr.net/gh/restcountries/restcountries@master/src/main/resources/countriesV3.1.json';

let countriesPromise = null;

function loadCountries() {
  if (!countriesPromise) {
    countriesPromise = fetch(COUNTRIES_DATASET_URL)
      .then(response => {
        if (!response.ok) {
          throw new Error(`Request failed with status ${response.status}`);
        }

        return response.json();
      })
      .catch(error => {
        countriesPromise = null;
        throw error;
      });
  }

  return countriesPromise;
}

export default async function fetchCountries(searchQuery) {
  const query = searchQuery.trim().toLowerCase();

  if (!query) {
    return [];
  }

  const countries = await loadCountries();

  return countries
    .filter(country => {
      const commonName = country.name?.common?.toLowerCase() ?? '';
      const officialName = country.name?.official?.toLowerCase() ?? '';

      return commonName.includes(query) || officialName.includes(query);
    })
    .sort((a, b) => a.name.common.localeCompare(b.name.common));
}

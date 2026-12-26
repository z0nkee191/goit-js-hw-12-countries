import debounce from 'lodash.debounce';
import { alert as pnotifyAlert } from '@pnotify/core';
import '@pnotify/core/dist/PNotify.css';
import '@pnotify/core/dist/BrightTheme.css';
import '@pnotify/mobile/dist/PNotifyMobile.css';
import fetchCountries from './fetchCountries';

const DEBOUNCE_DELAY = 500;
const MAX_COUNTRIES_FOR_LIST = 10;

const refs = {
  searchInput: document.querySelector('#search-box'),
  countryOutput: document.querySelector('.country-output'),
};

let latestRequestId = 0;
let activeNotification = null;

function hideNotification() {
  if (activeNotification) {
    activeNotification.close(true);
    activeNotification = null;
  }
}

function showNotification({ text, type = 'notice' }) {
  hideNotification();
  activeNotification = pnotifyAlert({
    text,
    type,
    delay: 2500,
    width: '360px',
    addClass: 'country-notification',
  });
}

function escapeHtml(value) {
  return String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#039;');
}

function clearOutput() {
  refs.countryOutput.innerHTML = '';
}

function renderCountryList(countries) {
  const items = countries
    .map(
      country =>
        `<li class="country-list__item">${escapeHtml(
          country.name.common,
        )}</li>`,
    )
    .join('');

  refs.countryOutput.innerHTML = `<ul class="country-list">${items}</ul>`;
}

function renderCountryInfo(country) {
  const { name, capital, population, languages, flags } = country;
  const capitalName = capital?.join(', ') || '—';
  const languagesList = Object.values(languages ?? {}).join(', ') || '—';
  const formattedPopulation = Number(population).toLocaleString('en-US');
  const flagUrl = flags?.svg || flags?.png || '';

  refs.countryOutput.innerHTML = `
    <article class="country-card">
      <img
        class="country-card__flag"
        src="${escapeHtml(flagUrl)}"
        alt="Flag of ${escapeHtml(name.common)}"
      />
      <div class="country-card__content">
        <h2 class="country-card__title">${escapeHtml(name.common)}</h2>
        <p class="country-card__detail">
          <span class="country-card__label">Capital:</span>
          ${escapeHtml(capitalName)}
        </p>
        <p class="country-card__detail">
          <span class="country-card__label">Population:</span>
          ${escapeHtml(formattedPopulation)}
        </p>
        <p class="country-card__detail">
          <span class="country-card__label">Languages:</span>
          ${escapeHtml(languagesList)}
        </p>
      </div>
    </article>
  `;
}

function renderCountries(countries) {
  hideNotification();
  clearOutput();

  if (countries.length > MAX_COUNTRIES_FOR_LIST) {
    showNotification({
      text: 'Too many matches found. Please enter a more specific query!',
    });
    return;
  }

  if (countries.length === 0) {
    showNotification({
      text: 'No countries found. Please check your query and try again.',
      type: 'error',
    });
    return;
  }

  if (countries.length === 1) {
    renderCountryInfo(countries[0]);
    return;
  }

  renderCountryList(countries);
}

const handleSearch = debounce(async (query, requestId) => {
  try {
    const countries = await fetchCountries(query);

    if (requestId !== latestRequestId) {
      return;
    }

    renderCountries(countries);
  } catch {
    if (requestId !== latestRequestId) {
      return;
    }

    clearOutput();
    showNotification({
      text: 'Something went wrong. Please try again later.',
      type: 'error',
    });
  }
}, DEBOUNCE_DELAY);

refs.searchInput.addEventListener('input', event => {
  const query = event.target.value.trim();
  const requestId = ++latestRequestId;

  if (!query) {
    handleSearch.cancel();
    hideNotification();
    clearOutput();
    return;
  }

  handleSearch(query, requestId);
});

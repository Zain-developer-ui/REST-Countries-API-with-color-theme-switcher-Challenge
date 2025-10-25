let allCountries = [];
let filteredCountries = [];

// DOM elements
const countriesGrid = document.getElementById('countries-grid');
const searchInput = document.getElementById('search');
const regionFilter = document.getElementById('region-filter');
const themeToggle = document.querySelector('.theme-toggle');
const countryDetail = document.getElementById('country-detail');
const backBtn = document.getElementById('back-btn');
const detailContent = document.getElementById('detail-content');

// Initialize app
document.addEventListener('DOMContentLoaded', () => {
    loadCountries();
    setupEventListeners();
    loadTheme();
});

// Sample countries data (embedded to avoid CORS)
const sampleCountries = [
  {
    "name": "Germany",
    "alpha3Code": "DEU",
    "capital": "Berlin",
    "region": "Europe",
    "subregion": "Central Europe",
    "population": 83240525,
    "borders": ["AUT", "BEL", "CZE", "DNK", "FRA", "LUX", "NLD", "POL", "CHE"],
    "nativeName": "Deutschland",
    "topLevelDomain": [".de"],
    "currencies": [{"code": "EUR", "name": "Euro", "symbol": "€"}],
    "languages": [{"name": "German", "nativeName": "Deutsch"}],
    "flags": {"svg": "https://flagcdn.com/de.svg"}
  },
  {
    "name": "United States of America",
    "alpha3Code": "USA",
    "capital": "Washington, D.C.",
    "region": "Americas",
    "subregion": "North America",
    "population": 329484123,
    "borders": ["CAN", "MEX"],
    "nativeName": "United States",
    "topLevelDomain": [".us"],
    "currencies": [{"code": "USD", "name": "United States dollar", "symbol": "$"}],
    "languages": [{"name": "English", "nativeName": "English"}],
    "flags": {"svg": "https://flagcdn.com/us.svg"}
  },
  {
    "name": "Brazil",
    "alpha3Code": "BRA",
    "capital": "Brasília",
    "region": "Americas",
    "subregion": "South America",
    "population": 212559409,
    "borders": ["ARG", "BOL", "COL", "GUF", "GUY", "PRY", "PER", "SUR", "URY", "VEN"],
    "nativeName": "Brasil",
    "topLevelDomain": [".br"],
    "currencies": [{"code": "BRL", "name": "Brazilian real", "symbol": "R$"}],
    "languages": [{"name": "Portuguese", "nativeName": "Português"}],
    "flags": {"svg": "https://flagcdn.com/br.svg"}
  },
  {
    "name": "Iceland",
    "alpha3Code": "ISL",
    "capital": "Reykjavík",
    "region": "Europe",
    "subregion": "Northern Europe",
    "population": 366425,
    "nativeName": "Ísland",
    "topLevelDomain": [".is"],
    "currencies": [{"code": "ISK", "name": "Icelandic króna", "symbol": "kr"}],
    "languages": [{"name": "Icelandic", "nativeName": "Íslenska"}],
    "flags": {"svg": "https://flagcdn.com/is.svg"}
  },
  {
    "name": "Afghanistan",
    "alpha3Code": "AFG",
    "capital": "Kabul",
    "region": "Asia",
    "subregion": "Southern Asia",
    "population": 40218234,
    "borders": ["IRN", "PAK", "TKM", "UZB", "TJK", "CHN"],
    "nativeName": "افغانستان",
    "topLevelDomain": [".af"],
    "currencies": [{"code": "AFN", "name": "Afghan afghani", "symbol": "؋"}],
    "languages": [{"name": "Pashto", "nativeName": "پښتو"}],
    "flags": {"svg": "https://flagcdn.com/af.svg"}
  },
  {
    "name": "Albania",
    "alpha3Code": "ALB",
    "capital": "Tirana",
    "region": "Europe",
    "subregion": "Southern Europe",
    "population": 2837743,
    "borders": ["MNE", "GRC", "MKD", "UNK"],
    "nativeName": "Shqipëria",
    "topLevelDomain": [".al"],
    "currencies": [{"code": "ALL", "name": "Albanian lek", "symbol": "L"}],
    "languages": [{"name": "Albanian", "nativeName": "Shqip"}],
    "flags": {"svg": "https://flagcdn.com/al.svg"}
  },
  {
    "name": "Algeria",
    "alpha3Code": "DZA",
    "capital": "Algiers",
    "region": "Africa",
    "subregion": "Northern Africa",
    "population": 44700000,
    "borders": ["TUN", "LBY", "NER", "ESH", "MRT", "MLI", "MAR"],
    "nativeName": "الجزائر",
    "topLevelDomain": [".dz"],
    "currencies": [{"code": "DZD", "name": "Algerian dinar", "symbol": "د.ج"}],
    "languages": [{"name": "Arabic", "nativeName": "العربية"}],
    "flags": {"svg": "https://flagcdn.com/dz.svg"}
  },
  {
    "name": "Argentina",
    "alpha3Code": "ARG",
    "capital": "Buenos Aires",
    "region": "Americas",
    "subregion": "South America",
    "population": 45376763,
    "borders": ["BOL", "BRA", "CHL", "PRY", "URY"],
    "nativeName": "Argentina",
    "topLevelDomain": [".ar"],
    "currencies": [{"code": "ARS", "name": "Argentine peso", "symbol": "$"}],
    "languages": [{"name": "Spanish", "nativeName": "Español"}],
    "flags": {"svg": "https://flagcdn.com/ar.svg"}
  },
  {
    "name": "Australia",
    "alpha3Code": "AUS",
    "capital": "Canberra",
    "region": "Oceania",
    "subregion": "Australia and New Zealand",
    "population": 25687041,
    "nativeName": "Australia",
    "topLevelDomain": [".au"],
    "currencies": [{"code": "AUD", "name": "Australian dollar", "symbol": "$"}],
    "languages": [{"name": "English", "nativeName": "English"}],
    "flags": {"svg": "https://flagcdn.com/au.svg"}
  },
  {
    "name": "Austria",
    "alpha3Code": "AUT",
    "capital": "Vienna",
    "region": "Europe",
    "subregion": "Central Europe",
    "population": 8917205,
    "borders": ["CZE", "DEU", "HUN", "ITA", "LIE", "SVK", "SVN", "CHE"],
    "nativeName": "Österreich",
    "topLevelDomain": [".at"],
    "currencies": [{"code": "EUR", "name": "Euro", "symbol": "€"}],
    "languages": [{"name": "German", "nativeName": "Deutsch"}],
    "flags": {"svg": "https://flagcdn.com/at.svg"}
  }
];

// Load countries from embedded data
function loadCountries() {
    allCountries = sampleCountries;
    filteredCountries = [...allCountries];
    displayCountries(filteredCountries);
}

// Display countries in grid
function displayCountries(countries) {
    countriesGrid.innerHTML = countries.map(country => `
        <div class="country-card" onclick="showCountryDetail('${country.alpha3Code}')">
            <img src="${country.flags.svg}" alt="${country.name} flag">
            <div class="card-content">
                <h3>${country.name}</h3>
                <p><strong>Population:</strong> ${country.population.toLocaleString()}</p>
                <p><strong>Region:</strong> ${country.region}</p>
                <p><strong>Capital:</strong> ${country.capital || 'N/A'}</p>
            </div>
        </div>
    `).join('');
}

// Show country detail page
function showCountryDetail(countryCode) {
    const country = allCountries.find(c => c.alpha3Code === countryCode);
    if (!country) return;

    const currencies = country.currencies ? country.currencies.map(c => c.name).join(', ') : 'N/A';
    const languages = country.languages ? country.languages.map(l => l.name).join(', ') : 'N/A';
    
    detailContent.innerHTML = `
        <div class="detail-flag">
            <img src="${country.flags.svg}" alt="${country.name} flag">
        </div>
        <div class="detail-info">
            <h2>${country.name}</h2>
            <div class="info-columns">
                <div>
                    <p><strong>Native Name:</strong> ${country.nativeName}</p>
                    <p><strong>Population:</strong> ${country.population.toLocaleString()}</p>
                    <p><strong>Region:</strong> ${country.region}</p>
                    <p><strong>Sub Region:</strong> ${country.subregion || 'N/A'}</p>
                    <p><strong>Capital:</strong> ${country.capital || 'N/A'}</p>
                </div>
                <div>
                    <p><strong>Top Level Domain:</strong> ${country.topLevelDomain?.[0] || 'N/A'}</p>
                    <p><strong>Currencies:</strong> ${currencies}</p>
                    <p><strong>Languages:</strong> ${languages}</p>
                </div>
            </div>
            ${country.borders ? `
                <div class="border-countries">
                    <strong>Border Countries:</strong>
                    ${country.borders.map(border => {
                        const borderCountry = allCountries.find(c => c.alpha3Code === border);
                        return `<button class="border-btn" onclick="showCountryDetail('${border}')">${borderCountry?.name || border}</button>`;
                    }).join('')}
                </div>
            ` : ''}
        </div>
    `;

    document.querySelector('main').style.display = 'none';
    countryDetail.style.display = 'block';
}

// Setup event listeners
function setupEventListeners() {
    searchInput.addEventListener('input', handleSearch);
    regionFilter.addEventListener('change', handleFilter);
    themeToggle.addEventListener('click', toggleTheme);
    backBtn.addEventListener('click', () => {
        countryDetail.style.display = 'none';
        document.querySelector('main').style.display = 'block';
    });
}

// Handle search
function handleSearch() {
    const searchTerm = searchInput.value.toLowerCase();
    filteredCountries = allCountries.filter(country =>
        country.name.toLowerCase().includes(searchTerm)
    );
    
    if (regionFilter.value) {
        filteredCountries = filteredCountries.filter(country =>
            country.region === regionFilter.value
        );
    }
    
    displayCountries(filteredCountries);
}

// Handle region filter
function handleFilter() {
    const selectedRegion = regionFilter.value;
    
    if (selectedRegion) {
        filteredCountries = allCountries.filter(country =>
            country.region === selectedRegion
        );
    } else {
        filteredCountries = [...allCountries];
    }
    
    if (searchInput.value) {
        const searchTerm = searchInput.value.toLowerCase();
        filteredCountries = filteredCountries.filter(country =>
            country.name.toLowerCase().includes(searchTerm)
        );
    }
    
    displayCountries(filteredCountries);
}

// Theme toggle
function toggleTheme() {
    const currentTheme = document.documentElement.getAttribute('data-theme');
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
    
    document.documentElement.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);
    
    const icon = themeToggle.querySelector('i');
    
    if (newTheme === 'dark') {
        icon.className = 'fas fa-sun';
        themeToggle.innerHTML = '<i class="fas fa-sun"></i> Light Mode';
    } else {
        icon.className = 'fas fa-moon';
        themeToggle.innerHTML = '<i class="fas fa-moon"></i> Dark Mode';
    }
}

// Load saved theme
function loadTheme() {
    const savedTheme = localStorage.getItem('theme') || 'light';
    document.documentElement.setAttribute('data-theme', savedTheme);
    
    if (savedTheme === 'dark') {
        themeToggle.innerHTML = '<i class="fas fa-sun"></i> Light Mode';
    } else {
        themeToggle.innerHTML = '<i class="fas fa-moon"></i> Dark Mode';
    }
}

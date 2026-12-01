const raw = require("../../backend/data.json");

function flagUrl(country) {
  if (country.flag_url) return country.flag_url;
  if (typeof country.flags === "string") return country.flags;
  if (country.flags && country.flags.png) return country.flags.png;
  if (typeof country.flag === "string") return country.flag;
  return "https://via.placeholder.com/150";
}

function mapCountry(country) {
  return {
    name: country.name || "Unknown",
    population: country.population || 0,
    region: country.region || "N/A",
    capital: country.capital || "N/A",
    flag_url: flagUrl(country),
    borders: Array.isArray(country.borders) ? country.borders : [],
    nativeName: country.nativeName || "Not Available",
    subregion: country.subregion || "Not Available",
    topLevelDomain: country.topLevelDomain || ["Not Available"],
    currencies: country.currencies || [{ name: "Not Available" }],
    languages: country.languages || [{ name: "Not Available" }],
  };
}

const countries = raw.map(mapCountry);

function findCountry(name) {
  if (!name) return null;
  const decoded = decodeURIComponent(String(name)).trim().toLowerCase();
  return countries.find((c) => c.name.toLowerCase() === decoded) || null;
}

module.exports = { countries, findCountry };

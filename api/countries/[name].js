const { findCountry } = require("../lib/countries");

module.exports = (req, res) => {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "GET, OPTIONS");
  if (req.method === "OPTIONS") {
    res.status(204).end();
    return;
  }
  const country = findCountry(req.query.name);
  if (!country) {
    res.status(404).json({ message: "Country not found" });
    return;
  }
  res.status(200).json(country);
};

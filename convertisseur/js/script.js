// Convertisseur d'unités et de devises
const UNITS = {
  length: {
    m: { label: "Mètre (m)", factor: 1 },
    km: { label: "Kilomètre (km)", factor: 1000 },
    cm: { label: "Centimètre (cm)", factor: 0.01 },
    mm: { label: "Millimètre (mm)", factor: 0.001 },
    mi: { label: "Mile (mi)", factor: 1609.344 },
  },
  mass: {
    kg: { label: "Kilogramme (kg)", factor: 1 },
    g: { label: "Gramme (g)", factor: 0.001 },
    mg: { label: "Milligramme (mg)", factor: 0.000001 },
    t: { label: "Tonne (t)", factor: 1000 },
    lb: { label: "Livre (lb)", factor: 0.45359237 },
  },
  temperature: {
    C: { label: "Celsius (°C)" },
    F: { label: "Fahrenheit (°F)" },
    K: { label: "Kelvin (K)" },
  },
  currency: {
    TND: { label: "Dinar tunisien (TND)", factor: 1 },
    EUR: { label: "Euro (EUR)", factor: 3.35 },
    USD: { label: "Dollar US (USD)", factor: 3.10 },
    GBP: { label: "Livre sterling (GBP)", factor: 3.95 },
  },
};

const categoryEl = document.getElementById("category");
const valueEl = document.getElementById("value-input");
const fromEl = document.getElementById("from-unit");
const toEl = document.getElementById("to-unit");
const swapBtn = document.getElementById("swap-btn");
const errorEl = document.getElementById("error-msg");
const resultEl = document.getElementById("result-value");

function populateUnits() {
  const category = categoryEl.value;
  const options = UNITS[category];
  fromEl.innerHTML = "";
  toEl.innerHTML = "";

  Object.entries(options).forEach(([code, data]) => {
    fromEl.add(new Option(data.label, code));
    toEl.add(new Option(data.label, code));
  });

  if (toEl.options.length > 1) toEl.selectedIndex = 1;
  convert();
}

function convertTemperature(value, from, to) {
  let celsius = value;
  if (from === "F") celsius = (value - 32) * (5 / 9);
  if (from === "K") celsius = value - 273.15;
  if (to === "C") return celsius;
  if (to === "F") return celsius * (9 / 5) + 32;
  return celsius + 273.15;
}

function formatNumber(num) {
  return Number.parseFloat(num.toFixed(4)).toLocaleString("fr-FR", { maximumFractionDigits: 4 });
}

function convert() {
  const raw = valueEl.value.trim().replace(",", ".");
  if (!raw) {
    errorEl.textContent = "Veuillez entrer une valeur.";
    resultEl.textContent = "—";
    return;
  }

  const num = Number(raw);
  if (Number.isNaN(num)) {
    errorEl.textContent = "Valeur non numérique. Veuillez saisir un nombre valide.";
    resultEl.textContent = "—";
    return;
  }

  errorEl.textContent = "";
  const category = categoryEl.value;
  const from = fromEl.value;
  const to = toEl.value;

  const converted = category === "temperature"
    ? convertTemperature(num, from, to)
    : (num * UNITS[category][from].factor) / UNITS[category][to].factor;

  resultEl.textContent = `${formatNumber(num)} ${from} = ${formatNumber(converted)} ${to}`;
}

categoryEl.addEventListener("change", populateUnits);
valueEl.addEventListener("input", convert);
fromEl.addEventListener("change", convert);
toEl.addEventListener("change", convert);

swapBtn.addEventListener("click", () => {
  const temp = fromEl.value;
  fromEl.value = toEl.value;
  toEl.value = temp;
  convert();
});

populateUnits();

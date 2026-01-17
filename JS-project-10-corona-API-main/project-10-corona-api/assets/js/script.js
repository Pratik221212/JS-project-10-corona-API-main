const GLOBAL_API = "https://disease.sh/v3/covid-19/all";

const elements = {
  cases: document.getElementById("total-cases"),
  recovered: document.getElementById("total-recovered"),
  deaths: document.getElementById("total-deaths"),
  todayCases: document.getElementById("today-cases"),
  todayRecovered: document.getElementById("today-recovered"),
  todayDeaths: document.getElementById("today-deaths"),
  container: document.getElementById("stats-container"),
  loading: document.getElementById("loading"),
  error: document.getElementById("error-msg"),
  refreshBtn: document.getElementById("refresh"),
};

function formatNumber(number) {
  return number.toLocaleString("en-US");
}

function showLoading(show) {
  elements.loading.classList.toggle("hidden", !show);
  elements.container.classList.toggle("hidden", show);
}

function showError(message = "Unable to load data right now") {
  elements.error.textContent = `⚠️ ${message}`;
  elements.error.classList.remove("hidden");
}

function clearError() {
  elements.error.textContent = "";
  elements.error.classList.add("hidden");
}

function updateDashboard(data) {
  elements.cases.textContent = formatNumber(data.cases);
  elements.recovered.textContent = formatNumber(data.recovered);
  elements.deaths.textContent = formatNumber(data.deaths);

  // Today changes
  elements.todayCases.textContent = data.todayCases > 0 
    ? `+${formatNumber(data.todayCases)} today` 
    : "No new cases reported";
  elements.todayCases.className = "today-change " + (data.todayCases > 0 ? "positive" : "");

  elements.todayRecovered.textContent = data.todayRecovered > 0 
    ? `+${formatNumber(data.todayRecovered)} today` 
    : "No new recoveries";
  elements.todayRecovered.className = "today-change " + (data.todayRecovered > 0 ? "positive" : "");

  elements.todayDeaths.textContent = data.todayDeaths > 0 
    ? `+${formatNumber(data.todayDeaths)} today` 
    : "No new deaths";
  elements.todayDeaths.className = "today-change " + (data.todayDeaths > 0 ? "negative" : "");
}

async function fetchGlobalStats() {
  showLoading(true);
  clearError();

  try {
    const response = await fetch(GLOBAL_API);
    
    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`);
    }

    const data = await response.json();
    updateDashboard(data);

  } catch (err) {
    console.error("Failed to fetch COVID stats:", err);
    showError();
  } finally {
    showLoading(false);
  }
}

// Initial load
fetchGlobalStats();

// Refresh button
elements.refreshBtn.addEventListener("click", fetchGlobalStats);
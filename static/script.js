const form = document.querySelector("#analysis-form");
const paragraphField = document.querySelector("#movie-paragraph");
const analyzeButton = document.querySelector("#analyze-button");
const buttonLabel = document.querySelector("#button-label");
const statusMessage = document.querySelector("#status");
const errorMessage = document.querySelector("#error-message");
const resultSection = document.querySelector("#result");
const resultContent = document.querySelector("#result-content");

function escapeHtml(value) {
  return value.replace(/[&<>"']/g, (character) => {
    const entities = {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;",
    };
    return entities[character];
  });
}

function formatValue(value) {
  if (value === null || value === undefined || value === "") {
    return "Not mentioned";
  }
  if (Array.isArray(value)) {
    return value.map((item) => String(item)).join(", ");
  }
  return String(value);
}

function renderList(items) {
  const values = Array.isArray(items) ? items : [];
  if (values.length === 0) {
    return `<p class="not-mentioned">Not mentioned</p>`;
  }
  return `<ul>${values.map((item) => `<li>${escapeHtml(String(item))}</li>`).join("")}</ul>`;
}

function renderAnalysis(analysis) {
  const details = [
    ["Release year", analysis.release_year],
    ["Genre", analysis.genre],
    ["Director", analysis.director],
    ["Main cast", analysis.main_cast],
    ["Main characters", analysis.main_characters],
    ["Rating", analysis.rating],
    ["Language", analysis.movie_language],
  ];

  return `
    <h3 class="movie-title">${escapeHtml(formatValue(analysis.movie_title))}</h3>
    <dl class="detail-grid">
      ${details.map(([label, value]) => `
        <div class="detail-item">
          <dt>${escapeHtml(label)}</dt>
          <dd>${escapeHtml(formatValue(value))}</dd>
        </div>
      `).join("")}
    </dl>
    <section class="analysis-section">
      <h3>Main plot</h3>
      <p>${escapeHtml(formatValue(analysis.main_plot))}</p>
    </section>
    <section class="analysis-section">
      <h3>Movie summary</h3>
      <p>${escapeHtml(formatValue(analysis.movie_summary))}</p>
    </section>
    <section class="analysis-section">
      <h3>Themes and messages</h3>
      ${renderList(analysis.themes_and_messages)}
    </section>
    <section class="analysis-section">
      <h3>Key highlights</h3>
      ${renderList(analysis.key_highlights)}
    </section>
  `;
}

form.addEventListener("submit", async (event) => {
  event.preventDefault();
  errorMessage.hidden = true;
  resultSection.hidden = true;
  statusMessage.hidden = false;
  analyzeButton.disabled = true;
  buttonLabel.textContent = "Analyzing...";

  try {
    const response = await fetch("/analyze", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ movie_paragraph: paragraphField.value }),
    });
    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.detail || "The analysis request failed.");
    }
    if (!data.result || typeof data.result !== "object" || Array.isArray(data.result)) {
      throw new Error("The model returned an empty analysis. Please try again.");
    }

    resultContent.innerHTML = renderAnalysis(data.result);
    resultSection.hidden = false;
  } catch (error) {
    errorMessage.textContent = error.message;
    errorMessage.hidden = false;
  } finally {
    statusMessage.hidden = true;
    analyzeButton.disabled = false;
    buttonLabel.textContent = "Analyze paragraph";
  }
});

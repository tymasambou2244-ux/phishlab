import { t } from "../i18n.js";

export function learningView() {
  const categories = [
    ["urgent","learningUrgency"], ["identity","learningIdentity"], ["sensitive","learningSensitive"],
    ["destination","learningDestination"], ["ai","learningAI"]
  ];
  return `<section>
    <h1>${t("learning")}</h1>
    <p class="muted">${t("aboutText")}</p>
    <div class="grid learning-grid">
      ${categories.map(([title, copy]) => `<article class="card learning-card"><h2>${t(title)}</h2><p>${t(copy)}</p></article>`).join("")}
    </div>
  </section>`;
}

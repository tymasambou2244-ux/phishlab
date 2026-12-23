import { t, getLanguage } from "../i18n.js";
import { calculateResults, getScenario } from "../game.js";

export function resultsView(game, training = false) {
  const result = calculateResults(game);
  if (!result) return "";
  const categoryMap = {};
  game.scenarioIds.forEach(id => {
    const scenario = getScenario(id);
    const answer = game.answers[id];
    if (!categoryMap[scenario.category]) categoryMap[scenario.category] = { total:0, correct:0 };
    categoryMap[scenario.category].total++;
    if (answer.correct) categoryMap[scenario.category].correct++;
  });
  const lang = getLanguage();
  const mastered = Object.entries(categoryMap).filter(([,v]) => v.correct === v.total).map(([key]) => t(key));
  const toReview = Object.entries(categoryMap).filter(([,v]) => v.correct < v.total).map(([key]) => t(key));

  return `<section>
    ${training ? `<p class="pill">${t("training")}</p><p class="muted">${t("trainingNotice")}</p>` : ""}
    <article class="card result-hero">
      <h1>${t("results")}</h1>
      <div class="score-ring" style="--score:${result.percent}%"><strong>${result.score}</strong></div>
      <p>${t("goodAnswers")}: ${result.correct}/${result.total}</p>
      <p class="muted">${result.percent}% · ${t("maxScore")}</p>
    </article>
    <div class="grid" style="grid-template-columns:1fr 1fr;margin-top:16px">
      <article class="card" style="padding:24px">
        <h2>${t("mastered")}</h2>
        ${mastered.length ? `<ul>${mastered.map(v => `<li>${v}</li>`).join("")}</ul>` : `<p class="muted">${toReview.length ? "Continuez à pratiquer." : t("noErrors")}</p>`}
      </article>
      <article class="card" style="padding:24px">
        <h2>${t("review")}</h2>
        ${toReview.length ? `<ul>${toReview.map(v => `<li>${v}</li>`).join("")}</ul>` : `<p class="muted">${t("noErrors")}</p>`}
      </article>
    </div>
    ${!training ? `<div class="actions" style="margin-top:16px">
      <button class="button button-primary" data-replay>${t("replay")}</button>
      <button class="button" data-review-errors>${t("reviewErrors")}</button>
      <button class="button button-ghost" data-route="home">${t("backHome")}</button>
    </div>` : `<button class="button" style="margin-top:16px" data-route="home">${t("backHome")}</button>`}
  </section>`;
}

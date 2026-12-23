import { t, getLanguage } from "../i18n.js";
import { getScenario } from "../game.js";
import { icon } from "./common.js";

const contextNames = { sms:"SMS", email:"E-mail", messaging:"Messagerie", call:"Appel vocal simulé", notification:"Notification" };

export function gameView(game, feedback = null) {
  if (!game) return "";
  const scenario = getScenario(game.scenarioIds[game.index]);
  if (!scenario) return "";
  const lang = getLanguage();
  const answered = feedback || game.answers[scenario.id];
  const percent = Math.round((game.index + (answered ? 1 : 0)) / 8 * 100);
  const options = [
    ["suspect","suspect"],
    ["usual","usual"],
    ["verify","verify"]
  ];

  let feedbackHtml = "";
  if (answered) {
    const isCorrect = answered.correct;
    feedbackHtml = `<section class="feedback ${isCorrect ? "correct" : "incorrect"}" aria-live="polite">
      <h2>${isCorrect ? t("correct") : t("incorrect")}</h2>
      <p>${scenario.explanation[lang]}</p>
      <h3>${t("clues")}</h3>
      <ul>${scenario.clues[lang].map(clue => `<li>${clue}</li>`).join("")}</ul>
      <p><strong>${t("why")}</strong> ${scenario.action[lang]}</p>
      <p class="muted">${t("noGuarantee")}</p>
      <button class="button button-primary" data-next>${t("next")}</button>
    </section>`;
  }

  return `<section class="game-layout">
    <div class="game-meta">
      <div>
        <span class="pill">${t("level")}: ${t(game.level)}</span>
        <span class="pill">${t("mission")} ${game.index + 1}/8</span>
      </div>
      <strong>${t("score")}: ${game.score}</strong>
    </div>
    <div class="progress" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${percent}">
      <span style="width:${percent}%"></span>
    </div>
    <article class="card scenario">
      <div class="context-label">${icon("chat")} ${contextNames[scenario.context]} · ${t("simulation")}</div>
      <h1 style="font-size:clamp(1.5rem,5vw,2.4rem);margin:16px 0 8px">${scenario.title[lang]}</h1>
      <div class="message-box">${scenario.text[lang]}</div>
      <h2 style="font-size:1.15rem">${t("question")}</h2>
      <div class="options" ${answered ? 'aria-disabled="true"' : ""}>
        ${options.map(([key]) => `<button class="button option ${answered?.choice === key ? "selected" : ""}"
          data-answer="${key}" ${answered ? "disabled" : ""}>${t(key)}</button>`).join("")}
      </div>
      ${feedbackHtml}
      <div class="actions" style="margin-top:20px">
        <button class="button button-ghost" data-route="home">${t("leave")}</button>
      </div>
    </article>
  </section>`;
}

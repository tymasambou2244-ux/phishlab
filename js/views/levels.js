import { t } from "../i18n.js";
import { scenarios } from "../data/scenarios.js";
import { icon } from "./common.js";

export function levelsView(progress) {
  const names = { beginner:"1", intermediate:"2", advanced:"3" };
  return `<section>
    <h1>${t("levelsTitle")}</h1>
    <div class="grid grid-3">
      ${["beginner","intermediate","advanced"].map(level => {
        const count = scenarios.filter(s => s.level === level).length;
        const best = progress[level]?.best || 0;
        const completion = progress[level]?.completed || 0;
        return `<button class="card level-card" data-start-level="${level}" style="color:inherit;text-align:left">
          <span class="level-icon">${icon("signal")}</span>
          <h3>${names[level]}. ${t(level)}</h3>
          <p class="muted">${t(level + "Desc")}</p>
          <p class="count">${count} ${t("missions")}</p>
          <p class="muted">${completion} parties terminées · ${t("score")}: ${best}/800</p>
        </button>`;
      }).join("")}
    </div>
  </section>`;
}

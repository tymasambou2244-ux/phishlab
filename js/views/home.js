import { t } from "../i18n.js";
import { icon } from "./common.js";
import { scenarios } from "../data/scenarios.js";

export function homeView(game, progress) {
  const levelCards = ["beginner","intermediate","advanced"].map(level => {
    const count = scenarios.filter(s => s.level === level).length;
    const best = progress[level]?.best || 0;
    return `<article class="card level-card">
      <div class="level-icon">${icon(level === "beginner" ? "shield" : level === "intermediate" ? "chat" : "signal")}</div>
      <h3>${t(level)}</h3>
      <p class="muted">${t(level + "Desc")}</p>
      <div class="count">${count} ${t("missions")}</div>
      ${best ? `<p class="muted">${t("score")}: ${best}/800</p>` : ""}
    </article>`;
  }).join("");

  return `<section class="hero">
    <div class="hero-copy">
      <span class="pill">${t("simulation")}</span>
      <h1><span>PhishLab</span></h1>
      <p>${t("slogan")}</p>
      <p>${t("aboutText")}</p>
      <div class="actions">
        <button class="button button-primary" data-route="levels">${t("start")}</button>
        ${game && !game.completed ? `<button class="button" data-route="game">${t("continue")}</button>` : ""}
      </div>
    </div>
    <div class="hero-art" aria-label="Bouclier de protection">
      <svg class="shield-art" viewBox="0 0 330 330" role="img" aria-hidden="true">
        <circle cx="165" cy="165" r="145" fill="#132F43"/>
        <path d="M165 73l88 37v67c0 61-36 100-88 126-52-26-88-65-88-126v-67l88-37z" fill="#61F4CE"/>
        <path d="M165 92l67 28v54c0 47-27 77-67 101-40-24-67-54-67-101v-54l67-28z" fill="#0A1728"/>
        <path d="M137 180l19 20 42-48" fill="none" stroke="#61F4CE" stroke-width="14" stroke-linecap="round" stroke-linejoin="round"/>
        <rect x="62" y="46" rx="24" width="206" height="48" fill="#FFFFFF"/>
        <path d="M222 46l22-18v42" fill="#FFFFFF"/>
      </svg>
    </div>
  </section>
  <section class="levels">
    <h2>${t("levelsTitle")}</h2>
    <div class="grid grid-3">${levelCards}</div>
  </section>`;
}

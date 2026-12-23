import { t } from "../i18n.js";

export function settingsView(preferences) {
  return `<section>
    <h1>${t("settingsTitle")}</h1>
    <div class="settings-list">
      <div class="card setting-row">
        <label for="language"><strong>${t("language")}</strong></label>
        <select id="language">
          <option value="fr" ${preferences.language === "fr" ? "selected" : ""}>Français</option>
          <option value="en" ${preferences.language === "en" ? "selected" : ""}>English</option>
        </select>
      </div>
      <div class="card setting-row">
        <label for="theme"><strong>${t("theme")}</strong></label>
        <select id="theme">
          <option value="system" ${preferences.theme === "system" ? "selected" : ""}>${t("system")}</option>
          <option value="light" ${preferences.theme === "light" ? "selected" : ""}>${t("light")}</option>
          <option value="dark" ${preferences.theme === "dark" ? "selected" : ""}>${t("dark")}</option>
        </select>
      </div>
      <div class="card setting-row">
        <div><strong>${t("privacy")}</strong><p class="muted">${t("privacyText")}</p></div>
      </div>
      <div class="card setting-row">
        <div><strong>${t("about")}</strong><p class="muted">${t("aboutText")}</p></div>
      </div>
      <button class="button" data-reset style="justify-self:start;color:var(--color-error)">${t("reset")}</button>
    </div>
  </section>
  <dialog id="reset-dialog">
    <article class="card" style="padding:24px">
      <h2>${t("reset")}</h2>
      <p>${t("resetConfirm")}</p>
      <div class="actions">
        <button class="button" id="reset-confirm" style="color:var(--color-error)">${t("confirm")}</button>
        <button class="button" id="reset-cancel">${t("cancel")}</button>
      </div>
    </article>
  </dialog>`;
}

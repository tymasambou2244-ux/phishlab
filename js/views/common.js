import { t } from "../i18n.js";

export function icon(name) {
  const icons = {
    shield:'<path d="M12 3l7 3v5c0 4.8-2.9 8-7 10-4.1-2-7-5.2-7-10V6l7-3z"/><path d="M9 12l2 2 4-4"/>',
    chat:'<path d="M21 12a8 8 0 0 1-8 8H6l-4 2 1.5-5A8 8 0 1 1 21 12z"/>',
    settings:'<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.9l.1.1-1.8 1.8-.1-.1a1.7 1.7 0 0 0-1.9-.3 1.7 1.7 0 0 0-1 1.5V20h-6v-.1A1.7 1.7 0 0 0 8 18.4a1.7 1.7 0 0 0-1.9.3l-.1.1-1.8-1.8.1-.1a1.7 1.7 0 0 0 .3-1.9A1.7 1.7 0 0 0 3.1 14H3v-4h.1A1.7 1.7 0 0 0 4.6 9a1.7 1.7 0 0 0-.3-1.9L4.2 7 6 5.2l.1.1A1.7 1.7 0 0 0 8 5.6a1.7 1.7 0 0 0 1-1.5V4h6v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.9-.3l.1-.1L19.8 7l-.1.1a1.7 1.7 0 0 0-.3 1.9A1.7 1.7 0 0 0 21 10h.1v4H21a1.7 1.7 0 0 0-1.6 1z"/>',
    book:'<path d="M4 5h6a3 3 0 0 1 3 3v11a3 3 0 0 0-3-3H4z"/><path d="M20 5h-4a3 3 0 0 0-3 3v11a3 3 0 0 1 3-3h4z"/>',
    globe:'<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a15 15 0 0 1 0 18M12 3a15 15 0 0 0 0 18"/>',
    arrow:'<path d="M5 12h14M13 6l6 6-6 6"/>',
    signal:'<path d="M4 20h16M7 16v-4M12 16V8M17 16V4"/>'
  };
  return `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${icons[name] || ""}</svg>`;
}

export function header(preferences, onNavigate) {
  return `<div class="topbar">
    <a class="brand" href="#/home" aria-label="${t("appName")}">
      <span class="brand-mark">${icon("shield")}</span><span>${t("appName")}</span>
    </a>
    <nav class="nav-actions" aria-label="Navigation">
      <button class="icon-button" data-route="learning" title="${t("learn")}">${icon("book")}</button>
      <button class="icon-button" data-route="settings" title="${t("settings")}">${icon("settings")}</button>
    </nav>
  </div>`;
}

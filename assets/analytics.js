(function () {
  "use strict";
  var key = "wordvale.analytics.consent.v1", measurement = "G-T3GQMXQ580", choice = null, banner;
  try { choice = localStorage.getItem(key); } catch (_) {}
  function start() {
    if (window.wordvaleAnalyticsStarted) return;
    window.wordvaleAnalyticsStarted = true;
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { window.dataLayer.push(arguments); };
    window.gtag("js", new Date());
    window.gtag("config", measurement, {send_page_view: false, allow_google_signals: false, allow_ad_personalization_signals: false, page_location: location.origin + location.pathname, page_referrer: ""});
    window.gtag("event", "page_view", {page_location: location.origin + location.pathname, page_referrer: ""});
    var tag = document.createElement("script"); tag.async = true;
    tag.src = "https://www.googletagmanager.com/gtag/js?id=" + encodeURIComponent(measurement);
    document.head.appendChild(tag);
  }
  function clearCookies() {
    document.cookie.split(";").forEach(function (part) {
      var name = part.split("=")[0].trim();
      if (!/^_ga(?:_|$)/.test(name)) return;
      ["", "; domain=" + location.hostname, "; domain=." + location.hostname.replace(/^www\./, "")].forEach(function (domain) {
        document.cookie = name + "=; Max-Age=0; path=/; SameSite=Lax" + domain;
      });
    });
  }
  function save(value) {
    try { localStorage.setItem(key, value); } catch (_) {}
    if (value === "accepted") { start(); banner.remove(); }
    else { clearCookies(); banner.remove(); if (window.wordvaleAnalyticsStarted) location.reload(); }
  }
  function show(force) {
    if (banner && banner.isConnected) return;
    if (!force && (choice === "accepted" || choice === "rejected")) return;
    banner = document.createElement("section"); banner.className = "wv-consent";
    banner.setAttribute("aria-label", "Çerez tercihleri");
    var text = document.createElement("p"); text.textContent = "Site ziyaretlerini ve seviye testinin kullanımını anlamak için izninle Google Analytics kullanıyoruz. Reddetsen de siteyi kullanabilirsin.";
    var link = document.createElement("a"); link.href = "/gizlilik.html"; link.textContent = "Gizlilik politikası";
    var controls = document.createElement("div"); controls.className = "wv-consent-actions";
    var reject = document.createElement("button"); reject.type = "button"; reject.textContent = "Reddet"; reject.onclick = function () { save("rejected"); };
    var accept = document.createElement("button"); accept.type = "button"; accept.textContent = "Kabul et"; accept.onclick = function () { save("accepted"); };
    controls.appendChild(reject); controls.appendChild(accept); banner.appendChild(text); banner.appendChild(link); banner.appendChild(controls); document.body.appendChild(banner);
  }
  window.wordvaleCookieSettings = function () { show(true); };
  if (choice === "accepted") start();
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", function () { show(false); }); else show(false);
}());

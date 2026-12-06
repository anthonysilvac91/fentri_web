/* Fentri web: every external URL and integration the page depends on lives here.
   Read by the server render (links work before any script runs) and by shared.js.
   A null value means "not configured yet": the page never invents a URL for it.
   - Registration, sign-in, roadmap, contact, terms and privacy links stay visible; while their URL is null a click
     does nothing (no message is shown to visitors and nothing pretends to work).
   - Secondary links (help) stay visible without any mark
     while `previewPending` is true (a click does nothing) and are hidden when it is false.
   - Analytics: clicks on registration buttons always dispatch a `fentri:track`
     DOM event. Nothing is sent anywhere unless `analytics.enabled` is true, and
     then only pushed to the named dataLayer; no tool or ID is assumed here. */
export const FENTRI_CONFIG = {
  /* Base URL of the Fentri app, without a trailing slash. The SaaS serves
     /signup (self-service account + company) and /login. */
  appBaseUrl: "https://app.fentri.io",
  urls: {
    signup: null, // defaults to appBaseUrl + "/signup" when appBaseUrl is set
    login: null, // defaults to appBaseUrl + "/login" when appBaseUrl is set
    contact: "/proximamente",
    help: null,
    roadmap: "/roadmap",
    privacy: "/proximamente",
    terms: "/proximamente"
  },
  /* Public URL of this site, used for canonical/Open Graph tags once known. */
  siteUrl: "https://fentri.io",
  analytics: {
    enabled: false,
    dataLayerName: "dataLayer"
  },
  /* true for internal review builds: unconfigured secondary links stay visible,
     marked as pending. Set to false before publishing. */
  previewPending: false
};

/* URL for a link key, or null while it is not configured. */
export function urlFor(key) {
  const u = (FENTRI_CONFIG.urls || {})[key];
  if (u) return u;
  if (FENTRI_CONFIG.appBaseUrl && key === "signup") return FENTRI_CONFIG.appBaseUrl + "/signup";
  if (FENTRI_CONFIG.appBaseUrl && key === "login") return FENTRI_CONFIG.appBaseUrl + "/login";
  return null;
}

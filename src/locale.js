// Resolve each view separately. HA can reuse the same hass object on a language
// change and two dashboard cards can have different overrides.
export function haLanguage(hass, override) {
  return override || hass?.language || hass?.locale?.language || globalThis.navigator?.language || 'en';
}

export function isChinese(language) {
  return /^zh(?:[-_]|$)/i.test(haLanguage(null, language));
}

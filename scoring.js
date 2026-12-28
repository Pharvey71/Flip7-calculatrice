/* Flip 7 — moteur de calcul partagé avec les tests. */
(function (root, factory) {
  const scoring = factory();
  if (typeof module === 'object' && module.exports) module.exports = scoring;
  else root.Flip7Scoring = scoring;
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';
  const asNumber = v => Number(v) || 0;
  function normalizeCards(cards, version) {
    const valid = (Array.isArray(cards) ? cards : []).filter(c =>
      (Number.isInteger(c) && c >= 0 && c <= (version === 'vengeance' ? 13 : 12)) ||
      (version === 'vengeance' && ['rainbow13', 'unlucky7'].includes(c))
    );
    return [...new Set(valid)];
  }
  function countCards(cards, version) {
    // Le 13 porte-bonheur est distinct du 13 ordinaire POUR LE FLIP 7.
    // Le 7 porte-malheur remplace le 7 normal; ils ne coexistent pas.
    return normalizeCards(cards, version).length;
  }
  function calculate({ version = 'standard', cards = [], modifiers = [], doubled = false, halved = false, bust = false, manual = false, manualScore = 0 } = {}) {
    version = version === 'vengeance' ? 'vengeance' : 'standard';
    if (manual) {
      if (!Number.isFinite(Number(manualScore)) || String(manualScore).trim() === '') throw new Error('Saisis un pointage valide.');
      return { score: Math.trunc(Number(manualScore)), base: null, adjustment: null, flip7: false, cardCount: 0, manual: true };
    }
    const normalized = normalizeCards(cards, version);
    if (version === 'vengeance' && normalized.includes(7) && normalized.includes('unlucky7')) throw new Error('Le 7 et le 7 porte-malheur ne peuvent pas coexister.');
    if (normalized.length > 7) throw new Error('Un Flip 7 met fin à la manche à sept cartes.');
    const flip7 = normalized.length === 7;
    if (bust) return { score: 0, base: 0, adjustment: 0, flip7: false, cardCount: normalized.length, busted: true };
    const base = normalized.reduce((n, card) => n + (card === 'rainbow13' ? 13 : card === 'unlucky7' ? 7 : card), 0);
    const adjustment = (Array.isArray(modifiers) ? modifiers : []).reduce((n, x) => n + asNumber(x), 0);
    let subtotal;
    if (version === 'standard') {
      subtotal = base * (doubled ? 2 : 1) + adjustment;
    } else {
      subtotal = (halved ? Math.floor(base / 2) : base) - adjustment;
      subtotal = Math.max(0, subtotal);
      // Le zéro spécial donne zéro sauf si Flip 7 a été réalisé.
      if (normalized.includes(0) && !flip7) subtotal = 0;
    }
    return { score: subtotal + (flip7 ? 15 : 0), base, adjustment, flip7, cardCount: normalized.length, subtotal };
  }
  return { calculate, normalizeCards, countCards };
});

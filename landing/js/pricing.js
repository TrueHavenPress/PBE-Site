// The price range on the pricing page. Prices are dollars per word as [low, high].
const RATES = {
  'Developmental Editing': [0.028, 0.035],
  'Line Editing': [0.024, 0.028],
  'Copy Editing': [0.020, 0.024],
  'Proofreading': [0.015, 0.020],
  'Copy Editing & Proofreading Combined': [0.022, 0.026]
};
const FLAT_FEE_UNDER = 30000; // words
const UNSURE = 'I’m not sure yet';
const WHAT = {
  'Developmental Editing': 'Developmental Editing works on the big picture: structure, pacing, and what’s missing. It includes a critique report.',
  'Line Editing': 'Line Editing works on how it reads, line by line, scene by scene, and includes Copy Editing.',
  'Copy Editing': 'Copy Editing takes care of grammar, punctuation, usage, and consistency.',
  'Proofreading': 'Proofreading is the final pass for the errors that survive every other round.',
  'Copy Editing & Proofreading Combined': 'This combines Copy Editing for grammar, punctuation, usage, and consistency with Proofreading for the errors that remain.',
  [UNSURE]: 'Submit your manuscript, and I’ll send you a free sample edit, a critique report, and a proposal outlining the recommended editing plan as demonstrated by your sample edit and critique report, with actual timeline and pricing.'
};
const FLAT_FEE_TEXT = 'Every project takes a certain amount of work, no matter how short the manuscript is. Your free proposal will include your exact fee. ';

(function () {
  const slider = document.getElementById('words');
  const money = (n) => '$' + Math.round(n).toLocaleString('en-US');
  function update() {
    const words = Number(slider.value);
    const plan = document.querySelector('input[name=plan]:checked').value;
    const unsure = plan === UNSURE, flat = !unsure && words < FLAT_FEE_UNDER, rate = RATES[plan];
    document.getElementById('words-text').textContent = words.toLocaleString('en-US') + ' words';
    document.getElementById('range').textContent = unsure ? 'Let me take a look.' : flat ? 'A flat fee' : money(rate[0] * words) + '–' + money(rate[1] * words);
    document.getElementById('plan-what').textContent = (flat ? FLAT_FEE_TEXT : '') + WHAT[plan];
    document.getElementById('unsure-action').hidden = !unsure;
  }
  slider.addEventListener('input', update);
  document.querySelectorAll('input[name=plan]').forEach((r) => r.addEventListener('change', update));
  update();
})();

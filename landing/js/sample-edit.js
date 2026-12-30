// The two-step sample edit form. Both steps are Cognito Forms in Debra's
// True Haven Press account, embedded in the page.
//   Step 1 saves the name and email as soon as the writer clicks Next.
//   Step 2 gets that name and email, so its own two boxes are hidden. If they
//   didn't arrive, the boxes stay visible and the writer fills them in.
const COGNITO_KEY = 'yfx522CHAkCLcJj7VHRrIQ'; // public embed key, from Publish Code
const STEP_1 = '24'; // "Submit Your Manuscript - Step 1 of 2"
const STEP_2 = '23'; // "Submit Your Manuscript - Step 2 of 2"

const NAME_BOX = '.cog-field--17', EMAIL_BOX = '.cog-field--3'; // the same two are in site.css

(function () {
  const step1 = document.getElementById('step1'), step2 = document.getElementById('step2');
  const track = (name) => document.dispatchEvent(new CustomEvent(name)); // see HANDOFF.md, "Conversion tracking"

  if (typeof Cognito === 'undefined') { // blocked or offline
    step1.hidden = true;
    document.getElementById('form-fallback').hidden = false;
    return;
  }

  document.getElementById('change-email').addEventListener('click', () => {
    step2.classList.remove('has-contact');
    document.getElementById('send-to').hidden = true;
    step2.querySelector(EMAIL_BOX + ' input').focus();
  });

  // Open the NDA in a new tab so the writer never loses a half-finished form.
  step2.addEventListener('click', (e) => {
    const link = e.target.closest('a[href*=".pdf"]');
    if (link) { link.target = '_blank'; link.rel = 'noopener'; track('tpbe:nda'); } // NDA downloaded
  }, true);

  const api = Cognito(COGNITO_KEY);
  let opened = false;

  api.mount(STEP_1, '#step1-form').on('afterSubmit', (event) => {
    if (opened) return;
    opened = true;
    const { YourName, YourEmail } = event.data.entry;
    track('tpbe:lead');
    step1.hidden = true;
    step2.hidden = false;
    const form = api.mount(STEP_2, '#step2-form');
    form.prefill({ YourName, YourEmail });
    form.on('ready', () => {
      // Hide the boxes only once both really hold what the writer typed in step 1.
      const holds = (box, value) => { const input = step2.querySelector(box + ' input'); return !!value && !!input && input.value === value; };
      let tries = 0;
      (function check() {
        if (holds(NAME_BOX, YourName) && holds(EMAIL_BOX, YourEmail)) {
          document.getElementById('send-to-email').textContent = YourEmail;
          document.getElementById('send-to').hidden = false;
          step2.classList.add('has-contact');
        } else if (tries++ < 20) setTimeout(check, 100);
      })();
    });
    form.on('afterSubmit', (e) => {
      track('tpbe:manuscript'); // both choices now include the manuscript
      step2.querySelector('.step-head').hidden = true; // leave only the confirmation message
      document.getElementById('submit').scrollIntoView();
    });
    document.getElementById('submit').scrollIntoView();
    step2.querySelector('h2').focus({ preventScroll: true });
  });
})();

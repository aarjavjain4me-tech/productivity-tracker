(() => {
  const STORAGE_KEY = 'dayform-app-v2';
  const card = document.getElementById('workoutCard');
  const topbar = document.querySelector('.topbar');

  function savedProfile() {
    try { return JSON.parse(localStorage.getItem(STORAGE_KEY) || 'null')?.profile || null; }
    catch (_) { return null; }
  }

  // Keep the planner link visible in the wellness header and preserve the calendar's return link.
  if (topbar && !document.getElementById('calendarLink')) {
    const link = document.createElement('a');
    link.id = 'calendarLink';
    link.href = 'calendar.html';
    link.textContent = '📅 Calendar';
    link.setAttribute('aria-label', 'Open your planner calendar');
    link.style.cssText = 'display:inline-flex;align-items:center;gap:6px;padding:8px 12px;border:1px solid #e6e9e1;border-radius:10px;background:#fff;color:#244c3b;text-decoration:none;font-size:12px;font-weight:750;margin-left:12px';
    const topRight = topbar.querySelector('.top-right');
    (topRight || topbar).prepend(link);
  }

  // The main app owns preference persistence and workout rendering. Make its existing edit
  // control reachable whenever a saved profile exists, without changing or rewriting state.
  const editButton = document.getElementById('editButton');
  if (editButton && savedProfile()) editButton.classList.remove('hidden');

  // Keep all of the existing weekly day buttons operable and clearly labelled for keyboard
  // and assistive-technology users; their original app click handlers select/render the day.
  const weekStrip = document.getElementById('weekStrip');
  if (weekStrip) {
    const labelDayButtons = () => {
      weekStrip.querySelectorAll('button').forEach(button => {
        button.disabled = false;
        if (!button.getAttribute('aria-label')) button.setAttribute('aria-label', `View workout plan for ${button.textContent.trim()}`);
      });
    };
    labelDayButtons();
    new MutationObserver(labelDayButtons).observe(weekStrip, { childList: true, subtree: true });
  }

  if (!card) return;
  const css = document.createElement('style');
  css.textContent = `.load-guidance{margin:12px 0;padding:13px 14px;border:1px solid #d7b96b;border-radius:12px;background:#fff8df}.load-guidance strong{display:block;font-size:12px;margin-bottom:5px;color:#7a4a13}.load-guidance p{font-size:11px;line-height:1.55;color:#6a5b3c;margin:0}.load-guidance p+p{margin-top:5px}`;
  document.head.appendChild(css);

  function updateGuidance() {
    const content = document.getElementById('sessionContent');
    if (!content) return;
    const progress = content.querySelector('.progress-track');
    if (!progress) return;

    const equipment = savedProfile()?.equipment || 'none';
    let guidance = content.querySelector('.load-guidance');
    if (!guidance) {
      guidance = document.createElement('aside');
      guidance.className = 'load-guidance';
      guidance.setAttribute('role', 'note');
      guidance.setAttribute('aria-label', 'Weight lifting safety warning');
      progress.insertAdjacentElement('afterend', guidance);
    }

    const equipmentNote = equipment === 'none'
      ? 'Bodyweight movements need no added load. If a movement feels too difficult, use an easier variation or reduce the range of motion while keeping control.'
      : equipment === 'bands'
        ? 'Choose band tension that lets you complete the listed reps smoothly; step closer or use a lighter band if you cannot keep control.'
        : 'Begin with a light, manageable resistance and prioritize smooth, controlled repetitions.';

    guidance.replaceChildren();
    const title = document.createElement('strong');
    title.textContent = '⚠️ Weight lifting safety warning';
    const first = document.createElement('p');
    first.textContent = 'You should lift only a weight that you can control with good form. Start lighter than you think you need, stop 2–3 reps before failure, and increase gradually only when every repetition feels controlled and comfortable.';
    const second = document.createElement('p');
    second.textContent = 'If form breaks or you feel pain, reduce the weight or stop. ' + equipmentNote;
    guidance.append(title, first, second);
  }

  new MutationObserver(updateGuidance).observe(card, { childList: true, subtree: true });
  updateGuidance();
})();

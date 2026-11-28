(() => {
  const STORAGE_KEY = 'dayform-app-v2';
  const card = document.getElementById('workoutCard');
  const topbar = document.querySelector('.topbar');

  // Keep calendar access in the existing wellness site without altering app state or saved progress.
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

  if (!card) return;
  const css = document.createElement('style');
  css.textContent = `.load-guidance{margin:12px 0;padding:13px 14px;border:1px solid #d7b96b;border-radius:12px;background:#fff8df}.load-guidance strong{display:block;font-size:12px;margin-bottom:5px;color:#7a4a13}.load-guidance p{font-size:11px;line-height:1.55;color:#6a5b3c;margin:0}.load-guidance p+p{margin-top:5px}`;
  document.head.appendChild(css);

  function updateGuidance() {
    const content = document.getElementById('sessionContent');
    if (!content) return;
    const progress = content.querySelector('.progress-track');
    if (!progress) return;

    let equipment = 'none';
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || 'null');
      equipment = saved?.profile?.equipment || 'none';
    } catch (_) { /* Keep bodyweight-safe guidance if preferences are unavailable. */ }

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

    guidance.innerHTML = '';
    const title = document.createElement('strong');
    title.textContent = '⚠️ Weight lifting safety warning';
    const first = document.createElement('p');
    first.textContent = 'You should lift only a weight that you can control with good form. Start lighter than you think you need, stop 2–3 reps before failure, and increase gradually only when every repetition feels controlled and comfortable.';
    const second = document.createElement('p');
    second.textContent = 'If form breaks or you feel pain, reduce the weight or stop. ' + equipmentNote;
    guidance.append(title, first, second);
  }

  const observer = new MutationObserver(updateGuidance);
  observer.observe(card, { childList: true, subtree: true });
  updateGuidance();
})();

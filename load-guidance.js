(() => {
  const STORAGE_KEY = 'dayform-app-v2';
  const card = document.getElementById('workoutCard');
  if (!card) return;

  const css = document.createElement('style');
  css.textContent = `.load-guidance{margin:12px 0;padding:13px 14px;border:1px solid #e6e9e1;border-radius:12px;background:#f6f8f2}.load-guidance strong{display:block;font-size:12px;margin-bottom:5px;color:#244c3b}.load-guidance p{font-size:11px;line-height:1.55;color:#66736a;margin:0}.load-guidance p+p{margin-top:5px}`;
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
      guidance.setAttribute('aria-label', 'Choosing a safe starting resistance');
      progress.insertAdjacentElement('afterend', guidance);
    }

    const equipmentNote = equipment === 'none'
      ? 'Bodyweight movements need no added load. If a movement feels too difficult, use an easier variation or reduce the range of motion while keeping control.'
      : equipment === 'bands'
        ? 'Choose band tension that lets you complete the listed reps smoothly; step closer or use a lighter band if you cannot keep control.'
        : 'Begin with a light, manageable resistance and prioritize smooth, controlled repetitions.';

    guidance.innerHTML = '';
    const title = document.createElement('strong');
    title.textContent = 'Choosing your starting resistance';
    const first = document.createElement('p');
    first.textContent = equipmentNote;
    const second = document.createElement('p');
    second.textContent = 'Height and body weight alone cannot determine a safe lifting weight. For weighted exercises, choose a load that leaves about 2–3 good reps in reserve at the end of each set. If form breaks down or you have fewer reps left, reduce the load; if all sets feel very easy, increase only by the smallest available step next time. Stop if you feel pain.';
    guidance.append(title, first, second);
  }

  const observer = new MutationObserver(updateGuidance);
  observer.observe(card, { childList: true, subtree: true });
  updateGuidance();
})();

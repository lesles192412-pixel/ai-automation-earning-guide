const stepButtons = [...document.querySelectorAll('.step-check')];
const progressBar = document.querySelector('#progress-bar');
const progressLabel = document.querySelector('#progress-label');
const storageKey = 'flow-to-income-roadmap';

function readProgress() {
  try {
    const saved = JSON.parse(localStorage.getItem(storageKey) || '[]');
    return Array.isArray(saved) ? saved : [];
  } catch (error) {
    console.warn('Could not read saved learning progress.', error);
    return [];
  }
}

function updateProgress(done) {
  stepButtons.forEach((button) => {
    const complete = done.includes(button.dataset.step);
    button.setAttribute('aria-pressed', String(complete));
    button.closest('.roadmap-step').classList.toggle('is-complete', complete);
  });
  progressLabel.textContent = `${done.length} / ${stepButtons.length} complete`;
  progressBar.style.width = `${(done.length / stepButtons.length) * 100}%`;
}

let completedSteps = readProgress();
updateProgress(completedSteps);
stepButtons.forEach((button) => {
  button.addEventListener('click', () => {
    const step = button.dataset.step;
    completedSteps = completedSteps.includes(step)
      ? completedSteps.filter((item) => item !== step)
      : [...completedSteps, step];
    updateProgress(completedSteps);
    try {
      localStorage.setItem(storageKey, JSON.stringify(completedSteps));
    } catch (error) {
      console.warn('Could not save learning progress.', error);
    }
  });
});

const tasks = document.querySelector('#tasks');
const minutes = document.querySelector('#minutes');
function updateEstimate() {
  const taskCount = Number(tasks.value);
  const minutesPerTask = Number(minutes.value);
  document.querySelector('#tasks-output').textContent = `${taskCount} ${taskCount === 1 ? 'time' : 'times'}`;
  document.querySelector('#minutes-output').textContent = `${minutesPerTask} min`;
  document.querySelector('#hours-result').textContent = ((taskCount * minutesPerTask) / 60).toFixed(1);
}
tasks.addEventListener('input', updateEstimate);
minutes.addEventListener('input', updateEstimate);

const menuToggle = document.querySelector('.menu-toggle');
const mainNav = document.querySelector('#main-nav');
menuToggle.addEventListener('click', () => {
  const open = menuToggle.getAttribute('aria-expanded') !== 'true';
  menuToggle.setAttribute('aria-expanded', String(open));
  menuToggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  mainNav.classList.toggle('is-open', open);
});
mainNav.querySelectorAll('a').forEach((link) => link.addEventListener('click', () => {
  menuToggle.setAttribute('aria-expanded', 'false');
  menuToggle.setAttribute('aria-label', 'Open menu');
  mainNav.classList.remove('is-open');
}));

document.querySelector('#year').textContent = new Date().getFullYear();

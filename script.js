'use strict';

const intro = document.querySelector('#intro');
const reveal = document.querySelector('#reveal');
const lesson = document.querySelector('#lesson');
const results = document.querySelector('#results');

const metricaId = 114755706;
const reachedGoals = new Set();
const analyticsConsent = document.querySelector('#analytics-consent');
let analyticsChoiceMade = false;
let analyticsAllowed = false;
analyticsConsent.hidden = !metricaId;

function recordGoal(goal) {
  if (reachedGoals.has(goal)) return;
  reachedGoals.add(goal);
  if (analyticsAllowed) window.ym(metricaId, 'reachGoal', goal);
}

function resolveAnalyticsConsent(allowed) {
  if (!metricaId || analyticsChoiceMade) return;

  analyticsChoiceMade = true;
  analyticsConsent.hidden = true;
  if (reveal.open) document.querySelector('#next').focus({ preventScroll: true });
  if (!allowed) return;

  window.ym = window.ym || function () {
    (window.ym.a = window.ym.a || []).push(arguments);
  };
  window.ym.l = Date.now();
  window.ym(metricaId, 'init', {
    defer: true,
    webvisor: false,
    clickmap: false,
    trackLinks: false,
    accurateTrackBounce: false,
    disableYtm: true,
    ecommerce: false,
    sendTitle: false,
  });

  analyticsAllowed = true;
  for (const goal of reachedGoals) window.ym(metricaId, 'reachGoal', goal);

  const tag = document.createElement('script');
  tag.async = true;
  tag.src = 'https://mc.yandex.ru/metrika/tag.js';
  document.head.append(tag);
}

document.querySelector('#analytics-allow').addEventListener('click', () => resolveAnalyticsConsent(true));
document.querySelector('#analytics-decline').addEventListener('click', () => resolveAnalyticsConsent(false));

// Дать две секунды на просмотр уже загруженного плаката.
const poster = intro.querySelector('img');
function scheduleReveal() {
  window.setTimeout(() => {
    if (!analyticsConsent.hidden) reveal.append(analyticsConsent);
    reveal.showModal();
    recordGoal('lesson_1');
  }, 2000);
}

if (poster.complete) {
  scheduleReveal();
} else {
  window.addEventListener('load', scheduleReveal, { once: true });
}

function showStage(previous, next) {
  previous.hidden = true;
  next.hidden = false;
  window.scrollTo(0, 0);
  next.querySelector('h1').focus({ preventScroll: true });
}

function startLesson() {
  reveal.close();
  showStage(intro, lesson);
}

document.querySelector('#next').addEventListener('click', () => {
  const sound = document.querySelector('#payment-sound');
  // Вызов должен происходить непосредственно в обработчике нажатия.
  sound.play().catch(() => {
    // Урок доступен и при заблокированном или недоступном аудио.
  });

  startLesson();

  const notice = document.querySelector('#payment-notice');
  notice.classList.add('is-visible');
  window.setTimeout(() => notice.classList.remove('is-visible'), 2150);
  recordGoal('lesson_2');
}, { once: true });
reveal.addEventListener('cancel', (event) => {
  event.preventDefault();
  startLesson();
});
document.querySelector('#finish').addEventListener('click', () => {
  recordGoal('completed');
  showStage(lesson, results);
});

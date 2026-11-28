'use strict';

const intro = document.querySelector('#intro');
const reveal = document.querySelector('#reveal');
const lesson = document.querySelector('#lesson');
const results = document.querySelector('#results');

// Дать две секунды на просмотр уже загруженного плаката.
const poster = intro.querySelector('img');
function scheduleReveal() {
  window.setTimeout(() => reveal.showModal(), 2000);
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
}, { once: true });
reveal.addEventListener('cancel', (event) => {
  event.preventDefault();
  startLesson();
});
document.querySelector('#finish').addEventListener('click', () => showStage(lesson, results));

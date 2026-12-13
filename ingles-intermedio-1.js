const exerciseAnswers = {
  practice: ['does', 'likes', 'works', 'spends', 'travel'],
  quiz: ['b', 'a', 'c', 'a', 'b']
};

Object.entries(exerciseAnswers).forEach(([exercise, answers]) => {
  const button = document.getElementById(exercise + '-check');
  if (!button) return;
  const result = document.getElementById(exercise + '-result');
  const fields = answers.map((_, index) => document.getElementById(exercise + '-' + (index + 1)));

  function clearFeedback(field) {
    const item = field.closest('li');
    item.querySelector('.english-answer-feedback')?.remove();
    delete item.dataset.answer;
    field.removeAttribute('aria-describedby');
  }

  fields.forEach(field => field.addEventListener('input', () => {
    clearFeedback(field);
    result.textContent = '';
  }));

  button.addEventListener('click', () => {
    let correct = 0;
    fields.forEach((field, index) => {
      clearFeedback(field);
      const value = field.value.trim().toLowerCase();
      const matches = value === answers[index];
      const item = field.closest('li');
      const feedback = document.createElement('span');
      feedback.className = 'english-answer-feedback';
      feedback.id = field.id + '-feedback';
      feedback.textContent = matches ? 'Correct.' : value ? 'Try again.' : 'Answer missing.';
      item.dataset.answer = matches ? 'correct' : 'incorrect';
      item.append(feedback);
      field.setAttribute('aria-describedby', feedback.id);
      if (matches) correct += 1;
    });
    result.textContent = `${correct} of ${answers.length} correct.`;
  });
  button.hidden = false;
});

document.querySelectorAll('.english-checklist input, #english-speaking').forEach(field => {
  const key = 'erhos-english-2a:' + field.id;
  const checkbox = field.type === 'checkbox';
  try {
    const saved = localStorage.getItem(key);
    if (checkbox) field.checked = saved === 'true';
    else field.value = saved ?? '';
  } catch {
    // Keep the lesson usable when storage is unavailable.
  }
  field.addEventListener(checkbox ? 'change' : 'input', () => {
    try {
      localStorage.setItem(key, checkbox ? field.checked : field.value);
    } catch {
      // The current response stays visible for this session.
    }
  });
});

const robotLevel = document.getElementById('robot-level');
const robotBonus = document.getElementById('robot-bonus');
const robotNext = document.getElementById('robot-next');
const robotOutput = document.getElementById('robot-output');
const robotShortcuts = document.querySelectorAll('[data-level]');

function showRobot() {
  const level = robotLevel.valueAsNumber;
  const bonus = robotBonus.valueAsNumber;
  const valid = robotLevel.value && robotBonus.value && robotLevel.validity.valid && robotBonus.validity.valid;
  robotNext.disabled = !valid || level === 100;
  robotShortcuts.forEach(button => button.setAttribute('aria-pressed', Number(button.dataset.level) === level));
  if (!valid) {
    robotOutput.textContent = 'Introduce niveles enteros del 1 al 100.';
    return;
  }

  const counts = { recompensa: 0, trampa: 0, normal: 0 };
  const points = { recompensa: 50, trampa: -20, normal: 10 };
  let score = 0;
  let type;
  let delta;
  for (let i = 1; i <= level; i += 1) {
    type = i % 5 === 0 ? 'recompensa' : i % 10 === 3 ? 'trampa' : 'normal';
    counts[type] += 1;
    delta = points[type] * (i >= bonus ? 2 : 1);
    score += delta;
  }
  const change = delta > 0 ? '+' + delta : delta;
  robotOutput.textContent = `Nivel ${level} · ${type} (${change}). Puntaje acumulado: ${score}. Recompensas: ${counts.recompensa}. Trampas: ${counts.trampa}. Caminos normales: ${counts.normal}.`;
}

robotLevel.addEventListener('input', showRobot);
robotBonus.addEventListener('input', showRobot);
robotNext.addEventListener('click', () => {
  robotLevel.stepUp();
  showRobot();
});
robotShortcuts.forEach(button => button.addEventListener('click', () => {
  robotLevel.value = button.dataset.level;
  showRobot();
}));
showRobot();

const fibOutput = document.getElementById('fib-output');
const fibNext = document.getElementById('fib-next');
let a = 1;
let b = 2;

function showFibonacci() {
  const c = a + b;
  fibNext.disabled = c > 10000;
  fibOutput.innerHTML = `<strong>a = ${a}</strong><span>+</span><strong>b = ${b}</strong><span>→</span><strong>c = ${c}</strong>`;
  fibOutput.append(c > 10000 ? ' El siguiente término supera 10 000.' : ' En el siguiente paso, a toma el valor de b y b toma el valor de c.');
}

fibNext.addEventListener('click', () => {
  [a, b] = [b, a + b];
  showFibonacci();
});
document.getElementById('fib-reset').addEventListener('click', () => {
  [a, b] = [1, 2];
  showFibonacci();
});
showFibonacci();

const vennOperation = document.getElementById('venn-operation');
const vennOutput = document.getElementById('venn-output');
const vennRegions = document.querySelectorAll('[data-region]');
const operations = {
  intersection: ['both'],
  union: ['a', 'both', 'b'],
  difference: ['a'],
  complement: ['outside']
};

function showVenn() {
  const included = operations[vennOperation.value];
  const values = [];
  vennRegions.forEach(region => {
    const selected = included.includes(region.dataset.region);
    region.classList.toggle('selected', selected);
    if (selected) values.push(region.textContent);
  });
  vennOutput.textContent = `Resultado = {${values.join(', ')}}`;
}

vennOperation.addEventListener('change', showVenn);
showVenn();

const classifierFilter = document.getElementById('classifier-filter');
const classifierRows = [...document.querySelectorAll('#classifier-table tbody tr')];
const classifierCount = document.getElementById('classifier-count');

function filterClassifier() {
  const result = classifierFilter.value;
  let visible = 0;
  classifierRows.forEach(row => {
    row.hidden = Boolean(result && row.cells[3].textContent.trim() !== result);
    if (!row.hidden) visible += 1;
  });
  classifierCount.textContent = `${visible} de ${classifierRows.length} imágenes`;
}

classifierFilter.addEventListener('change', filterClassifier);
filterClassifier();

const attempts = document.querySelectorAll('.practice-card textarea');
const completed = [...document.querySelectorAll('.practice-card input[type="checkbox"]')];
const progress = document.getElementById('study-progress');
const progressCount = document.getElementById('study-count');
const storagePrefix = 'erhos-cuaderno-ia-control-1:';

function restore(input) {
  try {
    return localStorage.getItem(storagePrefix + input.id);
  } catch {
    return null;
  }
}

function save(input, value) {
  try {
    localStorage.setItem(storagePrefix + input.id, value);
  } catch {
    document.querySelector('[data-progress] label').textContent = 'Progreso en esta sesión';
  }
}

function showProgress() {
  const count = completed.filter(input => input.checked).length;
  progress.value = count;
  progressCount.textContent = `${count} de ${progress.max} conceptos`;
}

attempts.forEach(input => {
  input.value = restore(input) ?? '';
  input.addEventListener('input', () => save(input, input.value));
});
completed.forEach(input => {
  input.checked = restore(input) === 'true';
  input.addEventListener('change', () => {
    save(input, input.checked);
    showProgress();
  });
});
showProgress();
document.querySelectorAll('[data-enhancement], [data-progress]').forEach(element => { element.hidden = false; });

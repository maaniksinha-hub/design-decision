const screen = document.querySelector('#screen');
const dialog = document.querySelector('#dialog');
const dialogContent = document.querySelector('#dialog-content');
const progressKey = 'quorum.academy.v1';
const soundKey = 'quorum.sound.v1';

let storageWorks = true;
let soundOn = read(soundKey, false) === true;
let progress = read(progressKey, {});
let role = roles[0];
let run = null;
let view = 'title';
let selected = null;
let restartAfterClose = false;

function read(key, fallback) {
  try {
    return JSON.parse(localStorage.getItem(key)) ?? fallback;
  } catch {
    storageWorks = false;
    return fallback;
  }
}

function save(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    storageWorks = false;
  }
}

const button = (label, action, kind = 'quiet', attrs = '') =>
  '<button class="button ' + kind + '" data-action="' + action + '" ' + attrs + '>' + label + '</button>';

function updateSound() {
  gameAudio.enable(soundOn);
  const toggle = dialogContent.querySelector('[data-action="sound"]');
  if (!toggle) return;
  toggle.setAttribute('aria-pressed', String(soundOn));
  toggle.querySelector('.menu-value').textContent = soundOn ? 'On' : 'Off';
}

function begin() {
  selected = null;
  run = {
    phase: role.prep ? 'prep' : 'choice',
    index: 0, prep: [], flags: [], history: [],
    scores: [...role.initial], capacity: role.capacity ?? null
  };
  gameAudio.play('open');
  show('run');
}

function show(next, focus = true) {
  view = next;
  const casesButton = document.querySelector('.top [data-action="roles"]');
  if (next === 'roles') casesButton.setAttribute('aria-current', 'page');
  else casesButton.removeAttribute('aria-current');
  gameAudio.setScene(next);
  if (next === 'run') {
    progress[role.id] = run;
    save(progressKey, progress);
    screen.innerHTML = run.phase === 'prep' ? prepScreen()
      : run.phase === 'result' ? resultScreen() : meetingScreen();
  } else if (next === 'roles') {
    screen.innerHTML = roleScreen();
  } else if (next === 'brief') {
    screen.innerHTML = `<section class="stage prep-stage">${caseLabel()}<h1>${role.case}.</h1>
      <p class="lede">${role.brief}</p><div class="briefing"><h2>Your goal</h2><p>${role.mandate}</p>
      <h2>${role.mode}</h2><p>${role.rule}</p></div>
      <div class="stage-actions">${button(role.prep ? 'Get ready →' : 'Start the case →', 'begin', 'primary')}${button('Back to roles', 'roles')}</div></section>`;
  } else {
    screen.replaceChildren(document.querySelector('#title-template').content.cloneNode(true));
  }
  updateSound();
  if (!focus) return;
  const heading = screen.querySelector('h1');
  heading.tabIndex = -1;
  heading.focus({ preventScroll: true });
  scrollTo(0, 0);
}

function roleScreen() {
  const cards = roles.map((item, index) => {
    const saved = progress[item.id];
    const status = saved ? (saved.phase === 'result' ? 'See results' : 'Resume case') : 'Play case';
    return `<button class="file-card role-card" data-action="role" data-id="${item.id}">
      <span class="role-index" aria-hidden="true">${String(index + 1).padStart(2, '0')}</span>
      <span class="role-body"><span class="role-level">${item.difficulty}</span><strong>${item.name}</strong>
        <span class="case-label">${item.case}</span><span class="role-brief">${item.brief}</span>
        <span class="role-cta">${status}</span></span>
      <span class="role-chevron" aria-hidden="true">›</span>
    </button>`;
  }).join('');
  return `<section class="stage prep-stage">
    <div class="eyebrow"><span class="signal"></span> FOUR CASES</div>
    <h1>Choose your role.</h1><p class="lede">Pick the role you have now or one you’d like to try. Each role has a different problem to solve.</p>
    <div class="file-grid role-grid">${cards}</div>
  </section>`;
}

function caseLabel() {
  return `<div class="eyebrow"><span class="signal"></span> ${role.name} · ${role.difficulty} · ${role.case}</div>`;
}

function prepScreen() {
  const prep = role.prep;
  const ready = run.prep.length === prep.choose;
  const cards = prep.items.map(([id, label, description]) => {
    const held = run.prep.includes(id);
    return `<button class="file-card" data-action="prep" data-id="${id}" aria-pressed="${held}" ${ready && !held ? 'disabled' : ''}>
      <span class="file-top"><span>${role.mode}</span><span class="tick" aria-hidden="true">${held ? '✓' : '+'}</span></span>
      <strong>${label}</strong><span>${description}</span>
    </button>`;
  }).join('');
  return `<section class="stage prep-stage">
    ${caseLabel()}<h1>${prep.heading}</h1><p class="lede">${role.mandate}</p>
    <div class="prep-heading"><h2>${role.mode}</h2><span>${run.prep.length} / ${prep.choose} selected</span></div>
    <p class="micro prep-rule">${role.rule}</p>
    <div class="file-grid prep-grid">${cards}</div>
    <div class="stage-actions">${button('Start the case →', 'enter', 'primary', ready ? '' : 'disabled')}</div>
  </section>`;
}

function ledger(entry) {
  const rows = measures.map((measure, index) => {
    const score = run.scores[index];
    const goal = role.thresholds[index];
    const delta = entry?.delta[index] ?? 0;
    return `<div class="person ${measure.color} ${delta ? 'score-changed' : ''}">
      <div class="measure-head"><strong>${measure.name}</strong><span>${score} <small>/ ${goal} goal</small></span></div>
      <div class="meter" role="meter" aria-label="${measure.name}" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${score}" aria-valuetext="${score}. Goal ${goal}"><i style="--fill:${score}%;--from:${score - delta}%"></i><b style="--threshold:${goal}%"></b></div>
      <div class="stance"><span class="measure-note">${measure.label}</span>${delta ? `<span class="score-delta ${delta > 0 ? 'up' : 'down'}">${delta > 0 ? '+' : ''}${delta}</span>` : ''}</div>
    </div>`;
  }).join('');
  return `<aside class="rail" aria-label="Your scores">
    <div class="rail-heading"><h2>Your scores</h2>${role.prep ? button('Notes', 'folder', 'quiet', 'aria-label="Open your notes"') : ''}</div>
    ${rows}
    ${run.capacity === null ? '' : `<div class="capacity"><strong>Time points left</strong><span>${run.capacity} / ${role.capacity}</span></div>`}
  </aside>`;
}

function teaching(scene) {
  const item = lessons[scene.pair];
  return `<div class="teaching">
    <div><h3>${item.g}</h3><p>${item.design}</p></div>
    <div><h3>${item.law}</h3><p>${item.power}</p></div>
    <div class="together"><h3>How the ideas work together</h3><p>${scene.combined}</p></div>
  </div><p class="transfer"><strong>Try at work</strong> ${scene.transfer}</p>`;
}

function choiceList(scene) {
  const choices = scene.options.map((option, index) => {
    const [say, , , , evidence, , cost = 0] = option;
    const prepared = role.prep?.items.find(item => item[0] === evidence && run.prep.includes(evidence));
    const affordable = run.capacity === null || cost <= run.capacity;
    const details = [prepared ? 'Your notes help · ' + prepared[1] : '', run.capacity === null ? '' :
      (cost + (cost === 1 ? ' time point' : ' time points') + (affordable ? '' : ' · not enough time'))].filter(Boolean);
    return `<button class="choice" data-action="choose" data-id="${index}" aria-pressed="${selected === index}" ${affordable ? '' : 'disabled'}>
      <span class="option-key" aria-hidden="true">${index + 1}</span><span class="option-copy"><strong>${say}</strong>
      ${details.length ? `<small class="proof">${details.join(' · ')}</small>` : ''}</span><span class="radio" aria-hidden="true"></span>
    </button>`;
  }).join('');
  return `<div class="options" role="group" aria-label="Pick an answer">${choices}</div>`;
}

function meetingScreen() {
  const scene = role.scenes[run.index];
  const entry = run.phase === 'feedback' ? run.history.at(-1) : null;
  const callback = Object.entries(scene.callback ?? {}).find(([flag]) => run.flags.includes(flag))?.[1];
  const chosen = entry ? scene.options[entry.option] : null;
  const answer = entry
    ? `<div class="response"><div class="eyebrow"><span class="lock-mark" aria-hidden="true">✓</span> CHOICE MADE</div><p class="spoken">${chosen[0]}</p><h2>What happened</h2><p>${chosen[1]}</p>
        ${entry.supported ? '<p class="proof">✓ Your notes helped.</p>' : ''}
        ${entry.carried ? `<p class="memory">An earlier choice helped. ${entry.carried}</p>` : ''}
        ${teaching(scene)}</div>`
    : choiceList(scene);
  const prompt = entry ? '' : `<p class="context">${scene.context}</p>${callback ? `<p class="memory">${callback}</p>` : ''}
        ${scene.hint ? `<p class="coach"><strong>Hint</strong> ${scene.hint}</p>` : ''}
        ${role.id === 'designer' && run.index === 0 ? button('Try the two sketches', 'prototype', 'quiet artifact-button') : ''}
        <p class="case-objective"><strong>Goal</strong> ${role.mandate}</p>`;
  const action = entry ? button(run.index === role.scenes.length - 1 ? 'See results →' : 'Next choice →', 'advance', 'primary')
    : button('Lock in answer →', 'commit', 'primary', selected === null ? 'disabled' : '');
  return `<section class="stage meeting-stage">
    <div class="actbar">${caseLabel()}
      <div class="step-status"><span class="count">CHOICE ${run.index + 1} OF ${role.scenes.length}</span>
      <span class="step-track" aria-hidden="true">${role.scenes.map((_, index) => {
        const status = index < run.history.length ? 'done' : index === run.index ? 'current' : '';
        return `<i class="${status}"></i>`;
      }).join('')}</span></div></div>
    <div class="meeting-grid"><div class="prompt"><div class="eyebrow">${scene.actor}</div>
      <h1>${entry ? scene.title + '.' : scene.line}</h1>${prompt}</div>${ledger(entry)}
      <div class="turn-answer">${answer}</div><div class="turn-actions">${action}</div></div>
  </section>`;
}

function netChanges(delta) {
  return measures.map((measure, index) => `${measure.name} ${delta[index] >= 0 ? '+' : ''}${delta[index]}`).join(' · ');
}

function resultScreen() {
  const outcome = outcomeFor(role, run);
  const debriefEntries = run.history.map((entry, index) => {
    const scene = role.scenes[index];
    const chosen = scene.options[entry.option];
    const earlier = run.history.slice(0, index);
    const preceding = {
      index, prep: run.prep,
      scores: earlier.at(-1)?.scores ?? initialScores(),
      capacity: role.capacity === undefined ? null : role.capacity - earlier.reduce((total, prior) => total + prior.cost, 0),
      flags: earlier.map((prior, priorIndex) => role.scenes[priorIndex].options[prior.option][3]).filter(Boolean)
    };
    const comparisons = scene.options.map((option, slot) => {
      if (slot === entry.option) return '';
      if (preceding.capacity !== null && (option[6] ?? 0) > preceding.capacity) {
        return `<div><strong>${option[0]}</strong><p>You didn’t have enough time points for this choice.</p></div>`;
      }
      const alternate = resolveChoice(role, preceding, slot);
      return `<div><strong>${option[0]}</strong><p>${option[1]}</p><p class="scoreline">${netChanges(alternate.delta)}</p></div>`;
    }).join('');
    return `<details><summary><span>${String(index + 1).padStart(2, '0')} · ${scene.title}</span></summary>
      <div class="record"><p><strong>Your choice</strong> ${chosen[0]}</p><p>${chosen[1]}</p>
      <p class="scoreline">${netChanges(entry.delta)}</p>${entry.carried ? `<p class="memory">${entry.carried}</p>` : ''}
      ${teaching(scene)}<h3 class="comparisons-heading">What the other choices would change</h3><div class="comparisons">${comparisons}</div></div></details>`;
  }).join('');
  return `<section class="stage result-stage ending-${outcome.level}">
    ${caseLabel()}<h1>${outcome.title}</h1><p class="lede">${outcome.text}</p>
    <div class="vote-grid">${measures.map((measure, index) => {
      const met = run.scores[index] >= role.thresholds[index];
      return `<div class="vote ${met ? 'met' : ''}"><span class="${met ? 'up' : 'down'}">${met ? '✓ Goal met' : '— Below goal'}</span>
        <strong>${measure.name}</strong><small>${run.scores[index]} / ${role.thresholds[index]} goal</small></div>`;
    }).join('')}</div>
    <div class="debrief"><h2>Review your choices</h2>${debriefEntries}</div>
    <div class="stage-actions">${button('Pick another role →', 'roles', 'primary')}${button('Play again', 'replay')}${button('About the books', 'sources')}</div>
  </section>`;
}

function initialScores() {
  const bonus = role.prep?.items.find(item => item[3] && run.prep.includes(item[0]))?.[3] ?? [0, 0, 0];
  return role.initial.map((score, index) => score + bonus[index]);
}

function setChoice(index) {
  if (view !== 'run' || run.phase !== 'choice') return;
  const choice = screen.querySelector(`.choice[data-id="${index}"]`);
  if (!choice || choice.disabled) return;
  selected = index;
  gameAudio.play('pick');
  for (const item of screen.querySelectorAll('.choice')) {
    item.setAttribute('aria-pressed', String(Number(item.dataset.id) === index));
  }
  screen.querySelector('[data-action="commit"]').disabled = false;
  choice.focus({ preventScroll: true });
}

function nextDecision() {
  if (run.index + 1 === role.scenes.length) {
    run.phase = 'result';
    gameAudio.play(outcomeFor(role, run).level);
  } else {
    run.index++;
    run.phase = 'choice';
    if (role.capacity === undefined) gameAudio.play('next');
  }
  show('run');
}

function commit() {
  if (view !== 'run' || run.phase !== 'choice' || selected === null) return;
  const entry = resolveChoice(role, run, selected);
  if (run.capacity !== null && entry.cost > run.capacity) return;
  run.scores = entry.scores;
  if (run.capacity !== null) run.capacity -= entry.cost;
  const flag = role.scenes[run.index].options[selected][3];
  if (flag) run.flags.push(flag);
  run.history.push(entry);
  selected = null;
  if (role.capacity === undefined || run.index + 1 < role.scenes.length) {
    gameAudio.play(entry.supported ? 'help' : 'lock');
  }
  if (role.capacity !== undefined) nextDecision();
  else {
    run.phase = 'feedback';
    show('run');
  }
}

function openDialog(title, content) {
  gameAudio.play('next');
  dialogContent.innerHTML = `<div class="dialog-head"><h2 id="dialog-title">${title}</h2><button data-action="close" class="close" aria-label="Close">×</button></div>${content}`;
  if (!dialog.open) dialog.showModal();
  else dialogContent.querySelector('.close').focus();
}

function showMenu() {
  const installRow = appInstall.installed ? '' :
    '<button class="menu-row" data-action="install"><span>Add to Home Screen</span><span class="menu-value" aria-hidden="true">›</span></button>';
  openDialog('Quorum', `<div class="menu-list">
    <button class="menu-row" data-action="sound"><span>Sound</span><span class="menu-value" aria-hidden="true"></span></button>
    <button class="menu-row" data-action="help"><span>How to play</span><span class="menu-value" aria-hidden="true">›</span></button>
    <button class="menu-row" data-action="sources"><span>About the books</span><span class="menu-value" aria-hidden="true">›</span></button>
    ${installRow}
  </div>${appInstall.offlineReady ? '<p class="offline-note">Ready to play offline on this device.</p>' : ''}`);
  updateSound();
}

async function showInstall() {
  if (await appInstall.prompt()) return;
  if (!dialog.open) return;
  openDialog('Add to Home Screen', '<p>On iPhone or iPad, open Quorum in Safari. Tap <strong>Share</strong>, then <strong>Add to Home Screen</strong>. If you see <strong>Open as Web App</strong>, turn it on.</p><p>On Android, open your browser menu and choose <strong>Install app</strong> or <strong>Add to Home screen</strong>.</p><p>Open the game once while online to get it ready for offline play.</p>');
}

const prototype = `<p>Change a setting in each sketch. Can you find where to save it?</p>
  <div class="prototype-grid">${['Save in the menu', 'Save on screen'].map((label, index) => `<section class="prototype" aria-label="${label}">
    <h3>${label}</h3><div class="prototype-title"><strong>Settings</strong>${index === 0 ? '<button class="prototype-menu" data-action="mock-menu" aria-label="Open the settings menu" aria-expanded="false">···</button>' : ''}</div>
    <label><input type="checkbox"> Weekly summary</label>
    <p class="prototype-status" role="status">No saved changes</p>
    <button class="button ${index ? 'primary' : 'quiet'}" data-action="mock-save" ${index ? '' : 'hidden'}>Save changes</button></section>`).join('')}</div>`;

const sourceNote = `<div class="folder-item"><strong>Articulating Design Decisions</strong><p>Tom Greever, second edition. The preview has the preface, part of Chapter 1, and the chapter list. Later lessons use ideas from the chapter titles.</p></div>
  <div class="folder-item"><strong>The 48 Laws of Power</strong><p>Robert Greene. Each lesson names the law it uses. The game puts those ideas into new work situations so you can see what they help and what they might cost.</p></div>`;

document.addEventListener('click', event => {
  const control = event.target.closest('[data-action]');
  if (!control || control.disabled) return;
  const { action, id } = control.dataset;
  switch (action) {
    case 'menu': showMenu(); break;
    case 'install': showInstall(); break;
    case 'home': gameAudio.play('next'); show('title'); break;
    case 'roles': gameAudio.play('open'); show('roles'); break;
    case 'role':
      gameAudio.play('next');
      role = roles.find(item => item.id === id);
      run = progress[id];
      selected = null;
      if (run) show('run');
      else show('brief');
      break;
    case 'begin': begin(); break;
    case 'replay':
      openDialog('Play again?', '<p>Starting over replaces your saved choices for this case.</p>' + button('Start over', 'restart', 'primary'));
      break;
    case 'restart': restartAfterClose = true; dialog.close(); break;
    case 'close': dialog.close(); break;
    case 'sound':
      soundOn = !soundOn;
      save(soundKey, soundOn);
      updateSound();
      gameAudio.play('pick');
      break;
    case 'sources': openDialog('About the books', sourceNote); break;
    case 'help':
      openDialog('How to play', '<p>Pick a design role. Read the goal, pick an answer, and lock it in. Each choice changes how much you help users, how much people trust you, and how ready the team is to build.</p><p>At the end, see what your other choices would have done and find an idea to try at work.</p><p class="key-help"><kbd>1</kbd>–<kbd>3</kbd> picks an answer. <kbd>Enter</kbd> locks it in or moves on.</p><p>' + (storageWorks ? 'Your progress saves on this device for each role.' : 'This browser couldn’t save your progress.') + '</p>');
      break;
    case 'prototype': openDialog('Compare the two sketches', prototype); break;
    case 'mock-menu': {
      const saveButton = control.closest('.prototype').querySelector('[data-action="mock-save"]');
      saveButton.hidden = !saveButton.hidden;
      control.setAttribute('aria-expanded', String(!saveButton.hidden));
      break;
    }
    case 'mock-save':
      gameAudio.play('help');
      control.closest('.prototype').querySelector('.prototype-status').textContent = 'Changes saved';
      break;
    case 'folder':
      openDialog('Your notes', role.prep.items.filter(item => run.prep.includes(item[0])).map(item =>
        `<div class="folder-item"><strong>${item[1]}</strong><p>${item[2]}</p></div>`).join(''));
      break;
    case 'prep':
      if (run.prep.includes(id)) run.prep = run.prep.filter(item => item !== id);
      else if (run.prep.length < role.prep.choose) run.prep.push(id);
      gameAudio.play('pick');
      show('run', false);
      screen.querySelector(`[data-id="${id}"]`).focus();
      break;
    case 'enter':
      if (run.prep.length !== role.prep.choose) break;
      gameAudio.play('open');
      run.scores = initialScores();
      run.phase = 'choice';
      show('run');
      break;
    case 'choose': setChoice(Number(id)); break;
    case 'commit': commit(); break;
    case 'advance':
      if (run.phase === 'feedback') nextDecision();
      break;
  }
});

dialog.addEventListener('change', event => {
  const mock = event.target.closest('.prototype');
  if (mock) mock.querySelector('.prototype-status').textContent = 'Unsaved changes';
});

dialog.addEventListener('close', () => {
  if (!restartAfterClose) return;
  restartAfterClose = false;
  show('brief');
});

document.addEventListener('keydown', event => {
  if (event.repeat || event.altKey || event.ctrlKey || event.metaKey || dialog.open || view !== 'run') return;
  if (run.phase === 'choice' && /^[1-3]$/.test(event.key)) {
    event.preventDefault();
    setChoice(Number(event.key) - 1);
    return;
  }
  const active = document.activeElement;
  if (event.key !== 'Enter' || (!screen.contains(active) && active !== document.body)) return;
  if (run.phase === 'choice' && selected !== null && (!active.matches('button') || active.matches('.choice, [data-action="commit"]'))) {
    event.preventDefault();
    commit();
    return;
  }
  if (run.phase === 'feedback' && !active.matches('button')) {
    event.preventDefault();
    nextDecision();
  }
});

show('title', false);

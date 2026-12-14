'use strict';

// The URL is the gallery state. Keep existing #demo1 and #demo2 bookmarks
// working and allow a link to a particular card within any collection.
const cards = {
  demo1: [
    ['monolith-relay', 'Monolith Relay', 'Chrome blades orbit a luminous glass core.'],
    ['gyro-bloom', 'Gyro Bloom', 'A mechanical lotus opens around a sapphire crystal.'],
    ['astra-axis', 'Astra Axis', 'Nested metal rings turn around a gyroscope.'],
    ['tesseract-forge-blue', 'Tesseract Forge', 'Machined cube frames rotate around a faceted core.'],
    ['helix-drive', 'Helix Drive', 'Twin helical blades spin inside a braced housing.']
  ],
  demo2: [
    ['meridian-drift', 'Meridian Drift', 'Two airships pass above distant mountain ridges.'],
    ['bathyal-echo', 'Bathyal Echo', 'A research submersible explores an ocean trench.'],
    ['copper-transit', 'Copper Transit', 'A streamlined locomotive crosses a canyon.'],
    ['aster-archive', 'Aster Archive', 'An orbital observatory passes a ringed planet.'],
    ['tidal-courier', 'Tidal Courier', 'A sailing vessel passes a lighthouse on a rocky coast.']
  ],
  demo3: [
    ['01-mercury-typography', 'Mercury Typography', 'Use the pencil to edit MTSK. Drag through the letters or double-tap to scatter the word.'],
    ['02-liquid-memory', 'Liquid Memory', 'Drag to split or join drops. Hold to move a whole drop. Pinch or scroll to resize.'],
    ['03-living-mirror', 'Living Mirror', 'Tap or click for a ripple. Hold to raise the metal.'],
    ['04-ferrofluid', 'Ferrofluid', 'Move to guide the peaks. Hold to raise them. Pinch or scroll to change their spacing.'],
    ['05-mercury-rain', 'Mercury Rain', 'Drag a drop through the rain. Keep collecting until it gets too heavy and falls.']
  ]
};

const $ = selector => document.querySelector(selector);
const stage = $('#stage');
const list = $('.strip-cards');
const groups = new Map();
const two = n => String(n).padStart(2, '0');
let active, selected, frame, finish = 0;
let paused = matchMedia('(prefers-reduced-motion: reduce)').matches;

for (const link of document.querySelectorAll('.collections > a')) {
  const id = link.hash.slice(1);
  const label = link.querySelector('.meta').textContent;
  const title = link.querySelector('h3').textContent;
  groups.set(id, {label, title, path: link.dataset.path, items: cards[id]});
  const tab = document.createElement('a');
  tab.href = link.hash;
  tab.textContent = label;
  $('nav').append(tab);
}
const count = [...groups.values()].reduce((sum, group) => sum + group.items.length, 0);
$('#total').textContent = groups.size + ' demos  /  ' + count + ' cards';

function announcePause() {
  const toggle = $('#toggle');
  toggle.title = paused ? 'Resume' : 'Pause';
  toggle.setAttribute('aria-label', toggle.title);
  toggle.querySelector('use').setAttribute('href', paused ? '#resume' : '#pause');
}
function send(action) {
  frame?.contentWindow?.postMessage({channel:'dimensional', action, paused, finish}, '*');
}
window.addEventListener('message', event => {
  if (!frame || event.source !== frame.contentWindow || event.data?.channel !== 'card') return;
  const data = event.data;
  if ([0,1,2].includes(data.finish)) finish = data.finish;
  if (typeof data.paused === 'boolean') {
    paused = data.paused;
    announcePause();
  }
});

function buildList(group) {
  list.replaceChildren();
  group.items.forEach(([slug, name], i) => {
    const chip = document.createElement('a');
    chip.className = 'chip';
    chip.href = '#' + active + '/' + slug;
    const art = new Image();
    art.src = 'covers/' + slug + '.webp';
    art.alt = '';
    art.width = 600;
    art.height = active === 'demo3' ? 171 : 154;
    const label = document.createElement('span');
    const order = document.createElement('b');
    order.textContent = two(i+1);
    label.append(order, name);
    chip.append(art, label);
    list.append(chip);
  });
}

function route() {
  const [id, slug] = location.hash.slice(1).split('/');
  const group = groups.get(id);
  const move = active !== undefined && active !== id;
  for (const tab of $('nav').children) {
    if (tab.hash === (group ? '#' + id : '#home')) tab.setAttribute('aria-current','page');
    else tab.removeAttribute('aria-current');
  }
  $('#landing').hidden = !!group;
  $('#viewer').hidden = !group;
  if (!group) {
    stage.replaceChildren();
    frame = null;
    active = 'home';
    document.title = 'Dimensional Cards · MTSK Studio';
  } else {
    if (id !== active) {
      active = id;
      $('#viewer').dataset.group = active;
      $('#number').textContent = group.label;
      $('#collection').textContent = group.title;
      buildList(group);
    }
    selected = Math.max(0, group.items.findIndex(item => item[0] === slug));
    const [file, title, hint] = group.items[selected];
    const src = group.path + '/' + file + '.html';
    document.title = title + ' · ' + group.label + ' · Dimensional Cards';
    $('#ordinal').textContent = two(selected+1) + ' / ' + two(group.items.length);
    $('#title').textContent = title;
    $('#hint').textContent = hint;
    $('#save').href = $('#standalone').href = src;
    $('#save').download = file + '.html';
    [...list.children].forEach((a, i) => {
      if (i === selected) a.setAttribute('aria-current', 'true');
      else a.removeAttribute('aria-current');
    });
    if (frame?.getAttribute('src') !== src) {
      frame = document.createElement('iframe');
      frame.title = title;
      frame.src = src;
      frame.addEventListener('load', () => send('sync'));
      // One document owns the live GPU context. All other cards are stills.
      stage.replaceChildren(frame);
    }
    announcePause();
  }
  if (move) {
    window.scrollTo(0,0);
    if (group) $('.heading h1').focus({preventScroll:true});
  } else if (group && stage.getBoundingClientRect().top < 0) {
    stage.scrollIntoView({block:'start'});
  }
}

$('#toggle').onclick = () => {
  paused = !paused;
  announcePause();
  send('sync');
};
$('#restart').onclick = () => send('restart');
$('#expand').hidden = !document.fullscreenEnabled;
$('#expand').onclick = () => stage.requestFullscreen().catch(() => $('#standalone').click());
document.addEventListener('keydown', e => {
  if (!frame || e.metaKey || e.ctrlKey || e.altKey) return;
  if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
    e.preventDefault();
    const next = (selected + (e.key === 'ArrowRight' ? 1 : -1) + list.children.length) % list.children.length;
    list.children[next].focus({preventScroll:true});
    list.children[next].click();
  }
});
window.addEventListener('hashchange', route);
route();

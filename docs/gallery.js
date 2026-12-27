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
    ['01-mercury-typography', 'Mercury Typography', 'Hover or drag through the metal. Double-click or double-tap to scatter it.'],
    ['02-liquid-memory', 'Liquid Memory', 'Drag to split or join drops. Hold to move a whole drop. Pinch or scroll to resize.'],
    ['03-living-mirror', 'Living Mirror', 'Tap or click for a ripple. Hold to raise the metal.'],
    ['04-ferrofluid', 'Ferrofluid', 'Move to guide the peaks. Hold to raise them. Pinch or scroll to change their spacing.'],
    ['05-mercury-rain', 'Mercury Rain', 'Drag a drop through the rain. Keep collecting until it gets too heavy and falls.']
  ],
  demo4: [
    ['01-kyoto-after-rain', 'Kyoto After Rain', 'Tap a lantern to switch it on or off. Brush the shop curtains and tap the wet stones to send out ripples.'],
    ['02-the-thousand-gates', 'The Thousand Gates', 'Scroll, pinch or drag vertically to travel through the gates. Hold still to bring on dusk. Swipe to scatter maple leaves.'],
    ['03-sakura-in-the-wind', 'Sakura in the Wind', 'Sweep through the branches to shake petals loose. Stir the fallen petals or tap the pond to call the koi.'],
    ['04-the-origami-sky', 'The Origami Sky', 'Drag the sun to change the light. Tap a crane to unfold it, then tap again to refold. Pinch or scroll to spread the layers.'],
    ['05-lanterns-of-the-floating-city', 'Lanterns of the Floating City', 'Tap the sky for fireworks or the water for a boat. Drag a lantern, or hold in the sky to grow and release one.']
  ],
  demo5: [
    ['01-event-horizon', 'Event Horizon', 'Drag to orbit the black hole. Press and hold to intensify its gravity.'],
    ['02-planetfall', 'Planetfall', 'Drag the planet to turn it. Hold the crust to break off a piece, then drag it into space.'],
    ['03-stellar-nursery', 'Stellar Nursery', 'Sweep through the dust. Hold to gather gas, then release to ignite a star.'],
    ['04-the-rift', 'The Rift', 'Pull the edges apart or draw a tear. Hold inside the opening to cross into the other universe.'],
    ['05-orbital-silence', 'Orbital Silence', 'Drag to orbit and tilt the rings. Catch a fragment and fling it, or zoom in to skim the ice.']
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

const word = $('#word'), editor = $('#editor'), snippet = $('#snippet');
const dialog = $('#embedDialog'), statusText = $('#feedback');
const segmenter = typeof Intl.Segmenter === 'function' ? new Intl.Segmenter(undefined,{granularity:'grapheme'}) : null;
let label = 'MTSK', logo = '', typingTimer, feedbackTimer, lastMessage = '', revision = 0;
const metals = ['silver','gold','copper','rose-gold'];
const escapeAttr = s => s.replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;').replaceAll('>','&gt;');
// Commit and digest are a pair. The public snippet never follows main or the gallery URL.
const mercuryURL = 'https://cdn.jsdelivr.net/gh/mtsk-studio/profile-cards@3175e7a3f4861b9123e96c7e9266cbe68e2b1e11/mercury.js';
const mercuryIntegrity = 'sha384-kweYMB/2RyGwp6033kw6XqMOCsQbjp4Ye0pYaJ9KVwACO/z8aYmQpd1oSiyyOFcE';
const shape = $('#shape'), sample = $('#sample');
// Suggestions work offline. Never request access to the visitor's font list.
const fontInput=$('#font'), familyList=$('#families'), fontToggle=$('#fontToggle');
const familyMenu=$('.family-menu');
const familyNames=[
  'Arial','Arial Black','Arial Narrow','Aptos','Avenir','Avenir Next','Baskerville','Bodoni MT',
  'Book Antiqua','Calibri','Cambria','Candara','Century Gothic','Charter','Comic Sans MS',
  'Consolas','Constantia','Corbel','Courier New','Didot','Franklin Gothic Medium','Garamond',
  'Georgia','Gill Sans','Helvetica','Helvetica Neue','Impact','Inter','Lucida Console',
  'Lucida Sans Unicode','Menlo','Monaco','Noto Sans','Noto Serif','Optima','Palatino',
  'Palatino Linotype','Roboto','Rockwell','Segoe UI','Tahoma','Times New Roman',
  'Trebuchet MS','Verdana','serif','sans-serif','monospace','system-ui','cursive','fantasy'
].sort((a,b)=>a.localeCompare(b,'en'));
let highlighted=-1, familyPress=null, lastFont;
// Check only the requested face. A missing family leaves different widths
// with two different fallback faces. No font enumeration or downloads.
function describeFont(font){
  if(font===lastFont)return;
  lastFont=font;
  const note=$('#fontNote');
  note.hidden=!font;
  if(!font)return;
  const context=document.createElement('canvas').getContext('2d');
  const measure=base=>{
    context.font='40px "'+font+'",'+base;
    return context.measureText('Wm.Qgi a8 01').width;
  };
  const missing=!['system-ui','sans-serif','serif','monospace','cursive','fantasy'].includes(font)&&
    measure('monospace')!==measure('serif');
  note.classList.toggle('unavailable',missing);
  note.textContent=missing?font+' is unavailable here. The preview uses a fallback. The embed keeps your choice.':
    'Selected font · '+font;
}
function setFamilyMenu(open){
  familyPress=null;
  familyMenu.hidden=!open;
  fontInput.setAttribute('aria-expanded',String(open));
  fontToggle.setAttribute('aria-expanded',String(open));
  fontToggle.setAttribute('aria-label',open?'Hide font families':'Show font families');
  fontInput.removeAttribute('aria-activedescendant');
  highlighted=-1;
}
function listFamilies(all=false){
  if(fontInput.disabled)return;
  const query=all?'':fontInput.value.trim().toLowerCase();
  const starts=[],contains=[];
  for(const family of familyNames){
    const key=family.toLowerCase();
    if(key.startsWith(query))starts.push(family);
    else if(key.includes(query))contains.push(family);
  }
  const choices=query?[...starts,...contains]:['',...starts];
  setFamilyMenu(true);
  familyList.replaceChildren(...choices.map((family,i)=>{
    const option=document.createElement('button');
    option.type='button';
    option.tabIndex=-1;
    option.setAttribute('role','option');
    option.setAttribute('aria-selected',String(family.toLowerCase()===fontInput.value.trim().toLowerCase()));
    option.id='family-'+i;
    option.dataset.value=family;
    option.style.fontFamily=family;
    option.textContent=family||'Automatic';
    return option;
  }));
  const message=$('#fontMessage');
  message.hidden=!!choices.length;
  message.textContent=choices.length?'':'No suggestions. Press Enter to use this installed family name.';
  familyList.scrollTop=0;
  if(all&&fontInput.value){
    const current=familyList.querySelector('[aria-selected=true]');
    if(current)familyList.scrollTop=current.offsetTop-familyList.firstElementChild.offsetTop-44;
  }
  $('.family-search').scrollIntoView({block:'nearest'});
}
function selectFamily(option){
  if(option)fontInput.value=option.dataset.value;
  setFamilyMenu(false);
  clearTimeout(refreshTimer);
  fontInput.dispatchEvent(new Event('change',{bubbles:true}));
}
fontInput.addEventListener('focus',()=>listFamilies(true));
fontInput.addEventListener('click',()=>{if(familyMenu.hidden)listFamilies(true);});
fontInput.addEventListener('input',event=>{if(!event.isComposing)listFamilies();});
fontInput.addEventListener('compositionend',()=>listFamilies());
fontToggle.onpointerdown=e=>e.preventDefault();
fontToggle.onclick=()=>{
  if(!familyMenu.hidden){setFamilyMenu(false);return;}
  fontInput.focus({preventScroll:true});
  if(familyMenu.hidden)listFamilies(true);
};
// Keep the row pressed at the start of a click, even if a wheel finishes
// scrolling before release. Never turn a swipe or cancelled press into a pick.
function pressFamily(e){
  const row=e.target.closest('[role=option]');
  if(!row||e.isPrimary===false||e.button!==0)return;
  familyPress={id:e.pointerId,x:e.clientX,y:e.clientY,row,scroll:familyList.scrollTop};
  if(e.pointerType==='mouse'||!e.pointerType)e.preventDefault();
  if(e.pointerId!=null)row.setPointerCapture?.(e.pointerId);
}
familyList.onpointerdown=pressFamily;
familyList.onpointermove=e=>{
  const press=familyPress;
  if(press?.id===e.pointerId&&Math.hypot(e.clientX-press.x,e.clientY-press.y)>10)press.cancelled=true;
};
familyList.onpointercancel=()=>{familyPress=null;};
function releaseFamily(e){
  const press=familyPress;
  if(!press||press.id!==e.pointerId)return;
  press.cancelled||=Math.hypot(e.clientX-press.x,e.clientY-press.y)>10||
    (e.pointerType==='touch'&&Math.abs(press.scroll-familyList.scrollTop)>6);
  // Some touch hosts omit the compatibility click after scrolling.
  requestAnimationFrame(()=>{
    if(press===familyPress&&!press.cancelled)selectFamily(press.row);
  });
}
familyList.onpointerup=releaseFamily;
// Touch-enabled Firefox can deliver mouse input with no pointer events.
familyList.onmousedown=e=>{
  if(familyPress?.id==null)pressFamily(e);
  else e.preventDefault();
};
familyList.onmouseup=releaseFamily;
familyList.onclick=e=>{
  const row=e.target.closest('[role=option]');
  if(row&&!familyMenu.hidden&&!familyPress?.cancelled)selectFamily(familyPress?.row||row);
};
fontInput.addEventListener('keydown',event=>{
  if(event.isComposing)return;
  const key=event.key;
  if(key==='ArrowDown'||key==='ArrowUp'){
    event.preventDefault();
    if(familyMenu.hidden)listFamilies(true);
    const items=familyList.children;
    if(!items.length)return;
    for(const el of items)el.setAttribute('aria-selected','false');
    highlighted=key==='ArrowDown'?(highlighted+1)%items.length:highlighted<=0?items.length-1:highlighted-1;
    items[highlighted].setAttribute('aria-selected','true');
    fontInput.setAttribute('aria-activedescendant',items[highlighted].id);
    items[highlighted].scrollIntoView({block:'nearest'});
  }else if(key==='Enter'){
    event.preventDefault();
    selectFamily(familyList.children[highlighted]);
  }else if(key==='Escape'&&!familyMenu.hidden){
    event.preventDefault();
    event.stopPropagation();
    setFamilyMenu(false);
  }else if(key==='Tab')setFamilyMenu(false);
});
dialog.addEventListener('click',event=>{
  if(!familyMenu.hidden&&!event.target.closest('.family-search'))setFamilyMenu(false);
},true);
const widthLimit = $('#maxWidth'), position = $('#position');
function maxWidth() {
  return Math.min(9999,Math.max(0,Math.round(widthLimit.valueAsNumber || 0)));
}
widthLimit.oninput = () => updateEmbed(true);
widthLimit.onchange = () => { widthLimit.value = maxWidth() || ''; };
const meters = [
  ['radius','Radius (px)',1,2000,1,0],
  ['strength','Push strength',0,20,.1,1],
  ['scatter-strength','Scatter strength',.1,5,.1,1],
  ['scatter-start','Starting scatter',.1,1,.05,1],
  ['scatter-steps','Scatter steps',1,12,1,5],
  ['scatter-reset','Scatter reset (ms)',300,5000,50,1800],
  ['link-delay','Link delay (ms)',0,1500,50,350],
  ['recovery','Recovery (s)',.4,12,.01,2.26],
  ['speed','Speed',.1,4,.1,1]
];
const controls = ['color','background','font','weight','spacing','interactive','droplets','switch','scroll',
  'intro','quality','reflection','href',...meters.map(m=>m[0])];
for (const [key,title,min,max,step,initial] of meters) {
  const row = document.createElement('div');
  row.className = 'meter';
  const label = document.createElement('label');
  label.textContent = title;
  label.htmlFor = key;
  const slider = document.createElement('input'), number = document.createElement('input');
  number.type='number'; slider.type='range';
  number.id=key; slider.id=key+'Range';
  slider.setAttribute('aria-label',title);
  for (const el of [slider,number]) {
    el.min=min; el.max=max; el.step=step;
  }
  if (initial) number.defaultValue=initial;
  number.placeholder='Auto';
  // Give the first 100 px of reach room on a short slider. The number field
  // still accepts every pixel all the way to 2000.
  const radial=key==='radius';
  if(radial){slider.min=0; slider.max=1000;}
  slider.defaultValue=initial||0;
  const syncSlider=()=>{
    slider.value=radial ? Math.round(Math.sqrt(Math.max(0,number.value)/max)*1000) : number.value||initial;
    if(radial)slider.setAttribute('aria-valuetext',number.value?number.value+' px':'Automatic');
  };
  slider.oninput=()=>{
    number.value=radial ? (slider.valueAsNumber?Math.max(1,Math.round(max*(slider.value/1000)**2)):'') : slider.value;
    if(radial)slider.setAttribute('aria-valuetext',number.value?number.value+' px':'Automatic');
  };
  number.oninput=syncSlider;
  number.onchange=()=>{
    if(number.value)number.value=radial?Math.max(min,Math.min(max,Math.round(number.value))):slider.value;
    else if(initial)number.value=initial;
    syncSlider();
  };
  syncSlider();
  row.append(label,slider,number);
  $('#physics').append(row);
}
$('#presets').onclick=event=>{
  const preset=event.target.dataset.motion;
  if(!preset)return;
  $('#interactive').checked=true;
  // Presets only own the four controls in the motion table.
  const settings={
    default:{radius:'',strength:1,'scatter-strength':1,recovery:2.26},
    wide:{radius:90,strength:4,'scatter-strength':1,recovery:2.26},
    burst:{radius:140,strength:7,'scatter-strength':2,recovery:3}
  }[preset];
  for(const [key,value] of Object.entries(settings)){
    const input=$('#'+key);
    input.value=value;
    input.oninput();
  }
  if(!$('#scatter').disabled)$('#scatter').value=preset==='default'?'yes':'viewport';
  updateEmbed(true);
};
function advancedOptions() {
  const values={};
  for (const [key,,min,max,,initial] of meters) {
    const field=$('#'+key);
    if (!field.value) continue;
    const n=Math.min(max,Math.max(min,field.valueAsNumber));
    if (Number.isFinite(n) && n!==initial) values[key]=String(n);
  }
  if ($('#tintEnabled').checked) values.color=$('#color').value;
  if ($('#bgEnabled').checked) values.background=$('#background').value;
  for(const key of ['interactive','droplets','switch']) if(!$('#'+key).checked)values[key]='no';
  if($('#scroll').checked)values.scroll='yes';
  for(const key of ['intro','reflection','quality']){
    const option=$('#'+key);
    if(option.value!==({intro:'none',reflection:'normal',quality:'auto'})[key])values[key]=option.value;
  }
  if(!logo){
    const font=$('#font').value.trim();
    if(/^[\p{L}\p{N} _-]{1,80}$/u.test(font))values.font=font;
    if($('#weight').value)values.weight=$('#weight').value;
    if($('#spacing').value)values.spacing=String(Math.max(-20,Math.min(100,$('#spacing').valueAsNumber)));
  }
  const link=$('#href').value.trim();
  if(link){
    try{
      const dest=new URL(link);
      if(['http:','https:'].includes(dest.protocol)&&!dest.username&&!dest.password)values.href=dest.href;
    }catch{}
  }
  const invalid=!!link&&!values.href;
  $('#linkHint').classList.toggle('invalid',invalid);
  $('#linkHint').textContent=invalid?'Enter a full http:// or https:// address without credentials. This link will be omitted.':
    Number($('#link-delay').value||350)===0?'With a destination, the second tap opens the link immediately. Keyboard users can focus the ↗ link and press Enter.':
    'With a destination, the second tap scatters and starts the link delay. A nearby third tap within the delay cancels it and applies the selected single-tap reaction. Keyboard users can focus the ↗ link and press Enter.';
  return values;
}
function layoutOptions() {
  const settings = {trigger:$('#trigger').value};
  if (!$('#scatter').disabled) settings.box = $('#scatter').value;
  if (!logo && $('#layout').value !== 'auto') settings.layout = $('#layout').value;
  if ($('#align').value !== 'Center') settings.align = $('#align').value.toLowerCase();
  if ($('#valign').value !== 'Middle') settings.valign = $('#valign').value.toLowerCase();
  if ($('#inset').value) settings.padding = $('#inset').value;
  return {...settings,...advancedOptions()};
}
const embedOptions = () => ({
  text: label, logo, finish: metals[finish],
  mode: $('input[name="appearance"]:checked').value, ...layoutOptions()
});
const optionNames=['text','finish','logo','mode','layout','align','valign','padding','box','trigger',...controls];
function configure(card,options) {
  for(const key of optionNames){
    if(options[key]!=null){
      if(card.getAttribute(key)!==String(options[key]))card.setAttribute(key,options[key]);
    }else if(card.hasAttribute(key))card.removeAttribute(key);
  }
}
function previewEmbed(options) {
  const fill = shape.value === 'fill';
  const ratio = fill ? 3.5 : Number(shape.value);
  position.disabled = !maxWidth();
  $('#layout').disabled = !!logo;
  $('#sizeHint').textContent = fill
    ? 'Give the parent a height on your site. Standalone files use the window height. This preview shows a banner.'
    : 'Set a max width to position the card. Standalone files keep this shape and shrink to fit the window. Padding uses the shorter side.';
  const card = sample.firstElementChild || document.createElement('mercury-card');
  configure(card,options);
  describeFont(options.font);
  sample.classList.toggle('clear',options.mode==='text');
  $('#finishChoice').selectedIndex=finish;
  $('#playIntro').textContent=options.intro?'Replay intro':'Play intro';
  $('#playIntro').title=options.intro?'Replay the selected intro':'Choose Assemble and play it now';
  for(const key of ['designText','weight','spacing','font','fontToggle'])$('#'+key).disabled=!!logo;
  $('#letterCount').textContent=logo?'Switch back to text in the main editor to use typography controls.':$('#count').textContent;
  for(const key of ['droplets','switch','background','bgEnabled'])$('#'+key).disabled=options.mode==='text';
  $('#switch').disabled||=!!options.color||options.interactive==='no';
  card.style.width = 'min(100%, ' + Math.min(ratio * 180,maxWidth() || Infinity) + 'px, '+(ratio*23)+'dvh)';
  card.style.justifySelf = maxWidth() ? ['start','center','end'][position.selectedIndex] : 'center';
  card.style.setProperty('--mercury-ratio', ratio);
  if (!card.isConnected) {
    sample.append(card);
    const preview = card.querySelector('iframe');
    preview.addEventListener('load', () => {
      preview.contentDocument?.querySelector('#metal')?.addEventListener('click', () => {
        finish = (finish + 1) % metals.length;
        updateEmbed();
        send('sync');
      });
    });
  }
}
$('#resetSize').onclick = () => {
  widthLimit.value = '';
  for (const control of dialog.querySelectorAll('#sizing select')) {
    control.selectedIndex = Math.max(0, [...control.options].findIndex(o => o.defaultSelected));
  }
  updateEmbed(true);
};
$('#playIntro').onclick=()=>{
  clearTimeout(refreshTimer);
  if($('#intro').value==='none')$('#intro').value='assemble';
  updateEmbed(true);
  sample.firstElementChild?.replay();
};
$('#resetAll').onclick=()=>{
  setFamilyMenu(false);
  for(const el of dialog.querySelectorAll('input,select')){
    if(el.id==='designText')continue;
    if(el.tagName==='SELECT') el.selectedIndex=Math.max(0,[...el.options].findIndex(o=>o.defaultSelected));
    else if(['checkbox','radio'].includes(el.type)) el.checked=el.defaultChecked;
    else el.value=el.defaultValue;
  }
  $('#radius').oninput();
  delete $('#scatter').dataset.previous;
  $('#scatter').disabled=false;
  finish=0;
  updateEmbed();
};
dialog.addEventListener('close', () => {
  clearTimeout(refreshTimer);
  setFamilyMenu(false);
  suspendBackground(false);
  sample.replaceChildren();
  if (!editor.hidden){
    updateEmbed();
    applyStage();
  }
});
function portableHTML(options=embedOptions()) {
  return customElements.get('mercury-card').documentFor(options);
}
// Use the original editable file for a default card download.
let previewURL, standaloneURL;
function htmlFile(html) {
  return new Blob([html], {type:'text/html;charset=utf-8'});
}
function mercuryPreview() {
  if (!previewURL) {
    // Only the default standalone version has its own text editor. Restore the
    // original document root before the gallery sends the user's configuration.
    const html = customElements.get('mercury-card').documentFor()
      .replace(/<html lang="en" data-embed="1"[^>]*>/, '<html lang="en">');
    previewURL = URL.createObjectURL(htmlFile(html));
  }
  return previewURL;
}
function cardHTML() {
  // Embedded frames get their size from the host. A standalone file must
  // carry that layout itself, including when opened directly from disk.
  const limit=maxWidth();
  const align=limit?['start','center','end'][position.selectedIndex]:'center';
  const ratio=Number(shape.value);
  const size=ratio
    ? `width:min(100%,${ratio*100}vh);width:min(100%,${ratio*100}dvh);height:auto;aspect-ratio:${ratio}`
    : 'width:100%;height:100%';
  const style=`<style>html[data-embed] main{justify-self:${align};max-width:${limit?limit+'px':'100%'};${size}}</style>`;
  return portableHTML().replace('</head>',style+'</head>');
}
function clearStandalone() {
  if (standaloneURL) URL.revokeObjectURL(standaloneURL);
  standaloneURL = null;
}
function updateEmbed(onlyLayout = false) {
  if (editor.hidden) return;
  if (!onlyLayout) {
    $('#metal').selectedIndex = finish;
    clearStandalone();
    $('#standalone').hidden = false;
    standaloneURL = URL.createObjectURL(htmlFile(cardHTML()));
    $('#standalone').href = standaloneURL;
  }
  if (!dialog.open) return;

  const format = $('#format').value;
  const scatter = $('#scatter');
  const contained = format === 'frame' || format === 'hosted';
  if (contained && !scatter.disabled) {
    scatter.dataset.previous = scatter.value;
    scatter.value = 'yes';
  } else if (!contained && scatter.disabled) scatter.value = scatter.dataset.previous || 'yes';
  scatter.disabled = contained;
  const options=embedOptions();
  const single = options.trigger === 'tap';
  const linked=!!options.href;
  const immediateLink=Number($('#link-delay').value||350)===0;
  const trigger=$('#trigger');
  $('#triggerLabel').textContent=linked?'Single tap':'Trigger';
  trigger.options[0].textContent=linked?'Ripple':'Double tap';
  trigger.options[1].textContent=linked?'Scatter':'Single tap';
  trigger.disabled=options.interactive==='no';
  const gesture = single ? 'Click or tap once' : 'Double-click or double-tap';
  const tip = contained ? ' An iframe keeps the scatter inside the card. Choose a JavaScript embed for a wider area.'
    : scatter.value === 'viewport' ? ' Droplets can travel across the entire visible page.'
    : scatter.value === 'no' ? (single||linked ? '' : ' A single tap makes a local ripple.') +
      ' Use data-mercury-scope to choose the area on your site.' : '';
  $('#scatterHint').textContent = !$('#interactive').checked ?
    (linked?'Motion controls are off. Double-tap to open the link.':'Interaction is off. The card still renders and plays your selected intro.') :
    (linked?(single?'Tap to scatter. ':'Tap for a ripple. ')+(immediateLink?'Double-tap to open the link immediately.':'Double-tap to scatter and start the link delay; a nearby third tap cancels it.'):' '+gesture+' to scatter the metal.') + tip;
  previewEmbed(options);
  const {mode,finish:metal,text,logo:artwork,...attributes} = options;
  const fill = shape.value === 'fill';
  const placement = maxWidth() ? 'max-width:' + maxWidth() + 'px;' +
    ['margin-right:auto;', 'margin-inline:auto;', 'margin-left:auto;'][position.selectedIndex] : '';
  const size = fill ? 'height:100%;aspect-ratio:3.5' : 'aspect-ratio:' + shape.value;
  const frameStyle = 'display:block;width:100%;' + placement + size + ';border:0;background:transparent;color-scheme:normal;pointer-events:auto';
  const file = $('#embedFile');
  const hint = $('#embedHint');
  $('#only').textContent = logo ? 'Logo only' : 'Text only';
  file.hidden = !['local','hosted'].includes(format);
  file.textContent = format === 'local' ? 'Download mercury.js' : 'Download HTML';
  statusText.textContent = '';
  const frame = (content) => `<iframe title="Mercury ${logo?'logo':'lettering'}" loading="lazy"\n  style="${frameStyle}"\n  ${content}></iframe>`;
  if (format === 'frame') {
    hint.textContent = 'Paste the entire iframe. Everything is included, even offline. Your editor must allow srcdoc and scripts.';
    const links=options.href?' allow-popups allow-popups-to-escape-sandbox':'';
    snippet.value = frame('sandbox="allow-scripts'+links+'"\n  srcdoc="' + escapeAttr(portableHTML(options)) + '"');
  } else if (format === 'hosted') {
    hint.textContent = 'Download the HTML and host it next to your page. Change src if you put it elsewhere.';
    snippet.value = frame('src="./mercury-typography.html"');
  } else {
    const local = format === 'local';
    const script = local ? '<script defer src="./mercury.js"></script>' :
      `<script defer src="${mercuryURL}"\n  integrity="${mercuryIntegrity}"\n  crossorigin="anonymous"></script>`;
    const data = artwork ? 'logo="'+artwork+'"' : 'text="'+escapeAttr(text)+'"';
    hint.textContent = local
      ? 'Save mercury.js next to your page. Include it once for all your cards. No external host is needed.'
      : 'Load Mercury once per page. jsDelivr serves the pinned file from GitHub. No other library is required.';
    const attrs = Object.entries(attributes).map(([key,value]) => '\n  '+key+'="'+escapeAttr(value)+'"').join('');
    const dimensions = (fill || placement ? 'display:block;width:100%;' + placement : '') +
      (fill ? 'height:100%' : shape.value === '3.5' ? '' : '--mercury-ratio:' + shape.value);
    const style = dimensions ? '\n  style="' + dimensions + '"' : '';
    snippet.value = script + `\n<mercury-card\n  ${data}\n  finish="${metal}"\n  mode="${mode}"${attrs}${style}></mercury-card>`;
  }
  if (logo && format !== 'hosted') hint.textContent += ' The code includes your logo.';
  snippet.scrollTop = snippet.scrollLeft = 0;
}
$('#embedFile').onclick = () => {
  if ($('#format').value === 'hosted') {
    downloadBlob(htmlFile(portableHTML()),'mercury-typography.html');
  } else {
    const link = document.createElement('a');
    link.href = $('#mercuryScript').src;
    link.download = 'mercury.js';
    document.body.append(link); link.click(); link.remove();
  }
};
function suspendBackground(suspend){
  for(const el of document.querySelectorAll('#stage mercury-card iframe,.brand mercury-card iframe')){
    el.contentWindow?.postMessage({channel:'dimensional',action:suspend?'suspend':'resume'},
      location.origin==='null'?'*':location.origin);
  }
}
$('#embed').onclick = () => {
  $('#designText').value=word.value;
  dialog.showModal();
  suspendBackground(true);
  updateEmbed(true);
  $('.studio').scrollTop=$('.studio-view').scrollTop=$('#customize').scrollTop=0;
};
$('#close').onclick = () => dialog.close();
let refreshTimer, lastSliderUpdate=0;
function refreshControls(event) {
  clearTimeout(refreshTimer);
  const id = event.target.id;
  if(id==='designText'){
    if(event.isComposing)return;
    word.value=event.target.value;
    editText();
    if(event.target.value!==word.value)event.target.value=word.value;
    return;
  }
  if(id==='color')$('#tintEnabled').checked=true;
  if(id==='background')$('#bgEnabled').checked=true;
  if(id==='finishChoice'){
    finish=$('#finishChoice').selectedIndex;
    $('#tintEnabled').checked=false;
  }
  if(event.type==='input'&&event.target.type==='range'){
    // Keep the preview moving during a drag, even when input arrives faster
    // than we can serialize a logo-heavy snippet.
    const delay=Math.max(0,(logo?60:30)-(performance.now()-lastSliderUpdate));
    refreshTimer=setTimeout(()=>{lastSliderUpdate=performance.now();updateEmbed(true);},delay);
  }
  else if(event.type==='input')refreshTimer=setTimeout(()=>updateEmbed(true),90);
  else updateEmbed(true);
}
dialog.addEventListener('input',refreshControls);
dialog.onchange=refreshControls;
$('#metal').onchange = e => { finish=e.target.selectedIndex; $('#tintEnabled').checked=false; updateEmbed(); applyStage(); };
function editText() {
  clearTimeout(typingTimer);
  const units = segmenter ? segmenter.segment(word.value) : word.value;
  let result = '', count = 0;
  for (const unit of units) {
    if (count === 24) break;
    result += segmenter ? unit.segment : unit;
    count++;
  }
  if (word.value !== result) word.value = result;
  $('#count').textContent = count + '/24';
  label = result.trim().normalize('NFC') || 'MTSK';
  updateEmbed();
  typingTimer = setTimeout(() => { if(!editor.hidden && !dialog.open)applyStage(); }, 120);
}
word.addEventListener('input', event => { if (!event.isComposing) editText(); });
word.addEventListener('compositionend', editText);
word.addEventListener('keydown', event => { if (event.key === 'Enter' && !event.isComposing) word.blur(); });

const notify = message => { $('#result').textContent = message; };
function setArtwork(source, name) {
  logo=source;
  $('.field').hidden = $('#upload').hidden = !!logo;
  $('#logoPreview').hidden = $('#clearLogo').hidden = !logo;
  $('#fieldLabel').textContent = logo ? 'Logo' : 'Card text';
  if (logo) $('#logoPreview img').src = logo;
  else $('#logoPreview img').removeAttribute('src');
  $('#logoPreview span').textContent = name;
  notify(logo ? 'Processed locally. The embed includes a copy of your logo.' : '');
  updateEmbed(); applyStage();
}
async function importLogo(file) {
  const token=++revision;
  if (!file || !['image/png','image/jpeg','image/webp'].includes(file.type) || file.size>10485760) {
    return notify('Choose a PNG, JPEG or WebP file up to 10 MB.');
  }
  try {
    const bitmap=await createImageBitmap(file);
    if (token!==revision || editor.hidden) { bitmap.close(); return; }
    const canvas=document.createElement('canvas'), ctx=canvas.getContext('2d');
    const scale=Math.min(1,960/bitmap.width,640/bitmap.height);
    const w=canvas.width=Math.max(1,Math.round(bitmap.width*scale));
    const h=canvas.height=Math.max(1,Math.round(bitmap.height*scale));
    ctx.drawImage(bitmap,0,0,w,h); bitmap.close();
    const pixels=ctx.getImageData(0,0,w,h), data=pixels.data;
    // For a flat opaque background, use the four matching corners as a key.
    const difference = i => Math.max(Math.abs(data[i]-data[0]),Math.abs(data[i+1]-data[1]),Math.abs(data[i+2]-data[2]));
    const flat=[0,w-1,w*(h-1),w*h-1].every(i=>data[4*i+3]>250&&difference(4*i)<22);
    let visible=false;
    for(let i=0;i<data.length;i+=4) {
      if(flat) data[i+3]*=Math.max(0,Math.min(1,(difference(i)-13)/30));
      if(data[i+3]>110)visible=true;
    }
    if(!visible) return notify('No visible shape found. Try a transparent PNG.');
    ctx.putImageData(pixels,0,0);
    setArtwork(canvas.toDataURL('image/png'),file.name || 'Pasted logo');
  } catch { notify('Unable to read this image. Try a transparent PNG.'); }
}
$('#upload').onclick=()=>$('#file').click();
$('#file').onchange=e=>{ if(e.target.files[0]) importLogo(e.target.files[0]); e.target.value=''; };
$('#clearLogo').onclick=()=>{ revision++; setArtwork('',''); word.focus(); };
document.addEventListener('paste',e=>{
  if(editor.hidden || dialog.open || !e.clipboardData?.files.length)return;
  e.preventDefault(); importLogo(e.clipboardData.files[0]);
});
function downloadBlob(blob, name) {
  const link=document.createElement('a');
  link.href=URL.createObjectURL(blob); link.download=name;
  document.body.append(link); link.click(); link.remove();
  setTimeout(()=>URL.revokeObjectURL(link.href),30000);
}
let exportID=0, pending=null;
function capture(type) {
  if(pending)return;
  const id=++exportID;
  notify('Preparing image…');
  pending={id,type,timer:setTimeout(()=>{pending=null;notify('Image unavailable. Wait for the card to load and try again.');},8000)};
  send('capture',{type,id});
}
$('#png').onclick=()=>capture('image/png');
$('#jpg').onclick=()=>capture('image/jpeg');
function receiveImage(data) {
  if(!pending||pending.id!==data.id)return;
  clearTimeout(pending.timer);
  const {type}=pending;
  pending=null;
  if(!(data.blob instanceof Blob) || data.blob.type!==type)return notify('Image unavailable. Check WebGL support.');
  downloadBlob(data.blob,'mercury-'+(logo?'logo':'text')+'-'+metals[finish]+(type==='image/png'?'.png':'.jpg'));
  notify('');
}
// Keep a customized standalone copy portable without a hosted asset or script.
$('#save').addEventListener('click', e => {
  if (editor.hidden) return;
  const options=embedOptions();
  if(!logo && label==='MTSK' && !finish && !maxWidth() && shape.value==='3.5' &&
    options.mode==='card' && options.trigger==='double' &&
    (!options.box||options.box==='yes') && Object.keys(options).every(k=>['text','finish','logo','mode','trigger','box'].includes(k))) return;
  e.preventDefault();
  downloadBlob(htmlFile(cardHTML()), 'mercury-typography.html');
});

async function copyEmbed() {
  clearTimeout(refreshTimer);
  updateEmbed(true);
  clearTimeout(feedbackTimer);
  let message;
  try {
    await navigator.clipboard.writeText(snippet.value);
    message = 'Embed copied';
  } catch {
    snippet.focus();
    snippet.select();
    message = 'Copy blocked. Copy the selected code below.';
  }
  if (message === lastMessage) message += '\u00a0';
  statusText.textContent = lastMessage = message;
  feedbackTimer = setTimeout(() => { statusText.textContent = ''; }, 4000);
}
if ('commandForElement' in HTMLButtonElement.prototype && 'CommandEvent' in window) {
  snippet.addEventListener('command', e => { if (e.command === '--copy') copyEmbed(); });
} else {
  $('#copy').addEventListener('click', copyEmbed);
}


function announcePause() {
  const toggle = $('#toggle');
  toggle.title = paused ? 'Resume' : 'Pause';
  toggle.setAttribute('aria-label', toggle.title);
  toggle.querySelector('use').setAttribute('href', paused ? '#resume' : '#pause');
}
function applyStage(){
  const card=stage.querySelector('mercury-card');
  if(!card)return;
  const options=embedOptions();
  configure(card,options);
  const immediateLink=Number($('#link-delay').value||350)===0;
  $('#hint').textContent=options.href?(options.interactive==='no'?'':(options.trigger==='tap'?'Tap to scatter. ':'Tap for a ripple. '))+(immediateLink?'Double-tap to open the link immediately.':'Double-tap to scatter and open the link after a short pause. A nearby third tap cancels it.'):
    options.interactive==='no'?'Pointer interaction is off. Customize it in Copy embed.':
    (options.trigger==='tap'?'Tap or click':'Double-tap or double-click')+' to scatter. Drag to move the metal.';
  const limit=maxWidth();
  stage.style.maxWidth=limit?limit+'px':'';
  stage.style.marginInline=limit?['0 auto','auto','auto 0'][position.selectedIndex]:'';
  const ratio=shape.value;
  stage.style.setProperty('--ratio',ratio==='3.5'||ratio==='fill'?'':ratio);
  stage.style.maxHeight=ratio==='0.5'||ratio==='1'?'75svh':'';
  if(ratio==='0.5'||ratio==='1'){
    stage.style.maxWidth='min('+(limit?limit+'px':'100%')+','+(75*Number(ratio))+'svh)';
    if(!limit)stage.style.marginInline='auto';
  }
  send('sync');
}
function send(action,extra={}) {
  frame?.contentWindow?.postMessage({channel:'dimensional', action, paused, finish, ...extra, text: editor.hidden ? undefined : label, logo: !editor.hidden && (action==='artwork'||action==='sync') ? logo : undefined}, location.origin === 'null' ? '*' : location.origin);
}
window.addEventListener('message', event => {
  if (!frame || event.source !== frame.contentWindow || event.origin !== location.origin || event.data?.channel !== 'card') return;
  const data = event.data;
  if ('blob' in data) { receiveImage(data); return; }
  if (Number.isInteger(data.finish) && metals[data.finish] && finish !== data.finish) {
    finish = data.finish;
    updateEmbed();
  }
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
    art.height = ({demo3:171, demo4:234, demo5:252})[active] || 154;
    const label = document.createElement('span');
    const order = document.createElement('b');
    order.textContent = two(i+1);
    label.append(order, name);
    chip.append(art, label);
    list.append(chip);
  });
}

// Leave Mercury's own hover, pointer capture and scatter handlers intact.
const brand = $('.brand');
const homeLink = $('.brand a');
let homeTimer;
function bindLogoLink(canvas) {
  let tap;
  const moved = e => Math.hypot(e.clientX - tap.clientX, e.clientY - tap.clientY) > 5;
  canvas.addEventListener('pointerdown', e => {
    const secondTap = !!homeTimer;
    clearTimeout(homeTimer);
    homeTimer = null;
    tap = !secondTap && e.isPrimary && e.button === 0 ? e : null;
  });
  canvas.addEventListener('pointermove', e => {
    if (tap && moved(e)) tap = null;
  });
  canvas.addEventListener('pointercancel', () => { tap = null; });
  canvas.addEventListener('pointerup', e => {
    if (tap?.pointerId !== e.pointerId) return;
    const dragged = moved(e) || e.timeStamp - tap.timeStamp > 500;
    tap = null;
    if (dragged) return;
    // Mercury uses a 330 ms double-tap window. Only a single tap should navigate.
    homeTimer = setTimeout(() => {
      homeTimer = null;
      homeLink.click();
    }, 340);
  });
}

async function mountBrand() {
  // Compose one high-resolution mask so both parts share a single liquid
  // surface, pointer target and WebGL context. Only rasterize it once.
  const icon = new Image();
  icon.src = 'studio.png';
  await icon.decode();
  const label = homeLink.textContent.trim();
  const mask = document.createElement('canvas');
  const ctx = mask.getContext('2d');
  const font = '750 310px system-ui, sans-serif';
  ctx.font = font;
  const metrics = ctx.measureText(label);
  mask.width = 680 + Math.ceil(metrics.width);
  mask.height = 640;
  ctx.drawImage(icon, 0, 0, 640, 640);
  ctx.font = font;
  ctx.fillStyle = 'white';
  ctx.fillText(label, 640, 320 + (metrics.actualBoundingBoxAscent - metrics.actualBoundingBoxDescent) / 2);
  const card = $('#brandEmbed').content.querySelector('mercury-card');
  card.setAttribute('logo', mask.toDataURL());
  card.addEventListener('mercury-ready', () => {
    const embed = card.querySelector('iframe');
    const canvas = embed.contentDocument?.querySelector('canvas');
    if (!canvas) return;
    embed.title = label + '. Click for Home. Drag to move the silver. Double-tap or press Enter to scatter.';
    canvas.setAttribute('aria-label', embed.title);
    bindLogoLink(canvas);
    brand.classList.add('live');
    canvas.addEventListener('webglcontextlost', () => brand.classList.remove('live'));
    canvas.addEventListener('webglcontextrestored', () => brand.classList.add('live'));
  });
  brand.append(card);
}
if (customElements.get('mercury-card')) {
  mountBrand().catch(() => { /* Keep the static logo and Home link. */ });
}

function route() {
  clearStandalone();
  clearTimeout(homeTimer);
  homeTimer = null;
  if (dialog.open) dialog.close();
  if (pending) { clearTimeout(pending.timer); pending=null; notify(''); }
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
    editor.hidden = true;
    stage.replaceChildren();
    frame = null;
    active = 'home';
    document.title = 'Profile Cards · MTSK Studio';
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
    editor.hidden = file !== '01-mercury-typography';
    const src = editor.hidden ? group.path + '/' + file + '.html' : mercuryPreview();
    document.title = title + ' · ' + group.label + ' · Profile Cards';
    $('#ordinal').textContent = two(selected+1) + ' / ' + two(group.items.length);
    $('#title').textContent = title;
    $('#hint').textContent = hint;
    $('#save').href = $('#standalone').href = src;
    $('#standalone').hidden = false;
    updateEmbed();
    $('#save').download = file + '.html';
    [...list.children].forEach((a, i) => {
      if (i === selected) a.setAttribute('aria-current', 'true');
      else a.removeAttribute('aria-current');
    });
    for (const name of ['--ratio','max-width','max-height','margin-inline'])stage.style.removeProperty(name);
    if (!editor.hidden) {
      let card=stage.querySelector('mercury-card');
      if(!card){
        card=document.createElement('mercury-card');
        card.style.cssText='display:block;width:100%;height:100%';
        configure(card,embedOptions());
        card.addEventListener('mercury-ready',()=>{ if(card.isConnected)send('sync'); });
        stage.replaceChildren(card);
        frame=card.querySelector('iframe');
      }
      applyStage();
    } else if (frame?.getAttribute('src') !== src) {
      frame = document.createElement('iframe');
      frame.title = title;
      frame.src = src;
      frame.addEventListener('load', () => send('sync'));
      // Only replace the selected demo. The header keeps its own Mercury frame.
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
  if (dialog.open || e.target.matches('input,textarea,select') || !frame || e.metaKey || e.ctrlKey || e.altKey) return;
  if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
    e.preventDefault();
    const next = (selected + (e.key === 'ArrowRight' ? 1 : -1) + list.children.length) % list.children.length;
    list.children[next].focus({preventScroll:true});
    list.children[next].click();
  }
});
window.addEventListener('hashchange', route);
route();

// Mercury Typography · MTSK Studio · MIT
// Build with node tools/build-mercury.mjs. The published JS needs no other files.
(() => {
  'use strict';
  if (customElements.get('mercury-card')) return;

  const scene = /* BUNDLE_SCENE */ null;
  const nonce = document.currentScript?.nonce;
  const finishes = ['silver', 'gold', 'copper', 'rose-gold'];
  const attr = value => String(value).replaceAll('&', '&amp;').replaceAll('"', '&quot;')
    .replaceAll('<', '&lt;').replaceAll('>', '&gt;');
  const image = value => typeof value === 'string' && value.length <= 4000000 &&
    /^data:image\/png;base64,[A-Za-z0-9+/]+=*$/.test(value) ? value : '';

  const placement = ['layout','align','valign','padding'];

  const settings = ['color','font','weight','spacing','interactive','radius','strength',
    'scatter-strength','scatter-start','scatter-steps','scatter-reset','link-delay','scroll',
    'recovery','speed','droplets','switch','background','reflection','intro','href','quality'];

  // A frame cannot paint outside its own viewport. Only the component can
  // lend the scene a temporary, non-interactive surface in the host page.
  function scatterSurface(card, frame, {letters, aspect, metal, color, reach, spill, quality, hitX, hitY}) {
    const scope = card.box === 'viewport' ? null : card.closest('[data-mercury-scope]') || card.closest('header,section,article,dialog');
    const fullscreen = document.fullscreenElement;
    const root = card.closest('dialog[open]') || (fullscreen?.contains(card) ? fullscreen : document.body);
    const bounds = () => {
      const r = scope?.getBoundingClientRect();
      const left = Math.max(0, r?.left ?? 0), top = Math.max(0, r?.top ?? 0);
      return {left, top, w:Math.min(innerWidth, r?.right ?? innerWidth)-left,
        h:Math.min(innerHeight, r?.bottom ?? innerHeight)-top};
    };
    const {w,h} = bounds();
    if (!letters.length || w<1 || h<1 || !root) return;
    const layer = document.createElement('canvas');
    layer.setAttribute('aria-hidden','true');
    layer.dataset.mercuryScatter = '';
    layer.style.cssText = 'position:fixed;display:block;inset:auto;left:0;top:0;max-width:none;max-height:none;pointer-events:none;z-index:2147483646;background:transparent;margin:0;border:0;padding:0';
    const ctx = layer.getContext('2d');
    if (!ctx) return;
    const scale = Math.min(devicePixelRatio || 1,2,Math.sqrt((quality==='low'?900000:2200000)/(w*h)));
    layer.width = Math.max(1,Math.round(w*scale));
    layer.height = Math.max(1,Math.round(h*scale));
    layer.style.width = w+'px';
    layer.style.height = h+'px';
    ctx.scale(layer.width/w,layer.height/h);
    // Bake one polished bead, then sample the actual glyph particles.
    const bead = document.createElement('canvas');
    bead.width = bead.height = 40;
    const g = bead.getContext('2d');
    if (!g) return;
    const [light,mid,dark] = color ? ['#fff',color,'#12131a'] : [
      ['#f7fbff','#a5b4c8','#252934'], ['#fff7b7','#efa838','#673205'],
      ['#ffebdc','#e58d6c','#62281c'], ['#fff0f0','#d9777f','#672831']
    ][metal];
    const shine = g.createLinearGradient(0,1,5,39);
    for (const [stop,color] of [[0,mid],[.22,light],[.45,mid],[.5,dark],[.65,dark],[.85,light],[1,mid]]) shine.addColorStop(stop,color);
    g.fillStyle=shine; g.strokeStyle=light; g.lineWidth=1.6;
    g.beginPath(); g.arc(20,20,18,0,Math.PI*2); g.fill(); g.stroke();
    const rim=g.createRadialGradient(16,13,3,20,20,18);
    rim.addColorStop(0,'#ffffff55');rim.addColorStop(.53,'#00000000');
    rim.addColorStop(.91,'#08091188');rim.addColorStop(1,'#ffffff88');
    g.fillStyle=rim;g.fill();
    g.fillStyle='white'; g.beginPath(); g.arc(13,11,4,0,Math.PI*2); g.fill();
    // Outside the frame draw the same displaced particles at their physical
    // coordinates. Restrict painting to the spill, never intercept input.
    if (spill) {
      root.append(layer);
      return {
        close: () => layer.remove(),
        draw() {
          const b=bounds(), r=frame.getBoundingClientRect();
          if (!layer.isConnected || Math.abs(b.w-w)>1 || Math.abs(b.h-h)>1) return false;
          const left=r.left-b.left, top=r.top-b.top;
          layer.style.transform='translate('+b.left+'px,'+b.top+'px)';
          const sx=r.width/(2*aspect), sy=r.height/2;
          ctx.clearRect(0,0,w,h);
          ctx.save();
          ctx.beginPath();
          ctx.rect(0,0,w,h);
          ctx.rect(left,top,r.width,r.height);
          ctx.clip('evenodd');
          const stride=Math.max(1,Math.ceil(letters.length/(quality==='low'?2000:5500)));
          for (let i=0;i<letters.length;i+=stride) {
            const p=letters[i];
            if (Math.abs(p.x)<aspect-p.r && Math.abs(p.y)<1-p.r) continue;
            const x=left+r.width/2+p.x*sx, y=top+sy-p.y*sy;
            if (x<-10||y<-10||x>w+10||y>h+10) continue;
            const size=Math.min(14,Math.max(1.6,p.r*sy*(1.5+1.9*p.seed)*Math.sqrt(stride)));
            ctx.drawImage(bead,x-size/2,y-size/2,size,size);
          }
          ctx.restore();
          return true;
        }
      };
    }
    const count = Math.min(letters.length,Math.round(Math.min(1150,(320+w*.54)*(quality==='low'?.6:1))));
    const points = Array.from({length:count},(_,i)=>{
      const p=letters[Math.floor((i+Math.random())*letters.length/count)];
      const mass=Math.random()**3, depth=Math.random()*.58-.24;
      return {p,mass,depth,size:1.6+mass*8+Math.random()**10*7};
    }).sort((a,b)=>a.depth-b.depth);
    // Launch from the glyph in CSS pixels, never from an ellipse scaled to
    // the page. Vary direction, depth and mass once, outside the render loop.
    function launch(x,y,power=reach) {
      const wave=Math.random()*Math.PI*2;
      const extent=Math.hypot(w,h)*.51*(power<=1?power**1.5:1+.52*Math.log(power));
      for(const d of points){
        const p=d.p;
        const outward=Math.atan2(y-p.h,p.a-x);
        const swirl=Math.sin(p.a*5+p.h*3+wave)+.6*Math.cos(p.h*8-p.a*3+wave);
        const angle=outward+swirl+(Math.random()-.5)*3.7;
        const speed=extent*(.2+.85*Math.random())*(1-.45*d.mass);
        d.vx=Math.cos(angle)*speed;
        d.vy=Math.sin(angle)*speed-Math.min(h*.18,extent*.21);
        d.gravity=Math.min(h*.17,extent*.22)*(.42+.75*d.mass);
        d.delay=.024*Math.min(3,Math.hypot(p.a-x,p.h-y))+.06*Math.random();
        d.drag=2.7+Math.random()*1.6;
        d.returnAt=.57+Math.random()*.46;
        d.startX=d.lastX;d.startY=d.lastY;
      }
    }
    launch(hitX,hitY);
    function rebound(pos,limit){
      // A strong burst in a thin banner may cross both edges.
      while(pos<0||pos>limit)pos=pos<0?-pos*.48:limit-(pos-limit)*.48;
      return pos;
    }
    root.append(layer);
    const smooth = x => x<=0 ? 0 : x>=1 ? 1 : x*x*(3-2*x);
    let opacity = 0, from = 0;
    return {
      close: () => layer.remove(),
      // Redirect a moving cloud on a second tap without flashing the title.
      replay(x,y,power=reach) {
        if (!layer.isConnected) return false;
        from = opacity;
        launch(x,y,power);
        return true;
      },
      draw(t) {
        const b = bounds(), r = frame.getBoundingClientRect();
        if (!layer.isConnected || t>=2.26 || Math.abs(b.w-w)>1 || Math.abs(b.h-h)>1) return 1;
        layer.style.transform = 'translate('+b.left+'px,'+b.top+'px)';
        ctx.clearRect(0,0,w,h);
        opacity = (from+(1-from)*smooth(t/.14))*(1-smooth((t-1.97)/.28));
        ctx.globalAlpha=opacity;
        const sx=r.width/(2*aspect), sy=r.height/2;
        for (const d of points) {
          const age=Math.max(0,t-d.delay);
          const travel=1-Math.exp(-d.drag*age);
          const back=smooth((t-d.returnAt)/(1.95+.22*d.mass-d.returnAt));
          const ox=r.left-b.left+r.width/2+d.p.x*sx, oy=r.top-b.top+sy-d.p.y*sy;
          const perspective=1/(1-d.depth*travel*(1-back));
          const distance=travel*perspective;
          const tx=rebound((d.startX??ox)+d.vx*distance,w);
          const ty=rebound((d.startY??oy)+d.vy*distance+d.gravity*age*age,h);
          const x=d.lastX=tx+(ox-tx)*back;
          const y=d.lastY=ty+(oy-ty)*back;
          const size=d.size*perspective*(1-.38*back);
          ctx.drawImage(bead,x-size/2,y-size/2,size,size);
        }
        return 1-opacity;
      }
    };
  }
  class MercuryCard extends HTMLElement {
    static observedAttributes = ['text', 'finish', 'mode', 'logo', 'box', 'trigger', ...placement, ...settings];

    // The same document is used for the live frame and portable HTML exports.
    static documentFor({text, finish, mode, logo, trigger, ...options} = {}) {
      const metal = finishes.includes(finish) ? finish : 'silver';
      const data = image(logo);
      const artwork = data ? 'data-logo="' + data + '"' : 'data-text="' + attr(text || 'MTSK') + '"';
      const attrs = artwork + ' data-finish="' + metal + '" data-mode="' + (mode === 'text' ? 'text' : 'card') + '"';
      const gesture = trigger === 'tap' ? ' data-trigger="tap"' : '';
      const attrsExtra = [...placement,...settings].filter(key => options[key] != null)
        .map(key => ' data-' + key + '="' + attr(String(options[key])) + '"').join('');
      return scene.replace('<html lang="en">', () => '<html lang="en" data-embed="1" ' + attrs + gesture + attrsExtra + '>');
    }

    #frame;
    #ready = false;
    #pending = false;
    #replay = false;
    #mode;
    #linkReturn;
    #burst;
    #spill;
    #queued = false;
    #clearLayers() {
      this.#burst?.close();
      this.#spill?.close();
      this.#burst = this.#spill = null;
    }
    get text() { return this.getAttribute('text') || 'MTSK'; }
    set text(value) { this.setAttribute('text', value); }
    get finish() { return this.getAttribute('finish') || 'silver'; }
    set finish(value) { this.setAttribute('finish', value); }
    get mode() { return this.getAttribute('mode') || 'card'; }
    set mode(value) { this.setAttribute('mode', value); }
    get logo() { return this.getAttribute('logo') || ''; }
    set logo(value) { this.setAttribute('logo', value); }
    get box() { return ['no','viewport'].includes(this.getAttribute('box')) ? this.getAttribute('box') : 'yes'; }
    set box(value) { this.setAttribute('box', value); }
    get trigger() { return this.getAttribute('trigger') === 'tap' ? 'tap' : 'double'; }
    set trigger(value) { this.setAttribute('trigger', value); }
    get options() {
      return Object.fromEntries(settings.map(key => [key, this.getAttribute(key)]));
    }
    get placement() {
      return Object.fromEntries(placement.map(key => [key, this.getAttribute(key)]));
    }

    connectedCallback() {
      if (this.#frame) return;
      const f = this.#frame = document.createElement('iframe');
      if (getComputedStyle(this).display === 'inline') this.style.display = 'block';
      f.style.cssText = 'display:block;width:100%;height:100%;aspect-ratio:var(--mercury-ratio,3.5);border:0;background:transparent;color-scheme:normal;pointer-events:auto';
      f.loading = 'lazy';
      f.addEventListener('load', () => {
        const canvas = f.contentDocument?.querySelector('canvas');
        if (this.#frame !== f || !canvas || f.contentDocument.URL !== 'about:srcdoc') return;
        // Firefox can stop generating clicks in the parent after a touch opens
        // a tab from an iframe. Refresh just its layout on return, without a
        // navigation, a new WebGL context or a second synthetic click.
        if (CSS.supports('-moz-appearance', 'none')) {
          let touched = false;
          f.contentDocument.addEventListener('pointerdown', e => { touched = e.pointerType === 'touch'; }, true);
          f.contentDocument.querySelector('#visit')?.addEventListener('click', () => {
            if (!touched) return;
            const child = f.contentWindow;
            this.#linkReturn?.abort();
            const controller = this.#linkReturn = new AbortController();
            const {signal} = controller;
            const refresh = () => {
              if (signal.aborted || document.hidden) return;
              controller.abort();
              this.#linkReturn = null;
              if (this.#frame !== f) return;
              const display = f.style.display;
              f.style.display = 'none';
              void f.offsetWidth;
              f.style.display = display;
            };
            child.addEventListener('focus', refresh, {signal});
            window.addEventListener('focus', refresh, {signal});
            document.addEventListener('visibilitychange', refresh, {signal});
            // A blocked popup never moves focus away from the frame.
            child.setTimeout(refresh, 220);
          });
        }
        canvas.addEventListener('mercury-burst', e => {
          if (this.box === 'yes' || this.#frame !== f) return;
          this.#clearLayers();
          const surface = scatterSurface(this,f,e.detail);
          if (!surface) return;
          if (e.detail.spill) this.#spill = surface;
          else this.#burst = surface;
          e.detail.surface = {
            draw: surface.draw,
            replay: surface.replay,
            close: () => {
              surface.close();
              if (this.#burst === surface) this.#burst = null;
              if (this.#spill === surface) this.#spill = null;
            }
          };
        });
        this.#gesture();
        this.#ready = true;
        if (this.#pending) this.#sync();
        this.dispatchEvent(new Event('mercury-ready'));
      });
      this.#mount();
      this.append(f);
    }

    connectedMoveCallback() {}

    disconnectedCallback() {
      this.#clearLayers();
      this.#linkReturn?.abort();
      this.#frame?.remove();
      this.#frame = null;
      this.#ready = this.#pending = this.#replay = false;
    }

    attributeChangedCallback(key, before, after) {
      if (!this.#frame || before === after) return;
      if (key === 'box' || key === 'trigger') {
        if (key === 'box') this.#clearLayers();
        this.#gesture();
        return;
      }
      if (key === 'mode' && this.mode !== this.#mode) this.#mount();
      else this.#queueSync();
    }

    replay() {
      // Send the requested intro together with any edits in this turn.
      this.#replay = true;
      this.#queueSync();
    }
    #queueSync() {
      if (this.#queued) return;
      this.#queued = true;
      queueMicrotask(() => {
        this.#queued = false;
        if (this.#frame) this.#sync();
      });
    }

    #gesture() {
      this.#frame.contentDocument?.querySelector('canvas')?.dispatchEvent(
        new CustomEvent('mercury-input', {detail:{trigger:this.trigger,box:this.box}})
      );
    }

    #mount() {
      this.#clearLayers();
      this.#ready = false;
      this.#pending = this.#replay;
      this.#mode = this.mode;
      this.#frame.title = this.logo ? 'Mercury logo' : 'Mercury lettering · ' + this.text;
      let html = MercuryCard.documentFor({text:this.text, finish:this.finish, mode:this.mode, logo:this.logo, trigger:this.trigger, ...this.placement, ...this.options});
      if (nonce) {
        const token = attr(nonce);
        html = html.replace(/<(script|style)>/g, (_, tag) => '<' + tag + ' nonce="' + token + '">');
      }
      this.#frame.srcdoc = html;
    }

    #sync() {
      if (!this.#ready) { this.#pending = true; return; }
      this.#pending = false;
      const f = this.#frame;
      f.title = this.logo ? 'Mercury logo' : 'Mercury lettering · ' + this.text;
      // Only message the document we mounted. No external frame or asset fetch.
      if (f.contentDocument?.URL !== 'about:srcdoc') return;
      f.contentWindow.postMessage({
        action: this.#replay ? 'replay-intro' : undefined,
        channel: 'dimensional', text: this.text, logo: image(this.logo),
        finish: Math.max(0, finishes.indexOf(this.finish)), placement:this.placement, options:this.options
      }, location.origin === 'null' || location.protocol === 'file:' ? '*' : location.origin);
      this.#replay = false;
    }
  }
  customElements.define('mercury-card', MercuryCard);
})();

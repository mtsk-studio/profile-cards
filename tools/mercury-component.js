// Mercury Typography · MTSK Studio · MIT
// Build with node tools/build-mercury.mjs. The published JS needs no other files.
(() => {
  'use strict';
  if (customElements.get('mercury-card')) return;

  const scene = /* BUNDLE_SCENE */ null;
  const nonce = document.currentScript?.nonce;
  const finishes = ['silver', 'gold', 'copper'];
  const attr = value => String(value).replaceAll('&', '&amp;').replaceAll('"', '&quot;')
    .replaceAll('<', '&lt;').replaceAll('>', '&gt;');
  const image = value => typeof value === 'string' && value.length <= 4000000 &&
    /^data:image\/png;base64,[A-Za-z0-9+/]+=*$/.test(value) ? value : '';

  const placement = ['layout','align','valign','padding'];
  class MercuryCard extends HTMLElement {
    static observedAttributes = ['text', 'finish', 'mode', 'logo', ...placement];

    // The same document is used for the live frame and portable HTML exports.
    static documentFor({text, finish, mode, logo, ...options} = {}) {
      const metal = finishes.includes(finish) ? finish : 'silver';
      const data = image(logo);
      const artwork = data ? 'data-logo="' + data + '"' : 'data-text="' + attr(text || 'MTSK') + '"';
      const attrs = artwork + ' data-finish="' + metal + '" data-mode="' + (mode === 'text' ? 'text' : 'card') + '"';
      const settings = placement.filter(key => options[key] != null)
        .map(key => ' data-' + key + '="' + attr(String(options[key])) + '"').join('');
      return scene.replace('<html lang="en">', () => '<html lang="en" data-embed="1" ' + attrs + settings + '>');
    }

    #frame;
    #ready = false;
    #pending = false;
    #mode;
    get text() { return this.getAttribute('text') || 'MTSK'; }
    set text(value) { this.setAttribute('text', value); }
    get finish() { return this.getAttribute('finish') || 'silver'; }
    set finish(value) { this.setAttribute('finish', value); }
    get mode() { return this.getAttribute('mode') || 'card'; }
    set mode(value) { this.setAttribute('mode', value); }
    get logo() { return this.getAttribute('logo') || ''; }
    set logo(value) { this.setAttribute('logo', value); }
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
        if (this.#frame !== f || !f.contentDocument?.querySelector('canvas')) return;
        this.#ready = true;
        if (this.#pending) this.#sync();
      });
      this.#mount();
      this.append(f);
    }

    connectedMoveCallback() {}

    disconnectedCallback() {
      this.#frame?.remove();
      this.#frame = null;
      this.#ready = this.#pending = false;
    }

    attributeChangedCallback(key, before, after) {
      if (!this.#frame || before === after) return;
      if (key === 'mode' && this.mode !== this.#mode) this.#mount();
      else this.#sync();
    }

    #mount() {
      this.#ready = this.#pending = false;
      this.#mode = this.mode;
      this.#frame.title = this.logo ? 'Mercury logo' : 'Mercury lettering · ' + this.text;
      let html = MercuryCard.documentFor({text:this.text, finish:this.finish, mode:this.mode, logo:this.logo, ...this.placement});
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
        channel: 'dimensional', text: this.text, logo: image(this.logo),
        finish: Math.max(0, finishes.indexOf(this.finish)), placement:this.placement
      }, location.origin === 'null' ? '*' : location.origin);
    }
  }
  customElements.define('mercury-card', MercuryCard);
})();

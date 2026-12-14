// <mercury-card text="Hello world" finish="gold" mode="text"></mercury-card>
(() => {
  const base = new URL('./demo3/01-mercury-typography.html', document.currentScript.src);
  if (customElements.get('mercury-card')) return;
  class MercuryCard extends HTMLElement {
    static observedAttributes = ['text','finish','mode','logo'];
    #frame;
    get text() { return this.getAttribute('text') || 'MTSK'; }
    set text(value) { this.setAttribute('text', value); }
    get finish() { return this.getAttribute('finish') || 'silver'; }
    set finish(value) { this.setAttribute('finish', value); }
    get mode() { return this.getAttribute('mode') || 'card'; }
    set mode(value) { this.setAttribute('mode', value); }
    get logo() { return this.getAttribute('logo') || ''; }
    set logo(value) { this.setAttribute('logo', value); }
    connectedCallback() {
      if (!this.#frame) {
        const f = this.#frame = document.createElement('iframe');
        f.style.cssText = 'display:block;width:100%;aspect-ratio:3.5;border:0;background:transparent';
        f.loading = 'lazy';
        f.addEventListener('load', () => {
          if (this.logo) f.contentWindow?.postMessage({channel:'dimensional',logo:this.logo},base.origin);
        });
      }
      this.#update();
      if (this.#frame.parentNode !== this) this.append(this.#frame);
    }
    connectedMoveCallback() {}
    attributeChangedCallback(key, before, after) {
      if (this.isConnected && this.#frame && before !== after) this.#update(key);
    }
    #update(key) {
      const url = new URL(base);
      if (this.logo) url.searchParams.set('logo','1');
      else url.searchParams.set('text',this.text);
      url.searchParams.set('finish',this.finish);
      if (this.mode === 'text') url.searchParams.set('mode','text');
      const f = this.#frame;
      f.title = this.logo ? 'Mercury logo' : 'Mercury lettering · ' + this.text;
      if (f.src !== url.href) f.src = url.href;
      else if (key === 'logo') f.contentWindow?.postMessage({channel:'dimensional',logo:this.logo},base.origin);
    }
  }
  customElements.define('mercury-card', MercuryCard);
})();

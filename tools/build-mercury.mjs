// No dependencies. The checked-in bundle is also the distributable file.
import {readFileSync, writeFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {fileURLToPath} from 'node:url';
const root = new URL('../', import.meta.url);
const read = name => readFileSync(new URL(name, root), 'utf8').replaceAll('\r\n', '\n');
const scene = read('Demo 3/01-mercury-typography.html');
const template = read('tools/mercury-component.js');
const slot = '/* BUNDLE_SCENE */ null';
if (!scene.includes('<html lang="en">') || !template.includes(slot)) throw Error('Missing Mercury template marker');
const bundle = template.replace(slot, () => JSON.stringify(scene).replaceAll('<', '\\u003c'));
for (const [file, data] of [
  ['mercury.js', bundle], ['docs/mercury.bundle.js', bundle]
]) {
  if (process.argv.includes('--check')) {
    if (read(file) !== data) throw Error('Out of date: ' + file);
  } else writeFileSync(fileURLToPath(new URL(file, root)), data);
}
const digest = 'sha384-' + createHash('sha384').update(bundle).digest('base64');
console.log(digest);
if (process.argv.includes('--check')) {
  for (const entry of ['docs/index.html', 'docs/mtsk.html']) {
    if (!read(entry).includes('src="mercury.bundle.js')) throw Error('Check the Mercury script in ' + entry);
  }
  const gallery = read('docs/gallery.js');
  const pin = gallery.match(/https:\/\/cdn\.jsdelivr\.net\/gh\/mtsk-studio\/profile-cards@[a-f0-9]{40}\/mercury\.js/)?.[0];
  if (!pin || !read('README.md').includes(pin) || ![gallery,read('README.md')].every(file => file.includes(digest))) {
    throw Error('Update the Mercury commit URL and SHA-384 hash in README.md and docs/gallery.js together.');
  }
}

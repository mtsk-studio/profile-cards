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
  ['mercury.js', bundle], ['docs/mercury.js', bundle], ['docs/demo3/01-mercury-typography.html', scene]
]) {
  if (process.argv.includes('--check')) {
    if (read(file) !== data) throw Error('Out of date: ' + file);
  } else writeFileSync(fileURLToPath(new URL(file, root)), data);
}
console.log('sha384-' + createHash('sha384').update(bundle).digest('base64'));

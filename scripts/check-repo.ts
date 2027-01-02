// What only this extension needs. `turbowarp-extension-tools repo check` runs first and checks
// what the whole family shares.
import {execFile} from 'node:child_process';
import {promisify} from 'node:util';

const errors: string[] = [];

const {stdout} = await promisify(execFile)('npm', [
  'pack', '--dry-run', '--ignore-scripts', '--foreground-scripts=false', '--json'
]);
const [pack] = JSON.parse(stdout) as {files: {path: string}[]}[];
const files = new Set(pack?.files.map((file) => file.path));
for (const entry of ['dist/jotai-bridge.js', 'dist/jotai-bridge.d.ts']) {
  if (!files.has(entry)) errors.push(`npm pack must include ${entry}`);
}

if (errors.length > 0) {
  throw new Error(`Repository policy check failed:\n- ${errors.join('\n- ')}`);
}

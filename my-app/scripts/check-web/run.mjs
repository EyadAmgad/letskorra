// Runs the three walkthroughs side by side. First export the web build to ../.cache/check/web.
import { spawn } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const results = await Promise.all(['create', 'browse', 'screens'].map((name) => new Promise((resolve) => {
  const child = spawn(process.execPath, [fileURLToPath(new URL(`${name}.mjs`, import.meta.url))], { stdio: 'inherit' });
  child.on('exit', (code) => resolve(code === 0));
})));
const ok = results.every(Boolean);
console.log(ok ? 'ALL PASSED' : 'SOME CHECKS FAILED');
process.exitCode = ok ? 0 : 1;

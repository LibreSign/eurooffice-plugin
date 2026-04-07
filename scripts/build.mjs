import fs from 'node:fs';
import path from 'node:path';
import { execSync } from 'node:child_process';

const root = process.cwd();
const distDir = path.join(root, 'dist');
const outFile = path.join(distDir, 'libresign-eurooffice-plugin.tar.gz');

fs.mkdirSync(distDir, { recursive: true });

const includePaths = [
  'config.json',
  'index.html',
  'plugins.js',
  'resources',
  'README.md',
  'LICENSE'
].filter((entry) => fs.existsSync(path.join(root, entry)));

if (includePaths.length === 0) {
  throw new Error('Nothing to package');
}

const command = `tar -czf "${outFile}" ${includePaths.map((p) => `"${p}"`).join(' ')}`;
execSync(command, { cwd: root, stdio: 'inherit' });

console.log(`Package created: ${outFile}`);

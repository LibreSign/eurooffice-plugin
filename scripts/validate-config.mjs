import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const configPath = path.join(root, 'config.json');

function fail(message) {
  console.error(`ERROR: ${message}`);
  process.exit(1);
}

if (!fs.existsSync(configPath)) {
  fail('config.json not found');
}

let config;
try {
  config = JSON.parse(fs.readFileSync(configPath, 'utf8'));
} catch (error) {
  fail(`config.json is not valid JSON: ${error.message}`);
}

if (!config.guid || typeof config.guid !== 'string' || !config.guid.startsWith('asc.{')) {
  fail('guid must be a string in asc.{UUID} format');
}

if (!Array.isArray(config.variations) || config.variations.length === 0) {
  fail('variations must be a non-empty array');
}

for (const [index, variation] of config.variations.entries()) {
  if (!variation.url) {
    fail(`variations[${index}].url is required`);
  }
  if (!variation.icons) {
    fail(`variations[${index}].icons is required`);
  }
}

const requiredFiles = ['index.html', 'plugins.js'];
for (const relPath of requiredFiles) {
  if (!fs.existsSync(path.join(root, relPath))) {
    fail(`${relPath} not found`);
  }
}

console.log('config.json validation passed');

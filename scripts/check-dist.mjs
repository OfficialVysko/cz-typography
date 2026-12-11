// Checks that every file named in package.json `exports` was built, and that
// the client entry keeps its `'use client'` directive. Run after `npm run build`.
import { existsSync, readFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const pkg = JSON.parse(readFileSync(resolve(root, 'package.json'), 'utf8'));

const files = new Set();
for (const entry of Object.values(pkg.exports)) {
    if (typeof entry === 'string') files.add(entry);
    else for (const target of Object.values(entry)) files.add(target);
}

const problems = [];
for (const file of files) {
    if (!existsSync(resolve(root, file))) problems.push(`missing ${file}`);
}

for (const file of ['dist/client.mjs', 'dist/client.cjs']) {
    const source = existsSync(resolve(root, file)) ? readFileSync(resolve(root, file), 'utf8') : '';
    if (!/^(['"])use client\1/.test(source)) problems.push(`${file} lost 'use client'`);
}

if (problems.length > 0) {
    console.error(problems.join('\n'));
    process.exit(1);
}
console.log(`dist ok: ${files.size} export targets present`);

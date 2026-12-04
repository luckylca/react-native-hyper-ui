import assert from 'node:assert/strict';
import test from 'node:test';
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';

const packageRoot = join(import.meta.dirname, '..');
const sourceRoot = join(packageRoot, 'src');

function sourceFiles(directory: string): string[] {
    return readdirSync(directory).flatMap((entry) => {
        const full = join(directory, entry);
        if (statSync(full).isDirectory()) return sourceFiles(full);
        return /\.(ts|tsx)$/.test(entry) ? [full] : [];
    });
}

const files = sourceFiles(sourceRoot);

test('the package source has no other UI library imports', () => {
    const banned = [/@newhu\/react-native-liquid-glass/, /react-native-liquid-glass/, /from ['"]react-native-hyper-ui/];
    const offenders: string[] = [];
    for (const file of files) {
        const contents = readFileSync(file, 'utf8');
        for (const pattern of banned) {
            if (pattern.test(contents)) offenders.push(`${relative(packageRoot, file)} matches ${pattern}`);
        }
    }
    assert.deepEqual(offenders, []);
});

test('the package source contains no ColorOS implementation', () => {
    const offenders = files.filter((file) => /coloros/i.test(readFileSync(file, 'utf8')));
    assert.deepEqual(offenders.map((file) => relative(packageRoot, file)), []);
});

test('the package source carries no glass material type or branch', () => {
    const banned = [/\bGlassTokens\b/, /\bGlassSurface\b/, /\bglass\.enabled\b/, /theme\.name === 'liquidGlass'/];
    const offenders: string[] = [];
    for (const file of files) {
        const contents = readFileSync(file, 'utf8');
        for (const pattern of banned) {
            if (pattern.test(contents)) offenders.push(`${relative(packageRoot, file)} matches ${pattern}`);
        }
    }
    assert.deepEqual(offenders, []);
});

test('package metadata declares no Liquid Glass dependency and no ColorOS export', () => {
    const manifest = JSON.parse(readFileSync(join(packageRoot, 'package.json'), 'utf8'));
    const all = {
        ...manifest.dependencies,
        ...manifest.peerDependencies,
        ...manifest.devDependencies,
    };
    assert.equal('@luckylca/react-native-liquid-glass' in all, false);
    assert.equal('react-native-liquid-glass' in all, false);
    for (const key of Object.keys(manifest.exports ?? {})) {
        assert.equal(/coloros|liquidglass/i.test(key), false, `export ${key}`);
    }
    assert.match(manifest.name, /^react-native-hyper-ui$/);
});

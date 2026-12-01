import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { readdirSync, statSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import test from 'node:test';

/**
 * Every scrollable/positioned surface in this library must clear the system
 * insets it is subject to, and a component that reads `useSafeAreaInsets()` and
 * then drops the result is the specific way that goes wrong here.
 *
 * This test exists because that exact defect shipped. `PageScaffold` called
 * `useSafeAreaInsets()`, destructured `insets`, and never referenced it again, so
 * the search accessory was padded with its own spacing alone and rendered 26dp
 * too high — the status bar clock drew on top of the placeholder text. Every
 * numeric gate in the repository passed the whole time: the optics matched the
 * reference to 0.5/255, the frame matrix sat at one vsync, all tests were green.
 * They all measured the glass; none of them looked at the screen.
 *
 * The invariant is narrower than "check the layout is right", which no unit test
 * can do. It catches only the mistake that actually happened: reading insets and
 * failing to use them.
 */

const SRC = join(dirname(fileURLToPath(import.meta.url)), '..', 'src');

function walk(dir: string): string[] {
    const out: string[] = [];
    for (const entry of readdirSync(dir)) {
        const full = join(dir, entry);
        if (statSync(full).isDirectory()) out.push(...walk(full));
        else if (full.endsWith('.tsx') || full.endsWith('.ts')) out.push(full);
    }
    return out;
}

test('no component reads safe-area insets and then ignores them', () => {
    const offenders: string[] = [];
    for (const file of walk(SRC)) {
        const raw = readFileSync(file, 'utf8');
        if (!raw.includes('useSafeAreaInsets')) continue;
        // Comments must not count as uses. The first version of this test scanned
        // the raw file and a comment mentioning "insets.top" satisfied it, so the
        // guard passed on the exact defect it was written to catch.
        const source = raw
            .replace(/\/\*[\s\S]*?\*\//g, '')
            .replace(/(^|[^:])\/\/.*$/gm, '$1');
        // The hook must be invoked, not merely imported and re-exported.
        const call = source.match(/const\s+(\w+)\s*=\s*useSafeAreaInsets\(\)/);
        if (call === null) continue;
        const binding = call[1];
        // Count uses of `<binding>.` outside the destructuring line itself.
        const uses = source.split(`${binding}.`).length - 1;
        if (uses === 0) offenders.push(`${file} reads insets as "${binding}" and never uses it`);
    }
    assert.deepEqual(
        offenders,
        [],
        'a component must clear the insets it reads, or not read them at all:\n' + offenders.join('\n'),
    );
});

test('the page scaffold clears the status bar for its search accessory', () => {
    const source = readFileSync(join(SRC, 'components/PageScaffold.tsx'), 'utf8');
    // The accessory is placed in flow above page content. Under edge-to-edge the
    // top inset has to be part of that padding or the accessory lands under the
    // system status bar.
    assert.match(
        source,
        /paddingTop:\s*insets\.top\s*\+\s*accessoryTopSpacing/,
        'the search accessory must offset by insets.top, not by spacing alone',
    );
});

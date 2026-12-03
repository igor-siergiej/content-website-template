import oxfmt from '@imapps/oxc-config/oxfmt';
import oxlint from '@imapps/oxc-config/oxlint';
import { defineConfig } from 'vite-plus';

// Vite+ config: lint (Oxlint), format (Oxfmt) and staged-file checks. Presets come from @imapps/oxc-config.

export default defineConfig({
    lint: {
        ...oxlint,
        ignorePatterns: [
            ...oxlint.ignorePatterns,
            '**/node_modules/**',
            '.astro/**',
            'dist/**',
            'test-results/**',
            'playwright-report/**',
            '.playwright-mcp/**',
            '.factory/**',
            'infra/.terraform/**',
        ],
        rules: {
            ...oxlint.rules,
            'one-var': ['error', 'never'],
        },
        overrides: [
            ...oxlint.overrides,
            {
                files: ['src/**/*'],
                rules: {
                    'typescript/no-explicit-any': 'off',
                    'no-unused-vars': 'off',
                    'typescript/no-non-null-assertion': 'off',
                },
            },
            {
                files: ['**/*.astro'],
                // Template component references are outside the script-only lint scope.
                rules: { 'no-unused-vars': 'off' },
            },
        ],
    },
    fmt: {
        ...oxfmt,
        astro: true,
        overrides: [...oxfmt.overrides, { files: ['**/*.astro'], options: { sortImports: false } }],
        ignorePatterns: [
            ...oxfmt.ignorePatterns,
            '**/node_modules/**',
            '.astro/**',
            'dist/**',
            'test-results/**',
            'playwright-report/**',
            '.playwright-mcp/**',
            '.factory/**',
            'infra/.terraform/**',
            // CI/deployment files retain their existing formatting; migration does not alter them.
            '.github/workflows/**',
            '.forgejo/workflows/**',
            'bun.lock',
            // Written by semantic-release.
            'CHANGELOG.md',
            // Frozen regression supplied by the factory; preserve its committed bytes.
            'src/lib/tooling.test.ts',
        ],
    },
    staged: {
        '*.{ts,tsx,mts,cts,js,jsx,mjs,cjs,json,astro}': 'vp check --fix --no-error-on-unmatched-pattern',
    },
});

# 1.0.0 (2026-12-03)


### Bug Fixes

* add typescript + @types/node devDependencies for tsc --noEmit ([dffc112](https://github.com/igor-siergiej/content-website-template/commit/dffc112ef3a9eb6f00c98b639f837ba676ab228e))
* center page content, unclip Team avatars, and add missing content-type generation in CI ([48d5e30](https://github.com/igor-siergiej/content-website-template/commit/48d5e30a86432fc8890a456e2583bfe0e85edccd))
* **ci:** unblock the release and terraform apply jobs on main ([#4](https://github.com/igor-siergiej/content-website-template/issues/4)) ([aa0ea8c](https://github.com/igor-siergiej/content-website-template/commit/aa0ea8ca2f32747188a8c80fef5c1946011998b5))
* correct CDN caching, static-site 404s, missing SITE_URL, and template metadata leftovers ([77c51b7](https://github.com/igor-siergiej/content-website-template/commit/77c51b7724b54e76d154f2e90b9ac2b870afbef7))
* correct stale tfstate comment, add fail-fast validation for tfstate_bucket ([c055d62](https://github.com/igor-siergiej/content-website-template/commit/c055d624dc3766762150a1d6f2fa727e7d9b1e66))
* drop --unsafe from lint:fix script and pre-commit lint-staged hook ([2a5427f](https://github.com/igor-siergiej/content-website-template/commit/2a5427ff368580d416256d5b5ab481b1cba42020))
* fix Team card avatar clipping and CSS containment width collapse ([c62076f](https://github.com/igor-siergiej/content-website-template/commit/c62076fb6165c9f720c5b1e1ce705e86a769fb32))
* pin typescript to stable 5.x instead of the 7.0.2 alpha ([5b26156](https://github.com/igor-siergiej/content-website-template/commit/5b26156cca174eb41286f08ba058301a4cac7d32))
* restore !important stripped by unsafe biome fix, guard recurrence ([86727da](https://github.com/igor-siergiej/content-website-template/commit/86727dafab8de7b94009fa74a05b74bc5249aed4))
* restore imports Biome's unsafe autofix stripped from .astro templates ([71f79f4](https://github.com/igor-siergiej/content-website-template/commit/71f79f4b461b7f8703feada278469745d57e6ff4))
* revert ts-expect-error regression, audit e04e5fc biome autofix for more issues ([6fc780a](https://github.com/igor-siergiej/content-website-template/commit/6fc780ad9b5e01cf21326a22affbd49c6bfa45c7))
* tokenize tfstate bucket references instead of hardcoding karate-promo's real bucket/account ID ([f1c17d4](https://github.com/igor-siergiej/content-website-template/commit/f1c17d48c0c5abbce65103edc01f498d0d378483))
* **tooling:** migrate to shared Oxlint and Oxfmt ([#5](https://github.com/igor-siergiej/content-website-template/issues/5)) ([96069d5](https://github.com/igor-siergiej/content-website-template/commit/96069d5403b8e169d4cd72d87195e34bdda7c646))
* use || instead of ?? for SITE_URL fallback ([8e48334](https://github.com/igor-siergiej/content-website-template/commit/8e48334325092b646c40d0caff72ad9193b0631d))


### Features

* add accessibility baseline (skip link, reduced-motion) ([118576b](https://github.com/igor-siergiej/content-website-template/commit/118576b5d70755a56ce7cac6f9dc779a0a61fd8f))
* add Biome, Husky/commitlint, semantic-release, Fallow ([e04e5fc](https://github.com/igor-siergiej/content-website-template/commit/e04e5fcdf061cdfd89398affc3ca4b591756cec2))
* add init script + tokenize package identity ([4ab80af](https://github.com/igor-siergiej/content-website-template/commit/4ab80af27cac01ea3c07d5ae9df84b196c987165))
* add JSON-LD Organization + Article structured data ([fd7f058](https://github.com/igor-siergiej/content-website-template/commit/fd7f0587879856fa609eaf92b1e5b44afecc5c47))
* add reading-time + related-posts, wire into post page ([8fdb214](https://github.com/igor-siergiej/content-website-template/commit/8fdb214dd1b7929194b783de8e4c11b42d811cb5))
* add RSS feed ([10d14d2](https://github.com/igor-siergiej/content-website-template/commit/10d14d28da0e9b4bbb761f4ff9b061098143fe04))
* add shadcn accordion/avatar/badge/card/dropdown-menu/input/navigation-menu/sheet primitives ([15c6466](https://github.com/igor-siergiej/content-website-template/commit/15c6466bdd2ee4579b0e02f642152900d5a1ddad))
* add site config + Seo component ([efa5045](https://github.com/igor-siergiej/content-website-template/commit/efa5045ddf8c08feebed0a3c8f9f1d05d8ab7fd7))
* add sitemap + robots.txt ([6767d97](https://github.com/igor-siergiej/content-website-template/commit/6767d97a18c42ac0c8673d0f46b26dc924b139c0))
* add Terraform infra (S3 + CloudFront + GitHub OIDC), no mailer ([345f181](https://github.com/igor-siergiej/content-website-template/commit/345f181c8a92e087479029c344987bf7f98dc21a))
* add theme toggle island (no-flash dark mode) ([a3b47a3](https://github.com/igor-siergiej/content-website-template/commit/a3b47a36af5a3b8af6e0b995277e1c819d9486af))
* add Vitest + Playwright test scaffolding ([7353dfc](https://github.com/igor-siergiej/content-website-template/commit/7353dfc29180f8acc5099bfe59233ed7736fc41f))
* compose homepage from ported skeleton sections ([86839f5](https://github.com/igor-siergiej/content-website-template/commit/86839f5141dbe217f842aa796625ed0d00858846))
* port About/HowItWorks/Features/Services skeleton sections ([e622d84](https://github.com/igor-siergiej/content-website-template/commit/e622d841d31c5fe129cfc1bbdcaf97c36154677f))
* port CI/CD + terraform GitHub Actions workflows from karate-promo ([651f87e](https://github.com/igor-siergiej/content-website-template/commit/651f87e44d43948246365278b26b0627d84d5f5b))
* port Cta/Testimonials/Team skeleton sections ([c9bc211](https://github.com/igor-siergiej/content-website-template/commit/c9bc211f9788cd8d6269a8fedb49cf183d508ed2))
* port Hero/HeroCards/Sponsors skeleton sections ([c78927d](https://github.com/igor-siergiej/content-website-template/commit/c78927d9a7db431c6cd535f0eecbf2280dfa9fff))
* port Navbar/Footer/ScrollToTop skeleton sections ([8ae16d6](https://github.com/igor-siergiej/content-website-template/commit/8ae16d64a6c55b8502c386847e93df486d165613))
* port Pricing/Newsletter/FAQ skeleton sections, wire FAQ to site.ts ([1990419](https://github.com/igor-siergiej/content-website-template/commit/1990419a3883eaf7367b922be23a232615da1cb7))
* switch to static Astro output + Keystatic Cloud storage ([a6551f5](https://github.com/igor-siergiej/content-website-template/commit/a6551f529b677a9ca485b40b3f0650c9a5dab790))
* trim homepage down to Hero, Features, and FAQ ([8d6ca45](https://github.com/igor-siergiej/content-website-template/commit/8d6ca45b82dc4d76cb9632c62585c646d876fa2e))

# Changelog

## Unreleased

### Changed

- Replaced Biome with published `@imapps/oxc-config@7.0.1` Oxlint/Oxfmt presets,
  including shared anti-slop rules. Pinned compatible Oxlint/plugin 1.94.0 and
  Oxfmt 0.79.0 from registry peer metadata; regenerated `bun.lock`.
- `bun run lint` now checks lint and formatting without writing. `lint:fix`
  applies safe lint fixes and formatting, `format` applies formatting/import
  ordering, and `format:check` checks formatting alone. Staged hooks and existing
  CI lint jobs use the same configuration.
- Retained supported project rules, source/test exceptions and generated-file
  boundaries; migrated placeholder-anchor suppressions. Applied shared formatting
  and readable-spacing fixes without changing application/framework behavior.
- Documented Node 22.22.1+ and Bun 1.4.4+, selected tool versions and coverage in
  README. Enabled Astro formatting with explicit compiler-rs 0.5.2 and preserved
  Astro import order. Oxlint checks Astro frontmatter/scripts, not template
  expressions or markup; keep using Astro typecheck/build. CSS is formatted only;
  Markdoc and Terraform/HCL remain outside Oxc coverage.

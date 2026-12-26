---
name: snaga-create-component
description: Add a Svelte component to this site that people can place and edit in the visual editor of CMS by Snaga. Use when no built-in element fits.
---

# Create a component

`P` is `node_modules/@snaga/cms`.

1. Check that no built-in element fits: `pnpm cms components`. A container, a grid, a button, a form or a list of entries is there already.
2. Read `P/docs/components.md`. Open the closest example in `P/examples`.
3. Write `src/lib/components/<Name>.svelte`: runes, typed props, semantic HTML, `var(--snaga-…)` for colors and sizes.
4. Describe it in `components` of `snaga.config.ts`. Types and settings of fields: `P/docs/fields.md` or `pnpm cms schema <type>`. Give it a `description`.
5. Pass it under the same name to every `<Composition components={…}>` of the site.
6. Use it on a page and run `pnpm cms validate`, `pnpm cms doctor`, `pnpm check`, `pnpm build`.
7. Restart `pnpm dev`: the config is read when the server starts. Open the page.

Do not rename a field of a component that pages already use: their values would be lost. Look for uses with `grep -rn "component: <name>" content templates sections`.

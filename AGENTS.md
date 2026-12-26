# Instructions for coding agents

A website on SvelteKit with CMS by Snaga. People edit it in `/admin`, and everything they write is stored in YAML files of this repository. You can edit the same files.

## Where the CMS is

The CMS is the package `@snaga/cms` in `node_modules/@snaga/cms`. Never change it there.

- `node_modules/@snaga/cms/AGENTS.md` — start here: rules and a list of documents for the installed version.
- `node_modules/@snaga/cms/docs` — one document for each topic. Open only the one you need.
- `node_modules/@snaga/cms/examples` — working components and pages, from the code to the YAML.

This file is about this site. Add what is special about it at the end.

## Start

```sh
pnpm install
pnpm cms inspect    # languages, collections, components, variables
pnpm cms routes     # public addresses and the files behind them
pnpm dev            # http://localhost:5173, the admin is at /admin
```

`pnpm cms` only reads files, and takes `--json`. Do not guess names of fields and elements, ask: `pnpm cms fields blog`, `pnpm cms components button`, `pnpm cms schema collection`.

## What you can change

| Where | What |
|---|---|
| `src/routes/(site)` | Pages and layout of the site |
| `src/lib/components` | Svelte components |
| `snaga.config.ts` | Languages, theme variables, components for the visual editor |
| `collections`, `blueprints`, `fieldsets` | Kinds of entries and their fields |
| `content` | Pages and entries |
| `navigation`, `globals`, `taxonomies`, `templates`, `sections`, `forms`, `styles`, `seo` | The rest of the content. A folder appears with its first file |

Ask a person first:

- before you delete or rename a field, a collection or a language: content that uses it is lost from the site;
- before you change `slug` of a published page: its address changes, and only the admin adds a redirect;
- before you change `roles`, `settings`, `Dockerfile`, `compose.yaml` or versions of packages;
- before you commit, push or deploy.

## What you must not touch

- `data` — accounts, sessions, form submissions and private data. Do not read it either.
- `.env` — secrets. For names of variables look at `.env.example`.
- `node_modules`, `.svelte-kit`, `build` — made by tools.
- `src/routes/admin`, `src/hooks.server.ts`, `src/lib/server/cms.ts` — they connect the CMS and stay as they are.
- `.deleted` folders and `*.yaml` next to a picture — the CMS writes them. Upload pictures in Assets.

## Live and draft

- `content/blog/first-post.en.yaml` is **live**. With a running site visitors see your change at once.
- `content/blog/first-post.en.draft.yaml` is a **draft**. Only the admin shows it, a person publishes it there.

When you are not sure that the text is final, write a draft. If a draft is there already, somebody is working on it: do not write over it, ask.

People edit in the admin at the same time. Read a file again right before you change it, and change only what you need.

## Create a page

1. `pnpm cms inspect` and `pnpm cms components`: what is there to build from.
2. `content/pages/<key>.en.yaml` with `title`, `slug` and `editor`. The key is of a-z, 0-9 and `-`, and never changes.
3. Add `- page: <key>` to `content/pages/tree.yaml`. A page under another one stands in its `children`.
4. A translation is `<key>.de.yaml`. Its elements keep the ids of the original.
5. A link in the menu: `navigation/primary`.
6. `pnpm cms validate`, then open the address from `pnpm cms routes`.

## Create a component

First look whether a built-in element does the job: `pnpm cms components`. Then:

1. `src/lib/components/Quote.svelte` — Svelte 5 with runes and typed props.
2. `components` in `snaga.config.ts` — its fields and slots.
3. `components` in `src/routes/(site)/[...path]/+page.svelte` — pass it under the same name.
4. Use it in `editor` of a page as `component: quote`.

Miss step 3, and the page shows nothing in its place: `pnpm cms doctor` warns about it. The whole chain is in `node_modules/@snaga/cms/examples/hero`.

## Conventions

- Svelte 5 with runes, strict TypeScript. Imports have an extension: `./Header.svelte`, `#lib/server/cms.ts`.
- This is SvelteKit 3: its settings are in `vite.config.ts`, there is no `svelte.config.js`, and `#lib` takes the place of `$lib`.
- Colors, fonts and sizes come from the theme: `var(--snaga-ink)`. New ones are added in `snaga.config.ts`.
- Read content only on the server, with the methods of `cms` in `+page.server.ts` and `+layout.server.ts`.
- Show 404 for what `cms.findLiveEntry` does not find. Never read content files in the code yourself: a draft could get to visitors.
- Semantic HTML that works with a keyboard. Every picture has an alternative text.

## Check your work

```sh
pnpm cms validate   # content, blueprints, links, addresses
pnpm cms doctor     # code that connects the CMS, versions, environment
pnpm check          # types
pnpm build
```

An error of `validate` is a broken page: repair it. A warning is worth a look. Then open the page in a browser, in every language and in the light and the dark theme. Say what you did not check.

## Skills

Steps for frequent tasks are in `.agents/skills`. Read `SKILL.md` of the one that fits:

- `snaga-create-page` — a page in the visual editor's format
- `snaga-create-component` — a Svelte component that people can use in the admin
- `snaga-create-collection` — a new kind of entries with its own pages
- `snaga-build-landing` — a whole landing page, with translations
- `snaga-validate-site` — find and repair problems

## About this site

Describe here what an agent cannot see in the files: who the site is for, the tone of its texts, who approves changes.

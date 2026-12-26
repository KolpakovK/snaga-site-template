---
name: snaga-validate-site
description: Find and repair problems of this site: broken content, links, blueprints, addresses, configuration. Use after a change, before a release, or when a page or the admin does not work.
---

# Validate the site

1. `pnpm --silent cms validate --json`. Each problem has `file`, `path` and `message`.
2. `pnpm cms doctor`: versions, code that connects the CMS, environment.
3. `pnpm check` and `pnpm build`.

Repair in this order, and run `validate` again after each step, because one mistake can cause others:

1. `snaga.config.ts`
2. files that cannot be read
3. `collections` and `blueprints`
4. templates, sections and styles
5. entries, menus and global sets
6. warnings

Rules:

- Repair the cause. Do not take `required` off a field or delete an entry to make an error go away.
- A value that you do not know, such as a price or a text, is a question for the person.
- “To publish: …” is about an unfinished draft of somebody. Leave it, unless it is yours.
- Do not touch problems that were there before, unless you were asked to. List them.
- Keep keys that you do not know: they can belong to a newer version of the CMS.

What each kind of file can have: `pnpm cms schema <kind>`, `pnpm cms fields <owner>` and `node_modules/@snaga/cms/docs`.

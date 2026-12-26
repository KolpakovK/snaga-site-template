---
name: snaga-create-collection
description: Add a new kind of entries to this site, such as products, events or people, with its fields and public pages. Use when asked for a new collection, blueprint or content type.
---

# Create a collection

`P` is `node_modules/@snaga/cms`.

1. Decide with the person: name, fields, whether entries have pages of their own, and at which address.
2. Read `P/docs/collections.md` and `P/docs/blueprints.md`. Types of fields: `P/docs/fields.md`.
3. `collections/<handle>.yaml` with `title`, `blueprint` and, for pages of its own, `route: /products/{slug}`.
4. `blueprints/collections/<handle>/<blueprint>.yaml` with the fields.
5. The look of an entry is one of:
   - a template that people can change in the admin: `P/docs/templates.md` and `P/docs/bindings.md`;
   - markup in `src/routes/(site)/[...path]`, with values from `cms.find…`: `P/docs/server-api.md`.
6. Add one or two real entries in `content/<handle>/`, in every language that the person needs.
7. To show them on a page, use the built-in Collection List: `P/docs/compositions.md`.
8. Run `pnpm cms fields <handle>`, `pnpm cms validate`, `pnpm check` and `pnpm build`. Open an entry.

The whole chain is in `P/examples/product-page`.

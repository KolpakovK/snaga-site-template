---
name: snaga-create-page
description: Create or change a page of this site as YAML for the visual editor of CMS by Snaga. Use when asked to add a page, a section of a page or a translation of a page.
---

# Create a page

`D` is `node_modules/@snaga/cms/docs`.

1. Learn what exists: `pnpm cms inspect`, `pnpm cms routes`, `pnpm cms fields pages`.
2. Choose elements: `pnpm cms components`, then `pnpm cms components <name>` for each one that you use. The format of elements is in `D/compositions.md`.
3. Look at a page of this site that is close to the new one, and keep its structure.
4. Write `content/pages/<key>.<locale>.yaml`. Use `.draft.yaml` when a person has to approve the page.
   - `title` and `slug` are required. A slug has no slash: the address comes from the tree.
   - Every element has an `id` of its own on the page.
   - A picture is an id from Assets. If there is no fitting one, leave it out and say so. Do not invent ids.
5. Put the page into `content/pages/tree.yaml`.
6. Translate when the site has more languages: `D/localization.md`.
7. Run `pnpm cms validate` and repair every error in your files.
8. With `pnpm dev`, open the address from `pnpm cms routes`. A draft is only in `/admin`.

Report the address, the files, and what a person still has to do: pictures, texts, publishing.

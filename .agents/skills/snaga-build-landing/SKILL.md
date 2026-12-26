---
name: snaga-build-landing
description: Build a complete landing page on this site from a brief or a design, with components, content and translations.
---

# Build a landing page

1. Write down the sections of the brief in order: what each one says, and what a visitor does there. Ask only about what you cannot decide.
2. Look at what the site has: `pnpm cms inspect`, `pnpm cms components`. Variables of the theme are in `snaga.config.ts`.
3. For each section choose: a built-in element, a component of the site, or a new component. Prefer them in this order.
4. Missing colors, fonts or sizes become variables in `snaga.config.ts`, not values in components: `node_modules/@snaga/cms/docs/theme.md`.
5. Make each new component with the skill `snaga-create-component`.
6. Make the page with the skill `snaga-create-page`. One `h1`, headings in order. Real texts only: no lorem ipsum, no invented numbers, quotes or customers, unless the person asks for placeholders. Mark what the person has to give.
7. A form comes from `forms`: `node_modules/@snaga/cms/docs/forms.md`.
8. Translate: `node_modules/@snaga/cms/examples/multilingual-landing`.
9. Fill the title and the description for search engines.
10. Check with the skill `snaga-validate-site`. Then look at the page at 375, 768 and 1440 pixels, in the light and the dark theme, and with the keyboard.

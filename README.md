# Site on CMS by Snaga

A small SvelteKit site with [CMS by Snaga](https://github.com/KolpakovK/cms-by-snaga): two pages, a blog with two posts, a menu and a template, in English and German. Every site has its own repository, and the CMS in it is a dependency with an exact version.

## Start a new site

Needs Node 26 or newer and pnpm 12.

1. On GitHub press **Use this template**, then clone the new repository.
2. Install and start:

   ```sh
   pnpm install
   pnpm dev
   ```

3. Open <http://localhost:5173/admin> and create the administrator. The form asks for a code, which is printed in the terminal when that page is first opened. Every start gives a new code.
4. Change the name of the site in `snaga.config.ts` and `package.json`.
5. For one language only, remove the other from `sites` in `snaga.config.ts` and its files, such as `*.de.yaml`.

| Where | What |
|---|---|
| `snaga.config.ts` | Name, languages, theme and components for the visual editor |
| `src/routes/(site)` | Pages of the site |
| `src/routes/admin`, `src/hooks.server.ts` | Connect the CMS, usually stay as they are |
| `content`, `collections`, `blueprints`, `navigation`, `templates`, `assets` | Written by the CMS, belongs in Git |
| `data` | Accounts, sessions and submissions. Never in Git |

## Work with a coding agent

`AGENTS.md` tells agents such as Claude Code, Codex and Cursor how the site is made, `.agents/skills` has steps for frequent tasks. Documents and examples for the installed version are in `node_modules/@snaga/cms`. Describe your site at the end of `AGENTS.md`.

`pnpm cms validate` checks all content, `pnpm cms inspect` shows what the site is made of. `pnpm cms` lists the other commands.

## Deploy with Docker

The server needs Git and Docker with Compose. In a clone of the repository on the server:

```sh
cp .env.example .env          # set ORIGIN and SNAGA_SECRET
docker compose up -d --build
docker compose logs cms       # after opening /admin: the code for the first administrator
```

- The site listens on `127.0.0.1:3000` only. HTTPS and outside access come from a reverse proxy such as Caddy or nginx. Behind it, set `ADDRESS_HEADER`.
- `SNAGA_UID` and `SNAGA_GID` must match the owner of the folder (`id -u`, `id -g`), otherwise the CMS cannot save.
- Content is not part of the image. The project folder is mounted from the server, and a rebuild does not change it.
- Run exactly one container.
- Back up `data` separately: it is not in Git.
- To commit content from the CMS, set `GIT_BRANCH` and `GIT_TOKEN`. The server must be on that branch, and `origin` must have an `https://…` address.

## Update the CMS

Tools → Utilities tells when there is a new version, and shows the command.

1. Read what is new in the release.
2. In a clone on your computer, install the new version, check it and commit:

   ```sh
   pnpm add github:KolpakovK/cms-by-snaga#v0.2.0
   pnpm check && pnpm build
   git commit -am "Update the CMS to 0.2.0"
   git push
   ```

   Only `package.json` and `pnpm-lock.yaml` change.

3. On the server, stop the site, copy `data` and start the new version:

   ```sh
   git pull --no-rebase --ff-only
   docker compose build
   docker compose stop
   cp -a data "../data-before-0.2.0"
   docker compose up -d
   ```

   If the pull fails, stop here: the build would make the old version again. Content that people changed on the server and nobody committed yet is no obstacle.

## Go back to the previous version

Going back in Git does not bring the old database back, so the copy of `data` returns too. Accounts, submissions and everything else that was stored in `data` after the update are lost. Content stays as it is, but the older version does not show what only the newer one can do.

```sh
git revert --no-edit <commit of the update>
docker compose build
docker compose stop
mv data ../data-after-0.2.0
cp -a ../data-before-0.2.0 data
docker compose up -d
```

Then push the revert, so the next `git pull` does not bring the update back.

## License

[MIT](LICENSE)

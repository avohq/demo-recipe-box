# Recipe Box

A small React + TypeScript app (built with Vite) for trying out [Avo](https://www.avo.app) on a codebase that isn't your own.
You can search and filter recipes, save them, open a recipe to rate or share it, add its ingredients to a shopping list, and cook it step by step. It has no analytics yet. Adding them is the exercise.

## Run the app

Requires Node 20.19 or later.

```sh
npm ci
npm run dev
```

`npm ci` installs exactly the versions in `package-lock.json`. `.npmrc` sets `ignore-scripts=true`, so no dependency runs code when it's installed.

## Add Avo Codegen

Every place that needs code is marked with `TODO(Avo)`:

```sh
grep -rn "TODO(Avo)" src
```

1. **Define the tracking plan in Avo.** Create a source for this app (platform: Web, language: TypeScript) and add the events you want, for example *Recipe Viewed* and *Recipe Saved*.
2. **Generate the code.** The Avo CLI is installed with the other dependencies:
   ```sh
   npx avo login
   npx avo init     # links this folder to your Avo workspace
   npx avo pull     # pick the source, save to src/avo/Avo.ts
   ```
   To work on an Avo branch, run `npx avo checkout <branch>` before you pull. Commit `avo.json` and `src/avo/Avo.ts`. Don't edit `Avo.ts` by hand; run `npx avo pull` again whenever the plan changes.
   Docs: [Using the Avo CLI](https://www.avo.app/docs/implementation/cli)
3. **Initialize Avo** in `src/analytics.ts`. The file has an example that logs events to the browser console, so you don't need a real analytics destination for the pilot. It uses Avo's Dev environment under `npm run dev` and Prod in production builds.
   Outside Prod, the generated code also lets Avo (`api.avo.app`) know each time a tracking function is called: the event's ID in your plan, the source and branch, and whether the call matched the plan. The event itself and its property values aren't sent. It also adds the [Avo web debugger](https://www.avo.app/docs/implementation/start-using-visual-debugger) to the page; pass `webDebugger: false` to `initAvo` to turn that off. Production builds do neither, unless the page is opened with `?avo_debug=1`.
   Docs: [Codegen in TypeScript](https://www.avo.app/docs/reference/avo-codegen/programming-languages/typescript), [Destinations](https://www.avo.app/docs/reference/avo-codegen/destinations)
4. **Call the generated functions** where the `TODO(Avo)` markers are in `src/App.tsx`, which handles every user action, then run `npm run typecheck`. Codegen's types catch missing or wrong properties at compile time.

Open the app, click around, and watch the events in the browser console or in the [Avo web debugger](https://www.avo.app/docs/implementation/start-using-visual-debugger).

## Add Avo Inspector

[Inspector](https://www.avo.app/docs/inspector/start-using-inspector) shows how the events the app actually sends compare with your tracking plan. It receives event and property names and types, not values.

1. In Avo, open the **Sources** tab, pick this app's source and set up Inspector there. Then run `npx avo pull` again. The generated file now has an `inspector` option on `initAvo` and an `avoInspectorApiKey` constant.
2. `npm install --save-exact avo-inspector`
3. Create the Inspector and pass it to `initAvo`. There's an example at the bottom of `src/analytics.ts`.

Docs: [Inspector with Avo Codegen](https://www.avo.app/docs/implementation/guides/start-using-inspector-with-avo-codegen)

## Using an AI coding agent

`.mcp.json` registers the [Avo MCP server](https://www.avo.app/docs/reference/avo-mcp/overview) (`https://mcp.avo.app/mcp`), so an agent such as Claude Code or Cursor can read your tracking plan and propose changes on an Avo branch. You sign in with your Avo account the first time it connects. `AGENTS.md` gives the agent the Avo conventions for this repo.

## Where things are

| Path | What it is |
| --- | --- |
| `src/analytics.ts` | Where Avo is initialized (empty until you set it up) |
| `src/App.tsx` | Every user action (search, filter, save, rate, share, shopping list, cooking mode), each with a `TODO(Avo)` |
| `src/components/` | The UI; no tracking code goes here |
| `src/session.ts` | A fake signed-in user, useful for identify calls and user properties |
| `src/recipes.ts` | Sample recipes, with ingredients and steps |

## More

- [What Avo Codegen is](https://www.avo.app/docs/implementation/avo-codegen-overview)

All data in this app is made up.

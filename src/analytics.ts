// Analytics setup lives here. Nothing is tracked yet.
//
// TODO(Avo): Initialize Avo Codegen here.
//   1. Generate the tracking code:  npx avo login && npx avo init && npx avo pull
//      (save it to src/avo/Avo.ts when the CLI asks for a path).
//      Docs: https://www.avo.app/docs/implementation/cli
//   2. Call initAvo below. Docs: https://www.avo.app/docs/reference/avo-codegen/programming-languages/typescript
//   3. Pass a destination. For a pilot, a "custom destination" that logs to the console
//      is enough; swap it for your real analytics SDK later.
//      Docs: https://www.avo.app/docs/reference/avo-codegen/destinations
//
// Example once src/avo/Avo.ts exists:
//
//   import * as Avo from "./avo/Avo";
//
//   const consoleDestination: Avo.CustomDestination = {
//     make: () => {},
//     logEvent: (eventName, eventProperties) => console.log("[analytics]", eventName, eventProperties),
//     setUserProperties: (userId, userProperties) => console.log("[analytics] user", userId, userProperties),
//     identify: (userId) => console.log("[analytics] identify", userId),
//     unidentify: () => {},
//   };
//
//   // Dev while you run `npm run dev`, Prod in `npm run build`.
//   const env = import.meta.env.PROD ? Avo.AvoEnv.Prod : Avo.AvoEnv.Dev;
//   Avo.initAvo({ env }, {}, consoleDestination);
//
// The arguments after the options depend on your sources and destinations in Avo;
// the generated initAvo signature tells you what it expects.
//
// TODO(Avo, optional): Add Avo Inspector, so Avo can compare what the app actually sends
// with the tracking plan. Inspector receives event and property names and types, not values.
//   1. In Avo, open the Sources tab, pick this app's source and set up Inspector there.
//      Then run `npx avo pull` again: the generated file gets an `inspector` option on
//      initAvo and an `avoInspectorApiKey` constant. If they're missing, Inspector isn't
//      set up for the source yet.
//   2. npm install --save-exact avo-inspector
//   3. Create the Inspector and pass it to initAvo:
//
//   import { AvoInspector, AvoInspectorEnv } from "avo-inspector";
//
//   const inspector = new AvoInspector({
//     apiKey: Avo.avoInspectorApiKey,
//     env: import.meta.env.PROD ? AvoInspectorEnv.Prod : AvoInspectorEnv.Dev,
//     version: "1.0.0",
//     appName: "Recipe Box",
//   });
//   Avo.initAvo({ env, inspector }, {}, consoleDestination);
//
//   Docs: https://www.avo.app/docs/implementation/guides/start-using-inspector-with-avo-codegen

export function initAnalytics() {
  // TODO(Avo): call Avo.initAvo(...) here.
}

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

export function initAnalytics() {
  // TODO(Avo): call Avo.initAvo(...) here.
}

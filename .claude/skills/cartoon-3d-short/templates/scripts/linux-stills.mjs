import { bundle } from "@remotion/bundler";
import { renderStill, selectComposition } from "@remotion/renderer";
import path from "node:path";
const browserExecutable = "/opt/pw-browsers/chromium";
const chromiumOptions = { gl: "swangle" };
const serveUrl = await bundle({ entryPoint: path.resolve("src/index.tsx"), publicDir: path.resolve("public") });
const composition = await selectComposition({ serveUrl, id: "BridgeShort", browserExecutable, chromiumOptions });
console.log("comp", composition.width, composition.height, composition.durationInFrames);
for (const f of [100, 400]) { const t=Date.now();
  await renderStill({ composition, serveUrl, frame: f, output: `out/x_${f}.jpg`, imageFormat: "jpeg", scale: 0.5, browserExecutable, chromiumOptions, timeoutInMilliseconds: 300000,
    onBrowserLog: (l) => { if (l.type === "error") console.log("[err]", l.text.slice(0, 200)); } });
  console.log("still", f, (Date.now()-t)/1000, "s"); }

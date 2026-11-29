const path = require("path");
const fs = require("fs");

process.chdir("C:\\project\\elevated-v3\\app");

const rendererPath = require.resolve("@remotion/renderer", {
  paths: ["C:\\project\\elevated-v3\\app\\node_modules"],
});
const { renderStill } = require(rendererPath);

const outputDir = "C:\\project\\elevated-v3\\previews\\v5";
fs.mkdirSync(outputDir, { recursive: true });

// 20 key frames covering all 5 acts / 20 cuts of ElevatedReelV5 (2160f @ 60fps):
const frames = [
  0, 60, 200, 380,
  480, 620, 740, 860, 990,
  1140, 1280, 1390, 1460,
  1565, 1660, 1745, 1850, 1960,
  2050, 2130,
];

(async () => {
  for (const frame of frames) {
    const outPath = path.join(outputDir, `f_${String(frame).padStart(4, "0")}.png`);
    await renderStill({
      composition: {
        id: "ElevatedReelV5",
        width: 1080,
        height: 1920,
        fps: 60,
        durationInFrames: 2160,
      },
      serveUrl: "C:\\project\\elevated-v3\\app\\build",
      output: outPath,
      frame,
    });
    console.log(`Rendered frame ${frame} -> ${outPath}`);
  }
  console.log(`Done: ${frames.length} stills rendered to ${outputDir}`);
})();

const path = require("path");
const fs = require("fs");

process.chdir("C:\\project\\elevated-v3\\app");

const rendererPath = require.resolve("@remotion/renderer", {
  paths: ["C:\\project\\elevated-v3\\app\\node_modules"],
});
const { renderStill } = require(rendererPath);

const outputDir = "C:\\project\\elevated-v3\\previews\\v4";
fs.mkdirSync(outputDir, { recursive: true });

// 15 key frames covering all 6 acts of ElevatedRecruitmentReelV4 (2430f @ 60fps):
// Act 1: 60 (Cut 2 Step + Badge), 130 (Cut 3 4 Random Slots), 250 (Cut 5 Guns Cutout)
// Act 2: 340 (Cut 6 Suited Wolf + VAQT), 550 (Cut 8 Bermuda Map + SVG Arrow)
// Act 3: 720 (Cut 10 Duo Chars + Point 02), 940 (Cut 11 Free Coach + Torn Notes), 1100 (Cut 12 Chalkboard + Oval)
// Act 4: 1340 (Cut 14 Roundtable + Point 03), 1500 (Cut 15 Bermuda Sq Map + Arrow)
// Act 5: 1720 (Cut 17 Sniper Clip + Female Char Cutout), 1920 (Cut 19 1 of 4 + Role Pills)
// Act 6: 2080 (Cut 20 Typewriter COMMENT_), 2180 (Cut 21 IG Profile + Discord Card), 2340 (Cut 22 Logo + Fast-Track CTA)
const frames = [60, 130, 250, 340, 550, 720, 940, 1100, 1340, 1500, 1720, 1920, 2080, 2180, 2340];

(async () => {
  for (const frame of frames) {
    const outPath = path.join(outputDir, `f_${String(frame).padStart(4, "0")}.png`);
    await renderStill({
      composition: {
        id: "ElevatedRecruitmentReelV4",
        width: 1080,
        height: 1920,
        fps: 60,
        durationInFrames: 2430,
      },
      serveUrl: "C:\\project\\elevated-v3\\app\\build",
      output: outPath,
      frame,
    });
    console.log(`Rendered frame ${frame} -> ${outPath}`);
  }
  console.log(`Done: ${frames.length} stills rendered to ${outputDir}`);
})();

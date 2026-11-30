const path = require("path");
const fs = require("fs");

process.chdir("C:\\project\\elevated-v3\\app");

const rendererPath = require.resolve("@remotion/renderer", {
  paths: ["C:\\project\\elevated-v3\\app\\node_modules"],
});
const { renderStill, selectComposition } = require(rendererPath);

const serveUrl = "C:\\project\\elevated-v3\\app\\build";
const coverOut = "C:\\project\\elevated-v3\\out\\cover-v5.png";
const carouselDir = "C:\\project\\elevated-v3\\out\\carousels\\v5";
fs.mkdirSync(path.dirname(coverOut), { recursive: true });
fs.mkdirSync(carouselDir, { recursive: true });

(async () => {
  const coverComp = await selectComposition({
    serveUrl,
    id: "ReelCover02V5",
  });
  await renderStill({
    composition: coverComp,
    serveUrl,
    output: coverOut,
    frame: 0,
  });
  console.log(`Rendered cover -> ${coverOut}`);

  for (let i = 1; i <= 5; i++) {
    const id = `Carousel02Slide${i}`;
    const comp = await selectComposition({
      serveUrl,
      id,
    });
    const outPath = path.join(carouselDir, `slide-${i}.png`);
    await renderStill({
      composition: comp,
      serveUrl,
      output: outPath,
      frame: 0,
    });
    console.log(`Rendered slide ${i} (${id}) -> ${outPath}`);
  }
  console.log("Done: ReelCover02V5 + 5 V5 carousel slides rendered.");
})();

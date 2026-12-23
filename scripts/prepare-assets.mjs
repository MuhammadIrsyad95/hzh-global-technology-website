// Derives web assets from the originals in Images/ (which are never modified).
// The logo artwork is only cropped and resized, never redrawn or recoloured.
import { mkdir } from "node:fs/promises";
import sharp from "sharp";

const LOGO = "Images/logo.jpg";

await mkdir("public/brand", { recursive: true });
await mkdir("public/assets/brand", { recursive: true });

async function cropTrimmed(region) {
  const cut = await sharp(LOGO).extract(region).toBuffer();
  return sharp(cut).trim({ background: "#ffffff", threshold: 30 }).png().toBuffer();
}

// Regions are in the 1680x944 coordinate space of the supplied logo.
const badge = await cropTrimmed({ left: 420, top: 188, width: 840, height: 385 });
const wordmark = await cropTrimmed({ left: 205, top: 585, width: 1270, height: 92 });

const { width: bw, height: bh } = await sharp(badge).metadata();
const radius = Math.round(bh * 0.23);
const mask = Buffer.from(
  `<svg width="${bw}" height="${bh}"><rect width="${bw}" height="${bh}" rx="${radius}" ry="${radius}" fill="#fff"/></svg>`,
);
// Transparent corners so the badge also sits cleanly on navy backgrounds.
const mark = await sharp(badge)
  .ensureAlpha()
  .composite([{ input: mask, blend: "dest-in" }])
  .png()
  .toBuffer();

await sharp(mark).resize({ width: 480 }).png({ quality: 90 }).toFile("public/brand/mark.png");
await sharp(wordmark).resize({ width: 800 }).png().toFile("public/brand/wordmark.png");

async function squareIcon(size, file, background) {
  const inner = await sharp(mark).resize({ width: Math.round(size * 0.94) }).toBuffer();
  await sharp({ create: { width: size, height: size, channels: 4, background } })
    .composite([{ input: inner, gravity: "center" }])
    .png()
    .toFile(file);
}
await squareIcon(96, "app/icon.png", { r: 0, g: 0, b: 0, alpha: 0 });
await squareIcon(180, "app/apple-icon.png", "#ffffff");

const social = await sharp(LOGO)
  .trim({ background: "#ffffff", threshold: 30 })
  .resize({ width: 940, height: 470, fit: "inside" })
  .toBuffer();
await sharp({ create: { width: 1200, height: 630, channels: 3, background: "#ffffff" } })
  .composite([{ input: social, gravity: "center" }])
  .jpeg({ quality: 90 })
  .toFile("app/opengraph-image.jpg");


for (const file of ["public/brand/mark.png", "public/brand/wordmark.png"]) {
  const { width, height } = await sharp(file).metadata();
  console.log(file, `${width}x${height}`);
}

// Hero visual: the supplied wall signage mockup, kept at full resolution.
await sharp("Images/pic3.JPG").jpeg({ quality: 92, mozjpeg: true }).toFile("public/assets/brand/signage.jpg");

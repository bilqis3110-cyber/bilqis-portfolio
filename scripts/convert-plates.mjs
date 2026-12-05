import sharp from "sharp";
import fs from "node:fs";
import path from "node:path";

const dir = path.join("public", "images", "plates");

for (let i = 1; i <= 6; i += 1) {
  const number = String(i).padStart(2, "0");
  const source = path.join(dir, `plate-${number}.svg`);
  const target = path.join(dir, `plate-${number}.webp`);

  await sharp(source, { density: 150 })
    .resize(1200, 1500, { fit: "cover" })
    .webp({ quality: 84 })
    .toFile(target);

  console.log(target, fs.statSync(target).size);
}

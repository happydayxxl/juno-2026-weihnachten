import { mkdir, writeFile } from "node:fs/promises";
import QRCode from "qrcode";

const [address, size = "60"] = process.argv.slice(2);
const mm = Number(size);
if (!URL.canParse(address) || new URL(address).protocol !== "https:" ||
    !Number.isFinite(mm) || mm < 10 || mm > 170) {
  console.error("Aufruf: npm run qr -- https://deine-domain.de 60 (Breite in mm von 10 bis 170)");
  process.exit(1);
}

const url = new URL(address).href;
const options = { errorCorrectionLevel: "H", margin: 4 };
const svg = await QRCode.toString(url, { ...options, type: "svg" });
const modules = QRCode.create(url, options).modules.size + 2 * options.margin;

// Marken außerhalb des weißen Randes. Schneiden erst nach dem Aufkleben.
const marks = [0, 1, 2, 3].map(i => {
  const pos = mm * i / 3;
  return `<path d="M${pos} -5v4 M${pos} ${mm + 1}v4 M-5 ${pos}h4 M${mm + 1} ${pos}h4"/>`;
}).join("");

const html = `<!doctype html>
<html lang="de">
<meta charset="UTF-8">
<title>Junos QR-Puzzle</title>
<style>
  @page { size: A4 portrait; margin: 12mm; }
  body { text-align: center; font: 11pt/1.5 system-ui; color: #141d31; }
  h1 { font: 22pt Georgia, serif; }
  figure { position: relative; width: ${mm}mm; height: ${mm}mm; margin: 12mm auto; }
  svg { display: block; width: 100%; height: 100%; }
  .marks { position: absolute; inset: 0; overflow: visible; }
  .check { width: 50mm; height: 2mm; margin: 0 auto; border: solid black; border-width: 0 .2mm .2mm; box-sizing: border-box; }
</style>
<h1>Junos QR-Puzzle</h1>
<p>Quadrat mit ${mm} mm Kantenlänge · 3 × 3 Teile · Druckgröße 100 %</p>
<figure>
  ${svg}
  <svg class="marks" viewBox="0 0 ${mm} ${mm}" fill="none" stroke="black" stroke-width=".15">${marks}</svg>
</figure>
<div class="check"></div>
<p>Kontrollmaß 50 mm</p>
<p>Ohne Skalierung drucken. Vor dem Aufkleben mit dem Handy testen.<br>
Den weißen Rand innerhalb der äußeren Marken stehen lassen.</p>
</html>`;

await mkdir("druck", { recursive: true });
await Promise.all([
  writeFile("druck/juno.svg", svg),
  writeFile("druck/puzzle.html", html),
  QRCode.toFile("druck/juno.png", url, { ...options, scale: 24 }),
]);
console.log(`Erstellt für ${url} mit ${mm} mm Kantenlänge. Öffne druck/puzzle.html zum Drucken.`);
if (mm / modules < 0.5) console.warn("Sehr feines Raster. Kürzere URL oder größeren Ausdruck ausprobieren.");

import { readdir, readFile, writeFile, mkdir } from "node:fs/promises";
import path from "node:path";

const root = process.cwd();
const characterRoot = path.join(root, "data", "characters", "characters");
const assetRoot = path.join(root, "assets", "characters");

async function listCharacterFiles(directory) {
  const entries = await readdir(directory, { withFileTypes: true });
  const files = [];
  for (const entry of entries) {
    const entryPath = path.join(directory, entry.name);
    if (entry.isDirectory()) {
      files.push(...await listCharacterFiles(entryPath));
    } else if (entry.isFile() && entry.name.endsWith(".json")) {
      files.push(entryPath);
    }
  }
  return files;
}

const files = (await listCharacterFiles(characterRoot)).sort();
const extensions = new Map([
  ["image/jpeg", "jpg"],
  ["image/png", "png"],
  ["image/webp", "webp"],
  ["image/gif", "gif"],
  ["image/avif", "avif"]
]);
const failures = [];
const missingPortraitIds = [];
const fandomWikis = new Map([
  ["ben-10", "ben10"],
  ["breaking-bad-universe", "breakingbad"],
  ["dexter", "dexter"]
]);

async function findFandomPortrait(character, franchise) {
  const wiki = fandomWikis.get(franchise);
  if (!wiki || !character?.name) return null;
  const parameters = new URLSearchParams({
    action: "query", format: "json", redirects: "1", prop: "pageimages",
    piprop: "thumbnail", pithumbsize: "1000", titles: character.name
  });
  const response = await fetch(`https://${wiki}.fandom.com/api.php?${parameters}`, {
    headers: { "User-Agent": "SIM-30 character portrait archival bot/1.0" },
    signal: AbortSignal.timeout(20000)
  });
  if (!response.ok) return null;
  const data = await response.json();
  const page = Object.values(data.query?.pages || {})[0];
  return page && !page.missing ? page.thumbnail?.source || null : null;
}
let downloaded = 0;
let alreadyLocal = 0;
let withoutPortrait = 0;

for (const filePath of files) {
  const record = JSON.parse(await readFile(filePath, "utf8"));
  const character = record.character;
  if (!character) continue;
  if (character.image && !/^https?:\/\//i.test(character.image)) {
    alreadyLocal += 1;
    continue;
  }

  const franchise = path.basename(path.dirname(filePath));
  let sourceUrl = character.image || await findFandomPortrait(character, franchise);
  if (!sourceUrl) {
    withoutPortrait += 1;
    missingPortraitIds.push(character.id);
    console.warn("No portrait source found: " + character.id + " (" + character.name + ")");
    continue;
  }
  const destinationDirectory = path.join(assetRoot, franchise);
  try {
    const requestHeaders = {
      "User-Agent": "Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36",
      "Referer": "https://www.google.com/",
    };
    let response = await fetch(sourceUrl, {
      redirect: "follow",
      signal: AbortSignal.timeout(30000),
      headers: requestHeaders
    });
    if (!response.ok) {
      response = await fetch("https://images.weserv.nl/?url=" + encodeURIComponent(sourceUrl), {
        redirect: "follow",
        signal: AbortSignal.timeout(30000),
        headers: requestHeaders
      });
    }
    if (!response.ok && character.image) {
      const fallbackUrl = await findFandomPortrait(character, franchise);
      if (fallbackUrl) {
        sourceUrl = fallbackUrl;
        response = await fetch(sourceUrl, {
          redirect: "follow",
          signal: AbortSignal.timeout(30000),
          headers: requestHeaders
        });
      }
    }
    if (!response.ok) throw new Error("HTTP " + response.status);
    const mime = (response.headers.get("content-type") || "").split(";")[0].trim().toLowerCase();
    const extension = extensions.get(mime);
    if (!extension) throw new Error("Unsupported content type: " + (mime || "missing"));
    const bytes = Buffer.from(await response.arrayBuffer());
    if (bytes.length < 256 || bytes.length > 15 * 1024 * 1024) {
      throw new Error("Unexpected image size: " + bytes.length + " bytes");
    }
    const signatureValid =
      (mime === "image/jpeg" && bytes[0] === 0xff && bytes[1] === 0xd8) ||
      (mime === "image/png" && bytes.subarray(0, 8).equals(Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]))) ||
      (mime === "image/webp" && bytes.toString("ascii", 0, 4) === "RIFF" && bytes.toString("ascii", 8, 12) === "WEBP") ||
      (mime === "image/gif" && bytes.toString("ascii", 0, 3) === "GIF") ||
      (mime === "image/avif" && bytes.toString("ascii", 4, 8) === "ftyp");
    if (!signatureValid) throw new Error("Response does not contain a valid image signature");

    await mkdir(destinationDirectory, { recursive: true });
    const assetName = character.id + "." + extension;
    const relativePath = "assets/characters/" + franchise + "/" + assetName;
    await writeFile(path.join(destinationDirectory, assetName), bytes);
    character.image = relativePath;
    await writeFile(filePath, JSON.stringify(record, null, 2) + "\n");
    downloaded += 1;
    console.log("Downloaded " + character.id + ": " + relativePath + " (" + bytes.length + " bytes)");
  } catch (error) {
    failures.push({ id: character.id, url: sourceUrl, error: error.message });
    console.warn("Skipped " + character.id + ": " + error.message);
  }
}

console.log(JSON.stringify({
  totalRecords: files.length,
  downloaded,
  alreadyLocal,
  withoutPortrait,
  missingPortraitIds,
  failed: failures.length,
  failures
}, null, 2));

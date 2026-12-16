import { readdir, readFile, stat } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const indexPath = "data/characters/index.json";
const sourceRegisterPath = "data/characters/sources.json";
const errors = [];

function fail(message) {
  errors.push(message);
}

async function readJson(relativePath, label) {
  const absolutePath = path.resolve(root, relativePath);
  try {
    return JSON.parse(await readFile(absolutePath, "utf8"));
  } catch (error) {
    fail(`${label}: ${error.message}`);
    return null;
  }
}

function isRecord(value) {
  return value !== null && typeof value === "object" && !Array.isArray(value);
}

function isSafeRepositoryPath(relativePath) {
  if (typeof relativePath !== "string" || relativePath.length === 0 || path.isAbsolute(relativePath)) {
    return false;
  }

  const resolved = path.resolve(root, relativePath);
  const relative = path.relative(root, resolved);
  return relative !== "" && relative !== ".." && !relative.startsWith(`..${path.sep}`);
}

async function isFile(relativePath) {
  try {
    return (await stat(path.resolve(root, relativePath))).isFile();
  } catch {
    return false;
  }
}

async function main() {
  const index = await readJson(indexPath, "Character index");
  if (!isRecord(index)) {
    return;
  }

  if (!Number.isInteger(index.schema_version) || index.schema_version < 1) {
    fail("Character index: schema_version must be a positive integer.");
  }

  if (!Array.isArray(index.characters) || index.characters.length === 0) {
    fail("Character index: characters must be a non-empty array.");
    return;
  }

  if (typeof index.profile_model_file !== "string" || !isSafeRepositoryPath(index.profile_model_file)) {
    fail("Character index: profile_model_file must be a safe repository-relative path.");
    return;
  }

  const model = await readJson(index.profile_model_file, "Profile model");
  const sourceRegister = await readJson(sourceRegisterPath, "Source register");
  if (!isRecord(model) || !isRecord(sourceRegister) || !Array.isArray(sourceRegister.sources)) {
    fail("Source register: sources must be an array.");
    return;
  }

  const sourceIds = new Set();
  for (const source of sourceRegister.sources) {
    if (!isRecord(source) || typeof source.id !== "string" || !source.id.trim()) {
      fail("Source register: every source must have a non-empty id.");
      continue;
    }
    if (sourceIds.has(source.id)) {
      fail(`Source register: duplicate source id "${source.id}".`);
    }
    sourceIds.add(source.id);
  }

  if (!Number.isInteger(model.version) || model.version < 1) {
    fail("Profile model: version must be a positive integer.");
  }

  const minimum = model.scale?.minimum;
  const maximum = model.scale?.maximum;
  if (!Number.isInteger(minimum) || !Number.isInteger(maximum) || minimum > maximum) {
    fail("Profile model: scale.minimum and scale.maximum must be valid integers.");
    return;
  }

  if (!Array.isArray(model.dimensions) || model.dimensions.length === 0) {
    fail("Profile model: dimensions must be a non-empty array.");
    return;
  }

  const dimensions = new Set();
  for (const dimension of model.dimensions) {
    if (!isRecord(dimension) || typeof dimension.id !== "string" || !dimension.id.trim()) {
      fail("Profile model: every dimension must have a non-empty string id.");
      continue;
    }

    if (dimensions.has(dimension.id)) {
      fail(`Profile model: duplicate dimension id "${dimension.id}".`);
    }
    dimensions.add(dimension.id);

    if (typeof dimension.category !== "string" || !dimension.category.trim()) {
      fail(`Profile model: dimension "${dimension.id}" has no category.`);
    }

    if (!isRecord(dimension.levels)) {
      fail(`Profile model: dimension "${dimension.id}" must define its levels.`);
      continue;
    }

    for (let level = minimum; level <= maximum; level += 1) {
      if (typeof dimension.levels[String(level)] !== "string" || !dimension.levels[String(level)].trim()) {
        fail(`Profile model: dimension "${dimension.id}" is missing label for level ${level}.`);
      }
    }

    for (const key of Object.keys(dimension.levels)) {
      if (!Number.isInteger(Number(key)) || Number(key) < minimum || Number(key) > maximum) {
        fail(`Profile model: dimension "${dimension.id}" has out-of-range level "${key}".`);
      }
    }
  }

  const ids = new Set();
  const paths = new Set();
  const indexedFiles = new Set();

  for (const entry of index.characters) {
    if (!isRecord(entry)) {
      fail("Character index: every entry must be an object.");
      continue;
    }

    if (typeof entry.id !== "string" || !entry.id.trim()) {
      fail("Character index: every entry must have a non-empty id.");
      continue;
    }

    if (ids.has(entry.id)) {
      fail(`Character index: duplicate character id "${entry.id}".`);
    }
    ids.add(entry.id);

    if (typeof entry.path !== "string" ||
        !entry.path.startsWith("data/characters/characters/") ||
        !entry.path.endsWith(".json") ||
        !isSafeRepositoryPath(entry.path)) {
      fail(`Character index: invalid character path for "${entry.id}".`);
      continue;
    }

    if (paths.has(entry.path)) {
      fail(`Character index: duplicate character path "${entry.path}".`);
    }
    paths.add(entry.path);
    indexedFiles.add(path.basename(entry.path));

    if (!(await isFile(entry.path))) {
      fail(`Character "${entry.id}": file not found at ${entry.path}.`);
      continue;
    }

    const document = await readJson(entry.path, `Character "${entry.id}"`);
    if (!isRecord(document)) {
      continue;
    }

    const character = document.character;
    if (!isRecord(character)) {
      fail(`Character "${entry.id}": missing character object.`);
      continue;
    }

    if (character.id !== entry.id) {
      fail(`Character "${entry.id}": record id does not match the index.`);
    }

    if (typeof character.name !== "string" || !character.name.trim()) {
      fail(`Character "${entry.id}": name must be a non-empty string.`);
    }

    const profile = character.sim30_profile;
    if (!isRecord(profile)) {
      fail(`Character "${entry.id}": missing sim30_profile object.`);
    } else {
      if (profile.model_version !== model.version) {
        fail(`Character "${entry.id}": profile model version ${profile.model_version} does not match model version ${model.version}.`);
      }

      if (!isRecord(profile.scores)) {
        fail(`Character "${entry.id}": sim30_profile.scores must be an object.`);
      } else {
        for (const dimensionId of dimensions) {
          if (!Object.hasOwn(profile.scores, dimensionId)) {
            fail(`Character "${entry.id}": missing score for "${dimensionId}".`);
          }
        }

        for (const [dimensionId, score] of Object.entries(profile.scores)) {
          if (!dimensions.has(dimensionId)) {
            fail(`Character "${entry.id}": unknown score dimension "${dimensionId}".`);
          } else if (!Number.isInteger(score) || score < minimum || score > maximum) {
            fail(`Character "${entry.id}": score for "${dimensionId}" must be an integer from ${minimum} to ${maximum}.`);
          }
        }
      }

      const provenance = profile.score_provenance;
      if (!isRecord(provenance)) {
        fail(`Character "${entry.id}": missing score_provenance object.`);
      } else {
        for (const dimensionId of dimensions) {
          if (!Object.hasOwn(provenance, dimensionId)) {
            fail(`Character "${entry.id}": missing provenance for "${dimensionId}".`);
          }
        }

        for (const [dimensionId, record] of Object.entries(provenance)) {
          if (!dimensions.has(dimensionId)) {
            fail(`Character "${entry.id}": unknown provenance dimension "${dimensionId}".`);
            continue;
          }
          if (!isRecord(record)) {
            fail(`Character "${entry.id}": provenance for "${dimensionId}" must be an object.`);
            continue;
          }

          if (!["curator-estimate", "source-derived", "mixed"].includes(record.method)) {
            fail(`Character "${entry.id}": invalid provenance method for "${dimensionId}".`);
          }
          if (!["unassessed", "low", "medium", "high"].includes(record.confidence)) {
            fail(`Character "${entry.id}": invalid confidence for "${dimensionId}".`);
          }
          if (!Array.isArray(record.evidence)) {
            fail(`Character "${entry.id}": evidence for "${dimensionId}" must be an array.`);
            continue;
          }

          if (record.confidence !== "unassessed" && (record.evidence.length === 0 || typeof record.rationale !== "string" || !record.rationale.trim())) {
            fail(`Character "${entry.id}": assessed confidence for "${dimensionId}" requires evidence and a concise rationale.`);
          }
          if (["source-derived", "mixed"].includes(record.method) && record.evidence.length === 0) {
            fail(`Character "${entry.id}": ${record.method} provenance for "${dimensionId}" requires evidence.`);
          }

          for (const evidence of record.evidence) {
            if (!isRecord(evidence) ||
                typeof evidence.source_id !== "string" ||
                !sourceIds.has(evidence.source_id) ||
                typeof evidence.locator !== "string" ||
                !evidence.locator.trim() ||
                typeof evidence.note !== "string" ||
                !evidence.note.trim()) {
              fail(`Character "${entry.id}": evidence for "${dimensionId}" must reference a registered source and include locator and note.`);
            }
          }
        }
      }
    }

    if (character.image !== undefined && character.image !== null) {
      if (typeof character.image !== "string" || !character.image.trim()) {
        fail(`Character "${entry.id}": image must be a non-empty path or URL when provided.`);
      } else if (!/^https?:\/\//i.test(character.image)) {
        if (!isSafeRepositoryPath(character.image)) {
          fail(`Character "${entry.id}": image path must stay inside the repository.`);
        } else if (!(await isFile(character.image))) {
          fail(`Character "${entry.id}": local image not found at ${character.image}.`);
        }
      }
    }
  }

  const characterDirectory = path.resolve(root, "data/characters/characters");
  try {
    const files = await readdir(characterDirectory, { withFileTypes: true });
    for (const file of files) {
      if (file.isFile() && file.name.endsWith(".json") && !indexedFiles.has(file.name)) {
        fail(`Unindexed character file: data/characters/characters/${file.name}.`);
      }
    }
  } catch (error) {
    fail(`Character directory: ${error.message}`);
  }

  if (errors.length > 0) {
    console.error(`Character database validation failed with ${errors.length} issue(s):`);
    for (const error of errors) {
      console.error(`- ${error}`);
    }
    process.exitCode = 1;
    return;
  }

  console.log("Character database validation passed.");
  console.log(`Characters: ${ids.size}`);
  console.log(`Dimensions: ${dimensions.size}`);
  console.log(`Scores checked: ${ids.size * dimensions.size}`);
  console.log(`Score provenance records checked: ${ids.size * dimensions.size}`);
}

await main();

/**
 * Safe YAML floor plan importer/exporter using js-yaml JSON_SCHEMA
 * (strictly prevents arbitrary JS object deserialization / unsafe YAML tags).
 */

import yaml from 'js-yaml';
import { SECURITY_LIMITS } from '../model/constants.js';
import { ensureV1FloorPlan } from '../model/migration.js';
import { validateFloorPlan } from '../model/validation.js';
import { parsePlanJSON, sanitizePlanData } from './json.js';

export function parsePlanYAML(text, options = {}) {
  if (typeof text !== 'string') throw new Error('YAML input must be a string.');
  const byteLength = new TextEncoder().encode(text).length;
  const maxBytes = options.maxBytes ?? SECURITY_LIMITS.maxFileBytes;
  if (byteLength > maxBytes) {
    throw new Error(`YAML file size (${byteLength} bytes) exceeds limit (${maxBytes} bytes).`);
  }
  let raw;
  try {
    raw = yaml.load(text, { schema: yaml.JSON_SCHEMA });
  } catch (err) {
    throw new Error(`Invalid YAML syntax: ${err.message}`);
  }
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) {
    throw new Error('YAML document must represent a floor plan object.');
  }
  const clean = sanitizePlanData(raw);
  const plan = options.migrateLegacy !== false ? ensureV1FloorPlan(clean) : clean;
  const validation = validateFloorPlan(plan);
  return { plan, validation };
}

export function exportPlanYAML(plan) {
  return yaml.dump(plan, {
    schema: yaml.JSON_SCHEMA,
    noRefs: true,
    sortKeys: false,
    lineWidth: 100,
    indent: 2,
  });
}

/**
 * Auto-detect JSON or YAML text and import safely.
 */
export function parsePlanAuto(text, options = {}) {
  if (typeof text !== 'string') throw new Error('Plan input must be a string.');
  if (text.trimStart().startsWith('{')) {
    try {
      return { format: 'json', ...parsePlanJSON(text, options) };
    } catch (error) {
      // Flow-style YAML may start with "{". Only retry syntax failures.
      if (!(error instanceof SyntaxError)) throw error;
    }
  }
  const res = parsePlanYAML(text, options);
  return { format: 'yaml', ...res };
}

// Reject large files before allocating their text. The parsers also check
// decoded UTF-8 bytes, including for inputs supplied without a File.
export async function readPlanFile(file, options = {}) {
  const limit = options.maxBytes ?? SECURITY_LIMITS.maxFileBytes;
  if (file.size > limit) {
    throw new Error(`Plan file size (${file.size} bytes) exceeds limit (${limit} bytes).`);
  }
  return parsePlanAuto(await file.text(), options);
}

// Content integrity: every case study is complete and every file it points to exists.
import { describe, expect, test } from 'vitest';
import { existsSync, readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { projects } from '../data/projects.js';

const PUBLIC = resolve(__dirname, '../../public');
const caseStudySource = readFileSync(resolve(__dirname, '../CaseStudy.jsx'), 'utf8');
const KNOWN_BLOCKS = new Set([...caseStudySource.matchAll(/case '([a-z0-9]+)'/g)].map((m) => m[1]));

// Every "assets/…" string anywhere inside a project.
function assetPaths(value, found = new Set()) {
  if (typeof value === 'string') {
    for (const m of value.matchAll(/assets\/[\w./-]+\.(?:png|jpe?g|webp|gif|svg|mp4|webm|pdf)/gi)) found.add(m[0]);
  } else if (value && typeof value === 'object') {
    Object.values(value).forEach((v) => assetPaths(v, found));
  }
  return found;
}

const blocksOf = (p) => p.chapters.flatMap((c) => c.blocks);

describe('portfolio projects', () => {
  test('there are six case studies with unique ids', () => {
    const ids = projects.map((p) => p.id);
    expect(ids).toHaveLength(6);
    expect(new Set(ids).size).toBe(ids.length);
    expect(ids).toEqual(expect.arrayContaining(['racetimer', 'fashionflow', 'safesurf', 'notaflow', 'gst', 'brainstrada']));
  });

  test.each(projects.map((p) => [p.id, p]))('%s has the fields its page and card need', (_, p) => {
    for (const key of ['title', 'card', 'summary', 'tag', 'kicker', 'lead']) {
      expect(p[key], key).toEqual(expect.any(String));
      expect(p[key].trim().length, key).toBeGreaterThan(0);
    }
    expect(Array.isArray(p.h1)).toBe(true);
    expect(p.meta.length).toBeGreaterThan(0);
    expect(p.chapters.length).toBeGreaterThan(0);
  });

  test.each(projects.map((p) => [p.id, p]))('%s chapters have unique ids and a label for the table of contents', (_, p) => {
    const ids = p.chapters.map((c) => c.id);
    expect(new Set(ids).size).toBe(ids.length);
    p.chapters.forEach((c) => expect(c.label).toBeTruthy());
  });

  test.each(projects.map((p) => [p.id, p]))('%s only uses block types the renderer knows', (_, p) => {
    const unknown = blocksOf(p).map((b) => b.t).filter((t) => !KNOWN_BLOCKS.has(t));
    expect(unknown).toEqual([]);
  });

  test.each(projects.map((p) => [p.id, p]))('%s has no broken image or video links', (_, p) => {
    const missing = [...assetPaths(p)].filter((a) => !existsSync(resolve(PUBLIC, a)));
    expect(missing).toEqual([]);
  });

  test('research sources are real links', () => {
    const sources = projects.flatMap(blocksOf).filter((b) => b.t === 'sources').flatMap((b) => b.items);
    expect(sources.length).toBeGreaterThan(0);
    sources.forEach((s) => expect(JSON.stringify(s)).toMatch(/https:\/\//));
  });
});

describe('downloads', () => {
  test('the CV behind "Download CV" exists and is a real PDF', () => {
    const cv = resolve(PUBLIC, 'Soufiane_Oumbarek_CV.pdf');
    expect(existsSync(cv)).toBe(true);
    expect(readFileSync(cv).subarray(0, 5).toString()).toBe('%PDF-');
  });
});

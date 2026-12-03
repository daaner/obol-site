import { mkdir, rm, writeFile } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

// English is the default language and lives at the site root.
export const defaultLanguage = 'en';
export const languages = ['en', 'ru', 'uk', 'de', 'fr', 'cs', 'sk', 'bg', 'sq', 'es', 'it', 'pl', 'ro'];
const pages = ['index', 'privacy'];
// Public address of the site, such as https://example.github.io/obol-site/. Enables hreflang links.
const siteUrl = process.env.SITE_URL?.trim().replace(/\/?$/, '/');

const root = resolve(import.meta.dirname, '..');
const folder = lang => (lang === defaultLanguage ? '' : lang + '/');

export function pagePaths(langs) {
  return langs.flatMap(lang => pages.map(page => folder(lang) + page + '.html'));
}

// Imports a module again on every render so that dev edits show up.
async function load(path) {
  const module = await import(pathToFileURL(resolve(root, path)).href + '?t=' + Date.now());
  return module.default;
}

// Fills keys a translation does not have yet with the English text.
function withFallback(value, fallback) {
  if (value === undefined) return fallback;
  if (Array.isArray(fallback) || typeof fallback !== 'object' || fallback === null) return value;
  return Object.fromEntries(Object.keys(fallback).map(key => [key, withFallback(value[key], fallback[key])]));
}

export async function renderPages(outDir) {
  const loaded = Object.fromEntries(await Promise.all(languages.map(async lang => [lang, await load('locales/' + lang + '.js')])));
  const locales = Object.fromEntries(languages.map(lang => [lang, withFallback(loaded[lang], loaded[defaultLanguage])]));
  const templates = Object.fromEntries(await Promise.all(pages.map(async page => [page, await load('templates/' + page + '.js')])));
  // Pages are generated next to the sources; remove the previous output first.
  await Promise.all(languages.filter(lang => lang !== defaultLanguage).map(lang => rm(resolve(outDir, lang), { recursive: true, force: true })));

  for (const lang of languages) {
    for (const page of pages) {
      const path = folder(lang) + page + '.html';
      const up = lang === defaultLanguage ? './' : '../';
      const target = other => folder(other) + (page === 'index' ? '' : page + '.html');
      const alternates = languages.map(other => ({
        lang: other,
        href: up + target(other),
        url: siteUrl && siteUrl + target(other),
      }));
      const html = templates[page]({ t: locales[lang], lang, page, up, alternates, locales, languages, defaultLanguage, siteUrl });
      const file = resolve(outDir, path);
      await mkdir(dirname(file), { recursive: true });
      await writeFile(file, html);
    }
  }
}

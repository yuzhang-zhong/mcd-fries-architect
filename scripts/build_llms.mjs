#!/usr/bin/env node
// llms-full.txt is built from two hand-written sources: the summary at the top of
// llms.txt and the README sections listed below. Edit those, then run this file.
// `--check` changes nothing and fails when something is out of date.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const REPO = "https://github.com/yuzhang-zhong/mcd-fries-architect";
const BRANCH = "main";
const SECTIONS = ["Run locally", "Pick a mode", "Controls", "Why towers wobble, slide, and topple", "Optional AI companion", "FAQ"];

const HTML_TAG = /<\/?(?:p|a|img|sub|sup|details|summary|div|picture|source|br|span|strong|em|b|i)\b[^>]*>/g;

const read = (root, file) => fs.readFileSync(path.join(root, file), "utf8").replace(/\r\n/g, "\n");

/** Level-2 sections of a Markdown page, ignoring headings inside code fences. */
function sections(markdown) {
  const found = new Map();
  let title = null;
  let fenced = false;
  for (const line of markdown.split("\n")) {
    if (/^\s*(```|~~~)/.test(line)) fenced = !fenced;
    const heading = !fenced && line.match(/^## (.+?)\s*$/);
    if (heading) {
      title = heading[1];
      found.set(title, []);
    } else if (title) {
      found.get(title).push(line);
    }
  }
  return found;
}

/** Drops pictures and layout HTML and makes links work outside the repository page. */
function plainProse(text) {
  const absolute = (target) => {
    if (/^(https?:|mailto:)/.test(target)) return target;
    if (target.startsWith("#")) return `${REPO}${target}`;
    return `${REPO}/blob/${BRANCH}/${target.replace(/^\.\//, "")}`;
  };
  return text
    .replace(/<!--[\s\S]*?-->/g, "")
    .replace(/<p\b[^>]*>(?:(?!<\/p>)[\s\S])*?<img(?:(?!<\/p>)[\s\S])*?<\/p>/g, "")
    .replace(/(?:^\|.*\n?)+/gm, (table) => (/<img|!\[/.test(table) ? "" : table))
    .replace(/\[!\[[^\]]*\]\([^)]*\)\]\([^)]*\)|!\[[^\]]*\]\([^)]*\)/g, "")
    .replace(/<a\b[^>]*href="([^"]*)"[^>]*>([\s\S]*?)<\/a>/g, "[$2]($1)")
    .replace(/<summary\b[^>]*>([\s\S]*?)<\/summary>/g, "**$1**")
    .split(/(`[^`\n]*`)/)
    .map((part, i) => (i % 2 ? part : part.replace(HTML_TAG, "")))
    .join("")
    .replace(/\]\(([^)\s]+)\)/g, (_, target) => `](${absolute(target)})`);
}

function plain(lines) {
  return lines
    .join("\n")
    .split(/(^\s*```[\s\S]*?^\s*```)/m)
    .map((part, i) => (i % 2 ? part : plainProse(part)))
    .join("")
    .replace(/[ \t]+$/gm, "")
    .replace(/\n{3,}/g, "\n\n")
    .trim();
}

export function buildLlmsFull(root = ROOT) {
  const summary = read(root, "llms.txt").split("\n## ")[0].trim();
  const readme = sections(read(root, "README.md"));
  const body = SECTIONS.map((title) => {
    if (!readme.has(title)) throw new Error(`README.md has no "## ${title}" section; update SECTIONS in build_llms.mjs`);
    return `## ${title}\n\n${plain(readme.get(title))}`;
  });
  return `${[summary, ...body].join("\n\n")}\n`;
}

export function checkLlms(root = ROOT) {
  const problems = [];
  const full = path.join(root, "llms-full.txt");
  if (!fs.existsSync(full) || read(root, "llms-full.txt") !== buildLlmsFull(root)) {
    problems.push("llms-full.txt is out of date: run node scripts/build_llms.mjs");
  }
  const index = read(root, "llms.txt");
  const own = new RegExp(`${REPO}/(?:blob|tree)/${BRANCH}/([^)#\\s]+)`, "g");
  for (const [, file] of index.matchAll(own)) {
    if (!fs.existsSync(path.join(root, decodeURIComponent(file)))) problems.push(`llms.txt links to a missing file: ${file}`);
  }
  return problems;
}

if (path.resolve(process.argv[1] || "") === fileURLToPath(import.meta.url)) {
  if (process.argv.includes("--check")) {
    const problems = checkLlms();
    for (const problem of problems) console.error(`FAIL ${problem}`);
    process.exitCode = problems.length ? 1 : 0;
  } else {
    fs.writeFileSync(path.join(ROOT, "llms-full.txt"), buildLlmsFull());
    console.log("Wrote llms-full.txt");
  }
}

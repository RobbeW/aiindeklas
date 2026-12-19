// Publish, update or re-lock an encrypted workshop page. See docs/participant-page-authoring.md.
import { existsSync } from "node:fs";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import { dirname, resolve } from "node:path";
import { createInterface } from "node:readline";
import { Writable } from "node:stream";
import { checkSlug, packagePath, publish, unpack } from "./participant-author.mjs";
import { openPackage, seal } from "./participant-package.mjs";

const usage = `Usage:
  pnpm participant publish <slug> <handout.md|handout.html> [nl-BE|en]
  pnpm participant unpack <slug>
  pnpm participant recode <slug>`;
export const minimumCodeLength = 12;

// The code is typed without echo, so it stays out of the screen, the shell history and the repository.
async function ask(label, variable) {
  if (process.env[variable]) return process.env[variable].trim();
  if (!process.stdin.isTTY) throw Error(`Run this in a terminal, or set ${variable} for this process only.`);
  process.stdout.write(label + ": ");
  const line = createInterface({ input: process.stdin, output: new Writable({ write: (_chunk, _encoding, done) => done() }), terminal: true });
  const answer = await new Promise(done => line.question("", done));
  line.close();
  process.stdout.write("\n");
  return answer.trim();
}
// The encrypted file is public, so anyone can keep guessing offline. A short code would not hold.
function requireStrong(code) {
  if (code.length < minimumCodeLength) throw Error(`Choose a code of at least ${minimumCodeLength} characters, for example three unrelated words.`);
  return code;
}
const open = async (slug, code) => openPackage(slug, await readFile(packagePath(slug)), code)
  .catch(error => { throw error.name === "OperationError" ? Error("That code does not open /" + slug + ".") : error; });

async function main([command, slug, file, locale]) {
  if (!["publish", "unpack", "recode"].includes(command) || !slug) throw Error(usage);
  checkSlug(slug);
  if (command === "publish") {
    if (!file) throw Error(usage);
    const source = resolve(file);
    const result = await publish(slug, await readFile(source, "utf8"), requireStrong(await ask("Access code", "PARTICIPANT_CODE")), dirname(source), locale);
    console.log(`/${slug} is ready: ${result.images} images, ${result.links} links, ${result.details} foldouts.`);
    return;
  }
  if (!existsSync(packagePath(slug))) throw Error("There is no encrypted page called " + slug + ".");
  const code = await ask("Current access code", "PARTICIPANT_CODE");
  const material = await open(slug, code);
  if (command === "unpack") {
    const target = resolve(import.meta.dirname, "../participant-drafts", slug + ".html");
    await mkdir(dirname(target), { recursive: true });
    await writeFile(target, await unpack(slug, code));
    console.log("Readable copy (ignored by Git): " + target);
    return;
  }
  const bytes = await seal(slug, material, requireStrong(await ask("New access code", "PARTICIPANT_NEW_CODE")));
  await writeFile(packagePath(slug), bytes);
  console.log(`/${slug} now opens with the new code only.`);
}

if (process.argv[1] === import.meta.filename) main(process.argv.slice(2)).catch(error => { console.error(error.message); process.exitCode = 1; });

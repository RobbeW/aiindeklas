import test from "node:test";
import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { resolve } from "node:path";
import { openPackage, seal } from "../../scripts/participant-package.mjs";
import { publish } from "../../scripts/participant-author.mjs";

const code = "unit test code only";
const material = { title: "Titel", html: "<p>Zichtbaar na de code</p>" };

test("a sealed handout opens with its own code and page only", async () => {
  const bytes = await seal("voorbeeld", material, code);
  assert.deepEqual(await openPackage("voorbeeld", bytes, code), material);
  assert.deepEqual(await openPackage("voorbeeld", bytes, ` ${code} `), material, "spaces around the code do not matter");
  assert.ok(!bytes.includes("Zichtbaar") && !bytes.includes("Titel"), "nothing readable in the file");
  await assert.rejects(openPackage("voorbeeld", bytes, "another code"));
  await assert.rejects(openPackage("andere-pagina", bytes, code));
  bytes[bytes.length - 1] ^= 1;
  await assert.rejects(openPackage("voorbeeld", bytes, code), "a changed file is refused");
  await assert.rejects(seal("voorbeeld", material, "  "), /code is required/);
});

test("publishing refuses unsafe or incomplete handouts before writing anything", async () => {
  const attempt = source => publish("unit-test-never-written", source, code, process.cwd());
  await assert.rejects(attempt("Geen titel"), /one session title/);
  await assert.rejects(attempt("# Titel\n\n[x](javascript:alert(1))"), /Use a site path/);
  await assert.rejects(attempt("<h1>Titel</h1><img src='a.png'>"), /alt text/);
  await assert.rejects(attempt("# Titel\n\n![x](https://example.com/a.png)"), /relative local/);
  await assert.rejects(publish("Admin", "# Titel", code, process.cwd()), /Invalid session slug/);
});

test("committed participant pages hold no readable material", () => {
  const script = resolve(import.meta.dirname, "../../scripts/validate-p44-participant.mjs");
  assert.equal(JSON.parse(execFileSync(process.execPath, [script], { encoding: "utf8" })).status, "passed");
});

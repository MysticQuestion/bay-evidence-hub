import { readFile, readdir, stat, mkdir, writeFile } from "node:fs/promises";
import { extname, join, relative, resolve } from "node:path";

const root = resolve(import.meta.dirname, "..");
const publicDir = join(root, "public");
const auditDir = join(root, "docs", "audits");
const signatures = {
  ".pdf": Buffer.from("%PDF-"),
  ".png": Buffer.from([0x89, 0x50, 0x4e, 0x47]),
  ".jpg": Buffer.from([0xff, 0xd8, 0xff]),
  ".jpeg": Buffer.from([0xff, 0xd8, 0xff]),
  ".zip": Buffer.from("PK"),
  ".xlsx": Buffer.from("PK"),
};
const downloadable = new Set([
  ".pdf",
  ".csv",
  ".json",
  ".xlsx",
  ".xls",
  ".zip",
  ".svg",
  ".png",
  ".jpg",
  ".jpeg",
]);

async function walk(dir) {
  const files = [];
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const path = join(dir, entry.name);
    if (entry.isDirectory()) files.push(...(await walk(path)));
    else files.push(path);
  }
  return files;
}

const sourceFiles = (await walk(join(root, "src"))).filter((file) => /\.(tsx?|html)$/.test(file));
const source = (await Promise.all(sourceFiles.map((file) => readFile(file, "utf8")))).join("\n");
const links = [
  ...new Set(
    [
      ...source.matchAll(
        /(?:href\s*=\s*["'`]|pdf:\s*["'`])(\/[^"'`]+\.(?:pdf|csv|json|xlsx|xls|zip|svg|png|jpe?g))/gi,
      ),
    ].map((match) => match[1]),
  ),
].sort();
const results = [];
for (const url of links) {
  const path = join(publicDir, decodeURIComponent(url));
  let result;
  try {
    const info = await stat(path);
    const buffer = await readFile(path);
    const extension = extname(path).toLowerCase();
    const expected = signatures[extension];
    result = {
      url,
      path: relative(root, path),
      bytes: info.size,
      exists: true,
      signatureValid: expected
        ? buffer.subarray(0, expected.length).equals(expected)
        : info.size > 0,
    };
  } catch {
    result = { url, path: relative(root, path), bytes: 0, exists: false, signatureValid: false };
  }
  results.push(result);
}

const known = [
  "/reports/california-poverty-homelessness-literature-review-2026.pdf",
  "/reports/beyond-visibility-july-2026.pdf",
  "/downloads/bay-evidence-vision-statement.pdf",
];
const missingKnownReferences = known.filter((url) => !links.includes(url));
const failures = results.filter(
  (result) => !result.exists || result.bytes === 0 || !result.signatureValid,
);
await mkdir(auditDir, { recursive: true });
const report = {
  generatedAt: new Date().toISOString(),
  links,
  known,
  missingKnownReferences,
  results,
  failures,
};
await writeFile(
  join(auditDir, "download-link-report.json"),
  `${JSON.stringify(report, null, 2)}\n`,
);
await writeFile(
  join(auditDir, "download-link-report.md"),
  `# Download link report\n\nGenerated: ${report.generatedAt}\n\n` +
    `- Referenced local downloads: ${results.length}\n- Failures: ${failures.length}\n- Known files not referenced: ${missingKnownReferences.length}\n\n` +
    `| URL | Bytes | Signature | Result |\n| --- | ---: | --- | --- |\n` +
    results
      .map(
        (item) =>
          `| \`${item.url}\` | ${item.bytes} | ${item.signatureValid ? "valid" : "invalid"} | ${item.exists && item.bytes && item.signatureValid ? "pass" : "fail"} |`,
      )
      .join("\n") +
    `\n`,
);
console.log(JSON.stringify({ checked: results.length, failures, missingKnownReferences }, null, 2));
if (failures.length || missingKnownReferences.length) process.exit(1);

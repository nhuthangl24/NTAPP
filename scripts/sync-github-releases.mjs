import fs from "node:fs";
import path from "node:path";

const RELEASES_PATH = path.resolve(process.cwd(), "src/data/releases.json");

function stripTagPrefix(tag) {
  return String(tag || "").replace(/^v/i, "");
}

function formatMegabytes(bytes, decimals = 2) {
  return `${(bytes / (1024 * 1024)).toFixed(decimals)} MB`;
}

async function fetchLatestRelease(repo) {
  const headers = {
    Accept: "application/vnd.github+json",
    "User-Agent": "NTAPP-Release-Sync",
  };
  if (process.env.GITHUB_TOKEN) {
    headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
  }

  const res = await fetch(`https://api.github.com/repos/${repo}/releases/latest`, {
    headers,
  });
  if (!res.ok) {
    throw new Error(`GitHub API ${repo} returned HTTP ${res.status}`);
  }
  return res.json();
}

function findAsset(assets, predicate) {
  return (assets ?? []).find((asset) => predicate(asset.name ?? ""));
}

async function syncNtTheme(current) {
  const rel = await fetchLatestRelease(current.repo);
  const asset =
    findAsset(rel.assets, (name) => name.endsWith(".zip")) ?? rel.assets?.[0];
  if (!asset) return { next: current, changed: false };

  const next = {
    ...current,
    tag: rel.tag_name,
    version: stripTagPrefix(rel.tag_name),
    releaseDate: String(rel.published_at || current.releaseDate).slice(0, 10),
    fileSize: asset.size ? formatMegabytes(asset.size, 2) : current.fileSize,
    fileName: asset.name,
    downloadUrl: asset.browser_download_url,
    releasePageUrl: rel.html_url,
  };

  return {
    next,
    changed: next.tag !== current.tag || next.downloadUrl !== current.downloadUrl,
    summary: next.tag !== current.tag ? `NT Theme ${next.tag}` : null,
  };
}

async function syncNxRedux(current) {
  const rel = await fetchLatestRelease(current.repo);
  const suffixes = {
    brickpro: "-brickpro.zip",
    brick: "-brick.zip",
    smartpros: "-smartpros.zip",
    smartpro: "-smartpro.zip",
  };

  const nextAssets = { ...current.assets };
  let primarySize = 0;

  for (const [key, suffix] of Object.entries(suffixes)) {
    const matched = findAsset(rel.assets, (name) =>
      name.toLowerCase().endsWith(suffix)
    );
    if (matched) {
      nextAssets[key] = {
        fileName: matched.name,
        downloadUrl: matched.browser_download_url,
      };
      if (key === "brickpro" && matched.size) {
        primarySize = matched.size;
      }
    }
  }

  const next = {
    ...current,
    tag: rel.tag_name,
    version: stripTagPrefix(rel.tag_name),
    releaseDate: String(rel.published_at || current.releaseDate).slice(0, 10),
    fileSize: primarySize ? formatMegabytes(primarySize, 1) : current.fileSize,
    assets: nextAssets,
  };

  return {
    next,
    changed: JSON.stringify(next) !== JSON.stringify(current),
    summary: next.tag !== current.tag ? `NX Redux ${next.tag}` : null,
  };
}

async function syncBrickProStockOs(current) {
  const [fwRel, assetsRel] = await Promise.all([
    fetchLatestRelease(current.firmwareRepo),
    fetchLatestRelease(current.assetsRepo),
  ]);

  const awimg = findAsset(
    fwRel.assets,
    (name) => name.startsWith("trimui_tg4040_") && name.endsWith(".7z")
  );
  const sdRecovery = findAsset(
    fwRel.assets,
    (name) => name.startsWith("sd_recovery_") && name.endsWith(".7z")
  );
  const sdBase = findAsset(
    assetsRel.assets,
    (name) => name.includes("sd_base") && name.endsWith(".7z")
  );

  const next = {
    ...current,
    firmwareTag: fwRel.tag_name,
    version: stripTagPrefix(fwRel.tag_name),
    releaseDate: String(fwRel.published_at || current.releaseDate).slice(0, 10),
    fileSize: awimg?.size ? formatMegabytes(awimg.size, 1) : current.fileSize,
    awimg: awimg
      ? { fileName: awimg.name, downloadUrl: awimg.browser_download_url }
      : current.awimg,
    sdRecovery: sdRecovery
      ? { fileName: sdRecovery.name, downloadUrl: sdRecovery.browser_download_url }
      : current.sdRecovery,
    assetsTag: assetsRel.tag_name,
    sdBase: sdBase
      ? { fileName: sdBase.name, downloadUrl: sdBase.browser_download_url }
      : current.sdBase,
  };

  return {
    next,
    changed: JSON.stringify(next) !== JSON.stringify(current),
    summary:
      next.firmwareTag !== current.firmwareTag || next.assetsTag !== current.assetsTag
        ? `Stock OS ${next.firmwareTag}`
        : null,
  };
}

function writeGithubOutput(updated, summary) {
  if (!process.env.GITHUB_OUTPUT) return;
  fs.appendFileSync(
    process.env.GITHUB_OUTPUT,
    `updated=${updated ? "true" : "false"}\nsummary=${summary}\n`
  );
}

async function main() {
  const current = JSON.parse(fs.readFileSync(RELEASES_PATH, "utf8"));

  const [ntRes, nxRes, stockRes] = await Promise.all([
    syncNtTheme(current["nt-theme"]),
    syncNxRedux(current["nx-redux-handheld"]),
    syncBrickProStockOs(current["trimui-brick-pro-stock-os"]),
  ]);

  const updated = ntRes.changed || nxRes.changed || stockRes.changed;
  const summaries = [ntRes.summary, nxRes.summary, stockRes.summary].filter(Boolean);
  const summaryText = summaries.join(", ") || "no changes";

  if (updated) {
    const nextData = {
      "nt-theme": ntRes.next,
      "nx-redux-handheld": nxRes.next,
      "trimui-brick-pro-stock-os": stockRes.next,
    };
    fs.writeFileSync(RELEASES_PATH, `${JSON.stringify(nextData, null, 2)}\n`, "utf8");
    console.log("Updated src/data/releases.json:", summaryText);
  } else {
    console.log("All tracked releases are already up to date:", {
      "nt-theme": ntRes.next.tag,
      "nx-redux-handheld": nxRes.next.tag,
      "trimui-brick-pro-stock-os": stockRes.next.firmwareTag,
    });
  }

  writeGithubOutput(updated, summaryText);
}

main().catch((err) => {
  console.error("[sync-github-releases] Failed:", err);
  process.exit(1);
});

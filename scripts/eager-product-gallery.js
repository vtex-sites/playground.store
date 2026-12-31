// TEST ONLY: renders the ProductGallery section without lazy loading, so the
// gallery is server-rendered and hydrated on PLPs (what `skipLazyLoadingSection`
// does for a section in the CMS). Used to check React error #421 on the
// gallery (vtex/faststore#3670). Runs before `dev` and `build`, once the
// whole repository is available (WebOps installs before copying it). Do not merge.
const fs = require("fs");
const path = require("path");

const file = path.join(
  __dirname,
  "..",
  "node_modules/@faststore/core/src/components/cms/RenderSections.tsx"
);
const marker = "// eager-product-gallery";
const original = "{skipLazyLoading || data.skipLazyLoadingSection ? (";
const patched = `{skipLazyLoading || data.skipLazyLoadingSection || name === 'ProductGallery' ? ( ${marker}`;

const source = fs.readFileSync(file, "utf8");

if (source.includes(marker)) {
  process.exit(0);
}

if (!source.includes(original)) {
  console.error(`eager-product-gallery: could not find the lazy loading check in ${file}`);
  process.exit(1);
}

fs.writeFileSync(file, source.replace(original, patched));
console.log("eager-product-gallery: ProductGallery renders without lazy loading");

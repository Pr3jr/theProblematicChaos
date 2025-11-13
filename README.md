# theProblematicChaos

Shapefile Building Matcher — Compare and identify building names across shapefile datasets

## Overview

This small Node.js repository contains utilities to read ESRI Shapefiles and compare building names between two datasets. It demonstrates how to:

- Inspect shapefile attribute fields and a sample geometry.
- Read all features from a shapefile and extract a building name attribute.
- Compare two shapefile datasets to find matched and unmatched building names, and print side-by-side tables.

The code uses the `shapefile` npm package to read `.shp` + `.dbf` pairs.

## Files of interest

- `dataExtraction.js` — Reads two shapefiles (`LOD2_2019` and `SD_BLDG_2024` in `./data`) and:

  - Collects building names from the attribute `BUILDING_N`.
  - Prints matched buildings, unmatched buildings, and a side-by-side list of all names.

- `sample-data-extraction.js` — A helper/inspection script that:

  - Reads the first feature of several shapefiles (AOI, LOD2, SD_BLDG).
  - Prints attribute field names, a sample record, and the coordinates of the first polygon (for quick inspection).

- `data/` — Example shapefile inputs. Each dataset contains the `.shp`, `.dbf`, `.shx`, and related files needed by the `shapefile` reader.

## Prerequisites

- Node.js (recommended 16+ / 18+). The scripts use ES module syntax and top-level `await`.
- npm (comes with Node.js).

Because the repository's JavaScript files use `import` and top-level `await`, you should either:

1. Add `"type": "module"` to your `package.json` (recommended), or
2. Run Node with the appropriate flags to enable ES modules/top-level await.

Example to add `type` to `package.json` (edit file):

```json
{
  "type": "module",
  "dependencies": {
    "shapefile": "^0.6.6",
    "pg": "^8.16.3"
  }
}
```

## Setup

Open PowerShell (Windows) in the repository root and run:

```powershell
npm install
```

If you don't add `"type": "module"` to `package.json`, run the scripts with Node using an ES module flag (not recommended long-term). The recommended approach is to add `type: "module"`.

## Usage

Run the inspection script (prints attribute fields, a sample record and polygon coordinates):

```powershell
node sample-data-extraction.js
```

Run the building matcher script (compares two datasets and prints matched/unmatched tables):

```powershell
node dataExtraction.js
```

Notes:

- The scripts assume shapefile paths under `./data/` (as in the repository). Change paths in the source if your files are elsewhere.
- `dataExtraction.js` expects a `BUILDING_N` property on features. If your DBF uses a different field name, update the code accordingly.

## Output

The scripts print console tables with:

- Attribute keys and a sample record (`sample-data-extraction.js`).
- Matched buildings (those present in both datasets).
- Unmatched buildings for each dataset.
- A side-by-side list of all building names from both datasets.

Example console outputs (abbreviated):

- "Attribute fields: [ 'OBJECTID', 'BUILDING_N', 'HEIGHT' ]"
- "✅ Matched Buildings:" followed by a table with columns `LOD2_2019`, `SD_BLDG_2024`, `Match`.
- "❌ Unmatched Buildings:" followed by a table with unmatched rows.

## Troubleshooting

- If you see errors like "Cannot use import statement outside a module" or related syntax errors, ensure `package.json` contains `"type": "module"` and you are using Node 16+.
- If `feature.properties.BUILDING_N` is undefined, open `sample-data-extraction.js` to list attribute fields and update `dataExtraction.js` to use the correct attribute name.
- If shapefile reading fails with file-not-found errors, ensure the `.shp` and `.dbf` file pairs exist and that the paths you pass to the scripts are correct.

## Next steps / Suggestions

- Add a small CLI argument parser (yargs or commander) to let the user provide shapefile paths and the attribute name to match.
- Optionally add an output CSV writer so matched/unmatched lists can be exported.

## License & Acknowledgements

This repository is a student project scaffold. The reading is powered by the `shapefile` npm package.

---

If you'd like, I can:

- Add `type: "module"` to `package.json` and/or add npm `scripts` entries (e.g., `npm run inspect`, `npm run match`) so the project is easier to run.
- Add a small CLI wrapper and CSV export functionality.
